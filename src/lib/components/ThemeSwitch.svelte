<script lang="ts">
  import { onMount } from "svelte";
  import Icon from "./Icon.svelte";
  import { theme } from "#lib/theme.svelte.js";

  const next = $derived(theme.isLight ? "dark" : "light");

  onMount(() => theme.init());
</script>

<button type="button" class="toggle" aria-label="Switch to {next} theme" title="Switch to {next} theme" onclick={() => theme.set(next)}>
  <Icon name={next} />
</button>

<style>
  .toggle {
    appearance: none;
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    padding: 0;
    border: 0;
    border-radius: var(--r-2);
    background: transparent;
    color: var(--fg-1);
    font-size: 17px;
    cursor: pointer;
    transition:
      background-color 120ms linear,
      color 120ms linear;
  }
  .toggle:hover {
    background: var(--bg-2);
    color: var(--fg-0);
  }
  @media (max-width: 600px) {
    .toggle {
      width: 44px;
      height: 44px;
    }
  }
</style>
