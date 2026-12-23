import { messages } from "#lib/messages.js";
import type { LayoutLoad } from "./$types.js";

export const load: LayoutLoad = async ({ params }) => ({
  locale: params.lang ?? "en",
  common: await messages(params.lang, "common"),
});
