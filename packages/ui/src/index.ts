/**
 * `@emdzej/bimmerz-ui`: the bimmerz UI kit. Svelte 5 components shipped as source; the consumer's Vite compiles
 * them. Styling is Tailwind against `@emdzej/bimmerz-theme`'s preset and tokens, so the app must use that preset
 * and add this package's `src` to its Tailwind `content`. The rules behind the components are in DESIGN.md.
 */

// Brand
export { default as Brand } from "./Brand.svelte";
export { default as MStripe } from "./MStripe.svelte";
export { default as Credit } from "./Credit.svelte";

// App frame
export { default as AppHeader } from "./AppHeader.svelte";
export { default as ThemeToggle } from "./ThemeToggle.svelte";
export { theme, initTheme, isDark, setTheme, cycleTheme, type ThemeChoice } from "./theme.svelte.js";

// Controls
export { default as Button } from "./Button.svelte";
export { default as IconButton } from "./IconButton.svelte";
export { default as Segmented } from "./Segmented.svelte";
export { default as Field } from "./Field.svelte";
export { default as Input } from "./Input.svelte";
export { default as Select } from "./Select.svelte";
export { default as Textarea } from "./Textarea.svelte";
export { default as Checkbox } from "./Checkbox.svelte";
export { default as FileDrop } from "./FileDrop.svelte";

// Surfaces and overlays
export { default as Card } from "./Card.svelte";
export { default as Notice } from "./Notice.svelte";
export { default as Badge } from "./Badge.svelte";
export { default as Spinner } from "./Spinner.svelte";
export { default as Popover } from "./Popover.svelte";
export { default as MenuItem } from "./MenuItem.svelte";
export { default as MenuSection } from "./MenuSection.svelte";
export { default as Dialog } from "./Dialog.svelte";
export { default as SideNav, type SideNavGroup, type SideNavItem } from "./SideNav.svelte";

// Icons
export { default as Icon, ICONS, type IconName } from "./Icon.svelte";
export { default as GithubIcon } from "./GithubIcon.svelte";

// Blueprints (chassis outline drawings) are a separate entry, `@emdzej/bimmerz-ui/blueprints`: the drawings are
// about 3 MB a bundler includes as soon as they are imported. `tinted` (no images of its own) stays here.
export { tinted, type TintOptions } from "./tint.js";

// Class strings for the rare native control
export { field, fieldSm, focusRing, panel, eyebrow } from "./styles.js";

/* Embedded-mode lifecycle hook, for apps hosted on the bimmerz dongle: auto-connect on mount, disconnect on
   unload, reconnect with backoff on transient drops. */
export { useEmbeddedAutoConnect, type AutoConnectOptions } from "./useEmbeddedAutoConnect.svelte.js";
