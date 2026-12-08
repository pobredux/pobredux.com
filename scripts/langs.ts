// Writes static/assets/langs/[light/]<locale>.webp (2400 px) plus -1600 and -1000 copies for the language band.
// Run from the site folder: bun scripts/langs.ts <folder with dark/ and light/ PNG captures> [left top width height]
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { basename, join } from "node:path";
import sharp from "sharp";
import { LANGUAGE_BAND } from "../src/lib/content.ts";
import { bumpAssetVersion } from "./asset-version.ts";

const [src, ...box] = process.argv.slice(2);
if (!src || (box.length !== 0 && box.length !== 4) || box.some((n) => !Number.isFinite(Number(n)))) {
  throw new Error("usage: bun scripts/langs.ts <capture folder> [left top width height]");
}

for (const theme of ["dark", "light"]) {
  const dir = join(src, theme);
  if (!existsSync(dir)) continue;
  const out = join(import.meta.dir, "..", "static", "assets", "langs", ...(theme === "light" ? ["light"] : []));
  mkdirSync(out, { recursive: true });
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".png"))) {
    const name = basename(file, ".png");
    const meta = await sharp(join(dir, file)).metadata();
    const [left, top, width, height] = box.length ? box.map(Number) : [0, 0, meta.width!, meta.height!];
    const ratio = width / height / (LANGUAGE_BAND.width / LANGUAGE_BAND.height);
    if (Math.abs(ratio - 1) > 0.002) throw new Error(`${file}: a ${width}x${height} crop does not match LANGUAGE_BAND`);
    for (const [w, suffix] of [[2400, ""], [1600, "-1600"], [1000, "-1000"]] as const) {
      const info = await sharp(join(dir, file))
        .extract({ left, top, width, height })
        .resize({ width: Math.min(w, width) })
        .webp({ quality: 80 })
        .toFile(join(out, `${name}${suffix}.webp`));
      console.log(`${theme}/${name}${suffix}.webp`, info.width, "x", info.height, Math.round(info.size / 1024), "KB");
    }
  }
}
bumpAssetVersion();
