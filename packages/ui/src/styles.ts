/**
 * The kit's class strings, for the few places a component can't go (a native `<input>` inside a third-party
 * widget, a `<label>` that must wrap its own control). Prefer the components: they carry these and the states.
 */

/** Focus ring every control shares: visible on keyboard focus only, in the accent. */
export const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40";

/** Text inputs, selects and textareas. */
export const field =
  "w-full rounded-lg border border-divider bg-surface px-2.5 py-1.5 text-sm text-foreground placeholder:text-faint transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-rose-500";

/** Smaller fields for dense toolbars and tables. */
export const fieldSm =
  "rounded-md border border-divider bg-base px-2 py-1 text-xs text-foreground placeholder:text-faint transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 disabled:cursor-not-allowed disabled:opacity-50";

/** A floating panel: menus, popovers, the header itself. */
export const panel = "rounded-xl border border-divider bg-surface shadow-lift";

/** Small all-caps section label ("COMMUNITY", "MORE TOOLS"). */
export const eyebrow = "text-[10px] font-semibold uppercase tracking-[0.08em] text-faint";
