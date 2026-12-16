---
name: ai-arabi-episode
description: Produce a complete AI بالعربي educational short video from a topic or approved script, including research, Arabic narration, high-end 2D motion, timed sound design and automated MP4 quality checks. Use when asked to make, produce, render or finish an episode.
---

# AI بالعربي - episode production orchestrator

Use this skill for end-to-end episode production. Read the repository root `CLAUDE.md`, `video-production/README.md`, the current episode's `SCRIPT.md`, `STORYBOARD.md` and `SOURCES.md`, and the relevant specialist skills below.

## Non-negotiable rules
- Free-first. Never buy credits, subscribe, call paid generation APIs or start a paid render.
- For this project, the free cloud-code render is the GitHub Actions workflow `.github/workflows/render-ep02.yml`. It renders authored HTML/GSAP animation, it is not a free generative-video API.
- Never publish, schedule, auto-comment or upload a finished episode to social accounts. Keep previews private to the project backlog until the owner explicitly authorizes publishing.
- Never claim a video is complete until an MP4 was rendered, decoded, inspected and verified.
- Do not invent facts, statistics, sources, product features, voice accents or resource URLs.
- Use only original, public-domain, user-owned or properly licensed media. Record the source and licence.
- Use the real channel logo from the project, not a redraw.
- The current no-key Edge TTS fallback uses a Lebanese Arabic voice, not Palestinian. Do not mislabel it. A genuine Palestinian accent requires a recording by a willing Palestinian speaker or a voice explicitly verified as such. Never speed up narration unnaturally to force a fixed timeline; revise scene timing or shorten the script.
- Do not place passwords, API keys or other secrets in the repository, a video, the browser or a log.

## Specialist skills

Use the right specialist instead of trying to do every craft from scratch:
- `.claude/skills/motion-story-director/SKILL.md` for the story spine, timed scenes, shot intention and camera moves.
- `.claude/skills/motion-reverse-engineer/SKILL.md` to inspect an authorised reference video, measure pacing, cuts, colour, typography and transitions. Recreate its general editing language, not copyrighted frames, logos or protected artwork.
- `.claude/skills/motion-render-pro/SKILL.md` plus the existing `vox-explainer`, `motion-effects` and HyperFrames skills for polished animation, easing, motion blur, kinetic type, parallax and controlled movement. HyperFrames remains the default renderer for this repository.
- `.claude/skills/motion-sound-design/SKILL.md` for sound cue timing, generated original UI SFX, voice/music balance and loudness. For the current cloud workflow, use its `scripts/sfx.py` through `scripts/generate_ep02_sfx.py`.
- `.claude/skills/reels-edit-director/SKILL.md` for pacing, hook, captions, safe zones, edit decisions and short-form rhythm.
- `.claude/skills/reels-music-picker/SKILL.md` for music mood, beat placement, licensing and mix decisions. Never use a track just because a file is downloadable; verify its current licence and use.
- `.claude/skills/retention-oracle/SKILL.md` to inspect the rendered video for slow openings, dead stretches, text overload, platform UI collisions, silence and loudness.
- `.claude/skills/autonomous-director/SKILL.md` for a written quality gate and render-check-fix loop.
- Also read the project rules under `.agents/skills/ai-arabi-*/SKILL.md` and the original `.claude/skills/ai-arabi-episode/SKILL.md` when continuing an existing project.

## Episode workflow

1. **Brief and research:** identify the topic, audience, one learning goal and CTA. If the topic is clear, use sensible defaults. Verify factual claims against reliable primary sources.
2. **Script:** write conversational Arabic that sounds natural when spoken. Keep the first 1-3 seconds compelling. Do not overstuff on-screen text.
3. **Reference analysis:** when a reference video is provided, use motion-reverse-engineer and reference-to-motion to write a measured style spec: pacing, duration, composition, transitions, type, palette and sound. Do not copy another creator's complete expression.
4. **Storyboard and animation:** plan 6-10 scenes. Use purposeful 2D shapes, UI metaphors, kinetic typography, stagger, spring/overshoot, masks and parallax. Every movement must clarify the idea. Avoid fake 3D, random stock footage, noisy transition presets and arbitrary camera shake.
5. **Narration and captions:** use the free configured voice only as a labelled fallback. Keep speech comfortably above sound effects. Proofread Arabic RTL captions and their timing.
6. **Sound:** create a cue list aligned to actual animation events. Use the local motion-sound-design helper to generate original SFX and mix them subtly below speech. Music is optional and must have a verified licence. Never let music or SFX mask speech.
7. **Render:** from the current episode folder, install its packages, generate narration and SFX, run `npm run check`, then render 1080x1920 at 30fps with HyperFrames. For GitHub-based cloud work, update the workflow and let Actions execute the code-only render. Do not invoke Kling, paid TTS, paid media generators or paid render services.
8. **QA:** run ffprobe, fully decode with FFmpeg, inspect frames at each scene transition, verify the audio streams and duration, and run the retention/quality checks when dependencies permit. If a check fails, fix its cause and rerender.
9. **Delivery:** provide the real preview link only after verifying the release asset. Mark it as a draft. Do not publish to social accounts.

## Default creative identity
- 9:16, 1080x1920, 30 fps, 45-75 seconds.
- Premium flat 2D explainer, dark navy, cyan/teal and warm gold.
- Bold readable Arabic display type, short captions in safe margins.
- Strong opening hook, visual metaphor, clear comparison or example, helpful conclusion and one restrained CTA.
- Smooth motivated transitions, controlled overshoot, subtle parallax and movement with purpose.
- Sound design is event-synced and restrained. Voice remains the lead.

## Delivery labels
Use exactly one honest status:
- `SCRIPT READY`
- `PROJECT BUILT - NOT RENDERED`
- `RENDERED - QA PENDING`
- `QA PASSED - PRIVATE LIBRARY`

Include a video URL only if the released MP4 has been verified. State every remaining limitation plainly.
