<script lang="ts">
  import { page } from "$app/state";
  import ja from "#lib/fonts/head-ja.woff2?url";
  import ko from "#lib/fonts/head-ko.woff2?url";
  import th from "#lib/fonts/head-th.woff2?url";
  import zhCN from "#lib/fonts/head-zh-CN.woff2?url";
  import zhTW from "#lib/fonts/head-zh-TW.woff2?url";
  import { ASSET_V } from "#lib/asset-version.js";
  import { barePath, LOCALES, localePath, OG_LOCALE, SITE } from "#lib/locales.js";

  let { title, description, image, graph }: { title: string; description: string; image: string; graph?: object[] } = $props();

  const ALEGREYA = "/assets/fonts/alegreya-sc.woff2";
  const HEAD_FONT: Record<string, string> = { ja, ko, th, "zh-CN": zhCN, "zh-TW": zhTW, ru: ALEGREYA, tr: ALEGREYA };

  const headFont = $derived(HEAD_FONT[page.data.locale] ?? "/assets/fonts/fontin-smallcaps.woff2");
  const path = $derived(barePath(page.url.pathname));
  const url = $derived(SITE + localePath(page.data.locale, path));
  const imageUrl = $derived(`${SITE}/assets/${image}.png?v=${ASSET_V}`);
  const jsonLd = $derived(
    graph
      ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}<` + `/script>`
      : "",
  );
</script>

<svelte:head>
  <title>{title}</title>
  <link rel="preload" href={headFont} as="font" type="font/woff2" crossorigin="anonymous" />
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />
  {#each LOCALES as l (l)}
    <link rel="alternate" hreflang={l} href={SITE + localePath(l, path)} />
  {/each}
  <link rel="alternate" hreflang="x-default" href={SITE + path} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="PoB Redux" />
  <meta property="og:locale" content={OG_LOCALE[page.data.locale]} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={url} />
  <meta property="og:image" content={imageUrl} />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  {@html jsonLd}
</svelte:head>
