<script lang="ts">
  /**
   * The floating header card every bimmerz app opens with: the mark and name (home link), the version (release
   * notes), the source link, then `nav` (a `Segmented` of the app's main places) and `actions` on the right
   * (status, data, icon buttons; Support last). Popovers anchored to the whole bar go in `children`.
   *
   * The source link is not optional for AGPL apps: it is how a hosted copy offers its source (section 13).
   */
  import type { Snippet } from "svelte";
  import GithubIcon from "./GithubIcon.svelte";

  let {
    name,
    homeHref = "#/",
    version,
    releaseUrl,
    sourceUrl,
    logo,
    nav,
    actions,
    children,
    class: cls = "",
  }: {
    name: string;
    homeHref?: string;
    version?: string;
    /** Where the version badge links (release notes); defaults to `sourceUrl/releases/tag/<version>`. */
    releaseUrl?: string;
    sourceUrl?: string;
    logo?: Snippet;
    nav?: Snippet;
    actions?: Snippet;
    children?: Snippet;
    class?: string;
  } = $props();

  const release = $derived(releaseUrl ?? (sourceUrl && version ? `${sourceUrl}/releases/tag/${version}` : undefined));
</script>

<div class="shrink-0 px-3 pt-3 {cls}">
  <header class="relative flex h-12 items-center gap-3 rounded-xl border border-divider bg-surface px-3 text-[13px] shadow-card">
    <a href={homeHref} class="flex items-center gap-2 text-foreground" title="Home">
      {@render logo?.()}
      <span class="text-[15px] font-bold tracking-[0.2em]">{name}</span>
    </a>
    {#if version}
      {#if release}
        <a href={release} target="_blank" rel="noopener noreferrer" class="rounded-md bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-faint transition hover:text-foreground" title="Release notes"
          >{version}</a
        >
      {:else}<span class="rounded-md bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-faint">{version}</span>{/if}
    {/if}
    {#if sourceUrl}
      <a href={sourceUrl} target="_blank" rel="noopener noreferrer" class="text-faint transition hover:text-foreground" title="Source code on GitHub" aria-label="{name} source code on GitHub"
        ><GithubIcon /></a
      >
    {/if}
    {#if nav}<div class="ml-2 flex min-w-0 items-center">{@render nav()}</div>{/if}
    <span class="ml-auto flex items-center gap-2">{@render actions?.()}</span>
    {@render children?.()}
  </header>
</div>
