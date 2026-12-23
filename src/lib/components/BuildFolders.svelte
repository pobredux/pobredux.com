<script lang="ts">
  let { t }: { t: { title: string; body: string; poe1: string; poe2: string } } = $props();
</script>

<section class="block" id="builds">
  <h2>{t.title}</h2>
  <div>
    <p>{t.body}</p>
    <dl class="rows">
      <div>
        <dt>{t.poe2}</dt>
        <dd><code translate="no">Documents/Path of Building (PoE2)/Builds</code></dd>
      </div>
      <div>
        <dt>{t.poe1}</dt>
        <dd><code translate="no">Documents/Path of Building/Builds</code></dd>
      </div>
    </dl>
  </div>
</section>

<style>
  dl {
    margin-top: 20px;
  }
</style>
