<script lang="ts">
  import { page } from "$app/state";
  import { barePath, LOCALE_KEY, LOCALE_NAME, LOCALES, localePath, type Locale } from "#lib/locales.js";

  let menu: HTMLDetailsElement;

  const path = $derived(barePath(page.url.pathname));

  function remember(locale: Locale) {
    try {
      localStorage.setItem(LOCALE_KEY, locale);
    } catch {}
  }

  function onkeydown(e: KeyboardEvent) {
    if (e.key !== "Escape" || !menu.open) return;
    menu.open = false;
    menu.querySelector("summary")?.focus();
  }
</script>

<svelte:window
  {onkeydown}
  onpointerdown={(e) => {
    if (!menu.contains(e.target as Node)) menu.open = false;
  }}
/>

<details bind:this={menu}>
  <summary aria-label="{page.data.common.nav.language}: {LOCALE_NAME[page.data.locale]}">
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <circle cx="10" cy="10" r="7.25" /><ellipse cx="10" cy="10" rx="3.1" ry="7.25" /><path d="M3.2 7.6h13.6M3.2 12.4h13.6" />
    </svg>
    {LOCALE_NAME[page.data.locale]}
  </summary>
  <ul>
    {#each LOCALES as l (l)}
      <li>
        <a
          href={localePath(l, path)}
          hreflang={l}
          lang={l}
          aria-current={l === page.data.locale ? "true" : undefined}
          data-sveltekit-reload
          onclick={() => remember(l)}>{LOCALE_NAME[l]}</a
        >
      </li>
    {/each}
  </ul>
</details>

<style>
  details {
    position: relative;
  }
  summary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    cursor: pointer;
    list-style: none;
    white-space: nowrap;
  }
  summary::-webkit-details-marker {
    display: none;
  }
  summary:hover {
    color: var(--hover);
  }
  svg {
    width: 18px;
    height: 18px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.4;
  }
  ul {
    position: absolute;
    right: 0;
    top: 100%;
    z-index: 5;
    display: grid;
    grid-template-columns: repeat(2, max-content);
    margin: 0;
    padding: 8px;
    border: 1px solid var(--line);
    border-radius: 5px;
    background: var(--bg-1);
    list-style: none;
  }
  li a {
    display: flex;
    align-items: center;
    min-height: 40px;
    padding: 0 14px;
    border-radius: 3px;
    color: var(--fg-1);
    font-family: Figtree, system-ui, var(--font-system);
    text-decoration: none;
  }
  li a:hover {
    background: var(--line);
    color: var(--fg);
  }
  li a[aria-current] {
    color: var(--fg);
    font-weight: 700;
  }

  @media (max-width: 820px) {
    ul {
      right: 0;
    }
    li a {
      min-height: 44px;
    }
  }
</style>
