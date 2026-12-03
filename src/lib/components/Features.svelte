<script lang="ts">
  import { ASSET_V } from "#lib/asset-version.js";
  import { FEATURES, HIGHLIGHTS, SLIDES, type Highlight } from "#lib/content.js";

  let { onview }: { onview?: (i: number) => void } = $props();

  const [lead, ...rest] = HIGHLIGHTS;
  const parts = (text: string) => text.split(/([+-]?\d[\d,.]*%?)/);
  const slideIndex = (h: Highlight) => SLIDES.findIndex((s) => s.id === h.slide);
</script>

{#snippet crop(h: Highlight, sizes: string)}
  {@const img = { src: `/assets/shots/row-${h.id}.webp?v=${ASSET_V}`, srcset: `/assets/shots/row-${h.id}-700.webp?v=${ASSET_V} 700w, /assets/shots/row-${h.id}.webp?v=${ASSET_V} 1200w` }}
  {#if h.slide}
    <button type="button" class="crop" onclick={() => onview?.(slideIndex(h))}>
      <img src={img.src} srcset={img.srcset} {sizes} alt={h.alt} width="1200" height="900" loading="lazy" decoding="async" />
    </button>
  {:else}
    <img class="crop" src={img.src} srcset={img.srcset} {sizes} alt={h.alt} width="1200" height="900" loading="lazy" decoding="async" />
  {/if}
{/snippet}

{#snippet body(text: string)}
  {#each parts(text) as p, i (i)}{#if i % 2}<span class="mono">{p}</span>{:else}{p}{/if}{/each}
{/snippet}

<section class="features wrap" id="features" aria-labelledby="features-title">
  <h2 class="section-title" id="features-title">What PoB Redux adds</h2>

  <div class="lead">
    {@render crop(lead, "(min-width: 960px) 760px, 100vw")}
    <div class="text">
      <h3>{lead.title}</h3>
      <p>{@render body(lead.body)}</p>
    </div>
  </div>

  <div class="trio">
    {#each rest as h (h.id)}
      <div class="item">
        {@render crop(h, "(min-width: 960px) 460px, 100vw")}
        <h3>{h.title}</h3>
        <p>{@render body(h.body)}</p>
      </div>
    {/each}
  </div>

  <dl>
    {#each FEATURES as f (f.title)}
      <div>
        <dt>{f.title}</dt>
        <dd>{f.body}</dd>
      </div>
    {/each}
  </dl>

  <p class="more-links">
    <button type="button" class="btn" onclick={() => onview?.(0)}>See all {SLIDES.length} screenshots</button>
    <span>
      See how to <a class="link" href="/import">import builds from pobb.in, Maxroll, Mobalytics and poe.ninja</a>, or read
      <a class="link" href="/faq#faq-what-pob-redux-adds">what PoB Redux adds to Path of Building</a>.
    </span>
  </p>
</section>

<style>
  .features {
    padding-top: 96px;
    padding-bottom: 24px;
  }
  h3 {
    color: var(--fg-0);
    font-size: 20px;
    font-weight: 500;
    letter-spacing: -0.01em;
  }
  .crop {
    display: block;
    width: 100%;
    padding: 0;
    border: 1px solid var(--line-1);
    border-radius: var(--r-2);
    background: var(--bg-1);
    overflow: hidden;
  }
  button.crop {
    appearance: none;
    cursor: zoom-in;
    transition: border-color 120ms linear;
  }
  button.crop:hover {
    border-color: var(--line-2);
  }
  .crop img,
  img.crop {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 3;
  }
  .mono {
    color: var(--fg-0);
  }

  .lead {
    display: grid;
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    gap: 32px clamp(32px, 5vw, 80px);
    align-items: center;
    margin-top: 40px;
  }
  .lead .text {
    display: flex;
    flex-direction: column;
    gap: 10px;
    max-width: 40ch;
  }
  .lead h3 {
    font-size: 24px;
  }
  .lead p {
    color: var(--fg-1);
    font-size: var(--fs-lead);
    line-height: 1.5;
  }

  .trio {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 40px 24px;
    margin-top: 64px;
  }
  .item h3 {
    margin-top: 16px;
  }
  .item p {
    margin-top: 6px;
    color: var(--fg-1);
    font-size: var(--fs-body);
    line-height: 1.55;
  }

  dl {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0 32px;
    margin: 72px 0 0;
  }
  dl div {
    padding: 16px 0 20px;
    border-top: 1px solid var(--line-1);
  }
  dt {
    color: var(--fg-0);
    font-weight: 500;
  }
  dd {
    margin: 4px 0 0;
    color: var(--fg-2);
    font-size: 14px;
    line-height: 1.5;
  }

  .more-links {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 20px;
    margin-top: 20px;
    color: var(--fg-2);
    font-size: 14px;
  }

  @media (max-width: 960px) {
    .lead {
      grid-template-columns: minmax(0, 1fr);
    }
    .trio {
      grid-template-columns: minmax(0, 1fr);
      max-width: 640px;
    }
    dl {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0 20px;
    }
  }
  @media (max-width: 720px) {
    .features {
      padding-top: 72px;
    }
  }
  @media (max-width: 480px) {
    dl {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
