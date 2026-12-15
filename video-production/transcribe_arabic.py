#!/usr/bin/env python3
"""Create Arabic SRT subtitles from narration using local faster-whisper."""

from __future__ import annotations

import argparse
import sys
from pathlib import Path
from typing import Iterable

from faster_whisper import WhisperModel


def timestamp(seconds: float) -> str:
    total_ms = max(0, round(seconds * 1000))
    hours, rem = divmod(total_ms, 3_600_000)
    minutes, rem = divmod(rem, 60_000)
    whole_seconds, milliseconds = divmod(rem, 1_000)
    return f"{hours:02}:{minutes:02}:{whole_seconds:02},{milliseconds:03}"


def wrap_arabic(text: str, max_chars: int = 42) -> str:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = f"{current} {word}".strip()
        if current and len(candidate) > max_chars:
            lines.append(current)
            current = word
        else:
            current = candidate
    if current:
        lines.append(current)
    return "\n".join(lines)


def srt_blocks(
    segments: Iterable[object],
    words_per_caption: int,
    max_chars: int,
) -> list[str]:
    blocks: list[str] = []
    counter = 1

    for segment in segments:
        words = getattr(segment, "words", None) or []
        if words:
            group: list[object] = []
            for word in words:
                group.append(word)
                word_text = " ".join(str(getattr(item, "word", "")).strip() for item in group).strip()
                last = word is words[-1]
                if len(group) >= words_per_caption or last:
                    start = float(getattr(group[0], "start", segment.start))
                    end = float(getattr(group[-1], "end", segment.end))
                    if word_text:
                        blocks.append(
                            f"{counter}\n{timestamp(start)} --> {timestamp(end)}\n"
                            f"{wrap_arabic(word_text, max_chars)}"
                        )
                        counter += 1
                    group = []
        else:
            text = str(getattr(segment, "text", "")).strip()
            if text:
                blocks.append(
                    f"{counter}\n{timestamp(float(segment.start))} --> "
                    f"{timestamp(float(segment.end))}\n{wrap_arabic(text, max_chars)}"
                )
                counter += 1

    return blocks


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("audio", type=Path, help="Input narration file")
    parser.add_argument("-o", "--output", type=Path, help="Output SRT path")
    parser.add_argument("--language", default="ar", help="Whisper language code (default: ar)")
    parser.add_argument("--model", default="large-v3", help="Whisper model (default: large-v3)")
    parser.add_argument("--device", choices=("cpu", "cuda"), default="cpu")
    parser.add_argument("--compute-type", default="int8", help="For CPU, int8 is a practical default")
    parser.add_argument("--beam-size", type=int, default=5)
    parser.add_argument("--words-per-caption", type=int, default=5)
    parser.add_argument("--max-chars", type=int, default=42)
    args = parser.parse_args()

    if not args.audio.is_file():
        parser.error(f"Audio file does not exist: {args.audio}")
    if args.words_per_caption < 1:
        parser.error("--words-per-caption must be at least 1")
    if args.max_chars < 10:
        parser.error("--max-chars must be at least 10")

    output = args.output or args.audio.with_suffix(".srt")

    try:
        model = WhisperModel(
            args.model,
            device=args.device,
            compute_type=args.compute_type,
        )
        segments, info = model.transcribe(
            str(args.audio),
            language=args.language,
            task="transcribe",
            beam_size=args.beam_size,
            word_timestamps=True,
            vad_filter=True,
        )
        segment_list = list(segments)
        blocks = srt_blocks(segment_list, args.words_per_caption, args.max_chars)
        output.write_text("\n\n".join(blocks) + ("\n" if blocks else ""), encoding="utf-8")
        print(
            f"Created {output} | language={info.language} "
            f"| probability={info.language_probability:.3f} "
            f"| segments={len(segment_list)}"
        )
        print("Review Arabic spelling, dialect, punctuation and caption timing before publishing.")
        return 0
    except Exception as exc:  # give the user a useful, actionable failure
        print(f"Transcription failed: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
