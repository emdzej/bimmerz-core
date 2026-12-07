<script lang="ts">
  /** A checkbox with its label (and an optional line under it), the whole row clickable. */
  import type { Snippet } from "svelte";

  let {
    checked = $bindable(false),
    disabled = false,
    hint = "",
    class: cls = "",
    children,
  }: { checked?: boolean; disabled?: boolean; hint?: string; class?: string; children: Snippet } = $props();
</script>

<label class="flex items-start gap-2 text-sm text-foreground {disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} {cls}">
  <input type="checkbox" bind:checked {disabled} class="mt-0.5 h-4 w-4 shrink-0 rounded border-rule accent-[rgb(var(--accent))]" />
  <span class="min-w-0"
    >{@render children()}{#if hint}<span class="block text-[12px] text-faint">{hint}</span>{/if}</span
  >
</label>
