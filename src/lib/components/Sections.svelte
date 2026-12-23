<script lang="ts">
  import { page } from "$app/state";
  import CodeBlock from "./CodeBlock.svelte";
  import Rich from "./Rich.svelte";
  import type { Section } from "#lib/messages.js";
  import type { CodeBlock as Block } from "#lib/plugin-code.js";
  import { barePath } from "#lib/locales.js";

  let { sections, code = {} }: { sections: Section[]; code?: Record<string, Block> } = $props();

  const prefix = $derived(barePath(page.url.pathname).slice(1));
</script>

{#each sections as s (s.id)}
  <section class="block" aria-labelledby="{prefix}-{s.id}">
    <h2 id="{prefix}-{s.id}">{s.title}</h2>
    <div class="col">
      {#if s.lede}
        <p><Rich text={s.lede} /></p>
      {/if}
      {#each s.items as item (item.term)}
        <div>
          <h3>{item.term}</h3>
          <p><Rich text={item.text} /></p>
          {#if item.code && code[item.code]}
            <CodeBlock block={code[item.code]} />
          {/if}
        </div>
      {/each}
    </div>
  </section>
{/each}

<style>
  .col {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 30px;
  }
  h3 + p {
    margin-top: 6px;
  }
  p {
    max-width: var(--measure);
  }
</style>
