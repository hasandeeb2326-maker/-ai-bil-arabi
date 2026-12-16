---
name: ai-arabi-arabic-audio
description: Prepare Arabic narration, locally transcribe speech and proofread right-to-left captions for AI بالعربي videos.
---

# AI بالعربي — Arabic Audio & Captions

## Voice
- Prefer the user's own recorded voice when a specific Palestinian accent is required and a suitable free synthetic voice is unavailable.
- Do not clone another person's voice or imitate a real person without clear permission.
- Never label neutral Arabic TTS as Palestinian.
- Keep narration clear and natural; avoid music masking speech.

## Local transcription
- Use faster-whisper locally when the device can handle it.
- Start with an Arabic-capable model that fits available memory and storage.
- Generate word/segment timestamps and export SRT or the format required by the video engine.
- Model weights may require a one-time download; this is not the same as a paid API.

## Arabic caption QA
Manually check every caption for:
- spelling, hamza, taa marbuta and punctuation;
- dialect words and proper names;
- Arabic RTL shaping and mixed Latin/Arabic terms;
- line breaks, safe margins and reading speed;
- timestamp alignment with the actual spoken words.

## Audio finishing
- Keep narration intelligible and consistent.
- Use music and sound effects sparingly and only with appropriate rights.
- Avoid clipping, harsh peaks and abrupt cuts.
- Listen to the complete final export, not only a short preview.

## Privacy
Do not send voice recordings to cloud transcription or voice services without explicit user approval.
