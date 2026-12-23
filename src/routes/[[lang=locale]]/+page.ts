import { messages } from "#lib/messages.js";
import type { PageLoad } from "./$types.js";

export const load: PageLoad = async ({ params }) => ({ t: await messages(params.lang, "home") });
