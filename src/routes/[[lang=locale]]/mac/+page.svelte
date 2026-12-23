<script lang="ts">
  import BuildFolders from "#lib/components/BuildFolders.svelte";
  import Steps from "#lib/components/Steps.svelte";
  import TextPage from "#lib/components/TextPage.svelte";
  import { release } from "#lib/release.svelte.js";

  let { data } = $props();
</script>

<TextPage doc={data.doc} art="mac">
  <section class="block">
    <div>
      <h2>{data.doc.install}</h2>
      <p class="get"><a class="btn" href={release.href("dmg")}>{data.common.download.mac}</a></p>
    </div>
    <div>
      <Steps steps={data.install.mac.steps} />
      <p class="note">{data.install.mac.note}</p>
    </div>
  </section>
  <BuildFolders t={data.install.builds} />
</TextPage>
