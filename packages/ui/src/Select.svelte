<script lang="ts">
  /** A native select in the kit's field style. Options go in as children (`<option>`). */
  import type { Snippet } from "svelte";
  import type { HTMLSelectAttributes } from "svelte/elements";
  import { field, fieldSm } from "./styles";

  type Props = { value?: unknown; size?: "sm" | "md"; class?: string; children: Snippet } & Omit<
    HTMLSelectAttributes,
    "class" | "value" | "size" | "children"
  >;
  let { value = $bindable(), size = "md", class: cls = "", children, ...rest }: Props = $props();
</script>

<select bind:value class="{size === 'sm' ? fieldSm : field} pr-8 {cls}" {...rest}>{@render children()}</select>
