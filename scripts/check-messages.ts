// Checks every translation against the English files: bun scripts/check-messages.ts
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { LOCALES } from "../src/lib/locales.ts";
import { CUT_FONTS, headingGlyphs } from "./headings.ts";

const root = join(import.meta.dir, "..");
const problems: string[] = [];

type Leaf = [path: string, value: string];
const leaves = (value: unknown, path = ""): Leaf[] =>
  value && typeof value === "object" ? Object.entries(value).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k)) : [[path, String(value)]];

const marks = (s: string) =>
  [...s.matchAll(/`[^`]+`|\]\(([^)]+)\)|\{[a-zA-Z]+\}/g)]
    .map((m) => (m[1] ? `(${m[1]})` : m[0]))
    .sort()
    .join(" ");

const files = readdirSync(join(root, "messages/en")).sort();
const english = new Map(await Promise.all(files.map(async (f) => [f, leaves(await Bun.file(join(root, "messages/en", f)).json())] as const)));

for (const locale of LOCALES) {
  if (locale === "en") continue;
  const own = readdirSync(join(root, "messages", locale)).sort();
  if (own.join() !== files.join()) problems.push(`${locale}: files differ from English`);
  for (const file of own) {
    const source = english.get(file);
    if (!source) continue;
    const text = new Map(leaves(await Bun.file(join(root, "messages", locale, file)).json()));
    for (const [path, value] of source) {
      const translated = text.get(path);
      text.delete(path);
      const where = `${locale}/${file} ${path}`;
      if (!translated?.trim()) problems.push(`${where}: missing`);
      else if (/(^|\.)(id|code)$/.test(path) ? translated !== value : marks(translated) !== marks(value)) problems.push(`${where}: links, code or placeholders differ`);
    }
    for (const path of text.keys()) problems.push(`${locale}/${file} ${path}: not in English`);
  }
}

const glyphs: Record<string, string> = await Bun.file(join(root, "src/lib/fonts/glyphs.json")).json();
for (const locale of Object.keys(CUT_FONTS)) {
  const missing = [...(await headingGlyphs(locale))].filter((c) => !glyphs[locale]?.includes(c));
  if (missing.length) problems.push(`${locale}: heading font lacks ${missing.join("")}, run scripts/heading-fonts.ts`);
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${LOCALES.length} languages, ${files.length} files each: all match`);
