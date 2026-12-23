import type { Locale } from "#lib/locales.js";
import type { Common } from "#lib/messages.js";

declare global {
  namespace App {
    interface PageData {
      locale: Locale;
      common: Common;
    }
  }
}

export {};
