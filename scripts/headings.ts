import { readdirSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dir, "..", "messages");

export const CUT_FONTS: Record<string, { file: string; axes: string[] }> = {
  ja: { file: "NotoSerifJP.ttf", axes: ["wght=500"] },
  ko: { file: "NotoSerifKR.ttf", axes: ["wght=500"] },
  th: { file: "NotoSerifThai.ttf", axes: ["wght=500", "wdth=100"] },
  "zh-CN": { file: "NotoSerifSC.ttf", axes: ["wght=500"] },
  "zh-TW": { file: "NotoSerifTC.ttf", axes: ["wght=500"] },
};

const ASCII = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join("");
const HEADING_KEYS = new Set(["h1", "title", "install"]);

function collect(value: unknown, key: string, found: string[]) {
  if (typeof value === "string") {
    if (HEADING_KEYS.has(key)) found.push(value);
  } else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) collect(v, k, found);
  }
}

export async function headingGlyphs(locale: string) {
  const found: string[] = [];
  for (const file of readdirSync(join(root, locale))) collect(await Bun.file(join(root, locale, file)).json(), "", found);
  return [...new Set(ASCII + found.join(""))].sort().join("");
}
