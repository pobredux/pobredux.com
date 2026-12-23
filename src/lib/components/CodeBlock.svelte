<script lang="ts">
  import { page } from "$app/state";
  import type { CodeBlock } from "#lib/plugin-code.js";

  let { block }: { block: CodeBlock } = $props();

  let copied = $state(false);
  let timer: ReturnType<typeof setTimeout> | undefined;

  const c = $derived(page.data.common);

  async function copy() {
    await navigator.clipboard.writeText(block.text);
    copied = true;
    clearTimeout(timer);
    timer = setTimeout(() => (copied = false), 1600);
  }
</script>

<figure translate="no">
  <figcaption>
    <span>{block.file ?? ""}</span>
    <button type="button" onclick={copy} aria-live="polite">{copied ? c.copyDone : c.copy}</button>
  </figcaption>
  <pre><code>{block.text}</code></pre>
</figure>

<style>
  figure {
    margin-top: 14px;
    border: 1px solid var(--line);
    border-radius: 5px;
    background: var(--bg-1);
  }
  figcaption {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-left: 16px;
    border-bottom: 1px solid var(--line);
    color: var(--fg-2);
    font: 14px var(--font-mono);
  }
  span {
    overflow-wrap: anywhere;
  }
  button {
    appearance: none;
    min-height: 44px;
    padding: 0 16px;
    border: 0;
    background: none;
    color: var(--fg-1);
    font: 500 15px var(--font-ui);
    cursor: pointer;
  }
  button:hover {
    color: var(--hover);
  }
  pre {
    margin: 0;
    padding: 14px 16px 16px;
    overflow-x: auto;
    tab-size: 2;
  }
  pre code {
    color: var(--fg-1);
    font: 14px/1.6 var(--font-mono);
    white-space: pre;
    overflow-wrap: normal;
  }
</style>
