# bimmerz UI design

How every bimmerz app looks and behaves: PROBE, NavX Control, MS43-EMU, xbusx and whatever comes next. The kit
(`@emdzej/bimmerz-ui` on `@emdzej/bimmerz-theme`) carries most of this. This page is the why, and the rules for the
parts a component can't decide. The gallery (`apps/gallery` in bimmerz-core) shows every component in both themes.

## Who it's for

Owners working on their own car, often in a garage, often with one hand on a laptop and a cable to the OBD port. They
know cars and may not know software. The screen has to say what is going on and what to do next in plain words, and
it must never make a write to a car feel casual.

## Principles

1. **Calm, flat, precise.** Hairline borders, a near-white or deep-navy page, one accent, little shadow. The data
   (codes, values, hex) is the content. Decoration is the M stripe and the blueprint drawings, nothing else.
2. **One obvious next step.** Each view has at most one `primary` button: the thing you came to do. Everything else
   is `secondary` or `ghost`. An empty view says what to do to fill it, with the button to do it ("Choose your data
   folder"), not just that it's empty.
3. **Plain words.** Say what happened, then what to do: "No answer from address 0x12. Check the ignition is on, then
   try again." Not "Error 0x80004005", not "Oops". No jargon a car owner wouldn't use. Technical detail (a job name,
   an offset) goes after the plain sentence, or in a log.
4. **Writes are deliberate.** Anything that writes to a car or deletes data is `danger`, says exactly what it will
   change ("writes the new coding to 3 modules"), and asks for confirmation in a `Dialog`. While it runs, the dialog
   can't be dismissed and the screen says what not to do (switch the ignition off, unplug).
5. **Show state, don't hide it.** Connection, data source and progress are always visible: in the header, not a
   menu. Progress has words and numbers ("Writing 1 204 of 3 269"), not just a bar.
6. **Same thing, same place.** The header is the same in every app (below). Settings, theme and Support are icon
   buttons at its right end, Support last. The data and connection status sit just left of them.
7. **Works without the hardware.** Every app opens and explains itself with no cable and no data: a quick start,
   a demo, or the drawings. Nothing is a dead end.
8. **Light and dark are equal.** Design in both; the tokens make it automatic if you use them. Never hardcode a
   colour that only works in one.
9. **Keyboard and screen readers.** Every control is reachable by Tab and shows the focus ring; icon buttons have a
   label; dialogs trap Escape; status changes use `role="status"`.

## The frame

```
┌─ M stripe (optional, 4 px) ─────────────────────────────────────────────────────────────┐
│ ┌ AppHeader ──────────────────────────────────────────────────────────────────────────┐ │
│ │ [mark] NAME  1.0.0  (gh)   [ Place | Place | Place ]          status  data  ⚙ ☀ ⛑  │ │
│ └─────────────────────────────────────────────────────────────────────────────────────┘ │
│                                                                                          │
│   the current place, full width, scrolls on its own                                      │
│                                                                                          │
└──────────────────────────────────────────────────────────────────────────────────────────┘
```

- `AppHeader` is a floating card 12 px from the edges: name in caps with wide tracking, the version badge (links to
  the release), the GitHub link (required: it's how a hosted AGPL app offers its source), the places as a
  `Segmented` with `href`s, then the actions.
- Extra tools that aren't places go in a toolbox `Popover` of `MenuItem`s, with `MenuSection`s for links to other
  bimmerz tools and the community.
- The start screen (no place chosen) is a quick start over the `Blueprints` backdrop, not a logo splash.
- Every app has the author credit (`Credit`) on its about screen or footer, worded exactly as it is.

## Tokens

Use the semantic names, never raw slate or gray:

| Token | For |
|---|---|
| `bg-base` | the page |
| `bg-surface` | cards, the header, dialogs, fields |
| `bg-elevated` | hover, the segmented track, badges, subtle wells |
| `border-divider` | hairlines (the default border) |
| `border-rule` | a stronger line: dashed drop zones, hover on a bordered control |
| `text-foreground` / `text-muted` / `text-faint` | body / secondary / hints, captions |
| `accent`, `accent-muted` | the one action colour, focus rings, links, the selected state |
| `m-light`, `m-dark`, `m-red` | brand only: the stripe, the `m-gradient-text` wordmark |
| `shadow-card` / `shadow-lift` | resting surfaces / floating ones and hover |

Status colours are Tailwind's rose (error, danger), amber (warning), emerald (success), always at low alpha on
backgrounds (`bg-rose-500/10`) so they work in both themes; `Notice` and `Badge` have them.

**The accent** is blue (`59 130 246`) unless an app or a module needs its own: set `--accent` and `--accent-muted`
(space-separated RGB) on any element, e.g. `.mod-flash { --accent: var(--m-light); --accent-muted: var(--m-dark); }`.
No Tailwind config change.

## Type and spacing

- Inter for the interface, JetBrains Mono for codes, part numbers, VINs, hex and logs. Apps bundle both
  (`@fontsource-variable/*`): no CDN, so offline and dongle builds look the same.
- Sizes: 13 px for dense UI (header, menus, tables), 14 px (`text-sm`) for body and forms, 12 px for hints, 10–11 px
  only for badges and eyebrows. Headings are semibold, not bold; page titles `text-lg` to `text-2xl`.
- `font-hex` for anything compared column by column (tabular, slashed zero).
- Radius: `rounded-lg` for controls, `rounded-xl` for cards and panels, `rounded-2xl` for dialogs.
- Spacing on the 4 px grid: `gap-2` within a control group, `gap-3`/`p-4` in cards, `space-y-8`+ between sections.

## Components

| Need | Use |
|---|---|
| an action | `Button` (`primary` once per view, `secondary`, `ghost`, `danger`; `size="sm"` in toolbars). It is `type="button"` unless told otherwise: a form's submit needs `type="submit"` |
| an icon-only action | `IconButton` with a `label` |
| one of a few options, or the places | `Segmented` (radios, or links with `href`) |
| a form row | `Field` around `Input` / `Select` / `Textarea`; `Checkbox` |
| a file | `FileDrop`: the only file picker; it checks the extension and shows the chosen file |
| a message in the page | `Notice` (`error`, `warning`, `info`, `success`) |
| a state or a version | `Badge` |
| a surface or a tile | `Card` (with `href`/`onclick` it lifts on hover; add `TileWatermark` for the blueprint corner) |
| a menu or a panel under a button | `Popover` + `MenuItem` + `MenuSection` |
| a place with several sections | `SideNav`: the floating sidebar left of the content, grouped, collapsible (`storageKey` keeps it); disabled sections say why |
| a modal question or a long form | `Dialog` (actions in `footer`, primary last) |
| busy | `Spinner` next to words |
| icons | `Icon` (one set, 24 grid, 1.8 stroke); add new ones to the kit, not inline |
| chassis drawings | `blueprintFor()` / `blueprintUrl()`, `TileWatermark`, `Blueprints`, from `@emdzej/bimmerz-ui/blueprints` (a separate entry: the drawings are about 3 MB, so an app that never shows one doesn't import it and ships none) |

When a pattern repeats in two apps, it belongs in the kit. When it is specific to one app (an INPA screen, a flash
plan), it stays in the app but uses the kit's tokens and components inside.

## Motion

Short and functional: `transition` (150 ms) on hover and focus, 200–300 ms fades for panels, a 2 s crossfade for the
blueprints. Nothing moves on its own except the backdrop and progress. Honour `prefers-reduced-motion`. Don't animate
anything under a CSS mask or a backdrop blur (Safari repaints the whole screen every frame): tint images instead
(`tinted()`).

## Don't

- Don't use raw colours (`bg-white`, `text-gray-500`, hex values) where a token exists.
- Don't put two primary buttons in one view, or a primary button in a dialog that only informs.
- Don't show raw exceptions or stack traces as the message; log them, and say what to do.
- Don't hide the connection or data state in a menu.
- Don't add a second file picker, toast system or modal implementation to an app: use or extend the kit's.
- Don't ship BMW data, logos or trademarks as decoration. The drawings are our own outlines.
