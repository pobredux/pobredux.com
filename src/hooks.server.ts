import type { Handle } from "@sveltejs/kit/hooks";
import { LANG_SCRIPT, REDIRECT_SCRIPT } from "#lib/detect.js";

export const handle: Handle = ({ event, resolve }) =>
  resolve(event, {
    transformPageChunk: ({ html }) =>
      html.replace("%lang%", event.params.lang ?? "en").replace("%detect%", () => (event.route.id === "/404" ? LANG_SCRIPT : REDIRECT_SCRIPT)),
  });
