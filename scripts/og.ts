// Renders the 1200x630 Open Graph cards in static/assets with Takumi. Run from the site folder: bun scripts/og.ts
import { join } from "node:path";
import sharp from "sharp";
import { render } from "takumi-js";
import { FAQ_PAGE, TEAM_PAGE, type TextPage } from "../src/lib/content.ts";
import { DEVELOPERS_PAGE } from "../src/lib/developers.ts";
import { IMPORT_GUIDE, LINUX_GUIDE, MAC_GUIDE } from "../src/lib/guides.ts";
import { CODE_SIGNING, PRIVACY } from "../src/lib/legal.ts";

const root = join(import.meta.dir, "..");
const bytes = (p: string) => Bun.file(join(root, p)).bytes();
const dataUrl = async (p: string, mime: string) => `data:${mime};base64,${Buffer.from(await bytes(p)).toString("base64")}`;

const logo = await dataUrl("static/assets/logo.png", "image/png");
const shot = await dataUrl("scripts/og-shot.jpg", "image/jpeg");
const mono = await bytes("static/assets/fonts/geist-mono-latin-wght-normal.woff2");

// Same mapping and sizing as the dot field in Backdrop.svelte: the tree's hollow sits on the text, dimmed under it.
async function field(cx: number, cy: number, avoid: [number, number, number, number]) {
  const W = 1200;
  const H = 630;
  const step = 6;
  const n = Math.round((H * 2.4) / step);
  const data = await sharp(join(root, "static/assets/tree.webp")).resize(n, n, { kernel: "lanczos3" }).greyscale().raw().toBuffer();
  const smooth = (a: number, b: number, x: number) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  let dots = "";
  for (let y = 0; y < H / step; y++) {
    for (let x = 0; x < W / step; x++) {
      const px = (x + 0.5) * step;
      const py = (y + 0.5) * step;
      const tx = Math.floor((px - cx) / step + n / 2);
      const ty = Math.floor((py - cy) / step + n / 2);
      if (tx < 0 || ty < 0 || tx >= n || ty >= n) continue;
      const inside =
        smooth(avoid[0] - 48, avoid[0], px) * smooth(avoid[1] - 48, avoid[1], py) *
        (1 - smooth(avoid[2], avoid[2] + 48, px)) * (1 - smooth(avoid[3], avoid[3] + 48, py));
      const t = smooth(0.08, 0.7, data[ty * n + tx] / 255) * (1 - 0.6 * inside);
      const r = 0.45 * step * t;
      if (r > 0.4) dots += `<circle cx="${px}" cy="${py}" r="${r.toFixed(2)}"/>`;
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><g fill="#a9b0c8">${dots}</g></svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

const homeTree = await field(324, 315, [48, 40, 600, 590]);
const textTree = await field(364, 315, [48, 40, 680, 590]);

const brand = `
  <div style="display:flex;align-items:center;gap:12px">
    <img src="${logo}" width="22" height="22" />
    <div style="display:flex;font-size:16px;letter-spacing:0.14em">
      <span style="font-weight:600;color:#f2f2f4">POB</span>
      <span style="width:8px"></span>
      <span style="font-weight:400;color:#80808a">REDUX</span>
    </div>
  </div>`;

const glow = "background-image:radial-gradient(circle at 70% 45%, #131624 0%, #0b0b0c 60%)";
const site = (path = "") => `<span>pobredux.com${path ? `/${path}` : ""}</span>`;

const home = `
<div style="display:flex;width:100%;height:100%;background:#0b0b0c;${glow};position:relative;overflow:hidden;font-family:Geist">
  <img src="${homeTree}" width="1200" height="630" style="position:absolute;left:0;top:0;opacity:0.55" />
  <div style="display:flex;flex-direction:column;justify-content:space-between;width:600px;height:100%;padding:56px 0 56px 64px">
    ${brand}
    <div style="display:flex;flex-direction:column;gap:20px;width:520px">
      <div style="font-size:56px;font-weight:500;letter-spacing:-0.02em;line-height:1.04;color:#f2f2f4">Plan builds with Path of Building’s own engine.</div>
      <div style="font-size:22px;line-height:1.4;color:#b9b9c1">A new app for Path of Exile 1 and 2 on Windows, macOS and Linux.</div>
    </div>
    <div style="display:flex;font-family:'Geist Mono';font-size:14px;color:#80808a">${site()}</div>
  </div>
  <div style="position:absolute;left:664px;top:72px;width:760px;height:600px;border:1px solid #27272d;border-radius:6px;overflow:hidden;background:#0b0b0c;display:flex">
    <img src="${shot}" width="1050" height="683" />
  </div>
</div>`;

const text = (page: TextPage) => `
<div style="display:flex;width:100%;height:100%;background:#0b0b0c;${glow};position:relative;overflow:hidden;font-family:Geist">
  <img src="${textTree}" width="1200" height="630" style="position:absolute;left:0;top:0;opacity:0.55" />
  <div style="display:flex;flex-direction:column;justify-content:space-between;width:680px;height:100%;padding:56px 0 56px 64px">
    ${brand}
    <div style="display:flex;flex-direction:column;gap:20px;width:600px">
      <div style="font-size:64px;font-weight:500;letter-spacing:-0.025em;line-height:1.04;color:#f2f2f4">${page.title}</div>
      <div style="font-size:22px;line-height:1.4;color:#b9b9c1">${page.description}</div>
    </div>
    <div style="display:flex;font-family:'Geist Mono';font-size:14px;color:#80808a">${site(page.path)}</div>
  </div>
</div>`;

const cards: [string, string][] = [
  ["og.png", home],
  [`og-${PRIVACY.path}.png`, text(PRIVACY)],
  [`og-${CODE_SIGNING.path}.png`, text(CODE_SIGNING)],
  [`og-${FAQ_PAGE.path}.png`, text(FAQ_PAGE)],
  [`og-${TEAM_PAGE.path}.png`, text(TEAM_PAGE)],
  [`og-${MAC_GUIDE.path}.png`, text(MAC_GUIDE)],
  [`og-${LINUX_GUIDE.path}.png`, text(LINUX_GUIDE)],
  [`og-${IMPORT_GUIDE.path}.png`, text(IMPORT_GUIDE)],
  [`og-${DEVELOPERS_PAGE.path}.png`, text(DEVELOPERS_PAGE)],
];

for (const [name, html] of cards) {
  const png = await render(html, { width: 1200, height: 630, format: "png", fonts: [mono] });
  await Bun.write(join(root, "static/assets", name), png);
  console.log(`wrote static/assets/${name}`, png.byteLength, "bytes");
}
