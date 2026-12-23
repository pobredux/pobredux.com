export type Part = { text: string } | { code: string } | { target: string; parts: Part[] };

const TOKEN = /`([^`]+)`|\[((?:`[^`]*`|[^\]`])+)\]\(([^)]+)\)/g;

export function parse(source: string): Part[] {
  const out: Part[] = [];
  let at = 0;
  for (const m of source.matchAll(TOKEN)) {
    if (m.index > at) out.push({ text: source.slice(at, m.index) });
    out.push(m[1] !== undefined ? { code: m[1] } : { target: m[3], parts: parse(m[2]) });
    at = m.index + m[0].length;
  }
  if (at < source.length) out.push({ text: source.slice(at) });
  return out;
}

export const plain = (source: string): string =>
  parse(source)
    .map((p) => ("text" in p ? p.text : "code" in p ? p.code : plain(p.parts.map((q) => ("text" in q ? q.text : "code" in q ? q.code : "")).join(""))))
    .join("");

export const fill = (source: string, values: Record<string, string>) => source.replace(/\{(\w+)\}/g, (all, k) => values[k] ?? all);
