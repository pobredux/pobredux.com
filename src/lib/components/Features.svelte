<script lang="ts">
  import { FEATURES, SLIDES } from "#lib/content.js";
  import { theme } from "#lib/theme.svelte.js";

  let { onview }: { onview?: (i: number) => void } = $props();
</script>

<section class="features wrap" id="features" aria-labelledby="features-title">
  <h2 class="section-title" id="features-title">Same engine as Path of Building. Same numbers.</h2>
  <dl>
    {#each FEATURES as f (f.title)}
      <div>
        <dt>{f.title}</dt>
        <dd>{f.body}</dd>
      </div>
    {/each}
  </dl>
  <p class="more-links">
    See how to <a class="link" href="/import">import builds from pobb.in, Maxroll, Mobalytics and poe.ninja</a>, or read <a class="link" href="/faq">what PoB Redux adds to Path of Building</a>.
  </p>

  <div class="shots" id="screenshots" aria-label="App screenshots">
    {#each SLIDES as s, i (s.id)}
      <button type="button" class="shot" onclick={() => onview?.(i)}>
        <img
          src="/assets/shots/{theme.isLight ? 'light/' : ''}{s.id}-800.webp"
          alt={s.alt}
          width="800"
          height="505"
          loading="lazy"
          decoding="async"
        />
        <span>{s.caption}</span>
      </button>
    {/each}
  </div>
</section>

<style>
  .features {
    padding-top: 112px;
    padding-bottom: 24px;
  }
  h2 {
    max-width: 18ch;
  }
  dl {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0 32px;
    margin: 40px 0 0;
  }
  div {
    padding: 18px 0 22px;
    border-top: 1px solid var(--line-1);
  }
  dt {
    color: var(--fg-0);
    font-size: var(--fs-body);
    font-weight: 500;
  }
  dd {
    margin: 4px 0 0;
    color: var(--fg-2);
    font-size: 14px;
    line-height: 1.5;
    text-wrap: pretty;
  }
  .more-links {
    margin-top: 12px;
    color: var(--fg-2);
    font-size: 14px;
  }
  .shots {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 24px 16px;
    margin-top: 48px;
  }
  .shot {
    appearance: none;
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 0;
    border: 0;
    background: none;
    color: var(--fg-2);
    font: inherit;
    font-size: var(--fs-sm);
    line-height: 1.4;
    text-align: left;
    cursor: pointer;
    transition: color 120ms linear;
  }
  .shot img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 1840 / 1162;
    border: 1px solid var(--line-1);
    border-radius: var(--r-2);
    background: var(--bg-1);
    transition: border-color 120ms linear;
  }
  .shot:hover {
    color: var(--fg-0);
  }
  .shot:hover img {
    border-color: var(--line-2);
  }

  @media (max-width: 960px) {
    dl {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .shots {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @media (max-width: 720px) {
    .features {
      padding-top: 80px;
    }
    dl {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0 20px;
    }
  }
</style>
