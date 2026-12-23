<script lang="ts">
  import { page } from "$app/state";
  import { namedLink } from "#lib/links.js";
  import { localePath } from "#lib/locales.js";
  import { release, type Kind } from "#lib/release.svelte.js";
  import { parse, type Part } from "#lib/rich.js";

  let { text }: { text: string } = $props();

  const KINDS = ["exe", "dmg", "appimage", "deb", "rpm"];
  // Thai line breaking does not know the loanword for "build" and splits it.
  const parts = $derived(parse(text.replaceAll("บิลด์", "บิ\u2060ลด์")));

  function href(target: string) {
    if (target.startsWith("/")) return localePath(page.data.locale, target);
    return KINDS.includes(target) ? release.href(target as Kind) : namedLink(target);
  }
</script>

{#snippet render(list: Part[])}{#each list as p, i (i)}{#if "text" in p}{p.text}{:else if "code" in p}<code translate="no">{p.code}</code>{:else}<a href={href(p.target)}>{@render render(p.parts)}</a>{/if}{/each}{/snippet}

{@render render(parts)}
