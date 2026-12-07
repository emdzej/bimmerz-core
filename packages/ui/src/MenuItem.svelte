<script lang="ts">
  /**
   * One entry of a menu: a title and an optional line under it. `href` makes it a link (`external` opens a new tab
   * and shows the arrow); otherwise it is a button.
   */
  import Icon from "./Icon.svelte";

  let {
    label,
    description = "",
    href,
    external = false,
    active = false,
    onclick,
  }: { label: string; description?: string; href?: string; external?: boolean; active?: boolean; onclick?: () => void } = $props();

  const cls = $derived(`group flex w-full items-start gap-2 rounded-lg px-3 py-2 text-left hover:bg-elevated ${active ? "bg-elevated" : ""}`);
</script>

{#snippet body()}
  <span class="min-w-0 flex-1"
    ><span class="block font-medium text-foreground">{label}</span>{#if description}<span class="block text-xs text-faint">{description}</span>{/if}</span
  >
  {#if external}<Icon name="external" class="mt-0.5 h-3.5 w-3.5 text-faint group-hover:text-foreground" strokeWidth={2} />{/if}
{/snippet}

{#if href}
  <a
    role="menuitem"
    {href}
    class={cls}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    aria-current={active ? "page" : undefined}
    {onclick}>{@render body()}</a
  >
{:else}
  <button type="button" role="menuitem" class={cls} {onclick}>{@render body()}</button>
{/if}
