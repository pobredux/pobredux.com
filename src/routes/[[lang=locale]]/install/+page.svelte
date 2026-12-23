<script lang="ts">
  import { page } from "$app/state";
  import BuildFolders from "#lib/components/BuildFolders.svelte";
  import Footer from "#lib/components/Footer.svelte";
  import LinuxPackages from "#lib/components/LinuxPackages.svelte";
  import PageTop from "#lib/components/PageTop.svelte";
  import Rich from "#lib/components/Rich.svelte";
  import Seo from "#lib/components/Seo.svelte";
  import Steps from "#lib/components/Steps.svelte";
  import { localePath } from "#lib/locales.js";
  import { release } from "#lib/release.svelte.js";
  import { fill } from "#lib/rich.js";

  let { data } = $props();

  const t = $derived(data.doc);
  const d = $derived(data.common.download);
  const version = $derived(
    release.tag ? fill(data.common.table.version, { version: release.tag.replace(/^v/, ""), date: release.date(page.data.locale) ?? "" }) : "",
  );
</script>

<Seo title={t.title} description={t.description} image="og-install" />

<PageTop art="install" alt={t.artAlt} title={t.title} lede={t.lede}>
  <p class="version">{version}</p>
</PageTop>
<main id="main" class="wrap">
  <section class="block" id="windows">
    <div>
      <h2>Windows</h2>
      <p class="get"><a class="get-windows" href={release.href("exe")}>{d.windows}</a></p>
    </div>
    <Steps steps={t.windows.steps} />
  </section>
  <section class="block" id="mac">
    <div>
      <h2>macOS</h2>
      <p class="get"><a class="get-mac" href={release.href("dmg")}>{d.mac}</a></p>
    </div>
    <div>
      <Steps steps={t.mac.steps} />
      <p class="note">{t.mac.note}</p>
      <p class="note"><a href={localePath(page.data.locale, "/mac")}>{t.mac.guide}</a></p>
    </div>
  </section>
  <section class="block" id="linux">
    <div>
      <h2>Linux</h2>
      <p class="get"><a class="get-linux" href={release.href("appimage")}>{d.linux}</a></p>
    </div>
    <div>
      <LinuxPackages packages={t.linux.packages} />
      <p class="note"><Rich text={t.linux.note} /></p>
      <p class="note"><a href={localePath(page.data.locale, "/linux")}>{t.linux.guide}</a></p>
    </div>
  </section>
  <BuildFolders t={t.builds} />
</main>
<Footer />

<style>
  main {
    padding-top: 24px;
  }
  .version {
    min-height: 1.55em;
    margin-top: 10px;
    color: var(--fg-2);
    font-size: 16px;
  }
</style>
