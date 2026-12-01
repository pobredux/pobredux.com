<script lang="ts">
  import Footer from "./Footer.svelte";
  import Header from "./Header.svelte";
  import RichText from "./RichText.svelte";
  import Seo from "./Seo.svelte";
  import type { Snippet } from "svelte";
  import type { TextPage } from "#lib/content.js";

  let { page, children }: { page: TextPage; children?: Snippet } = $props();

  const slug = (title: string) => `${page.path}-${title.toLowerCase().replace(/\W+/g, "-")}`;
  const BREADCRUMB = $derived(
    `<script type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "PoB Redux", item: "https://pobredux.com/" },
        { "@type": "ListItem", position: 2, name: page.title, item: `https://pobredux.com/${page.path}` },
      ],
    }).replace(/</g, "\\u003c")}<` + `/script>`,
  );
</script>

<Seo
  title="{page.title} · PoB Redux"
  description={page.description}
  path={page.path}
  image="assets/og-{page.path}.png"
  imageAlt="PoB Redux {page.title.toLowerCase()}"
/>

<svelte:head>
  {@html BREADCRUMB}
</svelte:head>

<Header />

<main class="text wrap">
  <p class="note">{page.note}</p>
  <h1>{page.title}</h1>
  {#if page.lede}
    <p class="lede"><RichText parts={page.lede} /></p>
  {/if}

  {#each page.sections as s (s.title)}
    <section aria-labelledby={slug(s.title)}>
      <h2 id={slug(s.title)}>{s.title}</h2>
      <div>
        {#if s.lede}
          <p class="intro"><RichText parts={s.lede} /></p>
        {/if}
        <dl>
          {#each s.items as item (item.term)}
            <dt>{item.term}</dt>
            <dd><RichText parts={item.text} /></dd>
          {/each}
        </dl>
      </div>
    </section>
  {/each}

  {@render children?.()}
</main>

<Footer />

<style>
  .text {
    padding-top: 96px;
    padding-bottom: 120px;
  }
  .note {
    color: var(--fg-2);
    font-size: var(--fs-md);
  }
  h1 {
    margin-top: 10px;
    font-size: clamp(32px, 4.4vw, 48px);
    font-weight: 500;
    line-height: 1.08;
    letter-spacing: -0.03em;
  }
  .lede {
    max-width: 960px;
    margin-top: 16px;
    color: var(--fg-1);
    font-size: var(--fs-lead);
  }
  section {
    display: grid;
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
    gap: 16px 56px;
    margin-top: 72px;
  }
  h2 {
    font-size: 20px;
    font-weight: 500;
    letter-spacing: -0.01em;
  }
  .intro {
    margin-bottom: 24px;
    color: var(--fg-0);
    font-size: var(--fs-lead);
    line-height: 1.5;
  }
  dl {
    margin: 0;
    border-top: 1px solid var(--line-0);
  }
  dt {
    padding-top: 16px;
    color: var(--fg-0);
    font-weight: 500;
  }
  dd {
    margin: 4px 0 0;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--line-0);
    color: var(--fg-1);
  }

  @media (max-width: 860px) {
    .text {
      padding-top: 64px;
    }
    section {
      grid-template-columns: 1fr;
      margin-top: 48px;
    }
  }
</style>
