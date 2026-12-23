import { LOCALES } from "#lib/locales.js";
import { messages } from "#lib/messages.js";

export const csr = false;

export const load = async () => ({
  texts: await Promise.all(LOCALES.map(async (locale) => ({ locale, ...(await messages(locale, "lost")) }))),
});
