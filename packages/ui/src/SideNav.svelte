<script lang="ts" module>
  import type { IconName } from "./Icon.svelte";

  export interface SideNavItem {
    id: string;
    label: string;
    /** A kit icon name, or an SVG path (`d`) on the 24-unit grid. */
    icon: IconName | (string & {});
    /** Tooltip when expanded. */
    about?: string;
    disabled?: boolean;
    /** Why it's disabled, as the tooltip: "Pick a module first". */
    disabledReason?: string;
    /** A short value after the label, in mono (the chosen part number). */
    detail?: string;
  }
  export interface SideNavGroup {
    title: string;
    items: SideNavItem[];
  }
</script>

<script lang="ts">
  /**
   * A place's sections, as a floating sidebar: the header's inset, corners, border and shadow, left of the content.
   * Grouped, the current section in the accent with a bar, collapsible to icons. Lay the content out beside it
   * (`<div class="flex"><SideNav …/><main class="flex-1">…</main></div>`): the sidebar doesn't own the page.
   * With `storageKey` the collapsed state is kept in the browser.
   */
  import { untrack } from "svelte";
  import Icon, { ICONS } from "./Icon.svelte";

  let {
    label,
    groups,
    value,
    onchange,
    collapsed = $bindable(false),
    storageKey,
    class: cls = "",
  }: {
    /** Accessible name of the navigation ("Flash", "Unit"). */
    label: string;
    groups: SideNavGroup[];
    /** The id of the section shown. */
    value: string | undefined;
    onchange: (id: string, item: SideNavItem) => void;
    collapsed?: boolean;
    /** localStorage key for the collapsed state; without it, it isn't kept. */
    storageKey?: string;
    class?: string;
  } = $props();

  // Read the saved state once, before the first paint (a key that changes later isn't re-read).
  untrack(() => {
    if (!storageKey) return;
    try {
      collapsed = localStorage.getItem(storageKey) === "collapsed";
    } catch {
      /* no storage */
    }
  });

  function toggle(): void {
    collapsed = !collapsed;
    if (!storageKey) return;
    try {
      if (collapsed) localStorage.setItem(storageKey, "collapsed");
      else localStorage.removeItem(storageKey);
    } catch {
      /* no storage: it just isn't kept */
    }
  }

  const isIconName = (icon: string): icon is IconName => icon in ICONS;
</script>

<div class="flex shrink-0 py-3 pl-3 {cls}">
  <nav
    class="flex flex-col overflow-hidden rounded-xl border border-divider bg-surface text-[13px] shadow-card transition-[width] duration-200 {collapsed
      ? 'w-14'
      : 'w-52'}"
    aria-label={label}
  >
    <div class="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-2 py-3">
      {#each groups as g, gi (g.title)}
        {#if collapsed}
          {#if gi > 0}<hr class="mx-1 my-2 border-divider" />{/if}
        {:else}
          <p class="mb-1.5 mt-5 truncate px-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-faint first:mt-1">{g.title}</p>
        {/if}
        <ul>
          {#each g.items as it (it.id)}
            {@const on = it.id === value}
            <li>
              <button
                type="button"
                class="relative flex w-full items-center gap-2.5 rounded-lg py-2 text-left font-medium transition disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 {collapsed
                  ? 'justify-center px-0'
                  : 'px-2.5'} {on ? 'bg-accent/10 text-accent' : 'text-muted hover:bg-elevated hover:text-foreground'}"
                aria-current={on ? "page" : undefined}
                aria-label={collapsed ? it.label : undefined}
                disabled={it.disabled}
                title={it.disabled ? (it.disabledReason ?? it.label) : collapsed ? it.label : it.about}
                data-testid="section-{it.id}"
                onclick={() => onchange(it.id, it)}
              >
                {#if on && !collapsed}<span class="absolute bottom-2 left-0 top-2 w-[3px] rounded-r bg-accent" aria-hidden="true"></span>{/if}
                {#if isIconName(it.icon)}
                  <Icon name={it.icon} strokeWidth={1.7} />
                {:else}
                  <svg viewBox="0 0 24 24" class="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
                    ><path d={it.icon} /></svg
                  >
                {/if}
                {#if !collapsed}
                  <span class="min-w-0 truncate"
                    >{it.label}{#if it.detail}<span class="ml-1 font-mono text-xs text-faint">{it.detail}</span>{/if}</span
                  >
                {/if}
              </button>
            </li>
          {/each}
        </ul>
      {/each}
    </div>
    <button
      type="button"
      class="flex items-center gap-2.5 border-t border-divider py-2.5 text-faint transition hover:bg-elevated/60 hover:text-foreground {collapsed
        ? 'justify-center'
        : 'px-4'}"
      aria-expanded={!collapsed}
      aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      onclick={toggle}
    >
      <svg viewBox="0 0 24 24" class="h-[18px] w-[18px] shrink-0 transition-transform {collapsed ? 'rotate-180' : ''}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
        ><path d="M4 4v16 M18 7l-5 5 5 5 M13 12h-5" /></svg
      >
      {#if !collapsed}<span class="text-xs">Collapse</span>{/if}
    </button>
  </nav>
</div>
