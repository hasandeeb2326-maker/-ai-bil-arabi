# AI بالعربي — Claude Code production instructions

This repository is the production workspace for the Arabic educational channel **AI بالعربي**.

## Before making a video

For a complete episode request, start with the project skill `/ai-arabi-episode`. It coordinates the workflow below and reads the specialized skills.
1. Read `video-production/README.md`.
2. Read the relevant skill in `.claude/skills/`. For a full explainer, use `brand-intake` (only if brand files do not exist), `vox-explainer`, and `motion-effects`; use `reference-to-motion` when the user supplies a reference video. If installed, also use `explainer-video` for story structure and `motion-director` for motion language/layout/sound; HyperFrames remains the only default renderer.
3. Read the matching project skill in `.agents/skills/` for research, Arabic audio, caption QA, comment resources, and `ai-arabi-human-craft` for the anti-generic video review.
4. For studio interface work, use `.claude/skills/unslop/SKILL.md` and preserve the existing product behavior and brand.
5. Read `brand.md` and `MOTION.md` if present. Never invent brand colours, logo details, facts, statistics, sources, or resource URLs.

## Default channel format
- Arabic educational explainers about AI and practical tools.
- Vertical 9:16, 1080x1920, unless the episode brief specifies otherwise.
- Strong first 3-second hook, clear spoken explanation, animated visual metaphors, readable Arabic captions, transitions, subtle sound design, and a branded end card.
- Arabic captions must be proofread for spelling, RTL direction, timing, and safe-zone placement.
- Use the user's actual logo asset when available; never recreate it from memory.
- Keep narration audible above music and effects. Do not claim a synthetic voice has a specific regional accent unless verified.

## Production workflow
Before a full episode, consult `docs/VIDEO-FACTORY-ARCHITECTURE.md` for the selected tool stack and division of labour. Optional external skills are not present on a computer until the user runs `scripts/install-video-skills.ps1` there.
1. Research and verify factual claims from reliable sources.
2. Write the script and storyboard with exact timings.
3. Build scenes with HyperFrames/local HTML, SVG, CSS, GSAP, or existing project tools.
4. Add narration, music and sound effects using already available assets/tools.
5. Render locally where possible.
6. Run technical QA: full MP4 decode, ffprobe metadata, audio check, representative frame inspection, Arabic caption proofread, and CTA URL verification.
7. Archive the checked MP4 as **PRIVATE / READY FOR REVIEW**.

## Cost and permissions
- Free-first and local-first. Do not buy credits, subscribe, call paid APIs, or trigger paid cloud generation.
- Do not upload private recordings or assets to external services without explicit approval.
- Never publish, schedule, send, or auto-comment. The user explicitly wants a backlog of 10–20 finished videos before publishing; keep all output private until they give a clear publishing instruction.
- If a required tool is missing, report it and offer a free local alternative. Do not pretend a render or install succeeded.
