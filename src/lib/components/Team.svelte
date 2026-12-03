<script lang="ts">
  import RichText from "./RichText.svelte";
  import { REPO_URL, TEAM, githubProfile, mergedChanges, teamAvatar } from "#lib/content.js";

  const { lead, members, contributors } = TEAM;
</script>

<ul class="people" aria-label="Team">
  <li class="person">
    <img class="face lead" src={lead.image} alt="" width="160" height="160" fetchpriority="high" />
    <div class="who">
      <h2 class="name"><a href={githubProfile(lead.login)}>{lead.name}</a></h2>
      <p class="role">{lead.role}</p>
      <p class="text"><RichText parts={lead.about} /></p>
    </div>
  </li>
  {#each members as m (m.login)}
    <li class="person">
      <img class="face" src={teamAvatar(m.login)} alt="" width="64" height="64" />
      <div class="who">
        <h2 class="name"><a href={githubProfile(m.login)} translate="no">{m.login}</a></h2>
        <p class="role">{m.role}</p>
        <p class="text">{m.about}</p>
      </div>
    </li>
  {/each}
</ul>

{#if contributors.length}
  <section class="doc-section" aria-labelledby="team-contributors">
    <h2 id="team-contributors">Contributors</h2>
    <div class="contributors">
      <p class="text">People outside the team who have sent changes. Each name links to their merged pull requests.</p>
      <ul>
        {#each contributors as login (login)}
          <li>
            <a class="link" href={mergedChanges(login)} translate="no">
              <img src={teamAvatar(login)} alt="" width="24" height="24" loading="lazy" />{login}
            </a>
          </li>
        {/each}
      </ul>
      <p class="text">Thanks to everyone who has sent a change. The full list is on <a class="link" href="{REPO_URL}/graphs/contributors">GitHub</a>.</p>
    </div>
  </section>
{/if}

<style>
  .people {
    margin: 56px 0 0;
    padding: 0;
    border-bottom: 1px solid var(--line-0);
    list-style: none;
  }
  .person {
    display: grid;
    grid-template-columns: var(--rail) minmax(0, var(--measure));
    gap: 16px var(--rail-gap);
    padding: 32px 0;
    border-top: 1px solid var(--line-0);
  }
  .face {
    display: block;
    width: 64px;
    height: 64px;
    border: 1px solid var(--line-1);
    border-radius: var(--r-2);
    background: var(--bg-2);
    object-fit: cover;
  }
  .face.lead {
    width: 160px;
    height: 160px;
  }
  .who {
    min-width: 0;
  }
  .name {
    font-size: 20px;
    font-weight: 500;
    letter-spacing: -0.01em;
    overflow-wrap: anywhere;
  }
  .name a {
    text-decoration: underline;
    text-decoration-color: var(--fg-2);
    text-underline-offset: 4px;
    transition: text-decoration-color 120ms linear;
  }
  .name a:hover {
    text-decoration-color: var(--fg-0);
  }
  .role {
    margin-top: 2px;
    color: var(--fg-2);
    font-size: var(--fs-md);
  }
  .text {
    margin-top: 12px;
    color: var(--fg-1);
  }
  .contributors {
    padding-top: 16px;
    border-top: 1px solid var(--line-0);
  }
  .contributors .text:first-child {
    margin-top: 0;
  }
  .contributors ul {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 20px;
    margin: 12px 0 0;
    padding: 0;
    list-style: none;
  }
  .contributors li {
    min-width: 0;
  }
  .contributors a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 32px;
    overflow-wrap: anywhere;
  }
  .contributors img {
    flex: none;
    border: 1px solid var(--line-1);
    border-radius: var(--r-1);
    background: var(--bg-2);
  }

  @media (pointer: coarse) {
    .contributors a {
      min-height: 44px;
    }
  }
  @media (max-width: 860px) {
    .person {
      grid-template-columns: 64px minmax(0, var(--measure));
      gap: 16px 20px;
    }
    .face.lead,
    .face.lead + .who {
      grid-column: 1 / -1;
    }
    .face.lead {
      width: 120px;
      height: 120px;
    }
  }
</style>
