<script lang="ts">
  import Team from "#lib/components/Team.svelte";
  import TextPage from "#lib/components/TextPage.svelte";
  import { TEAM_PAGE } from "#lib/content.js";
</script>

<TextPage page={TEAM_PAGE} cta>
  <Team />
</TextPage>
