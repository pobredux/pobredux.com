<script lang="ts">
  import { page } from "$app/state";
  import Brand from "./Brand.svelte";
  import LanguageMenu from "./LanguageMenu.svelte";
  import { DISCORD_URL, REPO_URL } from "#lib/links.js";
  import { localePath } from "#lib/locales.js";

  const nav = $derived(page.data.common.nav);
  const to = (path: string) => localePath(page.data.locale, path);
  const links = $derived([
    [to("/install"), nav.install],
    [to("/import"), nav.import],
    [to("/faq"), nav.faq],
    [to("/developers"), nav.developers],
    [to("/team"), nav.team],
  ]);
</script>

<a class="skip" href="#main">{page.data.common.skip}</a>
<nav class="nav" aria-label={nav.label}>
  <Brand href={to("/")} />
  <div class="links">
    {#each links as [href, label] (href)}
      <a {href} aria-current={page.url.pathname === href ? "page" : undefined}>{label}</a>
    {/each}
    <a class="ext" href={DISCORD_URL}>Discord</a>
    <a class="ext" href={REPO_URL}>GitHub</a>
  </div>
  <LanguageMenu />
</nav>

<style>
  .nav {
    position: absolute;
    inset: 0 0 auto;
    z-index: 3;
    display: flex;
    align-items: center;
    gap: 6px 40px;
    padding: 20px max(var(--gutter), calc(50% - 576px));
    font-size: 16px;
    font-weight: 500;
  }
  .links {
    display: flex;
    flex: 1;
    flex-wrap: wrap;
    gap: 0 26px;
  }
  .links a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    text-decoration: none;
    white-space: nowrap;
  }
  .links a[aria-current] {
    text-decoration: underline;
    text-underline-offset: 6px;
  }
  a:not(.ext) + .ext {
    margin-left: auto;
  }

  @media (max-width: 1080px) {
    .nav {
      flex-wrap: wrap;
      justify-content: space-between;
      padding-block: 10px;
      font-size: 15px;
    }
    .links {
      order: 1;
      flex: 1 0 100%;
      gap: 0 20px;
    }
    a:not(.ext) + .ext {
      margin-left: 0;
    }
  }
  @media (max-width: 480px) {
    .ext {
      display: none !important;
    }
    .links {
      gap: 0 12px;
      font-size: 14px;
    }
  }
</style>
