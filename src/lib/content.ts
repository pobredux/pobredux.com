export type Rich = string | { code: string } | { mono: string } | { lang: string; text: string } | { href: string; text: string };

export const plain = (parts: Rich[]) =>
  parts.map((p) => (typeof p === "string" ? p : "code" in p ? p.code : "mono" in p ? p.mono : p.text)).join("");

export interface CodeBlock {
  file?: string;
  lang: string;
  text: string;
}

export interface TextPage {
  path: string;
  title: string;
  description: string;
  updated?: string;
  lede?: Rich[];
  sections: { title: string; lede?: Rich[]; items: { term: string; text: Rich[]; code?: CodeBlock }[] }[];
}

export const REPO_URL = "https://github.com/pobredux/pob-redux";
export const DISCORD_URL = "https://discord.pobredux.com/";
export const ISSUES_URL = `${REPO_URL}/issues`;
export const KOFI_URL = "https://ko-fi.com/ohitsjudd";
export const AUR_URL = "https://aur.archlinux.org/packages/pob-redux-bin";
export const POB_URL = "https://pathofbuilding.community/";

export const githubProfile = (login: string) => `https://github.com/${login}`;
export const teamAvatar = (login: string) => `/assets/team/${login.toLowerCase()}.webp`;
export const mergedChanges = (login: string) => `https://github.com/pobredux/pob-redux/pulls?q=is%3Apr+is%3Amerged+author%3A${login}`;

export const CORPUS_BUILDS = "5,382";

const POB_PRS = (repo: string) => `https://github.com/PathOfBuildingCommunity/${repo}/pulls?q=is%3Apr+author%3Ajuddisjudd`;

export const TEAM = {
  lead: {
    login: "juddisjudd",
    name: "Judd",
    role: "Project lead",
    image: "/assets/judd.webp",
    about: [
      "I lead PoB Redux. I also send fixes and game data to Path of Building Community. See my changes for ",
      { href: POB_PRS("PathOfBuilding"), text: "Path of Exile\u00a01" },
      " and ",
      { href: POB_PRS("PathOfBuilding-PoE2"), text: "Path of Exile\u00a02" },
      ". I wrote ",
      { href: "https://github.com/juddisjudd/ggpk-explorer", text: "ggpk-explorer" },
      ", the open-source tool that exports the passive trees from the game files. I have been a software developer for about 20 years. More about me is at ",
      { href: "https://juddscript.dev/", text: "juddscript.dev" },
      ".",
    ] as Rich[],
  },
  members: [
    { login: "fredfhammer", role: "Team member", about: "Has worked on the Calcs view, the Overview, the passive tree and macOS signing." },
  ],
  contributors: ["eaceaser", "j-potts", "julycw", "Moggers", "mossadceo", "suineg"],
};

const INDEPENDENT =
  "PoB Redux is an independent project. It runs Path of Building Community’s own calculation code and sends fixes back to it. The Path of Building team does not make or endorse PoB Redux.";

export const TEAM_PAGE: TextPage = {
  path: "team",
  title: "Team",
  description: "Who makes PoB Redux. Judd leads the project with a small team, and contributors send changes on GitHub.",
  lede: [
    `PoB Redux is open source. Judd leads it with a team of ${1 + TEAM.members.length}, and ${TEAM.contributors.length} contributors have sent changes. The code is on `,
    { href: REPO_URL, text: "GitHub" },
    ", and anyone can send a change.",
  ],
  sections: [
    {
      title: "How changes get in",
      items: [
        {
          term: "Review",
          text: [
            "Team members commit and review changes. Nothing from a contributor goes in without Judd’s review. The ",
            { href: "/faq#faq-ai-use-disclosure", text: "AI use disclosure" },
            " explains how AI tools are used.",
          ],
        },
        {
          term: "Signed releases",
          text: [
            "Owners of the pobredux team approve each signed Windows release by hand. The ",
            { href: "/code-signing", text: "code signing policy" },
            " has the details.",
          ],
        },
        { term: "Path of Building", text: [INDEPENDENT] },
        {
          term: "Send a change",
          text: [
            "Read the ",
            { href: `${REPO_URL}/blob/main/CONTRIBUTING.md`, text: "contributing guide" },
            ", then open a pull request on ",
            { href: REPO_URL, text: "GitHub" },
            ".",
          ],
        },
      ],
    },
  ],
};

export interface Slide {
  id: string;
  alt: string;
  caption: string;
}

export const SLIDES: Slide[] = [
  {
    id: "overview",
    alt: "The Overview tab of a Whirling Blades Acolyte of Chayula build, with 2,474 DPS, defences, gear and skills",
    caption: "Damage, defences, gear and skills on one page.",
  },
  {
    id: "tree",
    alt: "The passive tree with Power on: red halos for offence, blue for defence",
    caption: "Power shows what each passive is worth.",
  },
  {
    id: "items",
    alt: "The Items tab with the Grip of Kulemak tooltip and what equipping it in the first ring slot changes",
    caption: "PoB’s item tooltips, with what each item changes.",
  },
  {
    id: "calcs",
    alt: "The Calcs tab with skill hit damage, attack rate, crit and accuracy sections",
    caption: "Every PoB calc section and breakdown.",
  },
  {
    id: "optimize",
    alt: "The Optimize tab with a gear result that adds 5,406 DPS and raises fire, cold and lightning resistance to 75%",
    caption: "Optimize designs gear from the real mod pool.",
  },
  {
    id: "skills",
    alt: "The Skills tab with socket groups and the DPS each gem adds, such as 298 DPS from Despair",
    caption: "The DPS each gem adds.",
  },
  {
    id: "assistant",
    alt: "The assistant beside the passive tree, with a before and after table and Keep and Undo buttons",
    caption: "Ask about the open build. Keep or undo the change.",
  },
  {
    id: "poe1",
    alt: "The Path of Exile 1 passive tree of a Righteous Fire Chieftain build, with PoB 2.69.1 in the status bar",
    caption: "Path of Exile 1 runs its own Path of Building.",
  },
];

export type Tone = "life" | "mana" | "es" | "spirit" | "fire" | "cold" | "lightning" | "chaos";

export const PROOF = {
  build: "Whirling Blades",
  level: "Level 96",
  ascendancy: "Acolyte of Chayula",
  source: "The Acolyte of Decay build, imported from Mobalytics.",
  engine: "PoB 0.26.0 3d6df1a6",
  groups: [
    {
      title: "Offence",
      rows: [
        { label: "Average Damage", value: "1,737.1" },
        { label: "Attack Rate", value: "1.42" },
        { label: "Hit DPS", value: "2,473.7" },
      ],
    },
    {
      title: "Resources",
      rows: [
        { label: "Energy Shield", value: "4,795", tone: "es" },
        { label: "Total Mana", value: "806", tone: "mana" },
        { label: "Total Spirit", value: "113", tone: "spirit" },
      ],
    },
    {
      title: "Mitigation",
      rows: [
        { label: "Effective Hit Pool", value: "8,953" },
        { label: "Phys Max Hit", value: "4,796" },
        { label: "Fire Max Hit", value: "8,564", tone: "fire" },
        { label: "Cold Max Hit", value: "10,426", tone: "cold" },
        { label: "Lightning Max Hit", value: "11,698", tone: "lightning" },
      ],
    },
  ] as { title: string; rows: { label: string; value: string; tone?: Tone }[] }[],
};

export interface Highlight {
  id: string;
  title: string;
  body: string;
  alt: string;
  slide?: string;
}

export const HIGHLIGHTS: Highlight[] = [
  {
    id: "power",
    title: "Node Power",
    body: "Power ranks every passive by what it adds to your build. Red halos mark offence and blue halos mark defence. The scan runs on all of your CPU cores.",
    alt: "The passive tree with Power on: red halos mark offence and blue halos mark defence",
    slide: "tree",
  },
  {
    id: "optimize",
    title: "Optimize",
    body: "Optimize designs gear from the game’s real mod pool. Here it changes seven items. DPS goes from 2,591 to 7,997, and fire, cold and lightning resistance reach 75%.",
    alt: "An Optimize result that changes seven items for 5,406 more DPS and raises fire, cold and lightning resistance to 75%",
    slide: "optimize",
  },
  {
    id: "assistant",
    title: "Assistant",
    body: "Ask about the open build in plain words. The assistant can make the change, then shows a before and after table so you can keep or undo it. It is optional and runs on an AI plan you already have, such as Claude or ChatGPT, or on a local model with Ollama.",
    alt: "The assistant removing the Convalescence gem group to fix over-reserved Spirit for 0.8% of the DPS, with a before and after table and Keep and Undo buttons",
    slide: "assistant",
  },
  {
    id: "themes",
    title: "Eleven themes",
    body: "Dark, Light, Wraeclast, Abyss, Breach, Ritual, Delirium, Ezomyr, Harvest, Wildwood and Kingsmarch. Path of Exile cursors are an option too.",
    alt: "The theme picker with all eleven themes, and the Path of Exile cursors",
  },
];

export const FEATURES: { title: string; body: string }[] = [
  { title: "Imports", body: "Paste links from pobb.in, Maxroll, Mobalytics, poe.ninja and more." },
  { title: "Compare", body: "Put two builds side by side and compare them stat by stat." },
  { title: "Crafting", body: "Craft from the real mod pool and pick each affix tier." },
  { title: "Trade", body: "Run weighted trade searches for every gear slot." },
  { title: "Path of Exile 1 and 2", body: "Switch games on the Builds page." },
  { title: "Passive tree", body: "The tree shows the game’s own art at full size." },
  { title: "Your layout", body: "Build pages from any views side by side, and put the sidebar on either side." },
  { title: "Bosses", body: "Measure damage against any PoE 2 boss, with its armour, evasion and resistances from the game files." },
  { title: "Plugins", body: "Switch on the Atlas planner or the PoE 2 loot filter in Settings." },
  { title: "MCP server", body: "AI apps that support MCP can read and edit the open build." },
  { title: "Windows, macOS, Linux", body: "Runs natively on all three, without Wine." },
  { title: "Free", body: "Open source under the MIT licence, with no account." },
];

export interface Language {
  code: string;
  name: string;
  note?: string;
}

export const LANGUAGES: Language[] = [
  { code: "en", name: "English" },
  { code: "de", name: "Deutsch" },
  { code: "es", name: "Español" },
  { code: "fr", name: "Français" },
  { code: "ja", name: "日本語" },
  { code: "ko", name: "한국어" },
  { code: "pt-BR", name: "Português (Brasil)" },
  { code: "ru", name: "Русский" },
  { code: "th", name: "ไทย", note: "Most item names stay in English, as they do in the Thai version of the game." },
  { code: "tr", name: "Türkçe", note: "Item, gem and passive names come from Path of Exile 2’s Turkish text. Path of Exile 1 has no Turkish yet, so they stay in English there." },
  { code: "zh-CN", name: "简体中文", note: "Item, gem and passive names stay in English for now. Item modifiers are translated." },
  { code: "zh-TW", name: "繁體中文" },
];

export const LANGUAGE_BAND = {
  title: "Twelve languages",
  body: "Menus, stats and item text switch to your language. Item, gem and passive names come from the game’s own translations, and every number stays the same.",
  width: 2400,
  height: 1516,
  alt: (name: string) => `The Items tab in ${name}, with an item tooltip`,
};

const LANGS: Rich[] = LANGUAGES.flatMap((l, i): Rich[] => [
  ...(i === 0 ? [] : [i === LANGUAGES.length - 1 ? " and " : ", "]),
  l.code === "en" ? l.name : { lang: l.code, text: l.name },
]);

export type Os = "windows" | "mac" | "linux";

export const OS_LABEL: Record<Os, string> = { windows: "Windows", mac: "macOS", linux: "Linux" };

export const INSTALL_STEPS: Record<Exclude<Os, "linux">, Rich[][]> = {
  windows: [
    ["Run the installer."],
    ["Open PoB Redux. The Builds tab lists the builds you saved in Path of Building."],
    ["The app updates itself when a new version comes out."],
  ],
  mac: [
    ["Drag the app from the ", { code: ".dmg" }, " to Applications."],
    ["Open it. macOS blocks the first launch, because the app is not notarized by Apple yet."],
    ["Open System Settings, then Privacy & Security, and click Open Anyway. On macOS 14 or older, right-click the app and choose Open."],
  ],
};

export const LINUX_PACKAGES: { distro: string; how: Rich[] }[] = [
  { distro: "Arch", how: [{ code: "pob-redux-bin" }, " from the AUR"] },
  { distro: "Fedora, openSUSE", how: [{ code: ".rpm" }] },
  { distro: "Debian, Ubuntu", how: [{ code: ".deb" }] },
  { distro: "Any distribution", how: ["AppImage. Run ", { code: "chmod +x" }, " first."] },
  { distro: "Chromebook", how: ["Turn on Linux in Settings, then open the ", { code: ".deb" }, "."] },
];

export const LINUX_NOTES: Rich[][] = [
  ["Every download comes in x86_64 and ARM64."],
  ["Black window on Mesa? DMA-BUF rendering is off by default. ", { code: "POB_REDUX_GPU=1" }, " turns it on."],
];

export const BUILD_FOLDERS = ["Documents/Path of Building (PoE2)/Builds", "Documents/Path of Building/Builds"];

const FAQ_GROUPS: { title: string; items: { q: string; a: Rich[] }[] }[] = [
  {
    title: "Before you install",
    items: [
      {
        q: "Is it free?",
        a: [
          "Yes. It is open source under the MIT licence, and it needs no account. The assistant is optional. It runs on an AI plan you already have, such as Claude or ChatGPT, or on a local model with Ollama.",
        ],
      },
      { q: "Who makes PoB Redux?", a: [{ href: "/team", text: "Judd" }, " leads it with a small team. ", INDEPENDENT] },
      {
        q: "Are the numbers the same as Path of Building?",
        a: [
          "Yes. PoB Redux runs Path of Building Community’s own calculation code. The only changes are bug fixes that Path of Building has not released yet. Each change is tested on ",
          { mono: CORPUS_BUILDS },
          " real player builds from both games.",
        ],
      },
      {
        q: "Is the Windows installer signed?",
        a: [
          "Yes. Each Windows release is built in public on GitHub and signed with a SignPath Foundation certificate. The ",
          { href: "/code-signing", text: "code signing policy" },
          " explains how each release is approved.",
        ],
      },
      {
        q: "Does it send my data anywhere?",
        a: [
          "It sends no analytics, telemetry or crash reports. It contacts pathofexile.com when you import your characters or run a trade search. The ",
          { href: "/privacy", text: "privacy policy" },
          " lists every service the app contacts and when.",
        ],
      },
    ],
  },
  {
    title: "Install and updates",
    items: [
      {
        q: "Does it run on a Mac?",
        a: [
          "Yes, without Wine, on macOS\u00a011 or later on Apple Silicon. macOS blocks the first launch because the app is not notarized by Apple yet. The ",
          { href: "/mac", text: "macOS guide" },
          " shows how to open it.",
        ],
      },
      {
        q: "Does it run on Linux?",
        a: [
          "Yes, without Wine, on ",
          { mono: "x86_64" },
          " and ",
          { mono: "ARM64" },
          ". Use the AppImage, the ",
          { code: ".deb" },
          ", the ",
          { code: ".rpm" },
          " or the AUR package. The ",
          { href: "/linux", text: "Linux guide" },
          " covers each one.",
        ],
      },
      {
        q: "Does it update itself?",
        a: [
          "The Windows installer, the macOS app and the AppImage do. The ",
          { code: ".deb" },
          " and ",
          { code: ".rpm" },
          " link to the new download. AUR updates through your AUR helper.",
        ],
      },
    ],
  },
  {
    title: "Using PoB Redux",
    items: [
      { q: "Path of Exile 1 or 2?", a: ["Both. Switch games on the Builds page. The PoE\u00a01 assistant is in beta."] },
      {
        q: "Which builds can I import?",
        a: [
          "Share codes, PoB XML, and links from pobb.in, pob.codes, Maxroll, Mobalytics, poe.ninja, poe2db, poedb, Pastebin and Rentry. Sign in with Path of Exile to import your characters. PoE\u00a02 also opens GGG planner files. The ",
          { href: "/import", text: "import guide" },
          " shows each source.",
        ],
      },
      {
        q: "Where are my builds?",
        a: [
          "In Path of Building’s own folders: ",
          { code: BUILD_FOLDERS[0] },
          " for PoE\u00a02 and ",
          { code: BUILD_FOLDERS[1] },
          " for PoE\u00a01. Both apps open the same files.",
        ],
      },
      { q: "Which languages?", a: [...LANGS, ". Item, gem and passive names use the game’s own translations, except in Simplified Chinese and in Path of Exile 1 in Turkish, where they stay in English."] },
      { q: "Which sites can the assistant read?", a: ["Only poe2db, poedb, the two Path of Exile wikis and pathofexile.com. It asks first."] },
    ],
  },
];

export const FAQ = FAQ_GROUPS.flatMap((g) => g.items);

export const FAQ_PAGE: TextPage = {
  path: "faq",
  title: "Frequently asked questions",
  description: "Quick answers about PoB Redux, what it adds to Path of Building, and how AI tools are used to build it.",
  lede: [{ href: "/team", text: "Judd" }, ", the project lead, wrote these answers."],
  sections: [
    ...FAQ_GROUPS.map((g) => ({ title: g.title, items: g.items.map((i) => ({ term: i.q, text: i.a })) })),
    {
      title: "What PoB Redux adds",
      items: [
        {
          term: "Optimize",
          text: ["Optimize lists what is wrong with a build and suggests a fix for each problem. It can also design rare items from the game’s real mod pool."],
        },
        {
          term: "Assistant and MCP server",
          text: [
            "The optional assistant answers questions about your build and can change it. The MCP server lets other AI apps that support MCP read and edit the open build.",
          ],
        },
        {
          term: "Plugins",
          text: [
            "Optional features, each off until you switch it on in Settings > Plugins. The Atlas planner plans the atlas passive tree in both games, and the loot filter edits a PoE 2 filter built on NeverSink’s. The ",
            { href: "/developers", text: "developer guide" },
            " shows how to write one.",
          ],
        },
        {
          term: "Both games on every system",
          text: ["One app covers Path of Exile\u00a01 and 2 in 12 languages, on Windows, macOS and Linux."],
        },
        {
          term: "Faster scoring",
          text: ["Node Power and other scans use all of your CPU cores at once, so they finish sooner. A test makes sure the results match a normal run on one core."],
        },
        {
          term: "Data from the game files",
          text: [
            "Passive trees and their art come straight from the game files. I export them with ",
            { href: "https://github.com/juddisjudd/ggpk-explorer", text: "ggpk-explorer" },
            ", an open-source tool I wrote. The tree shows the game’s art at full size.",
          ],
        },
        {
          term: "Fixes before Path of Building releases them",
          text: [
            "When I find a bug in Path of Building, I fix it in PoB Redux. I send the same fix to the Path of Building team. When their release includes it, I remove my copy. The ",
            { href: `${REPO_URL}/tree/main/patches`, text: "list of current fixes" },
            " is on GitHub.",
          ],
        },
        {
          term: "Work sent to Path of Building",
          text: [
            "I also send fixes and game data to Path of Building Community. For example, I sent the Viscera data for ",
            { mono: "3.30.0c" },
            " and a crash fix for Adonia’s Ego. See all my changes for ",
            { href: POB_PRS("PathOfBuilding"), text: "Path of Exile\u00a01" },
            " and ",
            { href: POB_PRS("PathOfBuilding-PoE2"), text: "Path of Exile\u00a02" },
            ".",
          ],
        },
      ],
    },
    {
      title: "AI use disclosure",
      lede: ["I write code by hand and with AI tools. No code goes into the app until I have reviewed it, and I am responsible for every line."],
      items: [
        {
          term: "What AI does",
          text: ["It writes code and tests from a plan that I make. It also helps me search large projects, such as Path of Building’s own code."],
        },
        {
          term: "What I do",
          text: [
            "I design each feature and decide how it works. I write code by hand, and I rewrite AI code that does not meet my standards. I test each change on real builds in the app.",
          ],
        },
        {
          term: "Checks on every change",
          text: [
            "Automatic checks and tests run on every change. My own tools also load real player builds from both games and compare their numbers before and after each change. I review every number that moves.",
          ],
        },
        {
          term: "Contributions",
          text: [
            "Contributors can use AI tools too. They must name the tool, read every line, and run the checks themselves. Nothing from a contributor goes in without my review. Each contribution runs the automatic checks, and I test it by hand in the app. The ",
            { href: `${REPO_URL}/blob/main/CONTRIBUTING.md#ai-tools`, text: "contributing guide" },
            " has the full rules.",
          ],
        },
      ],
    },
  ],
};
