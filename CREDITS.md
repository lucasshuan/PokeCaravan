# Credits

PokéCaravan is an unofficial, free, non-commercial fan game. No ads, no purchases, no donations. It is not affiliated with or endorsed by Nintendo, Game Freak, Creatures or The Pokémon Company.

Pokémon and all related names, characters and designs © Nintendo / Creatures / Game Freak / The Pokémon Company. The game will be taken down if the rights holders ask.

PokéCaravan is made by one developer, in the open: the full source and its history are public. Parts of the code, design docs, art and music are made with AI assistance, then reviewed and edited by the developer. Every AI tool used is listed below, with what it was used for.

## Rules

- Everything not made by hand is listed here before it ships: assets, AI tools, libraries.
- Each row says what it is, where it came from, who made it, and its license or terms.
- Keep each source's own credit file (for example a SpriteCollab `credits.txt`) next to its assets.
- Prefer sources that publish per-artist credits and allow non-commercial use.
- Unknown author or terms → do not use.
- Generated art or music: one row per piece or set, naming the tool. Generated Pokémon stay © their owners.
- Commits made with AI assistance carry a `Co-Authored-By` line naming the model.
- Artists who find their work here uncredited can ask for credit or removal.

## AI

| Tool                    | Used for                           | Terms                                              |
| ----------------------- | ---------------------------------- | -------------------------------------------------- |
| Claude Code (Anthropic) | Code, design docs, commit messages | [Anthropic terms](https://www.anthropic.com/legal) |

## Assets

| Asset                      | Source                                             | Author                                                                          | License / terms                                                       |
| -------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Pokémon box and item icons | [PokéSprite](https://github.com/msikma/pokesprite) | Sprites: Nintendo / Creatures / Game Freak. Collection: msikma and contributors | Sprite images © Nintendo / Creatures / Game Freak. Code and data: MIT |

## Libraries

| Library                                                         | Used for                                      | License           |
| --------------------------------------------------------------- | --------------------------------------------- | ----------------- |
| [Node.js](https://nodejs.org)                                   | Runtime for tools, tests and builds           | MIT               |
| [pnpm](https://pnpm.io)                                         | Package manager, workspaces, Node version pin | MIT               |
| [Biome](https://biomejs.dev)                                    | Lint and format                               | MIT or Apache-2.0 |
| [TypeScript](https://www.typescriptlang.org)                    | Language and type checks                      | Apache-2.0        |
| [Vitest](https://vitest.dev)                                    | Tests                                         | MIT               |
| [fast-check](https://fast-check.dev)                            | Property-based tests                          | MIT               |
| [Vite](https://vite.dev)                                        | Dev server and build                          | MIT               |
| [Svelte](https://svelte.dev)                                    | UI overlay                                    | MIT               |
| [svelte-check](https://github.com/sveltejs/language-tools)      | Type checks for Svelte files                  | MIT               |
| [Phaser](https://phaser.io)                                     | Board rendering                               | MIT               |
| [Wrangler](https://developers.cloudflare.com/workers/wrangler/) | Deploy to Cloudflare Workers                  | MIT or Apache-2.0 |
