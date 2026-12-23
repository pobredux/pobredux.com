import { LOCALES, localePath, PAGES, SITE } from "#lib/locales.js";

export const prerender = true;

export function GET() {
  const alternates = (path: string) =>
    [...LOCALES.map((l) => [l, localePath(l, path)]), ["x-default", path]]
      .map(([lang, href]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${SITE}${href}"/>`)
      .join("");
  const urls = PAGES.flatMap((path) => LOCALES.map((l) => `<url><loc>${SITE}${localePath(l, path)}</loc>${alternates(path)}</url>`));
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
