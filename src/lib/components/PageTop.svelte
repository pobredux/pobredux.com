<script lang="ts">
  import type { Snippet } from "svelte";
  import Nav from "./Nav.svelte";
  import Rich from "./Rich.svelte";
  import { ASSET_V } from "#lib/asset-version.js";

  let { art, alt, title, lede, children }: { art: string; alt: string; title: string; lede: string; children?: Snippet } = $props();
</script>

<header>
  <img src="/assets/art/{art}.webp?v={ASSET_V}" {alt} width="1500" height="860" fetchpriority="high" />
  <Nav />
  <div class="wrap">
    <h1>{title}</h1>
    <p class="lead"><Rich text={lede} /></p>
    {@render children?.()}
  </div>
</header>

<style>
  header {
    position: relative;
    display: flex;
    align-items: end;
    min-height: 440px;
    padding: 130px 0 44px;
  }
  img {
    position: absolute;
    right: 0;
    top: 0;
    width: min(860px, 72%);
    height: 100%;
    object-fit: cover;
    object-position: 50% 35%;
  }
  header::after {
    content: "";
    position: absolute;
    inset: 0;
    background:
      linear-gradient(90deg, var(--bg) 30%, rgb(10 11 14 / 0.1) 62%, rgb(10 11 14 / 0) 82%, var(--bg)),
      linear-gradient(rgb(10 11 14 / 0.6), rgb(10 11 14 / 0) 30%, rgb(10 11 14 / 0) 60%, var(--bg));
  }
  .wrap {
    position: relative;
    z-index: 2;
    width: 100%;
  }
  h1 {
    max-width: 14em;
  }
  .lead {
    max-width: 26em;
    font-size: 20px;
  }

  @media (max-width: 1080px) {
    img {
      width: 62%;
    }
    header::after {
      background:
        linear-gradient(90deg, var(--bg) 40%, rgb(10 11 14 / 0.25) 78%, rgb(10 11 14 / 0.1)),
        linear-gradient(rgb(10 11 14 / 0.8), rgb(10 11 14 / 0) 36%, rgb(10 11 14 / 0) 60%, var(--bg));
    }
    .lead {
      max-width: 24em;
    }
  }
  @media (max-width: 820px) {
    header {
      min-height: 420px;
      padding: 250px 0 16px;
    }
    img {
      width: 100%;
      height: 330px;
    }
    header::after {
      background: linear-gradient(rgb(10 11 14 / 0.85), rgb(10 11 14 / 0.1) 130px, rgb(10 11 14 / 0.2) 210px, var(--bg) 326px);
    }
  }
</style>
