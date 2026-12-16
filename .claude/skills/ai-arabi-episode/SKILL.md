---
name: ai-arabi-episode
description: Produce a complete AI بالعربي educational video episode from a topic or approved script. Orchestrates research, Arabic scripting, motion design, HyperFrames, narration, captions, resource links and final MP4 quality checks. Use when asked to make, produce, render or finish an episode.
---

# AI بالعربي — episode production orchestrator

Use this skill for end-to-end episode production. Read the repository root `CLAUDE.md`, `video-production/README.md`, and the relevant project skills under `.agents/skills/` before starting.

## Non-negotiable rules
- Free-first and local-first. Never buy credits, subscribe, call paid generation APIs, or start cloud rendering.
- Never publish, schedule, auto-comment, or upload a finished episode to social accounts. Archive privately for the requested 10–20-video backlog.
- Never claim a video is complete until an MP4 was rendered, decoded, inspected and verified.
- Do not invent facts, statistics, sources, product features, voice accents, or resource URLs.
- Use only licensed, public-domain, original, or user-provided media with permission. Record source and license.
- Use the real channel logo asset from the project when available; do not redraw it from memory.
- If the user asks for a Palestinian accent, use a user-provided recording or an approved verified voice. Do not label a neutral TTS voice Palestinian.

## Workflow

Before a full episode, read `docs/VIDEO-FACTORY-ARCHITECTURE.md` for the selected stack and install notes. The optional skills are installed on the user's PC only after they run `scripts/install-video-skills.ps1`; a GitHub commit does not mean the PC is configured.

### 1. Establish the episode brief
Identify topic, audience, learning outcome, target duration and CTA. If the user gave a clear topic, proceed with sensible defaults rather than asking a long questionnaire. Default to a 45–75 second vertical explainer.

### 2. Research and script
Read and follow:
- `.agents/skills/ai-arabi-research/SKILL.md`
- `.agents/skills/ai-arabi-script-storyboard/SKILL.md`

Use primary or authoritative sources for factual claims. Draft a strong first-3-second hook, clear colloquial Arabic explanation, one practical example, concise conclusion and useful CTA. Attach source links to factual claims.

### 3. Design and build
For an existing episode folder with its own `hyperframes.json` and `package.json` (currently EP02), run HyperFrames commands from that episode folder. Do not assume the root `video-production/index.html` is the active episode composition.
Read and follow:
- `.agents/skills/ai-arabi-motion-design/SKILL.md`
- `.claude/skills/vox-explainer/SKILL.md`
- `.claude/skills/motion-effects/SKILL.md`
- `.claude/skills/reel-export/SKILL.md`

Use `/hyperframes` for the actual HyperFrames authoring contract and `/hyperframes-cli` for CLI checks and rendering. Use `/media-use` for local/free media handling. If installed, also read `.claude/skills/explainer-video/SKILL.md` for story structure and `.claude/skills/motion-director/SKILL.md` for layout, typography, continuity and sound direction. These are guidance layers only: HyperFrames remains the renderer, and existing AI بالعربي brand/Arabic rules override generic defaults. If a core HyperFrames skill is unavailable, stop and report that it must be installed; do not improvise HyperFrames syntax.

Default output: 1080×1920, 9:16, 30 fps unless the episode brief or existing project requires another setting. Use 6–10 purposeful scenes, kinetic Arabic typography, clear visual metaphors, consistent channel palette, readable RTL captions, safe margins, purposeful transitions and restrained sound design.

### 4. Narration and captions
Read `.agents/skills/ai-arabi-arabic-audio/SKILL.md`. Keep voice intelligible above music. Use local TTS or user-provided narration; do not invoke paid voice generation. Transcribe and proofread Arabic captions manually, including hamza, punctuation, RTL order and timing.

### 5. Viewer resource
Read `.agents/skills/ai-arabi-comment-resource/SKILL.md`. If the CTA promises a link, create or identify a genuinely useful resource and verify that the URL opens before placing it in the video. If no verified resource exists, change the CTA rather than inventing a link.

### 6. Validate and render
Use the HyperFrames skill's documented workflow:
1. Run its project/dependency checks.
2. Run `npx hyperframes check --json` and resolve errors.
3. Generate snapshots and inspect every scene.
4. Preview the project; render locally only when requested/approved.
5. Confirm MP4 is non-empty, decode it fully, inspect ffprobe metadata, sample frames, audio and captions.
6. Read and follow `.agents/skills/ai-arabi-video-qa/SKILL.md`. If installed, also consult `.claude/skills/video-qa/SKILL.md` for additional technical detectors, `.claude/skills/audio-mixing/SKILL.md` for FFmpeg mix/loudness guidance, and `.claude/skills/captions-subtitles/SKILL.md` for subtitle formats. Use only their relevant FFmpeg/local workflows; do not switch to Remotion or MoviePy.

If local dependencies are missing, report the exact missing item and give the smallest safe setup step. Do not silently switch to paid cloud rendering.

## Delivery status labels
Use exactly one honest status:
- `SCRIPT READY`
- `PROJECT BUILT — NOT RENDERED`
- `RENDERED — QA PENDING`
- `QA PASSED — PRIVATE LIBRARY`

Include the actual file path only if it exists. State any remaining limitation plainly.
