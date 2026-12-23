// Crops app captures into static/assets/shots: bun scripts/shots.ts <folder with <locale>/<name>.png, 1440x900 at 2x>
import { existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { LOCALES } from "../src/lib/locales.ts";
import { SHOTS, type ShotName } from "../src/lib/shots.ts";
import { bumpAssetVersion } from "./asset-version.ts";

const src = process.argv[2];
if (!src) throw new Error("usage: bun scripts/shots.ts <capture folder>");
const out = join(import.meta.dir, "..", "static", "assets", "shots");

// left, top, right, bottom in app pixels
const CROPS: Record<ShotName, [number, number, number, number]> = {
  overview: [0, 0, 1440, 900],
  tree: [319, 127, 1424, 866],
  power: [319, 152, 1424, 866],
  items: [316, 95, 1068, 849],
  calcs: [316, 46, 1720, 786],
  optimize: [722, 112, 1430, 866],
  poe1: [316, 44, 1434, 752],
  poe2: [316, 44, 1434, 752],
};

for (const locale of LOCALES) {
  mkdirSync(join(out, locale), { recursive: true });
  // The Optimize panel sits lower in languages whose toolbar wraps, so its top is captured beside the image.
  const note = join(src, locale, "optimize.txt");
  const panelTop = existsSync(note) ? Number(await Bun.file(note).text()) - 4 : CROPS.optimize[1];
  await Promise.all(
    (Object.keys(CROPS) as ShotName[]).map(async (name) => {
      const [left, top, right, bottom] = CROPS[name];
      const shift = name === "optimize" ? panelTop - top : 0;
      const crop = sharp(join(src, locale, `${name}.png`)).extract({ left: left * 2, top: (top + shift) * 2, width: (right - left) * 2, height: (bottom - top) * 2 });
      await crop.clone().resize(SHOTS[name][0]).webp({ quality: 82 }).toFile(join(out, locale, `${name}.webp`));
      await crop.clone().resize(1000).webp({ quality: 80 }).toFile(join(out, locale, `${name}-1000.webp`));
    }),
  );
}
bumpAssetVersion();
