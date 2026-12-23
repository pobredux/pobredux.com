<script lang="ts">
  import TextPage from "#lib/components/TextPage.svelte";
  import { fill, plain } from "#lib/rich.js";
  import { CORPUS_BUILDS } from "#lib/team.js";

  let { data } = $props();

  const doc = $derived({
    ...data.doc,
    sections: data.doc.sections.map((s) => ({
      ...s,
      items: s.items.map((i) => ({ ...i, text: fill(i.text, { builds: CORPUS_BUILDS.toLocaleString(data.locale) }) })),
    })),
  });
  const QUESTIONS = 3;
  const graph = $derived([
    {
      "@type": "FAQPage",
      mainEntity: doc.sections
        .slice(0, QUESTIONS)
        .flatMap((s) => s.items)
        .map((i) => ({ "@type": "Question", name: i.term, acceptedAnswer: { "@type": "Answer", text: plain(i.text) } })),
    },
  ]);
</script>

<TextPage {doc} art="faq" {graph} />
