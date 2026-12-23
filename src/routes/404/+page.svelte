<script lang="ts">
  import { ASSET_V } from "#lib/asset-version.js";
  import Brand from "#lib/components/Brand.svelte";
  import { localePath } from "#lib/locales.js";

  let { data } = $props();

  // csr is off here, so the head script sets the page language and this sheet shows the matching text.
  const sheet = $derived(`<style>${data.texts.map((t) => `html[lang="${t.locale}"] .t-${t.locale}`).join(",")}{display:block}</` + `style>`);
</script>

<svelte:head>
  <title>404 · PoB Redux</title>
  <meta name="robots" content="noindex" />
  {@html sheet}
</svelte:head>

<div class="bar"><Brand href="/" /></div>
<main>
  <img src="/assets/art/lost.webp?v={ASSET_V}" alt="" width="1500" height="860" />
  {#each data.texts as t (t.locale)}
    <div class="text t-{t.locale}" lang={t.locale}>
      <h1>{t.title}</h1>
      <p>{t.body}</p>
      <p><a href={localePath(t.locale, "/")}>{t.home}</a></p>
    </div>
  {/each}
</main>

<style>
  .bar {
    position: absolute;
    inset: 0 0 auto;
    z-index: 3;
    padding: 20px max(var(--gutter), calc(50% - 576px));
  }
  main {
    position: relative;
    min-height: 860px;
    padding: 500px var(--gutter) 80px;
    text-align: center;
  }
  img {
    position: absolute;
    left: 50%;
    top: 40px;
    width: min(900px, 100%);
    height: 516px;
    object-fit: cover;
    transform: translateX(-50%);
    filter: brightness(1.9);
    mask-image: radial-gradient(closest-side, #000 45%, transparent 96%);
  }
  .text {
    position: relative;
    display: none;
  }
  p {
    margin-top: 18px;
  }
</style>
