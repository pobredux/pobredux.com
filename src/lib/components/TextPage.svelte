<script lang="ts">
  import type { Snippet } from "svelte";
  import { page } from "$app/state";
  import Footer from "./Footer.svelte";
  import PageTop from "./PageTop.svelte";
  import Sections from "./Sections.svelte";
  import Seo from "./Seo.svelte";
  import { localePath, SITE } from "#lib/locales.js";
  import type { Doc } from "#lib/messages.js";
  import type { CodeBlock } from "#lib/plugin-code.js";

  let { doc, art, children, code, graph = [] }: { doc: Doc; art: string; children?: Snippet; code?: Record<string, CodeBlock>; graph?: object[] } = $props();

  const crumbs = $derived({
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "PoB Redux", item: SITE + localePath(page.data.locale, "/") },
      { "@type": "ListItem", position: 2, name: doc.title, item: SITE + page.url.pathname },
    ],
  });
</script>

<Seo title="{doc.seoTitle ?? doc.title} · PoB Redux" description={doc.description} image="og-{art}" graph={[crumbs, ...graph]} />

<PageTop {art} alt={doc.artAlt} title={doc.title} lede={doc.lede} />
<main id="main" class="wrap">
  {#if doc.updated}
    <p class="updated">{doc.updated}</p>
  {/if}
  {@render children?.()}
  <Sections sections={doc.sections} {code} />
</main>
<Footer />

<style>
  main {
    padding-top: 24px;
  }
  .updated {
    padding-bottom: 24px;
    color: var(--fg-2);
    font-size: 16px;
  }
</style>
