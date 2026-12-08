<script lang="ts">
  import { onMount } from "svelte";
  import Icon from "./Icon.svelte";
  import { ASSET_V } from "#lib/asset-version.js";
  import { LANGUAGE_BAND, LANGUAGES } from "#lib/content.js";
  import { theme } from "#lib/theme.svelte.js";

  const STEP_MS = 3200;
  const SIZES = "(min-width: 1440px) 1152px, (min-width: 961px) calc(100vw - 288px), calc(100vw - 32px)";

  let index = $state(0);
  let under = $state<number | null>(null);
  let playing = $state(true);
  let seen = $state(false);
  let pageVisible = $state(true);
  let reduce = $state(false);
  let section: HTMLElement;
  let tabs: HTMLButtonElement[] = $state([]);

  const running = $derived(playing && seen && pageVisible);
  const active = $derived(LANGUAGES[index]);

  function shot(code: string) {
    const dir = theme.isLight ? "/assets/langs/light" : "/assets/langs";
    return {
      src: `${dir}/${code}-1600.webp?v=${ASSET_V}`,
      srcset: `${dir}/${code}-1000.webp?v=${ASSET_V} 1000w, ${dir}/${code}-1600.webp?v=${ASSET_V} 1600w, ${dir}/${code}.webp?v=${ASSET_V} 2400w`,
    };
  }

  function preload(i: number) {
    const img = new Image();
    img.sizes = SIZES;
    const s = shot(LANGUAGES[i].code);
    img.srcset = s.srcset;
    img.src = s.src;
    return img.decode().catch(() => {});
  }

  let pending = 0;
  async function show(i: number) {
    const ticket = ++pending;
    await preload(i);
    if (ticket !== pending || i === index) return;
    under = reduce ? null : index;
    index = i;
  }

  function pick(i: number) {
    playing = false;
    show(i);
  }

  function onkeydown(e: KeyboardEvent, i: number) {
    const n = LANGUAGES.length;
    const next = (i + 1) % n;
    const prev = (i - 1 + n) % n;
    const to = { ArrowDown: next, ArrowRight: next, ArrowUp: prev, ArrowLeft: prev, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    tabs[to]?.focus();
    pick(to);
  }

  $effect(() => {
    if (seen) preload((index + 1) % LANGUAGES.length);
  });

  onMount(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      reduce = motion.matches;
      if (reduce) playing = false;
    };
    syncMotion();
    motion.addEventListener("change", syncMotion);

    const syncPage = () => (pageVisible = document.visibilityState === "visible");
    document.addEventListener("visibilitychange", syncPage);

    const observer = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.35 });
    observer.observe(section);

    return () => {
      motion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncPage);
      observer.disconnect();
    };
  });
</script>

<section class="langs wrap" aria-labelledby="langs-title" style:--step="{STEP_MS}ms" bind:this={section}>
  <div class="head">
    <div class="copy">
      <h2 class="section-title" id="langs-title">{LANGUAGE_BAND.title}</h2>
      <p>{LANGUAGE_BAND.body}</p>
    </div>
    <button
      type="button"
      class="btn icon"
      aria-label={playing ? "Stop cycling languages" : "Cycle through languages"}
      onclick={() => (playing = !playing)}
    >
      <Icon name={playing ? "pause" : "play"} />
    </button>
  </div>

  <div class="body">
    <div class="tabs" role="tablist" aria-label="Language" aria-orientation="vertical">
      {#each LANGUAGES as l, i (l.code)}
        <button
          type="button"
          role="tab"
          id="lang-tab-{l.code}"
          lang={l.code}
          aria-selected={i === index}
          aria-controls="langs-panel"
          tabindex={i === index ? 0 : -1}
          class:on={i === index}
          bind:this={tabs[i]}
          onclick={() => pick(i)}
          onkeydown={(e) => onkeydown(e, i)}
        >
          {l.name}
          {#if i === index && playing}
            <span class="timer" class:paused={!running} aria-hidden="true" onanimationend={() => show((index + 1) % LANGUAGES.length)}></span>
          {/if}
        </button>
      {/each}
    </div>

    <div class="view">
      <div
        class="stage"
        id="langs-panel"
        role="tabpanel"
        aria-labelledby="lang-tab-{active.code}"
        style:aspect-ratio="{LANGUAGE_BAND.width} / {LANGUAGE_BAND.height}"
      >
        {#if under !== null}
          {@const s = shot(LANGUAGES[under].code)}
          <img class="under" src={s.src} srcset={s.srcset} sizes={SIZES} alt="" width={LANGUAGE_BAND.width} height={LANGUAGE_BAND.height} />
        {/if}
        {#key index}
          {@const s = shot(active.code)}
          <img
            class:fade={under !== null && !reduce}
            src={s.src}
            srcset={s.srcset}
            sizes={SIZES}
            alt={LANGUAGE_BAND.alt(active.name)}
            width={LANGUAGE_BAND.width}
            height={LANGUAGE_BAND.height}
            loading="lazy"
            decoding="async"
            onanimationend={() => (under = null)}
          />
        {/key}
      </div>
      <p class="note" aria-live={playing ? "off" : "polite"}>{active.note ?? ""}</p>
    </div>
  </div>
</section>

<style>
  .langs {
    padding-top: 96px;
    padding-bottom: 24px;
  }
  .head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
  }
  .copy {
    display: flex;
    flex-direction: column;
    gap: 10px;
    max-width: 52ch;
  }
  .copy p {
    color: var(--fg-1);
    font-size: var(--fs-lead);
    line-height: 1.5;
  }

  .body {
    display: grid;
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 20px 40px;
    align-items: start;
    margin-top: 32px;
  }

  .stage {
    position: relative;
    border: 1px solid var(--line-1);
    border-radius: var(--r-2);
    background: var(--bg-1);
    box-shadow: var(--shadow-crop);
    overflow: hidden;
  }
  .stage img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .fade {
    animation: fade-in 500ms var(--ease-out) both;
  }
  @keyframes fade-in {
    from {
      opacity: 0;
    }
  }

  .tabs {
    display: grid;
  }
  .tabs button {
    position: relative;
    appearance: none;
    padding: 9px 0 9px 16px;
    border: 0;
    border-left: 1px solid var(--line-1);
    background: none;
    color: var(--fg-2);
    font: inherit;
    font-size: var(--fs-body);
    line-height: 1.5;
    text-align: left;
    cursor: pointer;
    transition:
      color 120ms linear,
      border-color 120ms linear;
  }
  .tabs button:hover {
    color: var(--fg-1);
  }
  .tabs button.on {
    border-left-color: var(--line-2);
    color: var(--fg-0);
  }
  .tabs button.on:not(:has(.timer)) {
    border-left-color: var(--fg-0);
  }
  .tabs button:focus-visible {
    outline: 2px solid var(--focus);
    outline-offset: 2px;
  }
  .timer {
    position: absolute;
    top: 0;
    left: -1px;
    width: 1px;
    height: 100%;
    background: var(--fg-0);
    transform-origin: top;
    animation: run var(--step) linear both;
  }
  .timer.paused {
    animation-play-state: paused;
  }
  @keyframes run {
    from {
      transform: scaleY(0);
    }
  }

  .note {
    min-height: 1.5em;
    margin-top: 12px;
    color: var(--fg-2);
    font-size: 14px;
    line-height: 1.5;
  }

  @media (max-width: 960px) {
    .body {
      grid-template-columns: minmax(0, 1fr);
    }
    .tabs {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 4px 16px;
    }
  }
  @media (max-width: 720px) {
    .langs {
      padding-top: 72px;
    }
  }
  @media (max-width: 560px) {
    .tabs {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 4px 12px;
    }
    .tabs button {
      padding-left: 12px;
    }
    .note {
      min-height: 3em;
    }
  }
</style>
