<script lang="ts">
  /**
   * A modal: dimmed backdrop, a centred card with a title bar, the body (scrolls), an optional footer for actions
   * (primary last, on the right). Escape and a click on the backdrop close it unless `dismissable` is false (a
   * flash in progress).
   */
  import type { Snippet } from "svelte";
  import Icon from "./Icon.svelte";

  let {
    open = $bindable(false),
    title,
    size = "md",
    dismissable = true,
    onclose,
    class: cls = "",
    children,
    footer,
    header,
  }: {
    open?: boolean;
    title: string;
    size?: "sm" | "md" | "lg" | "xl";
    dismissable?: boolean;
    onclose?: () => void;
    class?: string;
    children: Snippet;
    footer?: Snippet;
    /** Extra content in the title bar, before the close button (tabs). */
    header?: Snippet;
  } = $props();

  const SIZES = { sm: "max-w-md", md: "max-w-xl", lg: "max-w-3xl", xl: "max-w-5xl" };
  let card = $state<HTMLElement>();

  function close(): void {
    if (!dismissable) return;
    open = false;
    onclose?.();
  }

  $effect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    card?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  });
</script>

{#if open}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-[2px] dark:bg-black/60"
    role="presentation"
    onclick={(e) => e.target === e.currentTarget && close()}
  >
    <div
      bind:this={card}
      tabindex="-1"
      class="flex max-h-[88vh] w-full flex-col rounded-2xl border border-divider bg-surface text-foreground shadow-lift outline-none {SIZES[size]} {cls}"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div class="flex shrink-0 items-center gap-3 border-b border-divider px-5 py-3">
        <h2 class="text-[15px] font-semibold">{title}</h2>
        <div class="ml-auto flex items-center gap-2">
          {@render header?.()}
          {#if dismissable}
            <button type="button" class="rounded-md p-1 text-faint transition hover:bg-elevated hover:text-foreground" aria-label="Close" onclick={close}
              ><Icon name="close" class="h-4 w-4" strokeWidth={2} /></button
            >
          {/if}
        </div>
      </div>
      <div class="min-h-0 flex-1 overflow-auto px-5 py-4 text-sm">{@render children()}</div>
      {#if footer}<div class="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-divider px-5 py-3">{@render footer()}</div>{/if}
    </div>
  </div>
{/if}
