# bimmerz-core

**The bimmerz UI kit, and the small shared packages of the bimmerz apps.** One look for PROBE, NavX Control,
MS43-EMU, xbusx and the next ones: theme tokens, Svelte components, the design rules, and a skill that teaches an
agent to follow them.

Every package is published to npm and they share **one version**, released together.

## Packages

| Package | Purpose |
|---|---|
| [`@emdzej/bimmerz-theme`](packages/theme) | Tailwind preset + `tokens.css`: the light/dark semantic tokens (`bg-surface`, `text-muted`, `border-divider` …), the accent (`--accent`), the M palette, fonts, shadows. |
| [`@emdzej/bimmerz-ui`](packages/ui) | The Svelte 5 kit, source-only: `AppHeader`, `Button`, `IconButton`, `Segmented`, `Field`/`Input`/`Select`/`Textarea`/`Checkbox`, `FileDrop`, `Card`, `Notice`, `Badge`, `Popover`/`MenuItem`, `Dialog`, `ThemeToggle` + `initTheme`, `Icon`, `Credit`; the chassis drawings (`Blueprints`, `TileWatermark`, `blueprintFor`) from `@emdzej/bimmerz-ui/blueprints`, a separate entry so apps that don't show them don't ship 3 MB of images. The rules: [DESIGN.md](packages/ui/DESIGN.md). |
| [`@emdzej/bimmerz-logger`](packages/logger), [`-ignore`](packages/ignore), [`-rpc-core`](packages/rpc-core), [`-rpc-uart`](packages/rpc-uart), [`-rpc-can`](packages/rpc-can) | The older shared runtime, kept for the apps that use it. PROBE carries its own newer forks (`@emdzej/probe-*`). |

`apps/gallery` shows every component in both themes and any accent: `pnpm --filter @emdzej/bimmerz-gallery dev`
(http://localhost:5195). It is the reference the apps are checked against.

## Use it in an app

```sh
pnpm add @emdzej/bimmerz-theme @emdzej/bimmerz-ui @fontsource-variable/inter @fontsource-variable/jetbrains-mono
```

```ts
// tailwind.config.ts
import preset from "@emdzej/bimmerz-theme";
export default {
  presets: [preset],
  content: ["./index.html", "./src/**/*.{ts,svelte}", "./node_modules/@emdzej/bimmerz-ui/src/**/*.{ts,svelte}"],
};
```

```css
/* src/app.css */
@import "@emdzej/bimmerz-theme/tokens.css";
@tailwind base;
@tailwind components;
@tailwind utilities;
```

```ts
// src/main.ts
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./app.css";
import { initTheme } from "@emdzej/bimmerz-ui";
initTheme("myapp.theme"); // before mount: the first paint has the right theme
```

```ts
// vite.config.ts: the kit is Svelte source, esbuild pre-bundling can't compile it
optimizeDeps: { exclude: ["@emdzej/bimmerz-ui"] },
```

An app's own accent is two CSS variables, no Tailwind config: `:root { --accent: 6 182 212; --accent-muted: 14 116 144; }`.

**Why source-only:** Svelte 5's compiled output depends on the consumer's compiler version and rune settings.
Shipping `.svelte` source lets each app compile it with its own Svelte, keeps tree-shaking and HMR.

## The design skill

[`skills/bimmerz-ui-design`](skills/bimmerz-ui-design/SKILL.md) is a Claude Code skill: it points an agent at
DESIGN.md and the gallery and tells it how to build and check bimmerz screens. Install it for every project:

```sh
ln -s "$PWD/skills/bimmerz-ui-design" ~/.claude/skills/bimmerz-ui-design
```

## Develop

```sh
pnpm install && pnpm build && pnpm test
pnpm check:versions          # every package on the root's version
```

## Licence

bimmerz-core is dual-licensed:

- **[GNU AGPL-3.0](LICENSE)**, free. Use, change and share it, commercially too, as long as anyone who gets a modified
  version, or uses it over a network, can get its full source under the AGPL. Keep the attribution in
  [NOTICE.md](NOTICE.md).
- **A commercial licence** for closed-source products and services: see [COMMERCIAL.md](COMMERCIAL.md).

Contributions are accepted under [CONTRIBUTING.md](CONTRIBUTING.md). Versions up to 0.3.0 were published under
PolyForm Noncommercial 1.0.0 and stay so.

Not affiliated with BMW AG. No BMW data, logos or trademarks are included.

---

**Designed and built in Poland by [Michał Jaskólski](https://emdzej.pl)**
