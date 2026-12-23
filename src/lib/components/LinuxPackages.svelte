<script lang="ts">
  import Rich from "./Rich.svelte";

  let { packages }: { packages: { name: string; how: string }[] } = $props();
</script>

<table>
  <tbody>
    {#each packages as p (p.name)}
      <tr>
        <th scope="row">{p.name}</th>
        <td><Rich text={p.how} /></td>
      </tr>
    {/each}
  </tbody>
</table>

<style>
  table {
    width: 100%;
    border-collapse: collapse;
  }
  th,
  td {
    padding: 16px 24px 16px 0;
    border-top: 1px solid var(--line);
    vertical-align: top;
  }
  tr:first-child > * {
    padding-top: 0;
    border-top: 0;
  }
  th {
    width: 13em;
  }

  @media (max-width: 820px) {
    th,
    td {
      display: block;
      width: auto;
      padding: 0;
      border: 0;
    }
    tr {
      display: block;
      padding: 14px 0;
      border-top: 1px solid var(--line);
    }
    tr:first-child {
      padding-top: 0;
      border-top: 0;
    }
  }
</style>
