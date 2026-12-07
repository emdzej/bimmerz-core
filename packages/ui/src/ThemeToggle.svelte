<script lang="ts">
  /** The header's theme button: light → dark → auto. Needs `initTheme()` called once at start-up. */
  import IconButton from "./IconButton.svelte";
  import Icon from "./Icon.svelte";
  import { theme, cycleTheme } from "./theme.svelte";
</script>

<IconButton
  label="Theme: {theme.choice === 'system' ? 'auto' : theme.choice}"
  title="Theme: {theme.choice === 'system' ? 'auto (follows the system)' : theme.choice}. Click to change."
  onclick={cycleTheme}
>
  <Icon name={theme.choice === "light" ? "sun" : theme.choice === "dark" ? "moon" : "auto"} />
</IconButton>
