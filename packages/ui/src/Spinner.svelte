<script lang="ts">
  /** A small busy indicator, in `currentColor`. Pair it with words ("Reading the ECU…"), never alone. */
  let { class: cls = "h-4 w-4" }: { class?: string } = $props();
</script>

<svg viewBox="0 0 24 24" class="animate-spin {cls}" fill="none" aria-hidden="true">
  <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity="0.2" stroke-width="2.5" />
  <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
</svg>
