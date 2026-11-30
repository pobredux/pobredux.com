<script lang="ts">
  import Faq from "#lib/components/Faq.svelte";
  import TextPage from "#lib/components/TextPage.svelte";
  import { FAQ, FAQ_PAGE, plain } from "#lib/content.js";

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://pobredux.com/faq#faq",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
    })),
  }).replace(/</g, "\\u003c");

  const JSON_LD = `<script type="application/ld+json">${jsonLd}<` + `/script>`;
</script>

<svelte:head>
  {@html JSON_LD}
</svelte:head>

<TextPage page={FAQ_PAGE}>
  <Faq />
</TextPage>
