---
name: ai-arabi-video-qa
description: Perform technical, visual, audio, Arabic-caption and link quality checks on AI بالعربي video exports.
---

# AI بالعربي — Video Quality Assurance

A video is not complete merely because a render command returned success.

## Required checks
1. Confirm the MP4 exists and has a plausible file size.
2. Use ffprobe to verify duration, dimensions, frame rate, video codec and audio stream.
3. Decode the entire file with FFmpeg and confirm no decode errors.
4. Inspect frames from the opening, middle, every major transition, CTA and final card.
5. Check that the logo is correct and not distorted.
6. Check Arabic text shaping, RTL order, spelling, line breaks and safe margins.
7. Listen to the entire video for narration clarity, volume changes, clipping, missing words and abrupt endings.
8. Confirm music/SFX do not mask narration and all media licences are recorded.
9. Confirm the CTA resource URL opens and contains exactly what the video promises.
10. Confirm there is no accidental account information, private data, watermark or unsupported claim.

## Output
Create a QA report with:
- PASS / FAIL for each check;
- exact issues and timestamps;
- file metadata;
- tested CTA URL and date;
- remaining caveats;
- final status: APPROVED FOR LIBRARY or NEEDS FIXES.

## Release rule
APPROVED FOR LIBRARY means archived for later. It does not mean published. Never upload or publish without the user's explicit approval.
