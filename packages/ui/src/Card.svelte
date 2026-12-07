<script lang="ts">
  /**
   * A surface: hairline border, the surface colour, a faint shadow. With `href` or `onclick` it is a tile that lifts
   * on hover (module tiles, chassis lists). Put a `TileWatermark` inside for the blueprint corner: the card is
   * already `relative overflow-hidden` and a `group`.
   */
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  let {
    href,
    onclick,
    padding = "md",
    selected = false,
    class: cls = "",
    children,
    ...rest
  }: {
    href?: string;
    onclick?: (e: MouseEvent) => void;
    padding?: "none" | "sm" | "md" | "lg";
    /** The chosen tile in a list. */
    selected?: boolean;
    class?: string;
    children: Snippet;
  } & Omit<HTMLAttributes<HTMLElement>, "class" | "children" | "onclick"> = $props();

  const PAD = { none: "", sm: "p-3", md: "p-4", lg: "p-6" };
  const interactive = $derived(!!href || !!onclick);
  const classes = $derived(
    `group relative block overflow-hidden rounded-xl border bg-surface text-left shadow-card ${PAD[padding]} ${
      selected ? "border-accent ring-2 ring-accent/20" : "border-divider"
    } ${
      interactive
        ? "transition hover:-translate-y-px hover:border-accent/50 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
        : ""
    } ${cls}`,
  );
</script>

{#if href}
  <a {href} class={classes} {...rest}>{@render children()}</a>
{:else if onclick}
  <button type="button" class="w-full {classes}" {onclick} {...rest}>{@render children()}</button>
{:else}
  <div class={classes} {...rest}>{@render children()}</div>
{/if}
