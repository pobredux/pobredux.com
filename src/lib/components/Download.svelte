<script lang="ts">
  import Icon from "./Icon.svelte";
  import { AUR_URL } from "#lib/content.js";
  import { release, RELEASES_URL } from "#lib/release.svelte.js";

  let copied = $state(false);

  async function share() {
    const url = `${location.origin}/`;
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

<div class="download">
  <div class="phone if-other">
    <p>PoB Redux is a desktop app for Windows, macOS and Linux. Send this page to your computer to download it there.</p>
    <button type="button" class="btn primary lg" onclick={share}>Share or copy the link</button>
    <p class="meta" aria-live="polite">{copied ? "Link copied." : ""}</p>
    <details>
      <summary>All downloads</summary>
      <p>
        <a class="link" href={release.href("exe")}>Windows</a>
        <a class="link" href={release.href("dmg")}>macOS</a>
        <a class="link" href={release.href("appimage")}>Linux AppImage</a>
        <a class="link" href={RELEASES_URL}>All releases</a>
      </p>
    </details>
  </div>

  <div class="group win">
    <a class="btn primary lg" href={release.href("exe")}><Icon name="windows" />Download for Windows</a>
    <p class="meta">{release.meta("exe")}</p>
  </div>

  <div class="group mac">
    <a class="btn primary lg" href={release.href("dmg")}><Icon name="mac" />Download for macOS</a>
    <p class="meta">{release.meta("dmg")}</p>
  </div>

  <div class="group linux">
    <a class="btn primary lg" href={release.href("appimage")}><Icon name="linux" />Download for Linux</a>
    <p class="meta">{release.meta("appimage")}</p>
    <details>
      <summary>Other packages</summary>
      <p>
        <a class="link" href={release.href("deb")}>.deb</a>
        <a class="link" href={release.href("rpm")}>.rpm</a>
        <a class="link" href={AUR_URL}>AUR</a>
      </p>
      {#if release.hasOtherArch}
        <p>
          {release.otherArchName}:
          <a class="link" href={release.href("appimage-other")}>AppImage</a>
          <a class="link" href={release.href("deb-other")}>.deb</a>
          <a class="link" href={release.href("rpm-other")}>.rpm</a>
        </p>
      {/if}
    </details>
  </div>

  <p class="alt">
    <span class="if-windows">Also for <a class="link" href={release.href("dmg")}>macOS</a> and <a class="link" href={release.href("appimage")}>Linux</a>.</span>
    <span class="if-mac">Also for <a class="link" href={release.href("exe")}>Windows</a> and <a class="link" href={release.href("appimage")}>Linux</a>.</span>
    <span class="if-linux">Also for <a class="link" href={release.href("exe")}>Windows</a> and <a class="link" href={release.href("dmg")}>macOS</a>.</span>
    <a class="link" href={RELEASES_URL}>All releases</a>
  </p>
</div>

<style>
  .download {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  .group,
  .phone {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  .meta {
    min-height: 1lh;
    color: var(--fg-2);
    font-size: var(--fs-md);
  }
  .alt {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    color: var(--fg-2);
    font-size: var(--fs-md);
  }
  .phone > p:first-child {
    max-width: 360px;
    color: var(--fg-1);
    font-size: var(--fs-body);
  }
  details {
    color: var(--fg-2);
    font-size: var(--fs-md);
  }
  summary {
    width: fit-content;
    color: var(--fg-1);
    cursor: pointer;
  }
  summary:hover {
    color: var(--fg-0);
  }
  details p {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    margin-top: 6px;
  }

  :global(html[data-os="windows"]) :is(.mac, .linux),
  :global(html[data-os="mac"]) :is(.win, .linux),
  :global(html[data-os="linux"]) :is(.win, .mac),
  :global(html[data-os="other"]) :is(.win, .mac, .linux, .alt),
  :global(html:not([data-os="windows"])) .if-windows,
  :global(html:not([data-os="mac"])) .if-mac,
  :global(html:not([data-os="linux"])) .if-linux,
  :global(html:not([data-os="other"])) .if-other {
    display: none;
  }
</style>
