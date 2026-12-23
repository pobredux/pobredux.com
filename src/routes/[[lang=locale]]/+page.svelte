<script lang="ts">
  import { page } from "$app/state";
  import Download from "#lib/components/Download.svelte";
  import Footer from "#lib/components/Footer.svelte";
  import Nav from "#lib/components/Nav.svelte";
  import Rich from "#lib/components/Rich.svelte";
  import Seo from "#lib/components/Seo.svelte";
  import Shot from "#lib/components/Shot.svelte";
  import { ASSET_V } from "#lib/asset-version.js";
  import { DISCORD_URL, REPO_URL } from "#lib/links.js";
  import { LOCALES, SITE } from "#lib/locales.js";
  import { LATEST_URL, release } from "#lib/release.svelte.js";
  import { fill } from "#lib/rich.js";
  import { SHOTS } from "#lib/shots.js";

  let { data } = $props();

  const t = $derived(data.t);
  const table = $derived(data.common.table);
  const version = $derived(
    release.tag ? fill(table.version, { version: release.tag.replace(/^v/, ""), date: release.date(page.data.locale) ?? "" }) : "",
  );
  const systems = $derived([
    { name: "Windows", href: release.href("exe"), what: table.windows, size: release.size("exe") },
    { name: "macOS", href: release.href("dmg"), what: table.mac, size: release.size("dmg") },
    { name: "Linux", href: release.href("appimage"), what: table.linux, size: release.linuxSize },
  ]);

  const graph = $derived([
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE}/#app`,
      name: "PoB Redux",
      url: `${SITE}/`,
      image: `${SITE}/assets/og.png`,
      description: t.description,
      applicationCategory: "GameApplication",
      applicationSubCategory: "Build planner",
      operatingSystem: "Windows, Linux, macOS",
      downloadUrl: LATEST_URL,
      releaseNotes: `${REPO_URL}/releases`,
      softwareHelp: { "@type": "CreativeWork", url: `${SITE}/faq` },
      screenshot: Object.keys(SHOTS).map((s) => `${SITE}/assets/shots/${data.locale}/${s}.webp?v=${ASSET_V}`),
      inLanguage: LOCALES,
      isAccessibleForFree: true,
      license: `${REPO_URL}/blob/main/LICENSE`,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: { "@type": "Person", name: "Judd", url: "https://github.com/juddisjudd" },
      sameAs: [REPO_URL, DISCORD_URL],
    },
    { "@type": "WebSite", "@id": `${SITE}/#site`, url: `${SITE}/`, name: "PoB Redux", inLanguage: data.locale, about: { "@id": `${SITE}/#app` } },
  ]);

  const END = "<" + "/script>";
  const UMAMI_ID = "82c93f76-2202-4c27-8f62-672e9c0a7d1f";
  const UMAMI = [
    `<script defer src="https://umami.bawkbawk.net/script.js" data-website-id="${UMAMI_ID}">${END}`,
    `<script defer src="https://umami.bawkbawk.net/recorder.js" data-website-id="${UMAMI_ID}" data-sample-rate="0.15" data-mask-level="moderate" data-max-duration="300000">${END}`,
  ].join("");
</script>

<Seo title={t.title} description={t.description} image="og" {graph} />
<svelte:head>
  <link rel="preconnect" href="https://api.github.com" crossorigin="anonymous" />
  {@html UMAMI}
</svelte:head>

<header>
  <Nav />
  <div class="art">
    <img
      src="/assets/art/cast.webp?v={ASSET_V}"
      srcset="/assets/art/cast-1440.webp?v={ASSET_V} 1440w, /assets/art/cast.webp?v={ASSET_V} 2880w"
      sizes="(max-width: 820px) 880px, 100vw"
      alt={t.castAlt}
      width="2880"
      height="1100"
      fetchpriority="high"
    />
  </div>
  <div class="wrap intro">
    <div>
      <h1>{t.h1}</h1>
      <p class="lead first"><Rich text={t.lede} /></p>
    </div>
    <div><Download /></div>
  </div>
</header>

<main id="main">
  <div class="wrap overview"><Shot name="overview" alt={t.overviewAlt} sizes="(max-width: 820px) 690px, 1152px" class="big" eager /></div>

  <section class="sec">
    <div class="wrap">
      <h2>{t.tree.title}</h2>
      <p class="lead"><Rich text={t.tree.body} /></p>
    </div>
    <div class="fade"><Shot name="tree" alt={t.tree.alt} sizes="(max-width: 820px) 660px, 100vw" class="full" /></div>
  </section>

  <section class="wrap two power">
    <Shot name="power" alt={t.power.alt} sizes="(max-width: 820px) 100vw, 740px" />
    <div class="txt">
      <h2>{t.power.title}</h2>
      <p class="lead"><Rich text={t.power.body} /></p>
    </div>
  </section>

  <section class="wrap sec two items">
    <div class="txt">
      <h2>{t.items.title}</h2>
      <p class="lead"><Rich text={t.items.body} /></p>
      <p class="lead"><Rich text={t.items.more} /></p>
    </div>
    <Shot name="items" alt={t.items.alt} sizes="(max-width: 820px) 100vw, 630px" />
  </section>

  <section class="wrap sec">
    <div class="two calcs">
      <h2>{t.calcs.title}</h2>
      <p><Rich text={t.calcs.body} /></p>
    </div>
    <div class="under"><Shot name="calcs" alt={t.calcs.alt} sizes="(max-width: 820px) 820px, 1152px" class="big" /></div>
  </section>

  <section class="wrap sec two optimize">
    <Shot name="optimize" alt={t.optimize.alt} sizes="(max-width: 820px) 100vw, 590px" />
    <div class="txt">
      <h2>{t.optimize.title}</h2>
      <p class="lead"><Rich text={t.optimize.body} /></p>
      <p class="lead"><Rich text={t.optimize.more} /></p>
    </div>
  </section>

  <section class="wrap sec">
    <h2>{t.games.title}</h2>
    <p class="lead"><Rich text={t.games.body} /></p>
    <div class="two games under">
      <figure>
        <Shot name="poe1" alt={t.games.poe1Alt} sizes="(max-width: 820px) 100vw, 564px" />
        <figcaption>{t.games.poe1}</figcaption>
      </figure>
      <figure>
        <Shot name="poe2" alt={t.games.poe2Alt} sizes="(max-width: 820px) 100vw, 564px" />
        <figcaption>{t.games.poe2}</figcaption>
      </figure>
    </div>
  </section>

  <section class="wrap sec two lists">
    {#each [t.bring, t.also] as list (list.title)}
      <div>
        <h2>{list.title}</h2>
        <dl class="rows">
          {#each list.items as i (i.term)}
            <div>
              <dt>{i.term}</dt>
              <dd><Rich text={i.text} /></dd>
            </div>
          {/each}
        </dl>
      </div>
    {/each}
  </section>

  <section class="sec" id="download">
    <div class="art low">
      <img src="/assets/art/cast2.webp?v={ASSET_V}" alt={t.cast2Alt} width="2880" height="760" loading="lazy" />
    </div>
    <div class="wrap get">
      <div class="gethead">
        <h2>{t.get.title}</h2>
        <p><Rich text={t.get.body} /></p>
      </div>
      <table>
        <tbody>
          {#each systems as s (s.name)}
            <tr>
              <th scope="row"><a href={s.href}>{s.name}</a></th>
              <td><Rich text={s.what} /></td>
              <td class="size">{s.size ?? ""}</td>
            </tr>
          {/each}
        </tbody>
      </table>
      <p class="version"><a href={release.url}>{version}</a></p>
    </div>
  </section>
</main>
<Footer />

<style>
  header {
    position: relative;
  }
  .art {
    position: relative;
  }
  .art img {
    width: 100%;
    height: clamp(300px, 38.2vw, 780px);
    object-fit: cover;
  }
  .art::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(rgb(10 11 14 / 0.82), rgb(10 11 14 / 0) 22%, rgb(10 11 14 / 0) 56%, var(--bg) 97%);
  }
  .low::after {
    background: linear-gradient(var(--bg), rgb(10 11 14 / 0) 26%, rgb(10 11 14 / 0) 56%, var(--bg) 97%);
  }
  .intro {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 28px 64px;
    align-items: end;
    margin-top: -104px;
  }
  .first {
    font-size: 20px;
  }
  .overview {
    padding-top: 48px;
  }
  .sec {
    padding-top: 136px;
  }
  .two {
    display: grid;
    gap: 40px 72px;
    align-items: center;
  }
  .under {
    margin-top: 36px;
  }
  .fade {
    position: relative;
    margin-top: 8px;
  }
  .fade::after {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: linear-gradient(var(--bg), rgb(10 11 14 / 0) 14%, rgb(10 11 14 / 0) 84%, var(--bg));
  }
  .fade :global(.full) {
    height: clamp(480px, 50vw, 1000px);
    border-radius: 0;
    outline: 0;
    object-fit: cover;
    object-position: 0 12%;
  }
  .power {
    grid-template-columns: minmax(0, 8fr) minmax(0, 4fr);
    padding-top: 24px;
  }
  .items {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  }
  .calcs {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    align-items: end;
  }
  .calcs p {
    max-width: var(--measure);
  }
  .optimize {
    grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
  }
  .games {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
  }
  figcaption {
    margin-top: 12px;
    color: var(--fg-1);
  }
  .lists {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
  }
  .lists h2 {
    margin-bottom: 28px;
  }
  .get {
    position: relative;
    z-index: 2;
    margin-top: -92px;
  }
  .gethead {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    justify-content: space-between;
    gap: 12px 48px;
    margin-bottom: 28px;
  }
  table {
    width: 100%;
    border-collapse: collapse;
  }
  th,
  td {
    padding: 18px 24px 18px 0;
    border-top: 1px solid var(--line);
    vertical-align: top;
  }
  .size {
    min-width: 7em;
    font-variant-numeric: tabular-nums;
    padding-right: 0;
    text-align: right;
    white-space: nowrap;
  }
  .version {
    min-height: 1.55em;
    margin-top: 6px;
    font-size: 16px;
  }
  .version a {
    color: var(--fg-1);
  }

  @media (max-width: 1080px) {
    .art:not(.low)::after {
      background: linear-gradient(rgb(10 11 14 / 0.88), rgb(10 11 14 / 0.6) 96px, rgb(10 11 14 / 0) 170px, rgb(10 11 14 / 0) 56%, var(--bg) 97%);
    }
    .intro {
      grid-template-columns: minmax(0, 1fr);
      margin-top: -56px;
    }
  }
  @media (max-width: 820px) {
    .two {
      grid-template-columns: minmax(0, 1fr);
    }
    .sec {
      padding-top: 88px;
    }
    .txt {
      order: -1;
    }
    main :global(.big) {
      height: 430px;
      object-fit: cover;
      object-position: 0 0;
    }
    .overview :global(.big) {
      object-position: 44% 0;
    }
    .calcs {
      row-gap: 18px;
    }
    .fade :global(.full) {
      height: 440px;
      object-position: 18% 0;
    }
    .art img {
      height: 330px;
      object-position: 43% 50%;
    }
    .art:not(.low) {
      padding-top: 104px;
    }
    .art:not(.low)::after {
      top: 104px;
      background: linear-gradient(var(--bg), rgb(10 11 14 / 0) 22%, rgb(10 11 14 / 0) 56%, var(--bg) 97%);
    }
    th,
    td,
    .size {
      display: block;
      padding: 0;
      border: 0;
      text-align: left;
    }
    tr {
      display: block;
      padding: 14px 0;
      border-top: 1px solid var(--line);
    }
  }
</style>
