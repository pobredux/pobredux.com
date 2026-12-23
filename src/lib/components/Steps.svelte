<script lang="ts">
  import Rich from "./Rich.svelte";

  let { steps }: { steps: string[] } = $props();
</script>

<ol>
  {#each steps as s (s)}
    <li><Rich text={s} /></li>
  {/each}
</ol>

<style>
  ol {
    display: grid;
    gap: 10px;
    max-width: var(--measure);
    margin: 0;
    padding-left: 22px;
  }
</style>
