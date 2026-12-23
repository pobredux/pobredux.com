// Renders the 1200x630 share cards from the page art: bun scripts/og.ts
import { join } from "node:path";
import sharp from "sharp";
import { render } from "takumi-js";
import { bumpAssetVersion } from "./asset-version.ts";

const root = join(import.meta.dir, "..", "static", "assets");
const CARDS: [name: string, art: string, position: string][] = [
  ["og", "cast", "centre"],
  ...["install", "faq", "team", "import", "developers", "mac", "linux", "privacy", "code-signing"].map((a): [string, string, string] => [`og-${a}`, a, "top"]),
];
const figtree = await Bun.file(join(root, "fonts/figtree.woff2")).bytes();
const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="142 142 740 740"><g fill="#f1f2f5"><path d="M338 142H702V282H422V422H282V198A56 56 0 0 1 338 142Z"/><path d="M742 142H882V282H742Z"/><path d="M742 322H882V546A56 56 0 0 1 826 602H462V462H742Z"/></g><path fill="#457cfd" d="M142 462H366A56 56 0 0 1 422 518V882H282V602H142Z"/></svg>`;
const uri = (type: string, data: Buffer) => `data:${type};base64,${data.toString("base64")}`;
const logo = uri("image/png", await sharp(Buffer.from(mark), { density: 300 }).resize(128, 128).png().toBuffer());

for (const [name, art, position] of CARDS) {
  const picture = uri("image/png", await sharp(join(root, "art", `${art}.webp`)).resize(1200, 630, { fit: "cover", position }).png().toBuffer());
  const html = `
<div style="display:flex;position:relative;width:100%;height:100%;background:#0a0b0e;font-family:Figtree">
  <img src="${picture}" width="1200" height="630" style="position:absolute;left:0;top:0" />
  <div style="position:absolute;left:0;top:0;width:1200px;height:630px;background-image:linear-gradient(to bottom, rgba(10,11,14,0) 45%, rgba(10,11,14,0.94) 88%)"></div>
  <div style="position:absolute;left:56px;bottom:48px;display:flex;align-items:center;gap:20px;color:#f1f2f5;font-size:44px;font-weight:700;letter-spacing:0.08em">
    <img src="${logo}" width="54" height="54" />
    <span>POB REDUX</span>
  </div>
</div>`;
  const png = await render(html, { width: 1200, height: 630, format: "png", fonts: [figtree] });
  const info = await sharp(png).png({ palette: true, quality: 90, effort: 9 }).toFile(join(root, `${name}.png`));
  console.log(`${name}.png`, Math.round(info.size / 1024), "KB");
}
bumpAssetVersion();
