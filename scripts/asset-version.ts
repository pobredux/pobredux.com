import { writeFileSync } from "node:fs";
import { join } from "node:path";

// Cloudflare and browsers cache /assets for a day, so new captures need new URLs.
export function bumpAssetVersion() {
  writeFileSync(join(import.meta.dir, "..", "src", "lib", "asset-version.ts"), `export const ASSET_V = "${Date.now().toString(36)}";\n`);
}
