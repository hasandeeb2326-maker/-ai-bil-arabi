# Claude Code & Agent Skills Setup — AI بالعربي

This guide connects the repository's custom AI بالعربي skills with Claude Code and the official HyperFrames skills.

## 1. What is already in this repository?

Project-local custom skills live under:
`.agents/skills/`

Current AI بالعربي skills:
- `ai-arabi-video-production`
- `ai-arabi-research`
- `ai-arabi-script-storyboard`
- `ai-arabi-motion-design`
- `ai-arabi-arabic-audio`
- `ai-arabi-video-qa`
- `ai-arabi-comment-resource`

These are repository files. Their presence in GitHub does not automatically install them into Claude Code or another agent.

## 2. Claude Code skill discovery

Claude Code supports filesystem-based skills. Its documented project skill directory is:
`.claude/skills/<skill-name>/SKILL.md`

Its personal skill directory is:
`~/.claude/skills/<skill-name>/SKILL.md`

Official documentation:
https://code.claude.com/docs/en/skills

To make the repository skills discoverable by Claude Code, copy or link each skill directory from `.agents/skills/` into `.claude/skills/` in the local checkout, preserving each `SKILL.md` and any supporting files. Do this on the user's own computer or a trusted development environment. Do not claim this has happened merely because the GitHub files exist.

## 3. Install official HyperFrames core skills

From the video project directory, run:

```bash
npx hyperframes skills update
```

This refreshes the core HyperFrames skills and any optional HyperFrames skills already installed in its managed store. It does not install every optional skill.

To check what is installed:

```bash
npx hyperframes skills check
```

To install the complete published HyperFrames skill set interactively:

```bash
npx hyperframes skills
```

To add one optional skill by name:

```bash
npx skills add heygen-com/hyperframes --skill <skill-name>
```

Official guide:
https://github.com/heygen-com/hyperframes/blob/main/docs/guides/skills.mdx

After installation, start a fresh Claude Code session in the project and invoke `/hyperframes` for video tasks.

## 4. Recommended agent task sequence

Use the following sequence for each episode:
1. `/ai-arabi-research` — verify facts and source links.
2. `/ai-arabi-script-storyboard` — script, scene timings and useful CTA.
3. `/ai-arabi-motion-design` and `/hyperframes` — build the composition.
4. `/ai-arabi-arabic-audio` — narration, transcription and caption proofreading.
5. `/ai-arabi-comment-resource` — prepare and test the promised viewer resource.
6. `/ai-arabi-video-qa` — inspect the rendered MP4 and approve it for the private library.

The agent should read the actual skill file before following it. If a skill is not visible to the agent, check its configured skill directory and start a fresh session.

## 5. Cost, privacy and publishing

- Local rendering is the default.
- Do not call paid APIs, buy credits, start subscriptions or use cloud rendering without explicit approval.
- Do not place secrets, passwords, access tokens or API keys in the repository.
- Do not upload private voice recordings to a cloud service without explicit approval.
- No publishing, scheduling, auto-commenting or account actions. A video marked APPROVED FOR LIBRARY is archived for later review, not published.

## 6. Compatibility note

Agent products may use different skill discovery directories and support different frontmatter or metadata. Keep the canonical source in `.agents/skills/`, and create the agent-specific copies or links only when that agent's documented discovery convention requires them. Verify skill discovery inside the actual agent rather than assuming every agent scans the same directory.
