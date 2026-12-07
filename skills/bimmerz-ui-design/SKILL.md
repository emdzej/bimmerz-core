---
name: bimmerz-ui-design
description: Design and build UI for the bimmerz apps (PROBE, NavX Control, MS43-EMU, xbusx, any new bimmerz tool) so they stay in sync. Use before creating or changing a screen, component, dialog, header, form, notice, empty state or error message in a bimmerz app, when moving an app onto the bimmerz UI kit (@emdzej/bimmerz-ui, @emdzej/bimmerz-theme), or when reviewing bimmerz UI for consistency.
---

# Bimmerz UI design

The bimmerz apps share one look and one kit: `@emdzej/bimmerz-theme` (Tailwind preset + `tokens.css`) and
`@emdzej/bimmerz-ui` (Svelte 5 components, source-only), both from the bimmerz-core repo.

## First, read the rules

Read `DESIGN.md` from the kit before designing anything. Find it at, in order:
1. `node_modules/@emdzej/bimmerz-ui/DESIGN.md` in the app you're working on;
2. `~/Projects/my/bimmerz/bimmerz-core/packages/ui/DESIGN.md`.

It has the principles, the app frame, the tokens, type and spacing, the component map and the don'ts. Follow it; when
it and an app disagree, the app is what's out of date.

## Then, work like this

1. **Look at the gallery**, the reference for every component in both themes:
   `pnpm --filter @emdzej/bimmerz-gallery dev` in bimmerz-core (port 5195). Check `packages/ui/src/index.ts` for the
   real exports and props: never invent a component or a prop.
2. **Use the kit first.** Buttons, fields, notices, cards, menus, dialogs, file drops, the header, the theme toggle,
   and icons come from `@emdzej/bimmerz-ui`; the chassis drawings from `@emdzej/bimmerz-ui/blueprints` (import that entry only where a drawing is shown: it carries about 3 MB of images). Colours, shadows and fonts come from the preset's tokens
   (`bg-surface`, `text-muted`, `border-divider`, `accent` …), never raw `gray-*`/`slate-*`/hex.
3. **Missing piece?** If two apps need it, add it to the kit (bimmerz-core `packages/ui/src`, export it from
   `index.ts`, show it in `apps/gallery/src/Gallery.svelte`, mention it in DESIGN.md's component table), then use
   it. If only one app needs it, build it in the app, from kit parts and tokens.
4. **Words.** Plain English for car owners: what happened, then what to do. One primary action per view. Writes to
   a car are `danger` buttons behind a `Dialog` that says exactly what changes.
5. **Check it.** Run the app and look at the screen in light *and* dark (the theme button cycles light, dark,
   auto), with the keyboard (Tab shows focus rings), and with no cable or data attached (it must still explain
   itself). Screenshot when you can.

## Wiring an app onto the kit

```ts
// tailwind.config.ts
import preset from "@emdzej/bimmerz-theme";
export default {
  presets: [preset],
  content: ["./index.html", "./src/**/*.{ts,svelte}", "./node_modules/@emdzej/bimmerz-ui/src/**/*.{ts,svelte}"],
};
```

```css
/* app.css */
@import "@emdzej/bimmerz-theme/tokens.css";
@tailwind base;
@tailwind components;
@tailwind utilities;
```

```ts
// main.ts: fonts bundled, theme applied before the first paint
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import { initTheme } from "@emdzej/bimmerz-ui";
initTheme("<app>.theme");
```

In `vite.config.ts`, add `@emdzej/bimmerz-ui` to `optimizeDeps.exclude` (it's Svelte source). For a per-app accent,
set `--accent` / `--accent-muted` (space-separated RGB) in `app.css`; don't add an `accent` colour to Tailwind.

## Every app keeps

- `AppHeader` with the name, version, GitHub source link, places as `Segmented` links, and the actions on the right:
  status, data, then icon buttons (settings, theme, Support last).
- The author credit (`Credit`): "Designed and built in Poland by Michał Jaskólski", linked to https://emdzej.pl.
- No BMW data, logos or trademarks.
