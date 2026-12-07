<script lang="ts">
  /**
   * A square icon-only button (the header's settings, theme and utilities). `label` is required: it is the
   * accessible name and the tooltip. `active` marks an open menu or the current place.
   */
  import type { Snippet } from "svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";
  import { focusRing } from "./styles";

  type Props = {
    label: string;
    active?: boolean;
    size?: "sm" | "md";
    class?: string;
    children: Snippet;
  } & Omit<HTMLButtonAttributes, "class" | "children">;

  let { label, active = false, size = "md", class: cls = "", children, type = "button", title, ...rest }: Props = $props();
</script>

<button
  {type}
  aria-label={label}
  title={title ?? label}
  class="relative grid shrink-0 place-items-center rounded-lg transition hover:bg-elevated disabled:cursor-not-allowed disabled:opacity-50 {focusRing} {size ===
  'sm'
    ? 'h-7 w-7'
    : 'h-8 w-8'} {active ? 'bg-elevated text-foreground' : 'text-muted hover:text-foreground'} {cls}"
  {...rest}>{@render children()}</button
>
