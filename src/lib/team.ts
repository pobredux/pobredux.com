export const LEAD = { login: "juddisjudd", name: "Judd", image: "/assets/judd.webp" };
export const MEMBERS = ["fredfhammer"] as const;
export const CONTRIBUTORS = [
  "eaceaser",
  "GlebGlebovAKAJJ",
  "j-potts",
  "Joopz0r",
  "julycw",
  "Mathih13",
  "Moggers",
  "mossadceo",
  "nightah",
  "skllfi2",
  "suineg",
  "TYeniyayla",
];

export const CORPUS_BUILDS = 5382;

export const githubProfile = (login: string) => `https://github.com/${login}`;
export const teamAvatar = (login: string) => `/assets/team/${login.toLowerCase()}.webp`;
export const mergedChanges = (login: string) => `https://github.com/pobredux/pob-redux/pulls?q=is%3Apr+is%3Amerged+author%3A${login}`;
