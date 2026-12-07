<script lang="ts">
  /**
   * The one button. `primary` for the screen's main action (one per view), `secondary` for the others, `ghost` for
   * toolbar and low-weight actions, `danger` for what deletes or writes to a car. With `href` it renders a link
   * that looks the same.
   */
  import type { Snippet } from "svelte";
  import type { HTMLButtonAttributes, HTMLAnchorAttributes } from "svelte/elements";
  import { focusRing } from "./styles";

  type Variant = "primary" | "secondary" | "ghost" | "danger";
  type Size = "sm" | "md";
  type Props = {
    variant?: Variant;
    size?: Size;
    href?: string;
    /** Full width (dialog footers on narrow screens, stacked forms). */
    block?: boolean;
    class?: string;
    children: Snippet;
  } & Omit<HTMLButtonAttributes, "class" | "children"> &
    Omit<HTMLAnchorAttributes, "class" | "children">;

  let { variant = "secondary", size = "md", href, block = false, class: cls = "", children, type = "button", ...rest }: Props =
    $props();

  const VARIANTS: Record<Variant, string> = {
    primary: "bg-accent text-white shadow-sm hover:bg-accent-muted",
    secondary: "border border-divider bg-surface text-foreground hover:border-rule hover:bg-elevated",
    ghost: "text-muted hover:bg-elevated hover:text-foreground",
    danger: "bg-rose-600 text-white shadow-sm hover:bg-rose-700",
  };
  const SIZES: Record<Size, string> = {
    sm: "gap-1 rounded-md px-2 py-1 text-xs",
    md: "gap-1.5 rounded-lg px-3 py-1.5 text-sm",
  };
  const classes = $derived(
    `inline-flex items-center justify-center font-medium transition disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 ${focusRing} ${VARIANTS[variant]} ${SIZES[size]} ${block ? "w-full" : ""} ${cls}`,
  );
</script>

{#if href}
  <a {href} class={classes} {...rest as HTMLAnchorAttributes}>{@render children()}</a>
{:else}
  <button {type} class={classes} {...rest as HTMLButtonAttributes}>{@render children()}</button>
{/if}
