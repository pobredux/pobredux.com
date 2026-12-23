// Cuts the CJK and Thai heading fonts down to the glyphs the headings use. Run after a heading changes: bun scripts/heading-fonts.ts <folder with the Noto Serif .ttf files>
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { CUT_FONTS, headingGlyphs } from "./headings.ts";

const src = process.argv[2];
if (!src) throw new Error("usage: bun scripts/heading-fonts.ts <folder with NotoSerifJP.ttf, NotoSerifKR.ttf, ...>");
const out = join(import.meta.dir, "..", "src", "lib", "fonts");
mkdirSync(out, { recursive: true });

const tools = ["uvx", "--with", "brotli", "--from", "fonttools"];
const run = async (args: string[]) => {
  const p = Bun.spawn([...tools, ...args], { stdout: "ignore", stderr: "pipe" });
  if (await p.exited) throw new Error(await new Response(p.stderr).text());
};

const glyphs: Record<string, string> = {};
await Promise.all(
  Object.entries(CUT_FONTS).map(async ([locale, font]) => {
    glyphs[locale] = await headingGlyphs(locale);
    const pinned = join(out, `${locale}.tmp.ttf`);
    const text = join(out, `${locale}.tmp.txt`);
    await Bun.write(text, glyphs[locale]);
    await run(["fonttools", "varLib.instancer", join(src, font.file), ...font.axes, "-o", pinned]);
    await run(["pyftsubset", pinned, `--text-file=${text}`, "--layout-features=*", "--flavor=woff2", `--output-file=${join(out, `head-${locale}.woff2`)}`]);
    await Promise.all([Bun.file(pinned).delete(), Bun.file(text).delete()]);
    console.log(`head-${locale}.woff2`, [...glyphs[locale]].length, "characters", Math.round(Bun.file(join(out, `head-${locale}.woff2`)).size / 1024), "KB");
  }),
);
await Bun.write(join(out, "glyphs.json"), `${JSON.stringify(Object.fromEntries(Object.keys(CUT_FONTS).map((l) => [l, glyphs[l]])), null, 2)}\n`);
