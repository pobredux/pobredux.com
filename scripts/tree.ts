// Draws the passive tree white on black into static/assets/tree.webp, which Backdrop.svelte and og.ts halftone.
import { join } from "node:path";
import sharp from "sharp";

const src = process.argv[2];
if (!src) throw new Error("usage: bun scripts/tree.ts <tree.json>");

interface Node {
  group?: number;
  orbit?: number;
  orbitIndex?: number;
  ascendancyName?: string;
  isOnlyImage?: boolean;
  isNotable?: boolean;
  isKeystone?: boolean;
  isJewelSocket?: boolean;
  connections?: { id: number }[];
}

const tree = await Bun.file(src).json();
const { orbitRadii, orbitAnglesByOrbit } = tree.constants;
const pos = new Map<string, [number, number]>();
for (const [id, n] of Object.entries<Node>(tree.nodes)) {
  if (n.group === undefined || n.ascendancyName || n.isOnlyImage) continue;
  const g = tree.groups[n.group - 1];
  const r = orbitRadii[n.orbit ?? 0];
  const a = orbitAnglesByOrbit[n.orbit ?? 0][n.orbitIndex ?? 0];
  pos.set(id, [g.x + Math.sin(a) * r, g.y - Math.cos(a) * r]);
}

const SIZE = 1024;
const REACH = 9000;
const scale = SIZE / 2 / REACH;
const px = ([x, y]: [number, number]) => [(SIZE / 2 + x * scale).toFixed(1), (SIZE / 2 + y * scale).toFixed(1)];

let lines = "";
let dots = "";
for (const [id, n] of Object.entries<Node>(tree.nodes)) {
  const p = pos.get(id);
  if (!p) continue;
  const [x1, y1] = px(p);
  for (const c of n.connections ?? []) {
    const q = pos.get(String(c.id));
    if (!q || Number(id) > c.id) continue;
    const [x2, y2] = px(q);
    lines += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  }
  const r = n.isKeystone ? 6 : n.isNotable || n.isJewelSocket ? 4 : 2.6;
  dots += `<circle cx="${x1}" cy="${y1}" r="${r}"/>`;
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}">
<rect width="100%" height="100%" fill="#000"/>
<g stroke="#9a9a9a" stroke-width="1.6" stroke-linecap="round">${lines}</g>
<g fill="#fff">${dots}</g>
</svg>`;

const out = join(import.meta.dir, "..", "static", "assets", "tree.webp");
const info = await sharp(Buffer.from(svg)).blur(1).greyscale().webp({ quality: 60 }).toFile(out);
console.log("tree.webp", info.width, "x", info.height, Math.round(info.size / 1024), "KB", pos.size, "nodes");
