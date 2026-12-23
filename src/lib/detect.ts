import { LOCALES, LOCALE_KEY } from "./locales.js";

interface Env {
  languages: readonly string[];
  saved: string | null;
  pathname: string;
}

// Serialized into the page head by hooks.server.ts, so it cannot use anything from outside its own body.
export function detect(env: Env, locales: readonly string[]) {
  const known = (tag: string | null | undefined) => locales.find((l) => l.toLowerCase() === (tag || "").toLowerCase());
  const match = (tag: string) => {
    const parts = tag.toLowerCase().split("-");
    if (parts[0] === "zh") return parts.some((p) => ["hant", "tw", "hk", "mo"].includes(p)) ? "zh-TW" : "zh-CN";
    return known(tag) || locales.find((l) => l.toLowerCase().split("-")[0] === parts[0]);
  };
  const inPath = known(env.pathname.split("/")[1]);
  if (inPath) return { locale: inPath, redirect: false };
  let locale = known(env.saved);
  for (const tag of env.languages) locale = locale || match(tag);
  return { locale: locale || "en", redirect: !!locale && locale !== "en" };
}

const read = `var s=null;try{s=localStorage.getItem(${JSON.stringify(LOCALE_KEY)})}catch(e){}
var r=(${detect.toString()})({languages:navigator.languages||[navigator.language||"en"],saved:s,pathname:location.pathname},${JSON.stringify(LOCALES)});`;

export const REDIRECT_SCRIPT = `(function(){${read}
if(r.redirect)location.replace("/"+r.locale+(location.pathname==="/"?"":location.pathname)+location.search+location.hash)})()`;

export const LANG_SCRIPT = `(function(){${read}
document.documentElement.lang=r.locale})()`;
