<script lang="ts">
  /** The author credit every bimmerz app carries (about screens, footers). Exactly this wording. */
  let { class: cls = "text-xs text-faint", lang = "en" }: { class?: string; lang?: "en" | "pl" } = $props();
</script>

<p class={cls}>
  {#if lang === "pl"}
    Zaprojektowane i zbudowane w Polsce przez <a href="https://emdzej.pl" target="_blank" rel="noopener noreferrer" class="font-medium text-muted hover:text-foreground">Michała Jaskólskiego</a>
  {:else}
    Designed and built in Poland by <a href="https://emdzej.pl" target="_blank" rel="noopener noreferrer" class="font-medium text-muted hover:text-foreground">Michał Jaskólski</a>
  {/if}
</p>
