<script lang="ts">
  /**
   * A floating panel anchored under its trigger (menus, the data picker). Closes on Escape and on a click outside.
   * `trigger` gets `{ open, toggle }` to render its own button; the panel content is the children.
   */
  import type { Snippet } from "svelte";
  import { panel } from "./styles";

  let {
    open = $bindable(false),
    align = "right",
    width = "w-72",
    padding = "p-1",
    class: cls = "",
    trigger,
    children,
  }: {
    open?: boolean;
    align?: "left" | "right";
    width?: string;
    padding?: string;
    class?: string;
    trigger?: Snippet<[{ open: boolean; toggle: () => void }]>;
    children: Snippet;
  } = $props();

  let root = $state<HTMLElement>();
  const toggle = () => (open = !open);

  $effect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (root && !root.contains(e.target as Node)) open = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") open = false;
    };
    // After this click, or the click that opened it closes it again.
    const t = setTimeout(() => document.addEventListener("pointerdown", onDown));
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  });
</script>

<div class="relative" bind:this={root}>
  {@render trigger?.({ open, toggle })}
  {#if open}
    <div class="absolute top-full z-40 mt-2 flex flex-col text-[13px] {align === 'right' ? 'right-0' : 'left-0'} {width} {padding} {panel} {cls}">
      {@render children()}
    </div>
  {/if}
</div>
