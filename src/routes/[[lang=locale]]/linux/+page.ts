import { messages } from "#lib/messages.js";
import type { PageLoad } from "./$types.js";

export const load: PageLoad = async ({ params }) => ({
  doc: await messages(params.lang, "linux"),
  install: await messages(params.lang, "install"),
});
