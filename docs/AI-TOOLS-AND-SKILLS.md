# AI بالعربي — AI Tools & Skills Stack

This is the curated, free-first production stack for the channel. It is a guide, not a claim that every dependency is installed on the user's device.

## Core workflow
1. Research: verify technical claims with primary sources and date-sensitive references.
2. Script: write a 45–90 second Arabic explainer with hook, one learning objective, examples, recap and a useful CTA.
3. Storyboard: 6–10 original scenes, each with a visual purpose and timing.
4. Motion: HyperFrames (HTML/CSS/GSAP) as the default local renderer.
5. Voice and captions: user-recorded voice when a Palestinian accent is required; faster-whisper locally for draft transcription; manually proofread Arabic RTL captions.
6. Finishing: FFmpeg/ffprobe for mix, export and technical validation.
7. QA: inspect beginning, middle, CTA and end; listen to the full narration; verify captions, links, duration and decode.
8. Archive: save MP4, project source, SRT, resource link, source/licence notes and QA report.

## Craft and anti-generic quality skills
- [Unslop UI skill](../.claude/skills/unslop/SKILL.md) — product-specific interface craft, spacing, color, typography, layout, details and motion. Adapted with attribution to Damir Sokolovsky's CC BY 4.0 project: https://github.com/heydamir/unslop.
- [AI بالعربي Human Craft](../.agents/skills/ai-arabi-human-craft/SKILL.md) — separate project checklist for natural Arabic scripts, purposeful visuals, narration, sound design, editing and final video QA. The upstream Unslop project is UI-focused; it is not a video generator or voice engine.

## Recommended open-source tools
| Need | Tool | Official source | Notes |
|---|---|---|---|
| Motion graphics | HyperFrames | https://github.com/heygen-com/hyperframes | Primary; local HTML/CSS/GSAP workflow |
| Video finishing | FFmpeg | https://ffmpeg.org/ | Local encode, audio mix and inspection |
| Arabic speech transcription | faster-whisper | https://github.com/SYSTRAN/faster-whisper | Local model; hardware and model download required |
| Timeline editor | Kdenlive | https://kdenlive.org/ | Optional manual editing |
| Screen recording | OBS Studio | https://obsproject.com/ | Optional original screen demos |
| Audio editing | Audacity | https://www.audacityteam.org/ | Optional cleanup and level adjustment |
| 2D/3D animation | Blender | https://www.blender.org/ | Optional; steeper learning curve |
| Node-based local media workflows | ComfyUI | https://github.com/comfyanonymous/ComfyUI | Optional; local models can require substantial hardware |
| Video download helper | yt-dlp | https://github.com/yt-dlp/yt-dlp | Only download media the channel owns or is licensed to reuse |

## Agent skills and references
- Official Anthropic skills: https://github.com/anthropics/skills
- HyperFrames project and its current skill installer: https://github.com/heygen-com/hyperframes
- Motion skills collection: https://github.com/iart-ai/awesome-motion-skills
- Agent video skills index: https://github.com/clonn/awesome-agent-video-skills
- Claude video analysis skill: https://github.com/bradautomates/claude-video
- Claude Code Playbooks video analysis page: https://www.claudecodehq.com/playbooks/claude-video

Use these as discovery sources. Review each skill's files, licence, install scripts and required secrets before installing. Do not blindly install a whole collection.

## Installation guidance
From the repository's `video-production/` directory, review the current HyperFrames documentation before running:
```bash
npx hyperframes skills update
``
This is an optional setup action on a computer with Node.js and internet access. It has not been run on the user's Android device by this documentation commit.

For local transcription, follow the faster-whisper project instructions and choose a model that fits available RAM/storage. Model weights may need a one-time download.

## Cost and privacy rules
- Default to local tools and free/open-source software.
- No paid API, paid credits, subscriptions, cloud rendering or purchases without explicit approval.
- Never place API keys, passwords, cookies or private account data in GitHub.
- Do not upload user audio/video to third-party services without explicit permission.
- A free software licence does not mean every model, hosted API or generated asset is free.
- Verify commercial-use terms for every model and media asset.

## Publishing policy
No upload, scheduling, auto-commenting or publishing. Prepare drafts and resource links only. Publishing requires the user's explicit approval for the exact video and platform.

## Professional Claude Code video tools research

- [`CLAUDE-VIDEO-TOOLS-RESEARCH.md`](CLAUDE-VIDEO-TOOLS-RESEARCH.md): reviewed GitHub shortlist and trade-offs.
- [`VIDEO-FACTORY-ARCHITECTURE.md`](VIDEO-FACTORY-ARCHITECTURE.md): selected production architecture and each tool's responsibility.
- Windows setup: run `./scripts/install-video-skills.ps1` from the repository root on the PC. This installs optional skills only after prerequisites and a confirmation prompt. It does not render or publish.

Keep HyperFrames as the single default engine. The explainer and motion-direction skills guide storytelling/design; the editing pack supplies FFmpeg finishing and QA playbooks. Do not follow overlapping Remotion/MoviePy routes for this project.
