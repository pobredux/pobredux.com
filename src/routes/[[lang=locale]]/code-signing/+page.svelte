<script lang="ts">
  import TextPage from "#lib/components/TextPage.svelte";

  let { data } = $props();
</script>

<TextPage doc={data.doc} art="code-signing" />
