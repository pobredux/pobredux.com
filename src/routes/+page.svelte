<script lang="ts">
  import { onMount } from "svelte";
  import Backdrop from "#lib/components/Backdrop.svelte";
  import Features from "#lib/components/Features.svelte";
  import Footer from "#lib/components/Footer.svelte";
  import Header from "#lib/components/Header.svelte";
  import Hero from "#lib/components/Hero.svelte";
  import Install from "#lib/components/Install.svelte";
  import Languages from "#lib/components/Languages.svelte";
  import Proof from "#lib/components/Proof.svelte";
  import Seo from "#lib/components/Seo.svelte";
  import { DISCORD_URL, FEATURES, HIGHLIGHTS, LANGUAGE_BAND, LANGUAGES, REPO_URL, SLIDES } from "#lib/content.js";
  import { FRAMES, frameSrc } from "#lib/demo.js";
  import { ASSET_V } from "#lib/asset-version.js";
  import { LATEST_URL, release } from "#lib/release.svelte.js";

  const SITE = "https://pobredux.com/";
  const TITLE = "PoB Redux · Path of Building for PoE 1 & 2 (Win, Mac, Linux)";
  const DESCRIPTION =
    "Plan Path of Exile 1 and 2 builds on Windows, macOS and Linux. Runs Path of Building’s own engine so every number matches. Free and open source.";
  const OG_DESCRIPTION = "Plan builds with Path of Building’s own engine. Path of Exile 1 and 2 on Windows, macOS and Linux.";
  const FIRST = frameSrc(FRAMES[0]);

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE}#app`,
        name: "PoB Redux",
        url: SITE,
        image: `${SITE}assets/og.png`,
        description:
          "A desktop build planner for Path of Exile 1 and 2, with a new interface for Path of Building. It runs Path of Building Community’s own calculation engine, so every number matches PoB.",
        applicationCategory: "GameApplication",
        applicationSubCategory: "Build planner",
        operatingSystem: "Windows, Linux, macOS",
        featureList: [...HIGHLIGHTS, LANGUAGE_BAND, ...FEATURES].map((f) => `${f.title}: ${f.body}`),
        downloadUrl: LATEST_URL,
        releaseNotes: `${REPO_URL}/releases`,
        softwareHelp: { "@type": "CreativeWork", url: `${SITE}faq` },
        screenshot: SLIDES.map((s) => `${SITE}assets/shots/${s.id}.webp?v=${ASSET_V}`),
        inLanguage: LANGUAGES.map((l) => l.code),
        isAccessibleForFree: true,
        license: `${REPO_URL}/blob/main/LICENSE`,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        author: {
          "@type": "Person",
          name: "Judd",
          url: "https://github.com/juddisjudd",
        },
        sameAs: [REPO_URL, DISCORD_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}#site`,
        url: SITE,
        name: "PoB Redux",
        about: { "@id": `${SITE}#app` },
      },
    ],
  }).replace(/</g, "\\u003c");

  const SCRIPT_END = "<" + "/script>";
  const JSON_LD = `<script type="application/ld+json">${jsonLd}${SCRIPT_END}`;
  const UMAMI_ID = "82c93f76-2202-4c27-8f62-672e9c0a7d1f";
  const UMAMI = [
    `<script defer src="https://umami.bawkbawk.net/script.js" data-website-id="${UMAMI_ID}">${SCRIPT_END}`,
    `<script defer src="https://umami.bawkbawk.net/recorder.js" data-website-id="${UMAMI_ID}" data-sample-rate="0.15" data-mask-level="moderate" data-max-duration="300000">${SCRIPT_END}`,
  ].join("");

  let past = $state(false);
  let viewing = $state(false);
  let viewIndex = $state(0);
  let paused = $state(false);

  onMount(() => release.load());
</script>

<Seo
  title={TITLE}
  description={DESCRIPTION}
  image="assets/og.png"
  imageAlt="PoB Redux: plan builds with Path of Building’s own engine"
  ogTitle="PoB Redux"
  ogDescription={OG_DESCRIPTION}
/>

<svelte:head>
  <link
    rel="preconnect"
    href="https://api.github.com"
    crossorigin="anonymous"
  />
  <link
    rel="preload"
    as="image"
    href={FIRST.src}
    imagesrcset={FIRST.srcset}
    imagesizes="(min-width: 1080px) calc((100vw - 460px) * 1.5), 150vw"
    fetchpriority="high"
  />
  {@html JSON_LD}
  {@html UMAMI}
</svelte:head>

<Backdrop {paused} />
<a class="skip" href="#main">Skip to content</a>
<Header download={past} />

<main id="main">
  <Hero bind:past bind:viewing bind:viewIndex bind:paused />
  <Proof />
  <Features
    onview={(i) => {
      viewIndex = i;
      viewing = true;
    }}
  />
  <Languages />
  <Install />
</main>

<Footer />

<style>
  main {
    position: relative;
    z-index: 1;
  }
</style>
