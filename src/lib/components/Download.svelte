<script lang="ts">
  import { page } from "$app/state";
  import Rich from "./Rich.svelte";
  import { release } from "#lib/release.svelte.js";

  let copied = $state(false);

  const d = $derived(page.data.common.download);

  async function share() {
    const url = location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: "PoB Redux", url });
      } catch {}
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      copied = true;
      setTimeout(() => (copied = false), 2500);
    } catch {}
  }
</script>

<div class="on windows">
  <a class="btn" href={release.href("exe")}>{d.windows}</a>
  <p><Rich text={d.alsoWindows} /></p>
</div>
<div class="on mac">
  <a class="btn" href={release.href("dmg")}>{d.mac}</a>
  <p><Rich text={d.alsoMac} /></p>
</div>
<div class="on linux">
  <a class="btn" href={release.href("appimage")}>{d.linux}</a>
  <p><Rich text={d.alsoLinux} /></p>
</div>
<div class="on other">
  <p class="phone">{d.phone}</p>
  <button type="button" class="btn" aria-live="polite" onclick={share}>{copied ? d.copied : d.share}</button>
</div>

<style>
  .on {
    display: none;
  }
  .on p {
    margin-top: 12px;
    font-size: 16px;
  }
  .on .phone {
    max-width: 24em;
    margin: 0 0 14px;
  }
  :global(html:not([data-os])) .windows,
  :global(html[data-os="windows"]) .windows,
  :global(html[data-os="mac"]) .mac,
  :global(html[data-os="linux"]) .linux,
  :global(html[data-os="other"]) .other {
    display: block;
  }
</style>
