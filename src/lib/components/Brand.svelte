<script lang="ts">
  let { href }: { href: string } = $props();
</script>

<a class="brand" {href} translate="no">
  <svg viewBox="142 142 740 740" aria-hidden="true" focusable="false">
    <path d="M338 142H702V282H422V422H282V198A56 56 0 0 1 338 142Z" />
    <path d="M742 142H882V282H742Z" />
    <path d="M742 322H882V546A56 56 0 0 1 826 602H462V462H742Z" />
    <path class="r" d="M142 462H366A56 56 0 0 1 422 518V882H282V602H142Z" />
  </svg>
  POB REDUX
</a>

<style>
  .brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: 44px;
    font-family: Figtree, system-ui, sans-serif;
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-decoration: none;
    white-space: nowrap;
  }
  svg {
    width: 20px;
    height: 20px;
    fill: var(--fg);
  }
  .r {
    fill: #457cfd;
  }
</style>
