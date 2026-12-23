import assert from "node:assert/strict";
import { test } from "node:test";
import { detect } from "../src/lib/detect.ts";
import { LOCALES } from "../src/lib/locales.ts";

const run = (languages: string[], saved: string | null = null, pathname = "/") => detect({ languages, saved, pathname }, LOCALES);

test("matches the browser language", () => {
  const cases: [string[], string][] = [
    [["de-AT", "en"], "de"],
    [["pt-PT"], "pt-BR"],
    [["es-419"], "es"],
    [["zh-CN"], "zh-CN"],
    [["zh-Hans-SG"], "zh-CN"],
    [["zh"], "zh-CN"],
    [["zh-TW"], "zh-TW"],
    [["zh-Hant-HK"], "zh-TW"],
    [["zh-HK"], "zh-TW"],
    [["ko"], "ko"],
    [["nl-NL", "fr-BE", "en"], "fr"],
  ];
  for (const [languages, locale] of cases) assert.deepEqual(run(languages), { locale, redirect: true }, languages.join());
});

test("stays on English when English comes first or nothing matches", () => {
  for (const languages of [["en-GB", "de"], ["nl"], []]) assert.deepEqual(run(languages), { locale: "en", redirect: false }, languages.join());
});

test("a saved choice wins over the browser", () => {
  assert.deepEqual(run(["de"], "en"), { locale: "en", redirect: false });
  assert.deepEqual(run(["en"], "ja"), { locale: "ja", redirect: true });
  assert.deepEqual(run(["de"], "xx"), { locale: "de", redirect: true });
});

test("a language in the address is never changed", () => {
  assert.deepEqual(run(["de"], "ja", "/ru/faq"), { locale: "ru", redirect: false });
  assert.deepEqual(run(["de"], null, "/zh-TW"), { locale: "zh-TW", redirect: false });
});
