<script lang="ts">
  import { page } from "$app/state";
  import Brand from "./Brand.svelte";
  import Rich from "./Rich.svelte";
  import { DISCORD_URL, ISSUES_URL, KOFI_URL, REPO_URL } from "#lib/links.js";
  import { localePath } from "#lib/locales.js";

  const c = $derived(page.data.common);
  const to = (path: string) => localePath(page.data.locale, path);
  const groups = $derived([
    [
      [DISCORD_URL, "Discord"],
      [REPO_URL, "GitHub"],
      [KOFI_URL, c.footer.support],
    ],
    [
      [ISSUES_URL, c.footer.bug],
      [to("/privacy"), c.nav.privacy],
      [to("/code-signing"), c.nav.signing],
    ],
  ]);
</script>

<footer class="wrap">
  <div class="grid">
    <div class="about">
      <Brand href={to("/")} />
      <p><Rich text={c.footer.independent} /></p>
    </div>
    <nav aria-label={c.footer.label}>
      {#each groups as links (links[0][0])}
        <ul>
          {#each links as [href, label] (href)}
            <li><a {href}>{label}</a></li>
          {/each}
        </ul>
      {/each}
    </nav>
  </div>
</footer>

<style>
  footer {
    margin-top: 72px;
    padding-bottom: 64px;
    font-size: 16px;
  }
  .grid {
    display: grid;
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
    gap: 40px 72px;
    padding-top: 40px;
    border-top: 1px solid var(--line);
  }
  p {
    max-width: 22em;
    margin-top: 8px;
    color: var(--fg-2);
    font-size: 15px;
  }
  p :global(a) {
    color: inherit;
    white-space: nowrap;
  }
  p :global(a:hover) {
    color: var(--hover);
  }
  nav {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 24px;
  }
  ul {
    margin: 4px 0 0;
    padding: 0;
    list-style: none;
  }
  li a {
    display: inline-flex;
    align-items: center;
    min-height: 36px;
    color: var(--fg-1);
    line-height: 1.3;
    text-decoration: none;
  }
  li a:hover {
    color: var(--hover);
  }

  @media (max-width: 820px) {
    footer {
      margin-top: 56px;
      padding-bottom: 40px;
    }
    .grid {
      grid-template-columns: minmax(0, 1fr);
      padding-top: 28px;
    }
    ul {
      margin-top: 0;
    }
    li a {
      min-height: 44px;
    }
  }
</style>
