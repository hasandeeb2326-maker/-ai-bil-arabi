# AI بالعربي — Video Factory Architecture

Last reviewed: 2026-12-16

## Goal

Create original 45–90 second Arabic AI explainers in the visual language of the user's supplied reference: voice-led storytelling, custom 2D motion graphics, kinetic Arabic typography, meaningful transitions, readable subtitles, sound design, and a branded end card. Build a private backlog of 10–20 finished episodes before publishing.

## Selected stack and division of labour

| Layer | Selected tool | Responsibility |
|---|---|---|
| Episode orchestration | `.claude/skills/ai-arabi-episode` | Runs the channel's full production checklist |
| Explainer structure | `iart-ai/explainer-video-skills` (optional installed skill) | Story spine, script-first planning, analogy, pacing and scene purpose |
| Motion direction | `systembuiltbyaj/motion-director` (optional installed skill) | Layout, kinetic typography, transition continuity, visual flavor, local sound cues |
| Render engine | HyperFrames + GSAP | Actual scene authoring, preview, frame-accurate local render |
| Edit / audio / captions / export | FFmpeg + selected Agent Video Editing Skills | Finishing, ducking, loudness, captions, platform export |
| Arabic speech timing | faster-whisper | Local word timestamps; script remains the source of truth |
| Quality gate | Project QA + `video-qa` | Decode, metadata, frames, audio, subtitle and URL checks |

**One renderer only:** HyperFrames stays the main engine. Motion Director is a design system and helper library that hands off to HyperFrames; it is not a competing renderer. Remotion is not installed as part of this setup. Use it only after a specific scene need is established.

## Selected GitHub sources

1. Explainer Video Skills — https://github.com/iart-ai/explainer-video-skills  
   MIT/open-source skills collection (check the current repository licence before redistribution). Use the explainer-video, diagram-animation and whiteboard-animation guidance selectively. The story and motion must remain original and adapted for Arabic RTL.
2. Motion Director — https://github.com/systembuiltbyaj/motion-director  
   MIT. HyperFrames-specific motion direction, eight layouts, typography and transition system, local music/SFX tools, media prep and setup doctor. Adapt layouts to 9:16 and the AI بالعربي visual identity; never use sample assets as real brand assets.
3. Agent Video Editing Skills — https://github.com/iamaanahmad/agents-video-editing-skills  
   MIT. FFmpeg, audio mixing, captions, vertical shorts, platform export and QA playbooks. It contains additional routes such as Remotion and MoviePy; do not follow those routes for this project unless explicitly approved.
4. Official HyperFrames — https://github.com/heygen-com/hyperframes  
   Apache-2.0. Primary renderer and official agent skills.
5. Official Remotion skills — https://github.com/remotion-dev/skills  
   Optional reference only; not part of the default install.
6. explainroo — https://github.com/vincentsch/explainroo  
   Promising separate local explainer tool, but its README's built-in Kokoro voice list does not include Arabic. Keep it as a future test only with user-recorded Arabic narration; do not replace the existing HyperFrames project.

## Install (on the user's Windows PC)

From the repository root, run:

```powershell
./scripts/install-video-skills.ps1
```

The script checks prerequisites, previews the Agent Video Editing Skills installer, asks before applying it, adds the explainer skill pack, and clones Motion Director into the project-local Claude skills folder. It does not run a video render, use paid APIs, upload assets, or publish content. It needs internet, Git, Node.js 22.19+, and the user's approval at the install prompt.

If the PC is not ready, no setup has happened. Installing these instructions in GitHub does not install tools on a separate computer.

## Production rules

- Read the existing AI بالعربي project skills first. They outrank generic skill defaults for channel voice, branding, Arabic captions, source checking and privacy.
- Use a single visual metaphor per episode; make the scene illustrate the exact narration beat.
- Use real assets only when supplied, owned, licensed, or explicitly permitted. Mark any illustrative UI or mock data as a concept.
- Use the actual channel logo file. Never redraw or replace it with a generated logo.
- Keep the reference's craft, not its exact frames, wording, characters, or proprietary assets. Make an original video.
- Arabic voice: use a user-provided recording for a genuine Palestinian accent. Do not claim neutral TTS is Palestinian.
- Captioning: Arabic RTL, proofread every word, keep within safe areas and sync to speech. If the script is known, use it as the text source and Whisper only for timing.
- Sound: voice stays clear above music; use subtle, purposeful UI and transition SFX. Check asset licences.
- Render locally. No paid credits, paid API, cloud render, subscription, or social publishing.
- Preserve sources. Write previews and final files to a new episode output folder; never overwrite raw media.
- Do not mark an episode complete until the MP4 is decoded, inspected visually, listened to, and passed technical QA.

## Episode pipeline

1. Research facts and record source links.
2. Write a 45–75 second Arabic script with a 3-second hook and one learning objective.
3. Storyboard 6–10 distinct scenes with timestamps and transitions.
4. Choose one visual metaphor and one motion layout/flavor.
5. Build HyperFrames scenes and animate typography/diagrams to narration.
6. Record narration; derive word timestamps and proofread RTL captions.
7. Mix licensed/original music and SFX under the voice.
8. Preview; inspect opening, middle, CTA, and end card.
9. Render locally; run ffprobe, full decode, black/freeze/silence checks, loudness check, caption review and link verification.
10. Archive MP4 + source + narration + SRT + asset/licence notes + QA report as PRIVATE / READY FOR REVIEW.
