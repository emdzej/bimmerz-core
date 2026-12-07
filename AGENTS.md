# Agent guidelines for bimmerz-core

The bimmerz UI kit (`packages/theme`, `packages/ui`), its gallery (`apps/gallery`), the design rules
(`packages/ui/DESIGN.md`) and the design skill (`skills/bimmerz-ui-design`). Plus the older shared runtime packages
(logger, ignore, rpc-*), kept as they are.

## Rules

- **UI changes start here.** A component two apps need lives in `packages/ui/src`: export it from `index.ts`, show it
  in `apps/gallery/src/Gallery.svelte` (both themes must look right), list it in DESIGN.md's component table.
- **Tokens, not colours.** Components use the preset's tokens (`bg-surface`, `text-muted`, `border-divider`,
  `accent` …). Status colours are rose / amber / emerald at low alpha. No app-specific accent: apps set `--accent`.
- `packages/ui` ships `.svelte` source (no build step); `packages/theme` is built with `tsc`.
- **One version for every package**, the root's. To bump, change the root and every `packages/*` and `apps/*`
  package.json; `pnpm check:versions` fails if any disagree (CI and the publish workflow run it). A minor bump before
  1.0 is where behaviour changes land. Publishing happens on a GitHub release (the owner's action).
- **Never run `git tag`.** Tagging and releasing are the owner's.
- **Licence:** AGPL-3.0-only plus a commercial licence (dual). Every package ships `LICENSE` + `NOTICE.md` and
  `"license": "AGPL-3.0-only"`. Never add terms that restrict use.
- **No BMW data** of any kind: no `.prg`/`.dat`/`.ipo`, firmware, logos or trademarks. The blueprint drawings are
  our own outlines.
- Every README and about screen carries the author credit ("Designed and built in Poland by Michał Jaskólski",
  linked to https://emdzej.pl).

## Commands

`pnpm install && pnpm build && pnpm test` (turbo). The gallery: `pnpm --filter @emdzej/bimmerz-gallery dev`.
