import { defineParams } from "@sveltejs/kit/params";
import { isLocale } from "./lib/locales.ts";

export const params = defineParams({
  locale: (param) => (isLocale(param) && param !== "en" ? param : undefined),
});
