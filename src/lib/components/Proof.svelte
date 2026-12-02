<script lang="ts">
  import { CORPUS_BUILDS, PROOF } from "#lib/content.js";
</script>

<section class="proof wrap" aria-labelledby="proof-title">
  <div class="copy">
    <h2 class="section-title" id="proof-title">Every number comes from Path of Building.</h2>
    <p>
      PoB Redux runs Path of Building Community’s own calculation code. The only changes are bug fixes that Path of
      Building has not released yet.
    </p>
    <p>Changes are tested on <span class="mono">{CORPUS_BUILDS}</span> real player builds from both games, and every number that moves is reviewed.</p>
    <p><a class="link" href="/faq#faq-are-the-numbers-the-same-as-path-of-building">How PoB Redux uses Path of Building</a></p>
  </div>

  <figure class="sheet">
    <div class="head">
      <p class="name">{PROOF.build}</p>
      <p class="class">{PROOF.level} <span>{PROOF.ascendancy}</span></p>
    </div>
    {#each PROOF.groups as g (g.title)}
      <div class="group">
        <p class="group-title">{g.title}</p>
        <dl>
          {#each g.rows as r (r.label)}
            <div>
              <dt style:color={r.tone ? `var(--c-${r.tone})` : undefined}>{r.label}</dt>
              <dd class="mono">{r.value}</dd>
            </div>
          {/each}
        </dl>
      </div>
    {/each}
    <p class="engine mono">{PROOF.engine}</p>
    <figcaption>{PROOF.source}</figcaption>
  </figure>
</section>

<style>
  .proof {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 440px);
    gap: 40px clamp(40px, 6vw, 112px);
    align-items: start;
    padding-top: 48px;
    padding-bottom: 40px;
  }
  .copy {
    display: flex;
    flex-direction: column;
    gap: 14px;
    max-width: 46ch;
    color: var(--fg-1);
    font-size: var(--fs-lead);
    line-height: 1.5;
  }
  .copy h2 {
    margin-bottom: 6px;
    color: var(--fg-0);
  }
  .copy .mono {
    color: var(--fg-0);
  }
  .sheet {
    margin: 0;
    overflow: hidden;
    border: 1px solid var(--line-1);
    border-radius: var(--r-2);
    background: var(--bg-1);
    font-size: 14px;
  }
  .head {
    padding: 14px 16px 12px;
    border-bottom: 1px solid var(--line-1);
  }
  .name {
    color: var(--fg-0);
    font-size: var(--fs-body);
    font-weight: 500;
  }
  .class {
    color: var(--fg-2);
    font-size: var(--fs-md);
  }
  .class span {
    color: var(--c-class);
  }
  .group + .group {
    border-top: 1px solid var(--line-1);
  }
  .group-title {
    padding: 7px 16px;
    border-bottom: 1px solid var(--line-0);
    background: var(--bg-2);
    color: var(--fg-2);
    font-size: var(--fs-xs);
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  dl {
    margin: 0;
    padding: 6px 0;
  }
  dl div {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    padding: 3px 16px;
  }
  dt {
    color: var(--fg-0);
  }
  dd {
    margin: 0;
    color: var(--fg-0);
  }
  .engine {
    padding: 8px 16px;
    border-top: 1px solid var(--line-1);
    color: var(--fg-2);
    font-size: var(--fs-xs);
  }
  figcaption {
    padding: 0 16px 12px;
    color: var(--fg-2);
    font-size: var(--fs-sm);
  }

  @media (max-width: 860px) {
    .proof {
      grid-template-columns: minmax(0, 1fr);
      padding-top: 56px;
    }
  }
</style>
