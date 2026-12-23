<script lang="ts">
  import { page } from "$app/state";
  import { ASSET_V } from "#lib/asset-version.js";
  import { SHOTS, type ShotName } from "#lib/shots.js";

  let { name, alt, sizes, eager = false, class: klass = "" }: { name: ShotName; alt: string; sizes: string; eager?: boolean; class?: string } = $props();

  const [width, height] = $derived(SHOTS[name]);
  const src = $derived(`/assets/shots/${page.data.locale}/${name}`);
</script>

<img
  class={["shot", klass]}
  src="{src}.webp?v={ASSET_V}"
  srcset="{src}-1000.webp?v={ASSET_V} 1000w, {src}.webp?v={ASSET_V} {width}w"
  {sizes}
  {width}
  {height}
  {alt}
  loading={eager ? "eager" : "lazy"}
/>
