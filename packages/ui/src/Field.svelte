<script lang="ts">
  /**
   * A labelled form row: the label, the control (children), then one line of hint or error. Put an `Input`,
   * `Select` or `Textarea` inside; `id` ties the label to it.
   */
  import type { Snippet } from "svelte";

  let {
    label,
    id,
    hint = "",
    error = "",
    class: cls = "",
    children,
  }: { label: string; id?: string; hint?: string; error?: string; class?: string; children: Snippet } = $props();
</script>

<div class="flex flex-col gap-1 {cls}">
  <label for={id} class="text-xs font-medium text-muted">{label}</label>
  {@render children()}
  {#if error}<p class="text-[12px] text-rose-600 dark:text-rose-400">{error}</p>
  {:else if hint}<p class="text-[12px] text-faint">{hint}</p>{/if}
</div>
