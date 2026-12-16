---
name: ai-arabi-human-craft
description: Anti-generic quality direction for AI بالعربي scripts, storyboards, visuals, narration, sound design and video editing. Use during every episode before rendering.
---

# AI بالعربي — Human Craft / Anti-Slop video pass

This is a project-specific companion skill inspired by the craft principles of Unslop by Damir Sokolovsky (https://github.com/heydamir/unslop, CC BY 4.0). It is not the upstream Unslop skill and does not claim to remove AI provenance or guarantee that content was human-written. The upstream skill focuses on UI design; this companion applies a separate quality checklist to video production.

## Creative direction

Before production, define:
- Audience and one learning outcome.
- A specific editorial character (for example: curious, clear, lightly playful).
- The visual world that fits the subject.
- One memorable visual moment and one signature recurring detail.
- What should be left quiet so the main idea stays clear.

## Script and narration

- Start with a concrete hook, not a generic "In today's video".
- Explain one idea at a time using accurate examples and natural spoken Arabic.
- Remove filler, repeated claims, fake excitement, generic transitions and empty calls to action.
- Vary sentence length for speech; write for the ear, not as an essay.
- Preserve factual accuracy and cite/check claims. Never invent numbers, quotes, sources or product capabilities.
- Do not claim a voice has a Palestinian or other regional accent unless that is verified. Prefer the user's own recording when that accent is required and the speaker has agreed.
- Synthetic narration must be identified honestly as synthetic; never imitate a real person's voice without permission.

## Visuals and motion

- Every shot must clarify, prove or emotionally support the spoken point.
- Prefer custom visual metaphors and specific examples over generic stock footage, floating glass cards, random particles or unrelated futuristic imagery.
- Keep one visual focal point per scene. Use empty space intentionally for Arabic captions.
- Use consistent typography, safe margins, RTL layout and caption timing.
- Animate to explain relationships, sequence and emphasis; avoid motion that exists only to look busy.
- Use original, user-provided or properly licensed assets. Record the source and licence; do not imply generated visuals are real documentary footage.

## Sound and edit

- Narration remains intelligible above music and effects.
- Use sound effects only when they reinforce a visible event; avoid repetitive whooshes and impact sounds.
- Edit on meaning and speech rhythm, not arbitrary transitions every second.
- Remove dead air without making the pace exhausting. Leave pauses for important ideas.
- Check that music and effects are licensed for the intended use; keep a source/licence note.
- Do not fabricate audience reactions, comments, engagement or testimonials.

## Final review gate

Before marking a video READY FOR REVIEW:
1. Watch the complete export from start to finish.
2. Listen to the complete narration and mix.
3. Check the opening hook, middle explanation, final takeaway and CTA.
4. Proofread Arabic captions, RTL direction, timing and safe zones.
5. Verify every factual claim, URL, resource link and asset licence.
6. Inspect representative frames for visual consistency and compression defects.
7. Run ffprobe and a full FFmpeg decode; confirm resolution, frame rate, duration and audio stream.
8. Compare the result against the creative direction. Remove anything generic that does not serve the story.
9. Save the MP4, source project, captions, source/licence notes and QA report.

Never call a render successful or publish-ready until the output exists and these checks have actually passed. Keep all videos private drafts unless the user explicitly approves publishing.
