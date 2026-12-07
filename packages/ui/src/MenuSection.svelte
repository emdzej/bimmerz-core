<script lang="ts">
  /** A divider and a small heading inside a menu ("More bimmerz tools"). Without `title`, just the divider. */
  import { eyebrow } from "./styles";
  let { title = "" }: { title?: string } = $props();
</script>

<div class="mx-2 my-1 border-t border-divider"></div>
{#if title}<p class="px-3 pb-0.5 pt-1 {eyebrow}">{title}</p>{/if}
