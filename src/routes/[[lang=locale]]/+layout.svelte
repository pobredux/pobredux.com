<script lang="ts">
  import { onMount } from "svelte";
  import { release } from "#lib/release.svelte.js";

  let { children } = $props();

  onMount(() => release.load());
</script>

{@render children()}
