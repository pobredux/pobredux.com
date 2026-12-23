<script lang="ts">
  import TextPage from "#lib/components/TextPage.svelte";
  import { PLUGIN_CODE } from "#lib/plugin-code.js";

  let { data } = $props();
</script>

<TextPage doc={data.doc} art="developers" code={PLUGIN_CODE} />
