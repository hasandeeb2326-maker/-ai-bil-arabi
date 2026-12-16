#!/usr/bin/env python3
"""Build an event-synced SFX bed from recorded CC0 sounds in Barty's public skill pack.

No paid API, music subscription, or synthetic beeps. The workflow checks out the
upstream pack at render time; only the resulting mixed audio is included in the
private preview. All selected source clips are listed as CC0 in its manifest.
"""
from pathlib import Path
import json
import os
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
EP = ROOT / "video-production" / "episodes" / "EP02"
AUDIO = EP / "audio"
CUES = AUDIO / "cues.json"
OUT = AUDIO / "sfx.wav"
SFX_ROOT = Path(os.environ.get("BARTY_SFX_DIR", ""))
MANIFEST = SFX_ROOT / "manifest.json"

CATEGORY = {
    "whoosh": "whoosh", "swish": "whoosh", "scene_cut": "whoosh",
    "pop": "pop", "appear": "pop", "success": "pop", "chime": "pop", "shine": "pop",
    "click": "click", "tick": "tick", "hover_or_small_ui": "tick",
    "typing": "typing", "key": "typing",
    "thud": "impact", "impact": "impact", "reveal": "impact",
    "riser": "riser", "build_up": "riser",
}

def run(args):
    subprocess.run(args, check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)

def duration(path):
    p = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
        check=True, capture_output=True, text=True
    )
    return float(p.stdout.strip())

def main():
    if not CUES.is_file() or not MANIFEST.is_file():
        raise SystemExit("Missing cue sheet or CC0 sound-effects library.")
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    available = {}
    for item in manifest.get("bundled", []):
        if item.get("license") != "CC0 1.0":
            continue
        rel = item.get("file")
        if not rel:
            continue
        path = SFX_ROOT / rel
        if path.is_file():
            available.setdefault(item["category"], []).append((path, item))
    available.setdefault("typing", [])
    if not available.get("typing"):
        raise SystemExit("No CC0 typing sound found; refusing to use an unverified substitute.")

    cue_doc = json.loads(CUES.read_text(encoding="utf-8"))
    total = float(cue_doc.get("duration", 65))
    cues = cue_doc.get("cues", [])
    if not cues:
        raise SystemExit("Cue sheet is empty.")

    inputs = []
    filters = []
    credits = []
    used_counts = {}
    for cue in cues:
        t = max(0.0, float(cue.get("t", 0)))
        if t >= total:
            continue
        original = str(cue.get("type", ""))
        category = CATEGORY.get(original)
        if not category:
            continue
        choices = available.get(category) or available.get("pop")
        if not choices:
            continue
        index = used_counts.get(category, 0) % len(choices)
        used_counts[category] = used_counts.get(category, 0) + 1
        path, item = choices[index]
        length = min(duration(path), 3.5, total - t)
        if length <= 0.04:
            continue
        volume = float(cue.get("volume", 0.18))
        if original in ("thud", "impact", "reveal"):
            volume = min(volume, 0.24)
        elif original in ("tick", "click", "key"):
            volume = min(volume, 0.12)
        delay = round(t * 1000)
        inputs.extend(["-i", str(path)])
        n = len([x for x in filters if x.startswith("[s")])
        filters.append(
            f"[{n}:a]atrim=0:{length:.3f},asetpts=PTS-STARTPTS,"
            f"afade=t=out:st={max(0.01,length*0.72):.3f}:d={max(0.02,length*0.28):.3f},"
            f"volume={volume:.3f},adelay={delay}:all=1[s{n}]"
        )
        credits.append({
            "time": round(t, 2), "cue": original, "category": category,
            "file": str(path.relative_to(SFX_ROOT)),
            "source": item.get("source_url"), "attribution": item.get("attribution"),
            "license": item.get("license")
        })
    if not credits:
        raise SystemExit("No valid CC0 cues could be placed.")

    labels = "".join(f"[s{i}]" for i in range(len(credits)))
    filters.append(
        f"{labels}amix=inputs={len(credits)}:duration=longest:normalize=0,"
        f"apad=pad_dur={total},atrim=duration={total},"
        f"alimiter=limit=0.72:level=disabled,aresample=48000[out]"
    )
    cmd = ["ffmpeg", "-y", *inputs, "-filter_complex", ";".join(filters),
           "-map", "[out]", "-c:a", "pcm_s16le", str(OUT)]
    run(cmd)
    if not OUT.is_file() or abs(duration(OUT) - total) > 0.12:
        raise SystemExit("SFX output failed duration or file validation.")

    credits_path = EP / "CREDITS-SFX.md"
    lines = [
        "# EP02 sound-effects credits", "",
        "All effects used in this preview are listed as CC0 1.0 in the upstream manifest.",
        "They are mixed into the preview and are not offered as standalone downloads.",
        "Source pack: https://github.com/Barty-Bart/motion-graphics",
        "License reference: https://creativecommons.org/publicdomain/zero/1.0/", "",
        "| Time | Cue | Source | Licence |",
        "|---:|---|---|---|"
    ]
    for item in credits:
        lines.append(
            f"| {item['time']:.2f}s | {item['cue']} | "
            f"[{item['attribution']}]({item['source']}) | {item['license']} |"
        )
    credits_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"Placed {len(credits)} recorded CC0 sound cues over {total:.1f}s.")
    print(f"Generated {OUT.stat().st_size} bytes of sound design.")
    print(f"Credits: {credits_path}")

if __name__ == "__main__":
    main()
