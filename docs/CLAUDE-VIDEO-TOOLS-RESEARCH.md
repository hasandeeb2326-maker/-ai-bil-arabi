# Claude Code — Professional Video Tools Research

Last reviewed: 2026-12-16

This note records GitHub projects reviewed for the **AI بالعربي** production workflow. It is a selection guide, not a claim that anything has been installed on the user's computer.

## Decision for this project

Keep **HyperFrames + FFmpeg + faster-whisper** as the production core. The existing project already has a HyperFrames engine, channel-specific research/script/storyboard/audio/QA skills, motion-design skills, and an episode orchestrator. Installing a second full video engine now would add complexity without solving a confirmed gap.

Use the options below selectively. Prefer local rendering and free/open-source components. Never enable paid APIs, cloud rendering, paid credits, or publishing without explicit approval.

## Best GitHub finds

### 1. Agent Video Editing Skills — strongest complementary workflow pack

Repository: https://github.com/iamaanahmad/agents-video-editing-skills  
License: MIT (per repository README)  
What it adds: FFmpeg editing, vertical-short workflow, caption/subtitle handling, audio mixing, voiceover guidance, thumbnail workflow, platform exports, and video QA. It supports Claude Code and several other coding agents.

Install instructions from its README (run only on the user's computer, inside the target project):
```bash
npx agents-video-editing-skills --agent claude --rules --dry-run
npx agents-video-editing-skills --agent claude --rules
```
The README says Node.js 18.3+ is enough for the installer; some skills additionally require FFmpeg/ffprobe, Python packages, Whisper, or Node for Remotion. Check each skill's requirements before use.

**Recommendation:** useful as a source of extra finishing/QA workflows, but do not install the whole pack blindly: it includes a Remotion route and overlaps with the current HyperFrames and project-specific skills. If adopted later, select only missing skills such as FFmpeg finishing, audio mixing, caption QA, and platform export.

### 2. Video Creator Skills — strongest motion-direction/reference-analysis option

Repository: https://github.com/jdjf39/video-creator-skills  
License: README lists MIT for the project skills; bundled packs have their own license/notice files.  
What it adds: reference-video analysis, scene/contact-sheet review, reel editing, cinematic motion direction, and anti-generic motion-design guidance. The README lists HyperFrames and GSAP as underlying tools.

Requirements mentioned by the README: FFmpeg, uv, Node 22+, and optional transcription tools such as whisper-cpp. Its install script installs multiple skill packs.

**Recommendation:** inspect selected skills before installing. It is most useful when we need to study a reference edit or create a distinctive motion direction. Do not run its all-in-one installer until its file writes and bundled licences have been reviewed.

### 3. Official Remotion Agent Skills — optional React video route

Repository: https://github.com/remotion-dev/skills  
Install:
```bash
npx skills add remotion-dev/skills
```
Includes best-practices, create, markup, studio preview, render, captions, maps, elements, docs and upgrade skills.

**Recommendation:** install only if a future episode genuinely needs React-based scenes or Remotion components. The current project explicitly uses HyperFrames as its default engine, so Remotion is not a replacement or a required dependency.

### 4. HyperFrames — keep as the main renderer

Repository: https://github.com/heygen-com/hyperframes  
License: Apache-2.0; current README requires Node.js 22.19+.  
It renders HTML/CSS/JavaScript and seekable animations into MP4 and provides agent skills for Claude Code. The project already documents its installer and local checks.

**Cost note:** the repository README also describes a hosted Studio plan with a one-time credit allowance and paid tiers. That is separate from the open-source local framework. For this channel, stay with the local CLI and do not spend hosted credits.

### 5. Awesome Video Toolkit — discovery index, not an installer

Repository: https://github.com/romanticamaj/awesome-video-toolkit  
License: CC0-1.0 for the directory data.  
A task-indexed directory covering editing, captions, audio, motion graphics, rendering, analysis and agent workflows. Useful for future discovery; review each linked tool's own licence and requirements.

## Recommended production stack

| Production job | Use |
|---|---|
| Script, research, storyboard | Existing AI بالعربي project skills |
| Motion scenes and animation | HyperFrames + GSAP |
| Editing, encoding, audio mix, metadata | FFmpeg / ffprobe |
| Arabic transcription draft | faster-whisper locally; manually proofread |
| Voice | User-provided recording for a genuine Palestinian accent; no paid voice API |
| Reference breakdown | Selected Video Creator Skills workflow, after licence/dependency review |
| Final QA | Existing AI بالعربي QA skill + full decode + frame/audio/caption inspection |

## Safe setup checklist

Before any installation on the user's PC:
1. Confirm Node.js, FFmpeg/ffprobe and Python versions.
2. Preview installer changes where a dry-run is available.
3. Read the exact skill files and bundled licence/NOTICE files.
4. Avoid installing overlapping render engines unless there is a concrete episode need.
5. Keep original files untouched and render to a separate output folder.
6. Run local technical QA and inspect the result before calling it finished.

No tool installation, MP4 render, social upload, schedule, or publishing action is performed by this research note. The user wants a private backlog of 10–20 checked videos before publishing.
