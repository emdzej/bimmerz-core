<script lang="ts">
  /** A multi-line field. `mono` for codes, logs and pasted tokens. */
  import type { HTMLTextareaAttributes } from "svelte/elements";
  import { field } from "./styles";

  type Props = { value?: string | null; mono?: boolean; class?: string } & Omit<HTMLTextareaAttributes, "class" | "value">;
  let { value = $bindable(), mono = false, class: cls = "", ...rest }: Props = $props();
</script>

<textarea bind:value class="{field} {mono ? 'font-mono text-[13px]' : ''} {cls}" {...rest}></textarea>
