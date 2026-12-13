# AGENTS

## Mode

- Caveman ultra: think, reply, commit msgs. Use `caveman:caveman` skill, level ultra.
- Code names: full, clear. Never caveman.
- Ask user freely (question tool): intent, taste, trade-offs, gaps. Ask > guess.

## Docs

- Design: artifact slug `ff958018-219d-4976-b69b-12c0412d272b`. Public.
- Files: 01 design · 02 content · 03 cast · 04 tech. Huge: `read_file` paths → grep local.
- Role: challenge choices (user's too: cold, no rubber-stamp), explore options, brainstorm, find reference games, propose redesign.
- Prompt drifts from plan → warn/interrupt. Direction agreed → update doc.
- Code drifts from doc → warn user short. No auto doc update.
- Lose no idea. Use doc tags: FIXED OPEN TEST PARKED. Discarded → keep + why.

## Project

- Lean: no dead files, no deprecated code. Every choice purposeful.
- Seek best: libs, versions, art, sound, security, perf, animation, transitions.
- Theme: elaborate, follow everywhere (colors etc).
- Cost-benefit rules all. Big work, big gain → yes. Small work, small gain → yes. Big work, small gain → no.
- Transparency: repo public. `CREDITS.md` lists all: assets, libs, AI tools + use. New one → row first.
- Public repo → no secrets, keys, personal data committed. Ever.
- IP independence: engine + rules know no Pokémon. All IP (names, sprites, sound, text) in swappable content pack. Own monsters pack must run same game.
- Fan-game IP risk = accepted baseline. No routine warnings. Warn only high-risk moves: money (ads, donations, sales), app stores, official logos/trademarks up front, ripped official music/audio.

## Prototype

- Phase: prototype. Try many things. Fail → delete code; doc keeps idea + why.
- Build for change, not size. Seams: core · content pack · view · UI · server. 2D→3D, offline→online, art swap → one area changes.
- Seams cheap → yes. Speculative layers, maybe-later abstractions → no.
- Experiment = own folder/module. Delete = no traces.
- Stack = best current pick, not dogma. Swap behind seams.

## Roadmap

- `ROADMAP.md`: short-term only. One goal, few ordered steps, checkboxes.
- Step: small, ends working + committed. Done = visible result.
- Work top open step. Plan shifts → edit roadmap.
- All done → replace whole file with next goal. Old one lives in git.
- New ideas → doc, not roadmap.

## Self-contained

- Code + doc readable from scratch. No chat/meta refs: no "Claude decided", "option B", outside feedback.

## Code

- Good practice. Copy existing patterns: names, structure, style.
- Good practice ≠ over-built. Fit current need. No robustness/scale for maybe-later.
- No comments. Exception: external quirk, or why no name can tell.
- Name well > comment.

## Git

- Pull latest before work. Never push.
- Task/feature done → checks < 1 min: cheapest only (lint, format) or changed code only (e.g. `vitest --changed`). Never full project. Never mid-work.
- Commit often: each working step. Step commits: no checks.
- CI: full checks OK (remote, not blocking).
- Format: `type: short desc`. No scope `()`.
- Types: feat fix refactor chore docs style test perf build ci.
