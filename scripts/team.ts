// Saves team avatars to static/assets/team and lists GitHub contributors missing from TEAM. Run after editing TEAM: bun scripts/team.ts
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { TEAM } from "../src/lib/content.ts";

const dir = join(import.meta.dir, "..", "static", "assets", "team");
await mkdir(dir, { recursive: true });

const logins = [...TEAM.members.map((m) => m.login), ...TEAM.contributors];
for (const login of logins) {
  const res = await fetch(`https://avatars.githubusercontent.com/${login}?s=128`);
  if (!res.ok) throw new Error(`${login}: avatar ${res.status}`);
  const out = join(dir, `${login.toLowerCase()}.webp`);
  const info = await sharp(Buffer.from(await res.arrayBuffer())).resize(128, 128).webp({ quality: 80 }).toFile(out);
  console.log(`${login}.webp`, Math.round(info.size / 1024), "KB");
}

const res = await fetch("https://api.github.com/repos/pobredux/pob-redux/contributors?per_page=100", {
  headers: { Accept: "application/vnd.github+json" },
});
if (!res.ok) throw new Error(`contributors ${res.status}`);
const listed = new Set([TEAM.lead.login, ...logins].map((l) => l.toLowerCase()));
const github: { login: string; type: string }[] = await res.json();
const missing = github.filter((c) => c.type === "User" && !listed.has(c.login.toLowerCase())).map((c) => c.login);
const gone = logins.filter((l) => !github.some((c) => c.login.toLowerCase() === l.toLowerCase()));
console.log(missing.length ? `On GitHub, not in TEAM: ${missing.join(", ")}` : "Every GitHub contributor is in TEAM.");
if (gone.length) console.log(`In TEAM, not in GitHub contributors: ${gone.join(", ")}`);
