// Writes static/assets/shots/row-<name>.webp (and -700) detail crops for the feature rows from 2x app captures.
// Run from the site folder: bun scripts/crops.ts <folder with the 2x PNG captures>; missing captures are skipped.
import { existsSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { bumpAssetVersion } from "./asset-version.ts";

const src = process.argv[2];
if (!src) throw new Error("usage: bun scripts/crops.ts <capture folder>");
const out = join(import.meta.dir, "..", "static", "assets", "shots");

// [capture, left, top, width, height] in capture pixels, each 4:3. themes-row is a 1440x1080 viewport, assistant-row has the panel at its 900 px maximum.
const CROPS: Record<string, [string, number, number, number, number]> = {
  power: ["power", 1000, 130, 1600, 1200],
  optimize: ["optimize", 1490, 148, 1536, 1152],
  assistant: ["assistant-row", 1320, 156, 1720, 1290],
  themes: ["themes-row", 1030, 278, 1840, 1380],
  games: ["poe1", 360, 0, 2400, 1800],
};

for (const [name, [file, left, top, width, height]] of Object.entries(CROPS)) {
  if (!existsSync(join(src, `${file}.png`))) continue;
  for (const [w, suffix] of [[1200, ""], [700, "-700"]] as const) {
    const info = await sharp(join(src, `${file}.png`))
      .extract({ left, top, width, height })
      .resize({ width: Math.min(w, width) })
      .webp({ quality: 84 })
      .toFile(join(out, `row-${name}${suffix}.webp`));
    console.log(`row-${name}${suffix}.webp`, info.width, "x", info.height, Math.round(info.size / 1024), "KB");
  }
}
bumpAssetVersion();
