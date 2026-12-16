# Claude Code — Professional Video Tools Research

Last reviewed: 2026-12-16

This is a curated review for the **AI بالعربي** channel. The aim is to make original Arabic explainers with strong storytelling, 2D motion graphics, voice-led scenes, captions, sound design and reliable local exports.

## Final selection

Use a layered toolchain, not several competing video engines:

1. **HyperFrames + GSAP** — only default renderer.
2. **Explainer Video Skills** — storytelling, scene structure, diagrams and whiteboard concepts.
3. **Motion Director** — visual direction, kinetic typography, transitions, layout and local sound helpers.
4. **Agent Video Editing Skills** — FFmpeg finishing, audio mix, subtitles, vertical export and QA.
5. **AI بالعربي project skills** — research accuracy, Arabic/Palestinian voice handling, RTL caption proofreading, channel branding, resource-link checks and private backlog rules.

The generic tools guide the work. The channel-specific instructions always take priority.

## Reviewed GitHub repositories

### 1. Explainer Video Skills
- Repository: https://github.com/iart-ai/explainer-video-skills
- Install: `npx skills add iart-ai/explainer-video-skills`
- Includes: explainer-video, repo-launch-video, wrapped-video, diagram-animation, whiteboard-animation and isometric-animation.
- Best use: plan a strong single idea, script before scenes, use one analogy, pace the narration and build animated diagrams.
- Caution: use its storytelling and design guidance selectively; HyperFrames remains our renderer. Verify the current repository licence before redistributing files.

### 2. Motion Director
- Repository: https://github.com/systembuiltbyaj/motion-director
- Licence: MIT (verified from repository LICENSE).
- Install method in README: clone into Claude Code skills, then use its doctor script.
- Includes: eight motion layouts, kinetic type rules, continuous transitions, flavor tokens, local music/SFX helpers, voice helper, media prep and a setup doctor.
- Best use: professional visual direction and sound design with HyperFrames.
- Caution: adapt to 9:16 and the actual AI بالعربي logo/brand. Sample demo media is not a real channel asset. The README supports local/free defaults; optional paid voice providers must not be enabled.

### 3. Agent Video Editing Skills
- Repository: https://github.com/iamaanahmad/agents-video-editing-skills
- Licence: MIT (verified from repository README).
- Install: `npx agents-video-editing-skills --agent claude --rules`
- Includes: video planning, FFmpeg, captions, voiceover, audio mixing, vertical shorts, export, thumbnails, screen recordings, Remotion and video QA.
- Best use: local FFmpeg finishing, sound balance, subtitle workflows, vertical exports and final technical checks.
- Caution: the pack includes Remotion and MoviePy routes. Do not switch away from HyperFrames by default; use only the skills that solve a specific finishing task.

### 4. Official HyperFrames
- Repository: https://github.com/heygen-com/hyperframes
- Licence: Apache-2.0; README currently requires Node.js 22.19+.
- Best use: HTML/CSS/GSAP scenes and local MP4 rendering. This is already the project engine.
- Cost boundary: use local CLI only. Do not use hosted credits, paid plans or cloud rendering.

### 5. Official Remotion Agent Skills
- Repository: https://github.com/remotion-dev/skills
- Install: `npx skills add remotion-dev/skills`
- Includes create, markup, studio, render, captions, maps, elements, docs and more.
- Decision: optional reference only. Do not install by default because the project already uses HyperFrames.

### 6. Video Creator Skills
- Repository: https://github.com/jdjf39/video-creator-skills
- Includes reference-video analysis, reel editing, cinematic motion design and HyperFrames/GSAP integration.
- Decision: not included in the first install to avoid duplicating Motion Director and the editing pack. Revisit only if we need its specific reference-analysis or raw-footage editing workflow.

### 7. explainroo
- Repository: https://github.com/vincentsch/explainroo
- Local explainer generator with narration timing, animated drawings, sound and QA.
- Decision: do not make it the default. The README's built-in Kokoro language list does not include Arabic. It could be tested later with user-recorded Arabic narration, but it is a separate renderer and would add another toolchain.

### 8. OpenChatCut
- Repository: https://github.com/0xsline/OpenChatCut
- Agent-native local editor with a real editable timeline and MCP integration.
- Decision: interesting for manual timeline editing, but it is a separate desktop app with a broader dependency footprint. Not needed for the current first pass.

## Why this combination matches the channel

- The explainer skill provides a clear story arc and discourages generic slide-like videos.
- Motion Director contributes a reusable design language: kinetic typography, visual continuity, layouts and sound cues.
- HyperFrames provides one consistent frame-accurate renderer.
- Agent Video Editing Skills adds repeatable FFmpeg, audio, captions and QA procedures.
- The project skills preserve Arabic accuracy, channel branding, actual logo use, voice honesty and the user's no-publish-until-backlog preference.

## Setup in this repository

Run from the Windows PC, at the repository root:

```powershell
./scripts/install-video-skills.ps1
```

The script checks Node/Git and reports missing FFmpeg/ffprobe, installs the explainer skills, clones the MIT Motion Director skill into the project, previews the editing-skill installer, and asks before installing that pack.

The setup script has been committed to GitHub but has **not** been run on the user's PC. A GitHub commit is not proof that local dependencies or skills are installed.

## Production safety and quality

- No paid APIs, voice credits, paid subscriptions, cloud rendering or purchases.
- No public upload, scheduling or auto-commenting.
- Use the supplied reference as a craft/style guide, not as a source to copy exact scenes, wording, characters, music or assets.
- Use original, owned, public-domain or properly licensed assets only.
- A genuine Palestinian accent requires a real suitable performance/recording; do not relabel neutral TTS.
- Arabic captions must be manually proofread and checked for RTL shaping, timing and safe zones.
- Render locally; inspect the full MP4, frames, sound, metadata, captions and all promised URLs.
- Archive only as private draft until the user explicitly approves publishing after preparing the 10–20-video backlog.
