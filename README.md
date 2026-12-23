# pobredux.com

The website for [PoB Redux](https://github.com/pobredux/pob-redux). SvelteKit with `adapter-static`: every page is
prerendered to plain HTML in `dist/`, then hydrated.

```sh
bun install
bun run dev        # http://localhost:5173
bun run check      # types, translations and tests
bun run build      # writes dist/
bun run preview    # serve dist/ as the server does, with serve.json and the 404 page
```

## Text and languages

- All text is in `messages/<locale>/<page>.json`. English is the source. The other eleven languages need the same
  keys, and `scripts/check-messages.ts` (part of `bun run check`) fails when a key, link, code span or placeholder
  differs.
- Text can hold `[links](target)` and `` `code` ``. A target is a page (`/install`), a download (`exe`, `dmg`,
  `appimage`, `deb`, `rpm`), a name from `src/lib/links.ts`, or `src:<path>` for a file in the pob-redux repository.
- English pages are at the root and the others under their code, such as `/de/install`. A script in the page head
  (`src/lib/detect.ts`) sends a first visit to the browser's language. The language menu saves a choice, and a saved
  choice wins. An address that already names a language is left alone.
- To add a language: add it to `src/lib/locales.ts`, add its `messages/` folder and its screenshots, and pick a
  heading font in `src/app.css`.
- Headings use Fontin SmallCaps, or Alegreya SC in Russian and Turkish, which Fontin does not cover. Thai, Japanese,
  Korean and Chinese use Noto Serif cut down to the characters in the headings. When one of those headings changes,
  run `bun scripts/heading-fonts.ts <folder>` with the Noto Serif `.ttf` files from Google Fonts. The check names any
  missing character.

## Layout

- `src/routes/[[lang=locale]]/` holds the pages. `TextPage.svelte` draws every page except the home page and the 404.
- `src/routes/404` is one page with all twelve languages in it, because `serve` answers every unknown path with the
  same file. It shows the visitor's language.
- `src/lib/release.svelte.ts` asks the GitHub API for the latest release (cached 10 minutes in `localStorage`) and
  points the download links at its files. Without JavaScript, or if the API fails, they open the latest release page.
- `src/lib/team.ts` lists the team and the contributors. The FAQ's structured data comes from the same messages as the
  page.

## Assets

`static/` is copied into `dist/` as is. Keep these paths: the Path of Exile forum thread embeds `/assets/forum/*`, the
app's README shows `/assets/og.png`, and the app updater follows `/update/latest.json`, which `static/serve.json`
redirects to the latest GitHub release. `serve.json` also sets the security and cache headers.

- `bun scripts/shots.ts <folder>` crops the app screenshots. The folder holds `<locale>/<name>.png`, captured from the
  app at 1440 x 900 with a device scale of 2, in that language. The crop boxes are in the script.
- `bun scripts/og.ts` renders the share cards from the paintings in `static/assets/art/`.
- `bun scripts/team.ts` saves the avatars and names any GitHub contributor missing from the team page.
- `bun scripts/brand.ts` writes the logo, icons and favicons from the same geometry as the app's `LogoMark.svelte`.
- `static/assets/judd.webp` is the lead's GitHub avatar at 320 px. Replace it by hand when it changes.
- `static/llms.txt` is a plain-text summary for AI search tools. Update it when the features change.

The class and ascendancy paintings belong to Grinding Gear Games. Font licences are in `static/assets/fonts/LICENSE`.

## Hosting

Coolify on our own server deploys every push to `main`. It runs `bun run build`, then `bunx serve dist -l 3000`.
`serve` reads `dist/serve.json`, which comes from `static/serve.json`. Cloudflare proxies `pobredux.com` to the
server, and `www` redirects to the root.
