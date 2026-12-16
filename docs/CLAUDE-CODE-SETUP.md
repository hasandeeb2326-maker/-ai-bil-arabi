# Claude Code Video Production Skills — AI بالعربي

This repository now includes project-local Claude Code skills for making motion-graphics explainers and preparing vertical videos.

## 1. Skills already added to this repository

Claude Code discovers project skills from `.claude/skills/<skill-name>/SKILL.md`.

The following eight third-party skills are committed in this repository:
- `brand-intake` — creates the visual brand and motion guide.
- `motion-brief-writer` — turns an idea into a precise animation brief.
- `reference-to-motion` — analyzes a reference video's pacing and transitions.
- `vox-explainer` — creates documentary-style educational explainers.
- `motion-effects` — creates reusable animated graphics and transitions.
- `reel-export` — prepares vertical 9:16 exports.
- `animated-chart` — animates data without changing supplied values.
- `title-sequence-3d` — creates cinematic opening sequences.

A ninth project-specific orchestration skill, `/ai-arabi-episode`, coordinates the complete Arabic episode workflow, from research and script through HyperFrames rendering and QA. Root `CLAUDE.md` provides the standing channel rules.

Their files are in `.claude/skills/`. The original Motion Graphics Skill Pack MIT license is included in the same folder. The `motion-effects` skill's reference recipes are included too.

The channel's own workflow skills remain in `.agents/skills/` as project documentation and reusable workflows. The root `CLAUDE.md` tells Claude how to combine both groups for AI بالعربي episodes.

## 2. Get the skills onto your computer

1. Open the repository: https://github.com/hasandeeb2326-maker/-ai-bil-arabi
2. On your computer, clone it or pull the latest changes.
3. Open the repository's root folder in Claude Code.
4. Start a fresh Claude Code session.

Because these are project-local skills, Claude Code can discover them when you open this repository. Committing them to GitHub does not install them on a computer that has not cloned or pulled the repository.

## 3. Install the official HyperFrames core skills

The recommended core set is three skills: `hyperframes`, `hyperframes-cli`, and `media-use`.

On Windows, from the repository root, run:

```powershell
./scripts/install-hyperframes-skills.ps1
```

On macOS/Linux:

```bash
bash scripts/install-hyperframes-skills.sh
```

When the interactive installer opens:
1. Select **Claude Code**.
2. Select **Core Skills**.

The scripts then run `npx hyperframes skills check` and `npx hyperframes doctor` to report skill and local dependency status. Close and reopen Claude Code in this repository after installation.

Manual installation alternative:

```bash
npx skills add heygen-com/hyperframes
npx hyperframes skills check
npx hyperframes doctor
```

Official guide: https://github.com/heygen-com/hyperframes/blob/main/docs/guides/skills.mdx

Optional HyperFrames skills can be added when a specific episode needs them, for example `style-sampling`, `reverse-any-video`, or `slideshow`. They are not required for the normal core workflow.

## 4. Suggested workflow for an AI بالعربي episode

1. `/brand-intake` once, if the project does not yet have approved `brand.md` and `MOTION.md`.
0. `/ai-arabi-episode` to coordinate the complete episode workflow.
2. `/ai-arabi-research` — verify facts and source links.
3. `/ai-arabi-script-storyboard` — write the Arabic script and timed scenes.
4. `/vox-explainer` plus `/motion-effects` — build the explainer and its motion graphics.
5. `/hyperframes` — validate and render the video.
6. `/ai-arabi-arabic-audio` — narration, transcription and Arabic caption proofreading.
7. `/reel-export` — prepare the final 9:16 version when needed.
8. `/ai-arabi-video-qa` — inspect the MP4, audio, captions and frames.
9. `/ai-arabi-comment-resource` — verify the useful link promised by the comment CTA.

Claude should read the relevant `SKILL.md` before following each workflow.

## 5. Free-first and private production rules

- Prefer local rendering and tools already installed.
- Do not buy credits, subscribe, or call paid APIs.
- Do not upload private recordings or assets to external services without explicit approval.
- Do not publish, schedule, auto-comment, or send anything.
- All completed videos stay private until the owner explicitly approves publishing.
- A video is not complete until its actual MP4 has been rendered and checked. A script or storyboard is not a finished video.
