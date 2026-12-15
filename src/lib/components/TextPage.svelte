<script lang="ts">
  import CodeBlock from "./CodeBlock.svelte";
  import Footer from "./Footer.svelte";
  import Header from "./Header.svelte";
  import Icon from "./Icon.svelte";
  import RichText from "./RichText.svelte";
  import Seo from "./Seo.svelte";
  import type { Snippet } from "svelte";
  import type { TextPage } from "#lib/content.js";

  let { page, children, cta = false }: { page: TextPage; children?: Snippet; cta?: boolean } = $props();

  const slug = (title: string) =>
    `${page.path}-${title
      .toLowerCase()
      .replace(/\W+/g, "-")
      .replace(/^-|-$/g, "")}`;
  const wide = $derived(page.sections.some((s) => s.items.some((i) => i.code)));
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

<a class="skip" href="#main">Skip to content</a>

<Header download />

<main id="main" class="text wrap" class:wide>
  <h1>{page.title}</h1>
  {#if page.lede}
    <p class="lede"><RichText parts={page.lede} /></p>
  {/if}
  {#if page.updated}
    <p class="updated">{page.updated}</p>
  {/if}
  {#if page.sections.length >= 3}
    <nav class="toc" aria-label="On this page">
      {#each page.sections as s (s.title)}
        <a class="link" href="#{slug(s.title)}">{s.title}</a>
      {/each}
    </nav>
  {/if}

  {@render children?.()}

  {#each page.sections as s (s.title)}
    <section class="doc-section" aria-labelledby={slug(s.title)}>
      <h2 id={slug(s.title)}>{s.title}</h2>
      <div>
        {#if s.lede}
          <p class="intro"><RichText parts={s.lede} /></p>
        {/if}
        <dl>
          {#each s.items as item (item.term)}
            <dt id={slug(item.term)}>{item.term}</dt>
            <dd>
              <span class="t"><RichText parts={item.text} /></span>
              {#if item.code}
                <CodeBlock block={item.code} />
              {/if}
            </dd>
          {/each}
        </dl>
      </div>
    </section>
  {/each}

  {#if cta}
    <p class="next">
      <a class="btn primary lg" href="/#download"><Icon name="download" />Download PoB Redux</a>
    </p>
  {/if}
</main>

<Footer />

<style>
  .text {
    width: 100%;
    max-width: calc(var(--rail) + var(--rail-gap) + var(--measure) + 2 * var(--gutter));
    padding-top: 96px;
    padding-bottom: 120px;
  }
  .wide {
    --measure: 46em;
  }
  .wide .t {
    display: block;
    max-width: 36em;
  }
  h1 {
    font-size: clamp(32px, 4.4vw, 48px);
    font-weight: 500;
    line-height: 1.08;
    letter-spacing: -0.03em;
  }
  .lede {
    max-width: 36em;
    margin-top: 16px;
    color: var(--fg-1);
    font-size: var(--fs-lead);
  }
  .updated {
    margin-top: 12px;
    color: var(--fg-2);
    font-size: var(--fs-md);
  }
  .toc {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 20px;
    margin-top: 28px;
    font-size: var(--fs-md);
  }
  .intro {
    max-width: 36em;
    margin-bottom: 24px;
    color: var(--fg-1);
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
    text-wrap: pretty;
  }
  .next {
    margin-top: 72px;
  }

  @media (max-width: 860px) {
    .text {
      padding-top: 64px;
    }
  }
</style>
