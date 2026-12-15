---
name: ai-arabi-video-production
description: Produce Arabic educational short-form videos for AI بالعربي using HyperFrames, motion graphics, local transcription, FFmpeg and properly licensed media.
---

# AI بالعربي — Video Production

Use this skill for every episode, explainer, animation, subtitle pass or video export for the AI بالعربي channel.

## Approved production stack

- **Primary motion engine: HyperFrames** — HTML, CSS and GSAP, rendered locally to MP4. Use portrait 1080×1920 and 24 or 30 fps as the episode brief requires.
- **Official HyperFrames agent skills:** install/use the core set from `heygen-com/hyperframes`: `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, and `media-use`. Read `/hyperframes` first. The user's project setup guide is `video-production/README.md`.
- **Transcription and captions: faster-whisper** — local multilingual speech recognition. Default to Arabic (`language="ar"`), word timestamps, then manually proofread dialect, names, punctuation and RTL line breaks.
- **Finishing and quality control: FFmpeg + ffprobe** — mix narration/music/SFX, encode MP4, inspect streams, duration, resolution, frame rate and audio.
- **Optional source helper: yt-dlp** — only for media the user owns, public-domain material, or material they have permission/licensing to reuse. Never assume a YouTube URL grants reuse rights.
- **Secondary option: Remotion** — use only when a React-based composition is specifically beneficial or requested. Check its current licence before use; do not make it the default.

## Non-negotiable user preferences

- No paid credits, paid API calls, subscription-only generation or cloud rendering unless the user explicitly approves that specific cost.
- Prefer local/offline production and free tools. Do not sign the user into services or enable telemetry on their behalf.
- Write narration in clear Palestinian/Levantine colloquial Arabic when requested. Never describe a voice as Palestinian unless the actual performance/accent supports that claim; otherwise disclose the closest available accent.
- Make original visuals for each concept. Avoid generic repeated stock scenes.
- Keep Arabic typography legible, right-to-left, correctly shaped, and safely inside vertical-video title-safe margins.
- Do not publish, schedule, upload to social platforms or connect a publishing account unless the user explicitly authorizes the particular post.

## Production loop

1. Research claims that may be current or technical; distinguish verified facts from examples and avoid fabricated statistics.
2. Write a 45–90 second original script with a strong opening, one clear explanation, a practical takeaway and a useful audience CTA.
3. Prepare the promised comment resource/link before asking viewers to comment for it. The link must be tested and must lead to the exact resource promised.
4. Create a storyboard of 6–10 distinct scenes. Each scene must communicate one idea with a relevant visual metaphor or real, licensed visual.
5. Prepare narration. Prefer user-recorded voice when the requested regional accent is unavailable for free. Do not spend paid voice credits.
6. Run faster-whisper on the final narration, create SRT captions with word timing, then manually correct every Arabic caption.
7. Build the scenes in HyperFrames. Search the HyperFrames registry before hand-building a named effect, transition, title or caption style.
8. Add low-level original/licensed music and restrained SFX. Keep narration intelligible.
9. Run `npx hyperframes check --json`, preview and inspect snapshots from the opening, middle, CTA and ending. Fix all errors and visual issues before rendering.
10. Render locally. Use FFmpeg/ffprobe to verify MP4 decodes fully, portrait resolution, target fps, duration, audio stream and loudness. Listen to the result and inspect the subtitles.
11. Save MP4, SRT, source project and a short QA note in the season library. Do not publish.

## Copyright and sourcing

Use original material, user-owned footage, public-domain assets, or assets whose licence permits the intended use. Keep an asset/source and licence note. Do not remove watermarks or download/reuse third-party videos without permission.