<script lang="ts">
  /**
   * The author credit every bimmerz app carries (about screens, footers). Exactly this wording. Inline, so it can
   * sit in a footer line next to the licence; the name is a plain underlined link in the surrounding colour.
   */
  let { class: cls = "", lang = "en" }: { class?: string; lang?: "en" | "pl" } = $props();
</script>

<span class={cls}>
  {#if lang === "pl"}
    Zaprojektowane i zbudowane w Polsce przez <a href="https://emdzej.pl" target="_blank" rel="noopener noreferrer" class="underline hover:text-foreground">Michała Jaskólskiego</a>
  {:else}
    Designed and built in Poland by <a href="https://emdzej.pl" target="_blank" rel="noopener noreferrer" class="underline hover:text-foreground">Michał Jaskólski</a>
  {/if}
</span>
