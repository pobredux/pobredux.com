export const LOCALES = ["en", "de", "es", "fr", "ja", "ko", "pt-BR", "ru", "th", "tr", "zh-CN", "zh-TW"] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_NAME: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  es: "Español",
  fr: "Français",
  ja: "日本語",
  ko: "한국어",
  "pt-BR": "Português (Brasil)",
  ru: "Русский",
  th: "ไทย",
  tr: "Türkçe",
  "zh-CN": "简体中文",
  "zh-TW": "繁體中文",
};

export const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  de: "de_DE",
  es: "es_ES",
  fr: "fr_FR",
  ja: "ja_JP",
  ko: "ko_KR",
  "pt-BR": "pt_BR",
  ru: "ru_RU",
  th: "th_TH",
  tr: "tr_TR",
  "zh-CN": "zh_CN",
  "zh-TW": "zh_TW",
};

export const LOCALE_KEY = "pobredux:locale";
export const SITE = "https://pobredux.com";
export const PAGES = ["/", "/install", "/import", "/faq", "/developers", "/team", "/mac", "/linux", "/privacy", "/code-signing"];

export const isLocale = (s: string | undefined): s is Locale => LOCALES.includes(s as Locale);

export function localePath(locale: Locale, path: string) {
  if (locale === "en") return path;
  return path === "/" || path.startsWith("/#") ? `/${locale}${path.slice(1)}` : `/${locale}${path}`;
}

export function barePath(pathname: string) {
  const [, first, ...rest] = pathname.split("/");
  return isLocale(first) ? `/${rest.join("/")}` : pathname;
}
