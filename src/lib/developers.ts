import { DISCORD_URL, ISSUES_URL, REPO_URL, type TextPage } from "./content.js";

const file = (path: string) => `${REPO_URL}/blob/main/${path}`;
const tree = (path: string) => `${REPO_URL}/tree/main/${path}`;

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

export const DEVELOPERS_PAGE: TextPage = {
  path: "developers",
  title: "Developers",
  description: "Write a plugin for PoB Redux. A plugin adds a tab under Tools, with its own text, data, Rust commands and assistant tools.",
  lede: [
    "A plugin adds an optional feature to PoB Redux. It ships with the app and stays off until the user switches it on in Settings > Plugins. Each plugin is a folder in the ",
    { href: REPO_URL, text: "pob-redux repository" },
    ", so you send one as a pull request.",
  ],
  sections: [
    {
      title: "How plugins work",
      items: [
        {
          term: "Where a plugin shows",
          text: ["While a plugin is on, each of its views is a sub-tab of Tools, and Search lists it. A view can open without a build."],
        },
        {
          term: "What ships with the app",
          text: [
            "The plugin’s code ships in the installer. Large files, such as game data and art, download when the user switches the plugin on. Switching it off deletes them and keeps the work the plugin saved.",
          ],
        },
        {
          term: "Both games",
          text: ["One plugin can cover Path of Exile 1, 2 or both. Its views and tools appear only in the games it lists."],
        },
        {
          term: "Examples",
          text: [
            "The ",
            { href: tree("plugins/atlas"), text: "Atlas planner" },
            " plans the atlas passive tree in both games and uses every part of this guide. The ",
            { href: tree("plugins/loot-filter"), text: "loot filter" },
            " edits a PoE 2 loot filter built on NeverSink’s filter.",
          ],
        },
      ],
    },
    {
      title: "Start a plugin",
      items: [
        {
          term: "Before you start",
          text: [
            "Set up the app’s build first. The ",
            { href: file("CONTRIBUTING.md#build"), text: "contributing guide" },
            " lists what you need, such as Rust, Bun and the two Path of Building checkouts. Run ",
            { code: "bun run sync" },
            ", then ",
            { code: "bun run tauri dev" },
            ", to check that the app starts.",
          ],
        },
        {
          term: "Make a folder",
          text: ["Make a folder in ", { code: "plugins/" }, ". This guide builds a plugin called hello that shows the open build’s class and level."],
          code: { file: "plugins/hello/", lang: "text", text: LAYOUT },
        },
        {
          term: "Pick an id",
          text: [
            "The folder name is the id. Use 2 to 40 lowercase letters, digits and dashes, and start with a letter. The id cannot start with ",
            { code: "page-" },
            ", and it cannot be ",
            { code: "sidebar" },
            " or ",
            { code: "import" },
            ". The id also starts the plugin’s message keys, events and folders.",
          ],
        },
        {
          term: "Define the plugin",
          text: [
            { code: "src/index.ts" },
            " exports the definition. ",
            { code: "author" },
            " and ",
            { code: "games" },
            " are required, and Settings > Plugins shows them with the name and the description. ",
            { code: "games" },
            " is ",
            { code: '["poe1"]' },
            ", ",
            { code: '["poe2"]' },
            " or both.",
          ],
          code: { file: "plugins/hello/src/index.ts", lang: "ts", text: INDEX },
        },
        {
          term: "Views",
          text: [
            "Each view needs an id, a label, an English name for the assistant, an icon and a component. ",
            { code: "minWidth" },
            " is the narrowest width in pixels, 480 by default. ",
            { code: "needsBuild: false" },
            " lets the view open without a build. ",
            { code: "games" },
            " limits a view to some of the plugin’s games.",
          ],
        },
      ],
    },
    {
      title: "Text and languages",
      items: [
        {
          term: "Messages",
          text: [
            "Put the English text in ",
            { code: "messages/en.json" },
            ". Every key starts with the id, with dashes as underscores: ",
            { code: "hello_" },
            " for hello and ",
            { code: "loot_filter_" },
            " for loot-filter.",
          ],
          code: { file: "plugins/hello/messages/en.json", lang: "json", text: MESSAGES },
        },
        {
          term: "Register the files",
          text: ["Add the plugin’s messages to ", { code: "pathPattern" }, " in ", { code: "project.inlang/settings.json" }, "."],
          code: { file: "project.inlang/settings.json", lang: "json", text: PATH_PATTERN },
        },
        {
          term: "Other languages",
          text: [
            "Add a file for each language beside ",
            { code: "en.json" },
            ", such as ",
            { code: "de.json" },
            ". A key that a language does not have shows the English text, so a partial translation is safe.",
          ],
        },
        {
          term: "Use the text",
          text: [
            "Call ",
            { code: "m.hello_view()" },
            " in code. A message with placeholders takes an object, such as ",
            { code: "m.hello_build({ name, level, className })" },
            ". Build a table of labels inside ",
            { code: "$derived" },
            ", never at module scope, or it keeps the language it was first built with.",
          ],
        },
      ],
    },
    {
      title: "The view",
      items: [
        {
          term: "A Svelte component",
          text: [
            "A view is a Svelte 5 component that uses runes. This one asks the plugin’s Rust half for a summary each time PoB recalculates the build. ",
            { code: "openBuild.rev" },
            " changes on every recalculation.",
          ],
          code: { file: "plugins/hello/src/HelloView.svelte", lang: "svelte", text: VIEW },
        },
        {
          term: "Imports",
          text: [
            "A plugin imports the app only through ",
            { code: "$lib/plugin-api" },
            ". It can also import ",
            { code: "svelte" },
            ", ",
            { code: "svelte/*" },
            ", ",
            { code: "@tauri-apps/plugin-dialog" },
            " and its own files. Tests can import ",
            { code: "node:test" },
            " and ",
            { code: "node:assert/strict" },
            ". ",
            { code: "bun run check:plugins" },
            " rejects any other import.",
          ],
        },
        {
          term: "Style",
          text: [
            "Use the app’s CSS variables, such as ",
            { code: "--fg-1" },
            ", ",
            { code: "--bg-2" },
            " and ",
            { code: "--line-1" },
            ", so the view follows the user’s theme. The app is dark, monochrome and uses hairline borders. Colour carries meaning only, such as life, mana and rarity.",
          ],
        },
        {
          term: "Keyboard shortcuts",
          text: [
            "A custom layout page can show several views at once. Check ",
            { code: "moduleScope().owns()" },
            " before you handle a shortcut, so only the view the user last clicked answers it. ",
            { code: "isTextField(e.target)" },
            " tells you when the user is typing.",
          ],
        },
      ],
    },
    {
      title: "Plugin API",
      lede: ["Everything a plugin can use from the app comes from ", { code: "$lib/plugin-api" }, "."],
      items: [
        {
          term: "openBuild",
          text: [
            { code: "loaded" },
            " and ",
            { code: "blank" },
            " tell you whether a real build is open, ",
            { code: "name" },
            " is its name, and ",
            { code: "rev" },
            " changes whenever PoB recalculates it.",
          ],
        },
        { term: "currentGame", text: [{ code: "currentGame.id" }, " is ", { code: '"poe1"' }, " or ", { code: '"poe2"' }, "."] },
        {
          term: "pluginHost(id)",
          text: [
            { code: "invoke(command, args)" },
            " runs a command in the Rust half. ",
            { code: "listen(event, handler)" },
            " receives the events it emits. ",
            { code: "file(path)" },
            " and ",
            { code: "json(path)" },
            " read the plugin’s downloaded files.",
          ],
        },
        {
          term: "assistant.start(prompt)",
          text: ["Opens the assistant with the prompt in its input. The user decides whether to send it."],
        },
        { term: "m", text: ["Every message in the app, the plugin’s own included."] },
        {
          term: "Components",
          text: [
            { code: "Icon" },
            ", ",
            { code: "Kbd" },
            " and ",
            { code: "MoreMenu" },
            ". ",
            { code: "TreeCanvas" },
            " draws a passive tree in WebGL with pan, zoom, hit testing and a tooltip, with ",
            { code: "DrawList" },
            ", ",
            { code: "LINE" },
            " and ",
            { code: "cssColor" },
            " for its layers. The Atlas planner uses it.",
          ],
        },
        {
          term: "Helpers",
          text: [
            { code: "readClipboard" },
            ", ",
            { code: "writeClipboard" },
            ", ",
            { code: "openUrl" },
            ", ",
            { code: "isTextField" },
            ", ",
            { code: "modKey" },
            ", ",
            { code: "keycaps" },
            ", ",
            { code: "osKeys" },
            ", ",
            { code: "moduleScope" },
            " and ",
            { code: "scrollHint" },
            ".",
          ],
        },
        {
          term: "Source",
          text: [
            "The full list is in ",
            { href: file("src/lib/plugin-api.ts"), text: "src/lib/plugin-api.ts" },
            ", and the types are in ",
            { href: file("src/lib/view-registry.ts"), text: "src/lib/view-registry.ts" },
            ".",
          ],
        },
      ],
    },
    {
      title: "Download data",
      lede: ["Large files, such as game data and art, stay out of the repository and the installer. The app downloads them when the user switches the plugin on."],
      items: [
        {
          term: "Make the files",
          text: [
            "A script in ",
            { code: "scripts/" },
            " writes each file to ",
            { code: "target/plugin-data/<id>/store/" },
            ", named by its SHA-256 hash, and lists it in ",
            { code: "data.json" },
            ". Run it from the repository folder.",
          ],
          code: { file: "plugins/hello/scripts/data.ts", lang: "ts", text: DATA_SCRIPT },
        },
        {
          term: "data.json",
          text: [
            "The script’s output lists each file under its game, with its lowercase SHA-256 hash and its size in bytes. The extension is 1 to 8 lowercase letters or digits.",
          ],
          code: { file: "plugins/hello/data.json", lang: "json", text: DATA_JSON },
        },
        {
          term: "Pass it to the plugin",
          text: ["Import ", { code: "data.json" }, " in ", { code: "src/index.ts" }, "."],
          code: { file: "plugins/hello/src/index.ts", lang: "ts", text: DATA_USE },
        },
        {
          term: "Read the files",
          text: [
            { code: "file(path)" },
            " returns a URL for an image or a fetch, or null when the open game has no such file. ",
            { code: "json(path)" },
            " fetches the file and parses it.",
          ],
          code: { lang: "ts", text: DATA_READ },
        },
        {
          term: "On the user’s computer",
          text: [
            "When the user switches the plugin on, the app downloads the open game’s files and checks each size and hash. The view shows progress and a retry button until the files are ready.",
          ],
        },
        {
          term: "Upload",
          text: [
            "A maintainer uploads the files to the download server. You do not need access to it. Dev builds read ",
            { code: "target/plugin-data" },
            " directly, so you can test before the upload.",
          ],
        },
      ],
    },
    {
      title: "Rust half",
      lede: [
        "Add ",
        { code: "native/" },
        " for work the view cannot do: reading the open build through PoB, saving files, or offering tools to the assistant.",
      ],
      items: [
        {
          term: "The crate",
          text: [
            "Name the crate ",
            { code: "pobredux-plugin-<id>" },
            ". It depends on ",
            { code: "crates/pobredux-plugin-api" },
            " and on nothing else from the app.",
          ],
          code: { file: "plugins/hello/native/Cargo.toml", lang: "toml", text: CARGO },
        },
        {
          term: "The Plugin trait",
          text: [
            "Export a static ",
            { code: "PLUGIN" },
            " that implements ",
            { code: "Plugin" },
            ". ",
            { code: "command" },
            " answers ",
            { code: "invoke" },
            " from the view. ",
            { code: "command" },
            " and ",
            { code: "call_tool" },
            " run on a background thread, so they can block.",
          ],
          code: { file: "plugins/hello/native/src/lib.rs", lang: "rust", text: RUST },
        },
        {
          term: "Commands",
          text: [
            "The app runs a command only while the plugin is on and the open game is one of its games. Return ",
            { code: "Err" },
            " with a message the user can read.",
          ],
        },
        {
          term: "The host",
          text: [
            { code: "engine(method, params)" },
            " runs one method from ",
            { href: file("crates/pob-engine/lua/bridge.lua"), text: "lua/bridge.lua" },
            " on the open build, such as ",
            { code: "get_build" },
            ". ",
            { code: "game()" },
            " is the open game. ",
            { code: "download" },
            " fetches a file and refuses it when its size or SHA-256 is wrong. ",
            { code: "write_atomic" },
            " writes a file in one step. ",
            { code: "emit(event, payload)" },
            " sends an event that ",
            { code: "listen" },
            " receives.",
          ],
        },
        {
          term: "Folders",
          text: [
            { code: "dir(Dir::Data)" },
            " is the plugin’s own folder for work it keeps, such as saved plans. ",
            { code: "Dir::Config" },
            " is for settings. ",
            { code: "Dir::Cache" },
            " is for files it can download again, and the app deletes it when the plugin is switched off. ",
            { code: "Dir::Documents" },
            " and ",
            { code: "Dir::Home" },
            " are the user’s own folders.",
          ],
        },
        {
          term: "Register the crate",
          text: [
            "Add ",
            { code: '"plugins/hello/native"' },
            " to the workspace members in ",
            { code: "Cargo.toml" },
            ", add ",
            { code: 'pobredux-plugin-hello = { path = "../plugins/hello/native" }' },
            " to ",
            { code: "src-tauri/Cargo.toml" },
            ", and add the plugin to ",
            { code: "PLUGINS" },
            ".",
          ],
          code: { file: "src-tauri/src/plugins.rs", lang: "rust", text: REGISTRY },
        },
      ],
    },
    {
      title: "Assistant and MCP",
      items: [
        {
          term: "Tools",
          text: [
            { code: "tools" },
            " lists the plugin’s tools and ",
            { code: "call_tool" },
            " runs them. They join the app’s MCP server while the plugin is on and the open game is one of its games. With ",
            { code: "assistant: true" },
            ", the in-app assistant can use the tool too.",
          ],
        },
        {
          term: "Tool results",
          text: [
            "Return ",
            { code: "ToolError::Invalid" },
            " for bad arguments and ",
            { code: "ToolError::Failed" },
            " when the work fails. Set ",
            { code: "changed: true" },
            " when the call changed something other windows show, so they read it again.",
          ],
        },
        {
          term: "Guide",
          text: [
            { code: "guide" },
            " returns the plugin’s section of the assistant’s guide to the app. Name the view’s buttons and settings as the user sees them, so the assistant can explain them.",
          ],
        },
        {
          term: "Instructions and topics",
          text: [
            { code: "instructions" },
            " adds one or two sentences to the MCP server’s instructions. ",
            { code: "topics" },
            " adds pages to the assistant’s library, which it reads when a question needs them.",
          ],
        },
      ],
    },
    {
      title: "Check and send",
      items: [
        {
          term: "Run the checks",
          text: [
            { code: "check:plugins" },
            " checks the id, the imports, the message keys, ",
            { code: "data.json" },
            " and the Rust wiring. ",
            { code: "check" },
            " type-checks the app and every plugin. Run the Rust tests when the plugin has a Rust half.",
          ],
          code: { lang: "sh", text: CHECKS },
        },
        {
          term: "Try it in the app",
          text: [
            "Run ",
            { code: "bun run tauri dev" },
            ", switch the plugin on in Settings > Plugins, then open Tools. The dev app rebuilds only when files in ",
            { code: "src-tauri/" },
            " change, so restart it after you change the Rust half.",
          ],
        },
        {
          term: "Open a pull request",
          text: [
            "Read the ",
            { href: file("CONTRIBUTING.md#write-a-plugin"), text: "contributing guide" },
            ", then open a pull request with one plugin in it. If you used AI tools, name the tool and the model, read every line, and run the checks yourself. The ",
            { href: file("CONTRIBUTING.md#ai-tools"), text: "AI tools rules" },
            " explain each step.",
          ],
        },
        {
          term: "Questions",
          text: ["Ask on ", { href: DISCORD_URL, text: "Discord" }, " or open an ", { href: ISSUES_URL, text: "issue" }, " on GitHub."],
        },
      ],
    },
  ],
};
