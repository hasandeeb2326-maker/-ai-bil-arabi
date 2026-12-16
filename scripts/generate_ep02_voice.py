#!/usr/bin/env python3
"""Generate Arabic narration: optional Palestinian Shihab voice, otherwise free Edge TTS Lebanese fallback.

The Shihab API is only called when an owner explicitly adds SHIHAB_API_KEY as a
repository secret. No automatic top-up is configured. Without a key, the script
uses the no-key Edge TTS fallback and labels its Lebanese dialect accurately.
"""
from pathlib import Path
import json
import os
import re
import subprocess
import sys
import urllib.request

ROOT = Path(__file__).resolve().parents[1] / "video-production" / "episodes" / "EP02"
SCRIPT = ROOT / "SCRIPT.md"
AUDIO = ROOT / "audio"
AUDIO.mkdir(parents=True, exist_ok=True)
text = SCRIPT.read_text(encoding="utf-8")
text = text.split("## النص", 1)[1].split("## ملاحظات الأداء", 1)[0]
lines = []
for line in text.splitlines():
    line = line.strip()
    if not line or line.startswith("**["):
        continue
    line = re.sub(r"\*\*(.*?)\*\*", r"\1", line)
    line = re.sub(r"\s+", " ", line)
    if line:
        lines.append(line)
narration = " ".join(lines)
if len(narration) < 300:
    raise SystemExit("Narration extraction looks incomplete; refusing to synthesize.")

out = AUDIO / "voiceover.mp3"
subs = AUDIO / "voiceover.srt"
shihab_key = os.environ.get("SHIHAB_API_KEY", "").strip()

if shihab_key:
    payload = json.dumps({
        "text": narration,
        "voice": "ps-female",
        "dialect": "ps",
        "format": "mp3",
    }).encode("utf-8")
    request = urllib.request.Request(
        "https://api.shihab.co.uk/v1/speak",
        data=payload,
        headers={
            "Authorization": f"Bearer {shihab_key}",
            "Content-Type": "application/json",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=90) as response:
            audio = response.read()
            if response.status != 200 or len(audio) < 10000:
                raise RuntimeError("Palestinian TTS provider returned an invalid audio file.")
            out.write_bytes(audio)
        print("Generated Palestinian Arabic narration with the optional Shihab voice.")
    except Exception as exc:
        raise SystemExit(f"Palestinian TTS request failed; no fallback was silently substituted: {exc}")
else:
    cmd = [
        sys.executable, "-m", "edge_tts",
        "--voice", "ar-LB-LaylaNeural",
        "--rate=+10%",
        "--text", narration,
        "--write-media", str(out),
        "--write-subtitles", str(subs),
    ]
    subprocess.run(cmd, check=True)
    print("Generated Lebanese Arabic fallback narration with Edge TTS.")

if not out.exists() or out.stat().st_size < 10000:
    raise SystemExit("TTS did not produce a valid audio file.")
probe = subprocess.run(
    ["ffprobe", "-v", "error", "-show_entries", "format=duration",
     "-of", "default=noprint_wrappers=1:nokey=1", str(out)],
    check=True, capture_output=True, text=True,
)
duration = float(probe.stdout.strip())
print(f"Generated narration duration: {duration:.2f}s")
if duration > 66.0:
    factor = duration / 65.0
    if factor > 1.08:
        raise SystemExit("Narration is too long. Shorten the script instead of speeding up the voice unnaturally.")
    temp = AUDIO / "voiceover-fitted.mp3"
    subprocess.run(["ffmpeg", "-y", "-i", str(out), "-filter:a", f"atempo={factor:.5f}", str(temp)], check=True)
    temp.replace(out)
    print(f"Applied a minimal timing adjustment to fit the 65s scene plan (factor {factor:.3f}).")
