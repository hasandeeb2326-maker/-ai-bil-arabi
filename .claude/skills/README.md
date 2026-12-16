# Claude Code video skills

Installed in the project-local Claude Code skill directory: `.claude/skills/`.

| Skill | Purpose |
|---|---|
| `brand-intake` | Establish a reusable visual identity and motion guide |
| `motion-brief-writer` | Turn an idea into a timed animation brief |
| `reference-to-motion` | Analyze a reference's pacing, transitions and visual language |
| `vox-explainer` | Create documentary-style educational explainers |
| `motion-effects` | Build reusable motion graphics and animated transitions |
| `reel-export` | Export clean vertical 9:16 social video |
| `animated-chart` | Animate data while preserving exact values |
| `unslop` | Audit and refine the studio UI to remove generic AI-looking design patterns, while preserving useful behavior |
| `sound-effects` | Recorded CC0 SFX, event timing, licence notes and measured audio mix |
| `motion-broll` | Build word-synced motion B-roll from narration |
| `explainer-engaging` | Continuous-shot visual storytelling |
| `explainer-high-energy` | Beat-led kinetic titles and transitions |
| `title-sequence-3d` | Create cinematic title/opening sequences |

Source: [Motion Graphics Skill Pack](https://github.com/charlie947/motion-graphics-skills) by Charlie Hills. The original MIT license is included in this folder.

The `motion-effects` skill includes its required `references/effects.md` recipes.

These skills are now committed to this repository. To use them on a computer, clone or pull the repository, open its root folder in Claude Code, and start a fresh session. Project-local skill files are not installed into a computer merely by being on GitHub.


## AI بالعربي orchestration

- `ai-arabi-episode` — coordinates research, script, motion, narration, captions, viewer resources, rendering and QA for a full episode.

## Official HyperFrames core skills

Install on the computer running Claude Code with the repository's installer. The official core set is `hyperframes`, `hyperframes-cli`, and `media-use`.

See [the setup guide](../../docs/CLAUDE-CODE-SETUP.md) and [video-production guide](../../video-production/README.md).

Skills are instructions for the coding agent, not a video renderer by themselves. HyperFrames and local dependencies must be installed and checked on the computer. Do not use paid APIs, cloud rendering, or publishing without explicit approval.


## Professional production skills

See [PROFESSIONAL-VIDEO-SKILLS.md](PROFESSIONAL-VIDEO-SKILLS.md). The added Qiyas CC skill pack provides advanced sound design, reference breakdown, motion directing/rendering, Reels editing, music supervision, retention checks and render QA. Its source MIT licence is included as `THIRD-PARTY-LICENSE-QIYAS-AI-SKILLS.txt`.


## Craft and quality gates

- Project-local UI skill: [`unslop`](unslop/SKILL.md), adapted with attribution to Damir Sokolovsky's CC BY 4.0 project.
- Video craft companion: [AI بالعربي Human Craft](../../.agents/skills/ai-arabi-human-craft/SKILL.md) for natural scripts, purposeful visuals, narration, sound, editing and final QA. This is a separate project skill, not the upstream Unslop UI skill.
