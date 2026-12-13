# Roadmap

Goal: walking skeleton. `pnpm dev` opens a page where a Phaser canvas draws a 5×5 grid with one piece and a Svelte overlay shows its name. Data flows content pack → core → game. Every push is checked on GitHub and deployed to a preview URL.

- [ ] 1. Workspace root: pnpm workspaces, strict TypeScript base config, Biome, pinned Node. Done: `pnpm install` and `pnpm lint` run clean.
- [ ] 2. `packages/core`: no dependencies, no DOM types. Seeded RNG, content pack types and loader. Vitest + fast-check. Done: same seed gives same sequence; a test pack of made-up species loads.
- [ ] 3. `packages/content-pokemon`: two species, data only, no sprites. Done: loads through the same loader as the test pack.
- [ ] 4. `apps/game`: Vite + Svelte 5 + Phaser 4. One store fed by core. Canvas draws grid and piece by code; overlay shows the piece's name. Done: `pnpm dev` shows it.
- [ ] 5. `pnpm check`: Biome, typecheck, tests of changed code, under 1 minute. README: what, how to run, layout. Done: one command passes.
- [ ] 6. GitHub: public repo; Actions runs lint, typecheck and tests on push. Manual: create repo, add remote, push. Done: green check on GitHub.
- [ ] 7. Deploy: Cloudflare Workers static assets via Workers Builds, preview URL per branch. Manual: dedicated Cloudflare account, connect repo. Done: skeleton live on workers.dev.
