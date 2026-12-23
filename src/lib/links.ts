export const REPO_URL = "https://github.com/pobredux/pob-redux";
export const DISCORD_URL = "https://discord.pobredux.com/";
export const ISSUES_URL = `${REPO_URL}/issues`;
export const KOFI_URL = "https://ko-fi.com/ohitsjudd";

const prs = (repo: string) => `https://github.com/PathOfBuildingCommunity/${repo}/pulls?q=is%3Apr+author%3Ajuddisjudd`;

const NAMED: Record<string, string> = {
  repo: REPO_URL,
  discord: DISCORD_URL,
  issues: ISSUES_URL,
  aur: "https://aur.archlinux.org/packages/pob-redux-bin",
  pob: "https://pathofbuilding.community/",
  patches: `${REPO_URL}/tree/main/patches`,
  contributing: `${REPO_URL}/blob/main/CONTRIBUTING.md`,
  aitools: `${REPO_URL}/blob/main/CONTRIBUTING.md#ai-tools`,
  contributors: `${REPO_URL}/graphs/contributors`,
  explorer: "https://github.com/juddisjudd/ggpk-explorer",
  judd: "https://juddscript.dev/",
  scalpel: "https://scalpel.fourth.party/",
  prs1: prs("PathOfBuilding"),
  prs2: prs("PathOfBuilding-PoE2"),
  signpath: "https://about.signpath.io/",
  signpathorg: "https://signpath.org/",
  members: "https://github.com/orgs/pobredux/people",
  owners: "https://github.com/orgs/pobredux/people?query=role%3Aowner",
};

export function namedLink(target: string) {
  if (target.startsWith("src:")) return `${REPO_URL}/blob/main/${target.slice(4)}`;
  const url = NAMED[target];
  if (!url) throw new Error(`unknown link target: ${target}`);
  return url;
}
