#!/usr/bin/env python3
"""Generate original, frame-synced UI sound effects using the project skill.

No external SFX downloads, accounts, paid APIs or music files are required.
The generated sound effects are original procedural audio, not a music bed.
"""
from pathlib import Path
import json
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
AUDIO = ROOT / "video-production" / "episodes" / "EP02" / "audio"
SKILL_SCRIPT = ROOT / ".claude" / "skills" / "motion-sound-design" / "scripts" / "sfx.py"
CUES = AUDIO / "cues.json"
OUTPUT = AUDIO / "sfx.wav"
LIBRARY = AUDIO / "sfx_lib"

def run(args):
    subprocess.run([sys.executable, str(SKILL_SCRIPT), *map(str, args)], cwd=ROOT, check=True)

def main():
    if not SKILL_SCRIPT.is_file():
        raise SystemExit(f"Missing sound-design skill helper: {SKILL_SCRIPT}")
    if not CUES.is_file():
        raise SystemExit(f"Missing cue sheet: {CUES}")
    LIBRARY.mkdir(parents=True, exist_ok=True)
    run(["synth", LIBRARY])
    run(["mix", CUES, OUTPUT])
    if not OUTPUT.is_file() or OUTPUT.stat().st_size < 10000:
        raise SystemExit("Sound design render is empty or too small.")
    probe = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=noprint_wrappers=1:nokey=1", str(OUTPUT)],
        capture_output=True, text=True, check=True
    )
    duration = float(probe.stdout.strip())
    if abs(duration - 65.0) > 0.1:
        raise SystemExit(f"Sound design must be 65 seconds, got {duration:.2f}.")
    print(f"Generated 65s original SFX bed: {OUTPUT.stat().st_size} bytes.")
    print(f"Timed cues: {len(json.loads(CUES.read_text(encoding='utf-8'))['cues'])}.")
if __name__ == "__main__":
    main()
