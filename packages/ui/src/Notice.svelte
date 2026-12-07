<script lang="ts">
  /**
   * An inline message in the page: `error` (it failed, say why and what to do), `warning` (it will work but mind
   * this), `info` (context), `success` (done). With `ondismiss` it gets a close button. Say it plainly: what
   * happened, then what to do.
   */
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import Icon from "./Icon.svelte";

  type Tone = "error" | "warning" | "info" | "success";
  let {
    tone = "info",
    title = "",
    icon = true,
    ondismiss,
    class: cls = "",
    children,
    actions,
    ...rest
  }: {
    tone?: Tone;
    title?: string;
    icon?: boolean;
    ondismiss?: () => void;
    class?: string;
    children?: Snippet;
    /** Buttons under the text. */
    actions?: Snippet;
  } & Omit<HTMLAttributes<HTMLDivElement>, "class" | "children" | "title"> = $props();

  const TONES: Record<Tone, string> = {
    error: "border-rose-500/40 bg-rose-500/10 text-rose-800 dark:text-rose-200",
    warning: "border-amber-500/40 bg-amber-500/10 text-amber-900 dark:text-amber-200",
    info: "border-accent/30 bg-accent/[0.07] text-foreground",
    success: "border-emerald-500/40 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200",
  };
  const ICON_TONE: Record<Tone, string> = {
    error: "text-rose-600 dark:text-rose-400",
    warning: "text-amber-600 dark:text-amber-400",
    info: "text-accent",
    success: "text-emerald-600 dark:text-emerald-400",
  };
</script>

<div class="flex items-start gap-2.5 rounded-lg border px-3 py-2.5 text-[13px] {TONES[tone]} {cls}" role={tone === "error" ? "alert" : "status"} {...rest}>
  {#if icon}<span class="mt-px {ICON_TONE[tone]}"><Icon name={tone} class="h-4 w-4" /></span>{/if}
  <div class="min-w-0 flex-1">
    {#if title}<p class="font-semibold">{title}</p>{/if}
    {#if children}<div class={title ? "mt-0.5 opacity-90" : ""}>{@render children()}</div>{/if}
    {#if actions}<div class="mt-2 flex flex-wrap gap-2">{@render actions()}</div>{/if}
  </div>
  {#if ondismiss}
    <button type="button" class="-m-1 rounded-md p-1 opacity-60 transition hover:opacity-100" aria-label="Dismiss" onclick={ondismiss}
      ><Icon name="close" class="h-3.5 w-3.5" strokeWidth={2} /></button
    >
  {/if}
</div>
