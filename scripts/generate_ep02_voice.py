#!/usr/bin/env python3
"""Generate a draft Arabic narration with the free Edge TTS client.

This uses Microsoft's online Edge speech endpoint through the community
edge-tts package. It is not a guaranteed service/API and may change.
The selected voice is Jordanian Arabic, not a native Palestinian voice.
"""
from pathlib import Path
import re
import subprocess
import sys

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
cmd = [
    sys.executable, "-m", "edge_tts",
    "--voice", "ar-LB-LaylaNeural",
    "--rate=+10%",
    "--text", narration,
    "--write-media", str(out),
    "--write-subtitles", str(subs),
]
subprocess.run(cmd, check=True)
if not out.exists() or out.stat().st_size < 10000:
    raise SystemExit("TTS did not produce a valid audio file.")
probe = subprocess.run(
    ["ffprobe", "-v", "error", "-show_entries", "format=duration",
     "-of", "default=noprint_wrappers=1:nokey=1", str(out)],
    check=True, capture_output=True, text=True,
)
duration = float(probe.stdout.strip())
print(f"Generated Arabic Jordanian draft voice: {duration:.2f}s")
if duration > 66.0:
    factor = duration / 65.0
    if factor > 1.08:
        raise SystemExit("Narration is too long. Shorten the script instead of speeding up the voice unnaturally.")
    temp = AUDIO / "voiceover-fitted.mp3"
    subprocess.run(["ffmpeg", "-y", "-i", str(out), "-filter:a", f"atempo={factor:.5f}", str(temp)], check=True)
    temp.replace(out)
    print(f"Applied a minimal timing adjustment to fit the 65s scene plan (factor {factor:.3f}).")
