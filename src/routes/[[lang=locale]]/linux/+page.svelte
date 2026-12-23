<script lang="ts">
  import BuildFolders from "#lib/components/BuildFolders.svelte";
  import LinuxPackages from "#lib/components/LinuxPackages.svelte";
  import Rich from "#lib/components/Rich.svelte";
  import TextPage from "#lib/components/TextPage.svelte";
  import { release } from "#lib/release.svelte.js";

  let { data } = $props();
</script>

<TextPage doc={data.doc} art="linux">
  <section class="block">
    <div>
      <h2>{data.doc.install}</h2>
      <p class="get"><a class="btn" href={release.href("appimage")}>{data.common.download.linux}</a></p>
    </div>
    <div>
      <LinuxPackages packages={data.install.linux.packages} />
      <p class="note"><Rich text={data.install.linux.note} /></p>
    </div>
  </section>
  <BuildFolders t={data.install.builds} />
</TextPage>
