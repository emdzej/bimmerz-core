<script lang="ts">
  /** A small label: a version, a state, a count. `mono` for versions and codes. */
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type Tone = "neutral" | "accent" | "success" | "warning" | "error";
  let {
    tone = "neutral",
    mono = false,
    class: cls = "",
    children,
    ...rest
  }: { tone?: Tone; mono?: boolean; class?: string; children: Snippet } & Omit<HTMLAttributes<HTMLSpanElement>, "class" | "children"> = $props();
  const TONES: Record<Tone, string> = {
    neutral: "bg-elevated text-muted",
    accent: "bg-accent/10 text-accent",
    success: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    warning: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
    error: "bg-rose-500/10 text-rose-700 dark:text-rose-300",
  };
</script>

<span class="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium {mono ? 'font-mono text-[10px]' : ''} {TONES[tone]} {cls}"
  {...rest}>{@render children()}</span
>
