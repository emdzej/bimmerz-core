<script lang="ts" generics="T extends string | number">
  /**
   * A segmented control: one of a few options (Settings tabs, a view switch). Give options an `href` and it becomes
   * navigation (the header's module switch): links with `aria-current` instead of radios.
   */
  let {
    value = $bindable(),
    options,
    disabled = false,
    label,
    size = "sm",
    onchange,
    class: cls = "",
  }: {
    value: T | undefined;
    options: Array<{ value: T; label: string; disabled?: boolean; title?: string; href?: string }>;
    disabled?: boolean;
    /** Accessible name of the group. */
    label: string;
    /** `sm` for panels and tabs, `md` for the header's main navigation. */
    size?: "sm" | "md";
    /** Called with the new value when the user picks one (radios only). */
    onchange?: (value: T) => void;
    class?: string;
  } = $props();

  const nav = $derived(options.some((o) => o.href));
  const item = $derived(size === "md" ? "px-3 py-1 text-[13px]" : "px-2.5 py-1 text-[12px]");
  const look = (on: boolean) => (on ? "bg-surface text-foreground shadow-card" : "text-muted hover:text-foreground");
</script>

{#if nav}
  <nav class="inline-flex gap-0.5 rounded-lg bg-elevated p-0.5 font-medium {cls}" aria-label={label}>
    {#each options as o (o.value)}
      <a href={o.href} title={o.title} aria-current={o.value === value ? "page" : undefined} class="rounded-md transition {item} {look(o.value === value)}"
        >{o.label}</a
      >
    {/each}
  </nav>
{:else}
  <div class="inline-flex gap-0.5 rounded-lg bg-elevated p-0.5 {cls}" role="radiogroup" aria-label={label}>
    {#each options as o (o.value)}
      {@const on = o.value === value}
      <button
        type="button"
        role="radio"
        aria-checked={on}
        title={o.title}
        disabled={disabled || o.disabled}
        class="rounded-md font-medium transition disabled:cursor-not-allowed disabled:opacity-40 {item} {look(on)}"
        onclick={() => {
          value = o.value;
          onchange?.(o.value);
        }}>{o.label}</button
      >
    {/each}
  </div>
{/if}
