<script lang="ts">
  import RichText from "./RichText.svelte";
  import { REPO_URL, TEAM, githubAvatar, githubProfile } from "#lib/content.js";

  const { lead, members, contributors } = TEAM;
</script>

<section aria-labelledby="team-lead">
  <h2 id="team-lead">Project lead</h2>
  <div class="body">
    <div class="person lead">
      <figure>
        <img src={lead.image} alt="" width="160" height="160" />
        <figcaption class="mono"><a href={githubProfile(lead.login)}>github.com/{lead.login}</a></figcaption>
      </figure>
      <div>
        <p class="name">{lead.name}</p>
        <p class="text"><RichText parts={lead.about} /></p>
      </div>
    </div>
  </div>
</section>

<section aria-labelledby="team-members">
  <h2 id="team-members">Team members</h2>
  <div class="body">
    {#each members as m (m.login)}
      <div class="person">
        <img class="avatar" src={githubAvatar(m.login, 128)} alt="" width="64" height="64" loading="lazy" />
        <div>
          <p class="name"><a class="link" href={githubProfile(m.login)}>{m.login}</a></p>
          <p class="text">{m.about}</p>
        </div>
      </div>
    {/each}
  </div>
</section>

<section aria-labelledby="team-contributors">
  <h2 id="team-contributors">Contributors</h2>
  <div class="body">
    <div class="contributors">
      <ul>
        {#each contributors as login (login)}
          <li>
            <a href={githubProfile(login)}>
              <img src={githubAvatar(login, 48)} alt="" width="24" height="24" loading="lazy" />
              {login}
            </a>
          </li>
        {/each}
      </ul>
      <p class="text">
        Thanks to everyone who has sent a change. The full list is on <a class="link" href="{REPO_URL}/graphs/contributors">GitHub</a>.
      </p>
    </div>
  </div>
</section>

<style>
  section {
    display: grid;
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
    gap: 16px 56px;
    margin-top: 72px;
  }
  h2 {
    font-size: 20px;
    font-weight: 500;
    letter-spacing: -0.01em;
  }
  .body {
    border-top: 1px solid var(--line-0);
  }
  .person,
  .contributors {
    padding: 24px 0;
    border-bottom: 1px solid var(--line-0);
  }
  .person {
    display: flex;
    align-items: center;
    gap: 32px;
  }
  figure {
    position: relative;
    flex: none;
    margin: 8px 0 0;
    padding: 10px;
    border: 1px solid var(--line-1);
  }
  figure img {
    display: block;
    width: 160px;
    height: 160px;
    object-fit: cover;
  }
  figcaption {
    position: absolute;
    top: -8px;
    left: 10px;
    padding: 0 6px;
    background: var(--bg-0);
    color: var(--fg-2);
    font-size: var(--fs-xs);
    line-height: 16px;
  }
  figcaption a {
    transition: color 120ms linear;
  }
  figcaption a:hover {
    color: var(--fg-0);
  }
  .avatar {
    flex: none;
    width: 64px;
    height: 64px;
    padding: 4px;
    border: 1px solid var(--line-1);
    background: var(--bg-2);
  }
  .name {
    color: var(--fg-0);
    font-weight: 500;
  }
  .text {
    margin-top: 6px;
    color: var(--fg-1);
  }
  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  ul a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 32px;
    padding: 0 10px 0 4px;
    border: 1px solid var(--line-1);
    border-radius: var(--r-2);
    background: var(--bg-1);
    color: var(--fg-1);
    font-size: var(--fs-md);
    transition:
      background-color 120ms linear,
      color 120ms linear;
  }
  ul a:hover {
    background: var(--bg-2);
    color: var(--fg-0);
  }
  ul img {
    width: 24px;
    height: 24px;
    border-radius: var(--r-1);
  }
  .contributors .text {
    margin-top: 16px;
  }

  @media (max-width: 860px) {
    section {
      grid-template-columns: 1fr;
      margin-top: 48px;
    }
  }
  @media (max-width: 600px) {
    .lead {
      flex-direction: column;
      align-items: flex-start;
      gap: 24px;
    }
  }
</style>
