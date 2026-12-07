# Changelog

Notable changes, newest first.

Every package shares **one version** and is released together — see
[AGENTS.md](AGENTS.md#versioning). Entries are grouped by package inside each
release.

## 0.6.0 — unreleased

From NavX Control's port.

### `@emdzej/bimmerz-ui`

- **`SideNav`**: the floating section sidebar PROBE's Flash and NavX Control both carried — groups, the accent bar,
  collapsible to icons (kept under `storageKey`), disabled sections with a reason, an optional mono `detail` after
  a label. Icons are a kit name or an SVG path.
- **`Credit`** matches the apps' footers: the name is a plain underlined link in the surrounding colour (was a
  medium-weight muted link), and it renders inline (`<span>`, was `<p>`) so it can share a line with the licence.
- **`tinted()`**: `fade.inner` / `fade.outer` are clamped to 0–1; an `outer` above 1 used to throw
  `IndexSizeError`.

### `@emdzej/bimmerz-theme`

No changes; released at 0.6.0 with the rest.

## 0.5.0 — 2026-12-07

From porting NavX Control onto the kit.

### `@emdzej/bimmerz-ui`

- **Breaking: the chassis drawings moved to their own entry**, `@emdzej/bimmerz-ui/blueprints` (`Blueprints`,
  `TileWatermark`, `blueprintFor`, `blueprintUrl`, `BLUEPRINT_KEYS`). Importing anything from the main entry used to
  pull all 31 drawings (2.7 MB) into the build, even for an app that never shows one: a button-only build now has
  72 KB of assets instead of 2.7 MB. `tinted` stays in the main entry. Move those imports to the new path.
- `Notice`, `FileDrop`, `Card` and `Badge` pass other attributes (`data-testid`, `id`, `aria-*`) to their outer
  element.
- DESIGN.md: `Button` is `type="button"` by default, so a form's submit needs `type="submit"`.

### `@emdzej/bimmerz-theme`

No changes; released at 0.5.0 with the rest.

## 0.4.0 — 2026-12-07

**bimmerz-core becomes the bimmerz UI kit**, taken from PROBE 1.0's look, so every app can share it.

- **Licence: AGPL-3.0-only plus a commercial licence** (was PolyForm Noncommercial 1.0.0; 0.3.0 and earlier keep it).
- **`@emdzej/bimmerz-theme`**: PROBE's tokens (slightly cooler light theme, deeper dark), the accent as CSS variables
  (`--accent`, `--accent-muted`, blue by default; `bg-accent`, `ring-accent/20` work with no app config), the
  search-field magnifier and `.font-hex`.
- **`@emdzej/bimmerz-ui`**: the kit. New: `AppHeader`, `Button`, `IconButton`, `Segmented` (radios or links),
  `Field`, `Input`, `Select`, `Textarea`, `Checkbox`, `FileDrop`, `Card`, `Notice`, `Badge`, `Spinner`, `Popover`,
  `MenuItem`, `MenuSection`, `Dialog`, `ThemeToggle` with `initTheme`/`setTheme`/`cycleTheme`/`isDark`, `Icon`,
  `GithubIcon`, `Credit`, the chassis blueprints (`Blueprints`, `TileWatermark`, `blueprintFor`, `blueprintUrl`,
  `tinted`) and the class strings in `styles`. `DESIGN.md` has the rules; `svelte` and `@emdzej/bimmerz-theme` are
  peers.
- **`apps/gallery`**: every component on one page, both themes, any accent.
- **`skills/bimmerz-ui-design`**: a Claude Code skill for building bimmerz UI.
- **Removed** `@emdzej/bimmerz-vfs` (replaced by [csfs](https://github.com/emdzej/csfs)) and `@emdzej/bimmerz-cli`
  (replaced by PROBE's `probe data bundle` / `probe data manifest`). Their 0.3.0 releases stay on npm.

## 0.3.0 — 2026-09-25

**The first release with one version across every package.** Until now each
package was versioned on its own, and consumers had to work out which
combination was coherent: logger was at 0.1.2, ui at 0.2.0, vfs at 0.2.0, the
rest at 0.1.0. Everything is now 0.3.0 — the lowest version that is a valid
bump for all of them — and `pnpm check:versions` fails in CI and in the publish
workflow if any package drifts from the root.

**Consumers must widen their ranges.** A caret on a 0.x version admits patches
only, so an app on `^0.1.2` of logger will not pick up 0.3.0. Move every
`@emdzej/bimmerz-*` dependency to `^0.3.0` together.

Nothing between the last published versions and this one was ever released,
so every change below — from both working sessions — lands in 0.3.0.

### `@emdzej/bimmerz-rpc-core`

Connection lifecycle fixes. All of them lived in the gap between `ws.close()`
and its `close` event, which a real socket fills with a network round trip.

- **A superseded socket could break the live one.** `close()` then `connect()`
  opened a second socket while the first was still draining. When the first
  one finished, its `onclose` nulled the *new* socket, reported `closed` while
  it was open, rejected its pending requests and scheduled a reconnect on top of
  a working connection. The same happened when two callers raced `connect()`.
  Every socket handler now checks that its socket is still the current one, and
  concurrent `connect()` calls share one in-flight attempt.
- **`connect()` could hang for ever.** Calling `close()` mid-handshake moved the
  status to `closing`, so the `onerror` check for `connecting` never matched and
  nothing rejected. `onclose` now settles an attempt that never opened.
- **Requests on a replaced socket were stranded.** Once disowned, a draining
  socket's `onclose` no longer rejects anything, so they are failed with
  `RpcDisconnectedError` when the new connection takes over, instead of waiting
  out the 30 s timeout.
- **A stale unsubscribe could cut off later subscribers.** Calling an `on()`
  unsubscribe twice deleted whichever handler set was current for that method —
  including one created after the first call — so `can.rx` silently stopped.
- **A non-envelope frame threw inside `onmessage`.** `null`, `5` or `"x"` parse
  as JSON, and `"error" in` throws on a primitive; nothing caught it.

### `@emdzej/bimmerz-rpc-can` / `@emdzej/bimmerz-rpc-uart`

- **A failed first connect leaked a reconnect loop.** With `autoReconnect`,
  `connectCan`/`connectUart` rethrew the error but never closed the client, and
  the caller never received it — so an unplugged dongle meant a new WebSocket
  every `reconnectDelayMs`, for ever, with nothing able to stop it. The client
  is now closed before the error is rethrown.

### `@emdzej/bimmerz-cli` — fixes to `data manifest` and `bundle`

- **`bimmerz bundle` zipped its own output.** The zip was opened before the
  walk, and nothing excluded it, so `bimmerz bundle .` from inside an install
  produced a zip whose only entry was `bimmerz-bundle.zip`. A second run also
  bundled the first run's zip. The output is now skipped, compared as a real
  path relative to the input: on macOS `/tmp` and `/var` are symlinks into
  `/private`, so an input given one way and a cwd-relative output resolved the
  other would not match as plain strings.
- **One unreadable file aborted the whole bundle** and left a truncated zip —
  no central directory — at the output path, with the file already counted as
  kept. INPA holds files open on Windows, so `EBUSY`/`EACCES` is ordinary
  there. Such files are now skipped and reported (`unreadable (EACCES)`), and
  the zip is written to a hidden `.<name>.<pid>.partial` sibling that is
  renamed into place only once complete, and deleted on any failure.
- **`data manifest --archive` swallowed the directory argument.** It was
  declared variadic, so `--archive a.zip:/A /data` read `/data` as a second
  spec and failed with "missing required argument 'dir'". It now takes one
  value per flag; repeat it for more. Specs are parsed from the right, so a
  colon in the archive path — `C:\x.zip:/drawings` — no longer truncates it
  to `C`, and `:relative` is accepted alongside `:basename`.
- **`data manifest -o` is now `--output`**, matching `bundle`. It was
  `--out`; nothing depends on it, since it never shipped.
- **`bimmerz --version` reported a stale version.** It is read from `package.json` now.

### `@emdzej/bimmerz-theme`

- **The documented CSS order dropped every token.** The README, the
  `tokens.css` header and the preset's doc comment all showed
  `@import "@emdzej/bimmerz-theme/tokens.css"` *after* the `@tailwind`
  directives. CSS only honours an `@import` that precedes every other rule, so
  `postcss-import` drops it with a warning and `bg-base` and the rest render
  transparent. All three now put it first, and the README says why. No app was
  affected: inpax, ncsx, nfsx, dashx and ediabasx all import it first already —
  they had worked around the docs.
- **`require()` failed with `ERR_PACKAGE_PATH_NOT_EXPORTED`.** The `.` export
  had only `import` and `types` conditions, so a CommonJS
  `tailwind.config.cjs` could not load the preset at all. It now has `types`
  first (TypeScript takes the first condition it recognises, and after `import`
  it was never reached), `import`, and a `default`, plus top-level `main` and
  `types`. Verified against the published theme 0.1.0, which fails, and this, which
  resolves for ESM, `require()` and `./tokens.css`.
- The description said "zinc-based"; the palette is slate. The doc comment
  sent readers to `@emdzej/bimmerz-ui` for `applyTheme()`, which lives here.

### Packaging — every package

- **No published package declared or contained a licence.** The LICENSE sat
  only at the repo root, and npm packs a LICENSE from the package directory,
  not above it, so every tarball went out unlicensed — for a PolyForm
  Noncommercial project, the one term that matters most. Each package now has
  `"license": "PolyForm-Noncommercial-1.0.0"` (a valid SPDX identifier) and its
  own copy of LICENSE. None of the tarballs already on npm has one; it arrives
  with 0.3.0.
- **`logger` shipped its test suite.** `src/**/*` included `logger.test.ts`, so
  `dist/logger.test.js` — which imports vitest — was in the published tarball.
  Tests are now excluded from the build.
- **The CLI shipped its source and build cache.** With no `files` field the
  tarball carried `src/`, `tsconfig.json`, a 44.5 kB `tsbuildinfo` and a
  `.turbo` log. It now ships `dist` only.
- **`ui` and `cli` were never linted.** Neither had a `lint` script, so
  `turbo run lint` skipped them. Both pass as they stand.

### CI

- **Publishing ran no checks.** `publish.yml` built and then published, so a
  release shipped whatever the tagged commit did — and npm versions are
  immutable. It now runs `pnpm run ci` (build, lint, typecheck, test) first.

### Dependencies

`pnpm audit`: **23 advisories → 0** (it was 1 critical, 13 high, 8 moderate,
1 low — all in dev tooling; production dependencies had none throughout).

- **vitest 2.1.9 → 5.0.1**, which was the root of the critical advisory and
  most of the highs through its vite/esbuild/nanoid/postcss chain. `vite ^8`
  is now declared at the root: vitest 5 takes vite as a peer, and pnpm had
  satisfied it from a stale vite 5.4.21 entry, which fails at startup with
  `ERR_PACKAGE_PATH_NOT_EXPORTED: './module-runner'`.
- The remaining advisories were transitive — brace-expansion and js-yaml under
  eslint 9, postcss and postcss-selector-parser under tailwind 3 — and had
  fixed releases inside the ranges their parents already accept, so they were
  updated in place without a major bump of either.
- Minor updates: typescript-eslint 8.70, turbo 2.11, prettier 3.9, svelte 5.57,
  svelte-check 4.7.

Runtime dependencies, which reach users and were each checked against real
behaviour rather than a changelog:

- **ignore 5 → 7** (`bimmerz-ignore`). Against the real 13,048-file INPA
  install and its `.bimmerzignore` — negations, directory-only rules and the
  `EDIABAS/Bin` whitelist — `bundle --dry-run` made identical keep/skip
  decisions on all 12,903 files, and `data manifest` listed the same 12,469.
- **commander 12 → 15** (`bimmerz-cli`). Every option, positional and
  negation behaves as before, with one intended change: an **excess argument is
  now an error** (`too many arguments for 'bundle'`) where 12 silently dropped
  it. commander 15 needs **Node ≥ 22.12**, now declared in the CLI's `engines`;
  Node 20 has been end-of-life since April 2026.
- **pino 9 → 10, pino-pretty 11 → 13** (`bimmerz-logger`). Both the JSON sink
  and the pretty transport were run against the built logger; level filtering
  and the `category` binding are unchanged.

- **csfs 0.2.0 → 0.3.0** (`@emdzej/csfs-manifest`, `@emdzej/csfs-node`, used by
  `data manifest`). None of the helpers 0.3.0 stopped re-exporting were
  imported here. Rebuilt against the real INPA install, the manifest is
  byte-identical to the 0.2.0 build apart from `builtAt` — 12,469 files, every
  size equal — and it builds in 0.21 s instead of 0.57 s, now that `csfs-node`
  stats a listing's entries concurrently. Output with and without `--archive`
  passes 0.3.0's stricter `parseManifest`, which now normalises keys and
  validates sizes and archives. Also inherited: a symlink loop no longer
  recurses until the path is too long, and on a case-folding disk entries keep
  the spelling on disk.

Deliberately not updated: **tailwindcss 4** (its CSS-first config replaces the
JS preset this package *is*), **TypeScript 7** (the native compiler; wait for
svelte-check), **@types/node 26** (CI and the apps run Node 22), and **eslint
10** (no advisory left to motivate it).

### Tests

The three rpc packages had none. There are now 12, over a fake WebSocket
whose `close` event fires only when the test says so — which is what lets a
test put a second `connect()` inside the drain. Against the previous code 8 of
them fail, one per bug; the other 4 guard behaviour that must not change
(reconnect after a real drop, none after `close()`, retry after a failed
handshake, no stale promise cached after a synchronous failure).

Each package has its own `vitest.config.ts`, as `logger` does. Without it,
`vitest run` from inside a package inherits the root config, whose `include`
is rooted at the repo and so matches nothing — exit 1, after which turbo kills
the sibling test tasks and the logger reports a misleading "Worker exited
unexpectedly". Test files are excluded from the build so they do not ship.


### `@emdzej/bimmerz-vfs` — deprecated

**Superseded by [csfs](https://github.com/emdzej/csfs).** Marked deprecated in
`package.json`, on every exported symbol with `@deprecated` (so a consumer sees
it struck through in the editor, with the csfs replacement named), and at the
top of the README.

Two reasons, and the licence is the bigger one:

- **csfs is MIT; this is PolyForm Noncommercial.** That has already cost real
  work: `ddtx` is GPL-3.0 and could not depend on vfs, so it hand-rolled three
  backends — a `fetch` wrapper, an OPFS walk, and an FSA walk with its own
  permission handling — and has since replaced all of it with a 30-line
  adapter over csfs.
- **csfs does more.** Byte-range reads (vfs downloads a whole file per lookup),
  zip archives read in place, a writable OPFS backend, `node:fs` for tooling,
  `directUrl()` for an `<img>`/`<iframe>` source, and a `walk()` generator.

csfs 0.2.0 closed the four gaps that were blocking the move: case-insensitive
HTTP lookups, lookups answering with the name as *stored* rather than as asked
for, a readable tree on a host that ignores `Range`, and symlinks surviving a
listing.

**Nothing in this repo imported vfs** — the four consumers (inpax, ncsx, nfsx,
dashx) are sibling repos, so nothing here had to change to make this safe. The
package stays published and working until those four have moved;
`notes/vfs-to-csfs-migration-eval.md` has the plan and the per-symbol
translation table. Only the code is deprecated, not deleted.

Registry-level deprecation is separate — `package.json` cannot set it, so an
install does not warn until `npm deprecate` is run against the published
versions.

### `@emdzej/bimmerz-cli` — `data manifest`

**Added `bimmerz data manifest <dir>`** — writes one flat `csfs-manifest.json`
describing a tree, for `@emdzej/csfs-http` to serve over static HTTP. This is
what lets the apps move off vfs: `data index` writes the per-directory
`index.json` that only vfs reads, so until something wrote a csfs manifest, no
app could migrate.

Both commands exist because **HTTP cannot list a directory**, and differ only in
the shape of the description. A flat manifest is one map hit after a single
fetch, and its directories are *derived* from the file paths — which is what
lets a zip stand in for a directory that was never extracted. Per-directory
indexes cost a request per path level and cannot describe a directory that is
not on disk.

Measured on a real 13,048-file INPA install rather than assumed: the flat
manifest is **0.47 MB, 0.09 MB gzipped, in one request**, built in 0.44 s. The
per-directory equivalent is 0.39 MB across 165 files — no smaller in total,
because a directory's paths no longer share a compression window with the rest
of the tree, and it takes four serialised round trips to reach a file in
`EDIABAS/Ecu`. That is why the manifest stayed flat.

Options: `-o/--out`, `-l/--label`, `-i/--ignore`, `--default-ignore`,
`--archive <archive>:<serves>[:basename]`, `--pretty`, `--dry-run`,
`--verbose`.

- **Ignore handling reuses `@emdzej/bimmerz-ignore`**, the same matcher
  `bundle` uses, so a `.bimmerzignore` means one thing across both commands.
  Its `shouldKeep`/`shouldDescend` map onto csfs's `filter`/`prune`, and `prune`
  is the one that earns its place: an ignored subtree that is still walked costs
  the walk.
- **The default patterns are opt-in** here (`--default-ignore`), unlike
  `bundle` where they are opt-out. `bundle` produces a trimmed artifact, where
  dropping `*.exe` is the point; this describes a tree that already exists, and
  silently omitting files a caller can see on the host is the wrong default.
  `data index` did not apply them either.
- **`index.json` is excluded** alongside csfs's own two files. A tree
  mid-migration carries both descriptions, and 165 stale vfs indexes are noise
  that would outlive the migration.
- **Case collisions are reported** whether or not anyone asks. Every bimmerz
  app reads its install case-insensitively, so two paths differing only in case
  mean one of them is unreachable — and a tree that quietly hides a file looks
  exactly like one that never had it.

Verified end to end by serving the result over `python -m http.server`, which
ignores `Range`, and reading it back through `csfs-http` with
`caseInsensitive`: all four `discoverInpaInstall` drills resolved from
lower-cased paths to their canonical spellings, `SGDAT` listed its 1,798 IPOs,
and `/ediabas/ecu/ms420ds1.prg` came back as `MS420DS1.PRG` with all 552,030
bytes.

**`bimmerz data index` is superseded but kept.** It says so in `--help` and
prints a note when run. It goes when the last consumer stops reading an
`index.json`.

New dependencies: `@emdzej/csfs-manifest` and `@emdzej/csfs-node`, now at `^0.3.0`.
A PolyForm project depending on MIT is fine; the reverse would not be.
