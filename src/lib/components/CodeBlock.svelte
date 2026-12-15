<script lang="ts">
  import type { CodeBlock } from "#lib/content.js";

  let { block }: { block: CodeBlock } = $props();

  const LANG: Record<string, string> = { ts: "TypeScript", json: "JSON", svelte: "Svelte", toml: "TOML", rust: "Rust", sh: "Shell", text: "Text" };

  let copied = $state(false);
  let timer: ReturnType<typeof setTimeout> | undefined;

  async function copy() {
    await navigator.clipboard.writeText(block.text);
    copied = true;
    clearTimeout(timer);
    timer = setTimeout(() => (copied = false), 1600);
  }
</script>

<figure class="code">
  <figcaption>
    <span class="name">{block.file ?? LANG[block.lang] ?? block.lang}</span>
    <button type="button" class="copy" onclick={copy} aria-label={copied ? "Copied" : `Copy ${block.file ?? "the code"}`}>
      {copied ? "Copied" : "Copy"}
    </button>
  </figcaption>
  <pre><code>{block.text}</code></pre>
</figure>

<style>
  .code {
    margin: 14px 0 0;
    border: 1px solid var(--line-1);
    border-radius: var(--r-2);
    background: var(--bg-1);
    overflow: hidden;
  }
  figcaption {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 34px;
    padding: 0 4px 0 14px;
    border-bottom: 1px solid var(--line-0);
    color: var(--fg-2);
    font-family: var(--font-mono);
    font-size: var(--fs-sm);
  }
  .name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .copy {
    appearance: none;
    flex: none;
    height: 26px;
    padding: 0 10px;
    border: 0;
    border-radius: var(--r-1);
    background: none;
    color: var(--fg-2);
    font: inherit;
    font-family: var(--font-ui);
    cursor: pointer;
    transition:
      background-color 120ms linear,
      color 120ms linear;
  }
  .copy:hover {
    background: var(--bg-hover);
    color: var(--fg-0);
  }
  pre {
    margin: 0;
    padding: 12px 14px 14px;
    overflow-x: auto;
    font-size: var(--fs-md);
    line-height: 1.6;
    tab-size: 2;
  }
  pre code {
    padding: 0;
    border: 0;
    background: none;
    color: var(--fg-0);
    font-size: inherit;
    white-space: pre;
  }

  @media (max-width: 600px) {
    .copy {
      height: 34px;
    }
    pre {
      font-size: var(--fs-sm);
    }
  }
</style>
