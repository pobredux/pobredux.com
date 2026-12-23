export interface CodeBlock {
  file?: string;
  lang: string;
  text: string;
}

const LAYOUT = `plugins/hello/
  src/index.ts          name, games and views
  src/HelloView.svelte  a view
  messages/en.json      text, one file per language
  data.json             files to download (optional)
  scripts/data.ts       makes those files (optional)
  native/               the Rust half (optional)`;

const INDEX = `import { definePlugin, m } from "$lib/plugin-api";

export default definePlugin({
  id: "hello",
  name: () => m.hello_name(),
  description: () => m.hello_description(),
  author: "Your name",
  games: ["poe1", "poe2"],
  views: [
    {
      id: "hello",
      label: () => m.hello_view(),
      name: "Hello",
      icon: "sparkle",
      needsBuild: false,
      component: () => import("./HelloView.svelte"),
    },
  ],
});`;

const MESSAGES = `{
  "$schema": "https://inlang.com/schema/inlang-message-format",
  "hello_name": "Hello",
  "hello_description": "Shows the open build's class and level.",
  "hello_view": "Hello",
  "hello_no_build": "Open a build to see its class.",
  "hello_build": "{name} is a level {level} {className}."
}`;

const PATH_PATTERN = `"pathPattern": [
  "./messages/{locale}.json",
  "./messages/pob/{locale}.json",
  "./plugins/atlas/messages/{locale}.json",
  "./plugins/loot-filter/messages/{locale}.json",
  "./plugins/hello/messages/{locale}.json"
]`;

const VIEW = `<script lang="ts">
  import { m, openBuild, pluginHost } from "$lib/plugin-api";

  type Summary = { name: string; level: number; className: string };

  const host = pluginHost("hello");
  let summary = $state<Summary | null>(null);

  $effect(() => {
    openBuild.rev;
    if (!openBuild.loaded || openBuild.blank) {
      summary = null;
      return;
    }
    void host.invoke<Summary>("summary").then((s) => (summary = s));
  });
</script>

<section class="hello">
  {#if summary}
    <p>{m.hello_build(summary)}</p>
  {:else}
    <p class="dim">{m.hello_no_build()}</p>
  {/if}
</section>

<style>
  .hello {
    padding: 16px;
  }
</style>`;

const DATA_SCRIPT = `import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";

const store = "target/plugin-data/hello/store";
mkdirSync(store, { recursive: true });

const bytes = Buffer.from(JSON.stringify({ greeting: "Hello, exile" }));
const hash = createHash("sha256").update(bytes).digest("hex");
writeFileSync(\`\${store}/\${hash}.json\`, bytes);

const data = { poe2: { "poe2/hello.json": { hash, size: bytes.length } } };
writeFileSync("plugins/hello/data.json", JSON.stringify(data, null, 2) + "\\n");`;

const DATA_JSON = `{
  "poe2": {
    "poe2/hello.json": {
      "hash": "74632dba0042469be6df9f0cf576f8069598598166e574f1920edf69dedfc83c",
      "size": 27
    }
  }
}`;

const DATA_USE = `import { definePlugin, m, type PluginData } from "$lib/plugin-api";
import data from "../data.json";

export default definePlugin({
  id: "hello",
  data: data as PluginData,
  // name, description, author, games and views as before
});`;

const DATA_READ = `const host = pluginHost("hello");
const file = await host.json<{ greeting: string }>("poe2/hello.json");`;

const CARGO = `[package]
name = "pobredux-plugin-hello"
version.workspace = true
edition.workspace = true
license.workspace = true
publish = false

[dependencies]
pobredux-plugin-api = { path = "../../../crates/pobredux-plugin-api" }
serde_json.workspace = true

[lints]
workspace = true`;

const RUST = `use pobredux_plugin_api::{
    Game, Host, Plugin, ToolError, ToolOutput, ToolSpec,
};
use serde_json::{json, Map, Value};

pub struct Hello;

pub static PLUGIN: Hello = Hello;

const GUIDE: &str = "### Hello (plugin)

A Tools sub-tab that shows the open build's class and level.";

fn summary(host: &dyn Host) -> Result<Value, String> {
    let build = host.engine("get_build", json!({}))?;
    Ok(json!({
        "name": build["name"],
        "level": build["level"],
        "className": build["className"],
    }))
}

impl Plugin for Hello {
    fn id(&self) -> &'static str {
        "hello"
    }

    fn command(
        &self,
        host: &dyn Host,
        name: &str,
        _args: Value,
    ) -> Result<Value, String> {
        match name {
            "summary" => summary(host),
            _ => Err(format!("hello has no command {name}")),
        }
    }

    fn tools(&self, _game: Game) -> Vec<ToolSpec> {
        vec![ToolSpec {
            name: "hello_summary",
            description: "The open build's name, level and class."
                .into(),
            schema: json!({ "type": "object", "properties": {} }),
            read_only: true,
            idempotent: true,
            open_world: false,
            assistant: true,
        }]
    }

    fn call_tool(
        &self,
        host: &dyn Host,
        name: &str,
        _args: Map<String, Value>,
    ) -> Result<ToolOutput, ToolError> {
        if name != "hello_summary" {
            return Err(ToolError::Failed(format!("no tool {name}")));
        }
        let value = summary(host).map_err(ToolError::Failed)?;
        Ok(ToolOutput { value, changed: false })
    }

    fn guide(&self, _game: Game) -> Option<&'static str> {
        Some(GUIDE)
    }
}`;

const REGISTRY = `static PLUGINS: &[&dyn api::Plugin] = &[
    &pobredux_plugin_atlas::PLUGIN,
    &pobredux_plugin_loot_filter::PLUGIN,
    &pobredux_plugin_hello::PLUGIN,
];`;

const CHECKS = `bun run check:plugins
bun run check
bun test plugins
cargo test -p pobredux-plugin-hello`;

export const PLUGIN_CODE: Record<string, CodeBlock> = {
  "make-a-folder": { file: "plugins/hello/", lang: "text", text: LAYOUT },
  "define-the-plugin": { file: "plugins/hello/src/index.ts", lang: "ts", text: INDEX },
  "messages": { file: "plugins/hello/messages/en.json", lang: "json", text: MESSAGES },
  "register-the-files": { file: "project.inlang/settings.json", lang: "json", text: PATH_PATTERN },
  "a-svelte-component": { file: "plugins/hello/src/HelloView.svelte", lang: "svelte", text: VIEW },
  "make-the-files": { file: "plugins/hello/scripts/data.ts", lang: "ts", text: DATA_SCRIPT },
  "data-json": { file: "plugins/hello/data.json", lang: "json", text: DATA_JSON },
  "pass-it-to-the-plugin": { file: "plugins/hello/src/index.ts", lang: "ts", text: DATA_USE },
  "read-the-files": { lang: "ts", text: DATA_READ },
  "the-crate": { file: "plugins/hello/native/Cargo.toml", lang: "toml", text: CARGO },
  "the-plugin-trait": { file: "plugins/hello/native/src/lib.rs", lang: "rust", text: RUST },
  "register-the-crate": { file: "src-tauri/src/plugins.rs", lang: "rust", text: REGISTRY },
  "run-the-checks": { lang: "sh", text: CHECKS },
};
