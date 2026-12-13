# PokéCaravan

An unofficial, free, non-commercial Pokémon fan game for the browser: a roguelite where your caravan is a grid, Pokémon are shapes you fit into it, and fights resolve on their own while the caravan crosses a continent.

Status: early prototype. Today it draws a 5×5 board with one piece.

- Design docs: [PokéCaravan design docs](https://claude.ai/artifact/YZWrpi7AQKEZr623N8NFni)
- Credits, licenses and AI use: [CREDITS.md](CREDITS.md)
- Current goal: [ROADMAP.md](ROADMAP.md)

## Run

Needs [pnpm](https://pnpm.io/installation) 12. pnpm downloads the pinned Node.js version itself.

```sh
pnpm install
pnpm dev        # game at http://localhost:5173
pnpm check      # lint, format, type checks, tests of changed code
pnpm test       # every test
```

## Layout

| Path                       | What                                                                                                        |
| -------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `packages/core`            | Game rules in plain TypeScript: seeded RNG, content pack loader. No DOM, no dependencies, no Pokémon names. |
| `packages/content-pokemon` | Content pack: Pokémon species data. Swappable for a pack of original monsters.                              |
| `apps/game`                | The browser game: Phaser draws the board, Svelte draws the UI on top.                                       |
