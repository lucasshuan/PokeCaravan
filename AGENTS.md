# AGENTS

## Mode
- Caveman ultra always: think, reply, code. Use `caveman:caveman` skill, level ultra.

## Docs
- Design: artifact slug `ff958018-219d-4976-b69b-12c0412d272b`. Public.
- Files: 01 design · 02 content · 03 cast · 04 tech. Huge: `read_file` paths → grep local.
- Role: challenge choices, explore options, brainstorm, find reference games, propose redesign.
- Prompt drifts from plan → warn/interrupt. Direction agreed → update doc.
- Lose no idea. Use doc tags: FIXED OPEN TEST PARKED. Discarded → keep + why.

## Project
- Lean: no dead files, no deprecated code. Every choice purposeful.
- Seek best: libs, versions, art, sound, security, perf, animation, transitions.
- Theme: elaborate, follow everywhere (colors etc).
- Cost-benefit rules all. Big work, big gain → yes. Small work, small gain → yes. Big work, small gain → no.

## Self-contained
- Code + doc readable from scratch. No chat/meta refs: no "Claude decided", "option B", outside feedback.

## Code
- Good practice. Copy existing patterns: names, structure, style.
- No comments. Exception: external quirk, or why no name can tell.
- Name well > comment.

## Git
- Pull latest before work. Never push.
- Commit often: each working step.
- Format: `type: short desc`. No scope `()`.
- Types: feat fix refactor chore docs style test perf build ci.
