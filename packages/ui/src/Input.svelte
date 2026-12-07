<script lang="ts">
  /** A text field (`type` text, url, number, search, password …). `size="sm"` for dense toolbars. */
  import type { HTMLInputAttributes } from "svelte/elements";
  import { field, fieldSm } from "./styles";

  type Props = { value?: string | number | null; size?: "sm" | "md"; mono?: boolean; class?: string } & Omit<
    HTMLInputAttributes,
    "class" | "value" | "size"
  >;
  let { value = $bindable(), size = "md", mono = false, class: cls = "", ...rest }: Props = $props();
</script>

<input bind:value class="{size === 'sm' ? fieldSm : field} {mono ? 'font-mono' : ''} {cls}" {...rest} />
