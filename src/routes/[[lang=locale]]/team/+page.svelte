<script lang="ts">
  import Rich from "#lib/components/Rich.svelte";
  import TextPage from "#lib/components/TextPage.svelte";
  import { CONTRIBUTORS, githubProfile, LEAD, MEMBERS, mergedChanges, teamAvatar } from "#lib/team.js";

  let { data } = $props();

  const t = $derived(data.doc);
</script>

<TextPage doc={t} art="team">
  <section class="block">
    <div class="who">
      <img src={LEAD.image} alt="" width="120" height="120" />
      <div>
        <h2><a href={githubProfile(LEAD.login)} translate="no">{LEAD.name}</a></h2>
        <p>{t.lead.role}</p>
      </div>
    </div>
    <p class="text"><Rich text={t.lead.about} /></p>
  </section>
  {#each MEMBERS as m (m)}
    <section class="block">
      <div class="who">
        <img class="small" src={teamAvatar(m)} alt="" width="64" height="64" />
        <div>
          <h2><a href={githubProfile(m)} translate="no">{m}</a></h2>
          <p>{t.member.role}</p>
        </div>
      </div>
      <p class="text"><Rich text={t.member.about} /></p>
    </section>
  {/each}
  <section class="block">
    <h2>{t.contributors.title}</h2>
    <div class="text">
      <p>{t.contributors.body}</p>
      <ul>
        {#each CONTRIBUTORS as login (login)}
          <li>
            <a href={mergedChanges(login)} translate="no"><img src={teamAvatar(login)} alt="" width="28" height="28" loading="lazy" />{login}</a>
          </li>
        {/each}
      </ul>
      <p><Rich text={t.contributors.thanks} /></p>
    </div>
  </section>
</TextPage>

<style>
  .who {
    display: flex;
    align-items: center;
    gap: 20px;
  }
  .who img {
    flex: none;
    width: 96px;
    height: 96px;
    border-radius: 5px;
    object-fit: cover;
  }
  .who .small {
    width: 64px;
    height: 64px;
  }
  h2 {
    overflow-wrap: anywhere;
    font-size: var(--h3);
  }
  .text {
    max-width: var(--measure);
  }
  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 24px;
    margin: 16px 0;
    padding: 0;
    list-style: none;
  }
  li a {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: 44px;
  }
  li img {
    border-radius: 3px;
  }
</style>
