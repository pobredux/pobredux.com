import { AUR_URL, BUILD_FOLDERS, POB_URL, REPO_URL, type TextPage } from "./content.js";

export const MAC_GUIDE: TextPage = {
  path: "mac",
  title: "Path of Building on Mac",
  description: "Run Path of Building for PoE 1 and 2 natively on Apple Silicon Macs without Wine, CrossOver or a Windows VM.",
  note: "macOS guide",
  lede: [
    "PoB Redux runs Path of Building Community's calculation engine natively on macOS 11 or later on Apple Silicon. No Wine, CrossOver or virtual machine is needed, and builds stay in your normal Documents folders.",
  ],
  sections: [
    {
      title: "Install on macOS",
      items: [
        { term: "Download", text: ["Get the ", { code: ".dmg" }, " from the ", { href: "/#download", text: "home page" }, " or ", { href: `${REPO_URL}/releases/latest`, text: "GitHub releases" }, "."] },
        { term: "Install", text: ["Open the ", { code: ".dmg" }, " and drag PoB Redux to Applications."] },
        {
          term: "First launch (Gatekeeper)",
          text: [
            "macOS blocks the first launch because the Mac app is not Apple-notarized yet. Open System Settings, go to Privacy & Security, and click Open Anyway. On macOS 14 or older, right-click the app and choose Open.",
          ],
        },
        { term: "Updates", text: ["The macOS app checks for updates on its own and installs new versions in place."] },
      ],
    },
    {
      title: "Compatibility with PoB",
      items: [
        { term: "Path of Exile 1 and 2", text: ["Both games run inside one app. Switch between PoE 1 and PoE 2 from the title bar."] },
        {
          term: "Shared build folders",
          text: [
            "PoB Redux reads and saves builds in ",
            { code: BUILD_FOLDERS[0] },
            " and ",
            { code: BUILD_FOLDERS[1] },
            ", so your existing XML files work right away.",
          ],
        },
        {
          term: "Exact calculation match",
          text: [
            "Every number comes from ",
            { href: POB_URL, text: "Path of Building Community" },
            "'s own Lua code running inside the app, with multi-core Node Power and gear optimization.",
          ],
        },
      ],
    },
  ],
};

export const LINUX_GUIDE: TextPage = {
  path: "linux",
  title: "Path of Building on Linux",
  description: "Run Path of Building for PoE 1 and 2 natively on Linux without Wine or Proton. AppImage, .deb, .rpm and AUR for x86_64 and ARM64.",
  note: "Linux guide",
  lede: [
    "PoB Redux runs natively on Linux without Wine, Lutris or Steam Proton. Native packages are built for both x86_64 and ARM64.",
  ],
  sections: [
    {
      title: "Packages",
      items: [
        { term: "Arch Linux", text: ["Install ", { code: "pob-redux-bin" }, " from the ", { href: AUR_URL, text: "AUR" }, " and update through your AUR helper."] },
        { term: "Debian, Ubuntu & Chromebook", text: ["Download the ", { code: ".deb" }, " package from the ", { href: "/#download", text: "home page" }, ". On Chromebook, enable Linux in Settings first."] },
        { term: "Fedora & openSUSE", text: ["Download the ", { code: ".rpm" }, " package from the ", { href: "/#download", text: "home page" }, "."] },
        { term: "Any distro (AppImage)", text: ["Download the AppImage, run ", { code: "chmod +x" }, ", and launch it. The AppImage also updates itself."] },
      ],
    },
    {
      title: "Troubleshooting",
      items: [
        {
          term: "Black window on Mesa",
          text: [
            "DMA-BUF rendering is off by default to avoid blank WebKitGTK windows on Mesa drivers. Launch with ",
            { code: "POB_REDUX_GPU=1" },
            " if you want to turn hardware compositing back on.",
          ],
        },
        {
          term: "Where builds are stored",
          text: [
            "Builds live in ",
            { code: BUILD_FOLDERS[0] },
            " and ",
            { code: BUILD_FOLDERS[1] },
            " under your home Documents folder.",
          ],
        },
      ],
    },
  ],
};

export const IMPORT_GUIDE: TextPage = {
  path: "import",
  title: "Import builds into PoB Redux",
  description: "How to import Path of Exile 1 and 2 builds from pobb.in, Maxroll, Mobalytics, poe.ninja, poe2db, Pastebin and GGG build planners.",
  note: "Build import guide",
  lede: [
    "Paste any supported link or share code into the Builds tab, or compare a second build side by side against your own.",
  ],
  sections: [
    {
      title: "Supported sources",
      items: [
        { term: "Link sites", text: ["Paste URLs directly from pobb.in, pob.codes, Maxroll, Mobalytics, poe.ninja, poe2db, poedb, Pastebin and Rentry."] },
        { term: "Share codes & XML", text: ["Paste standard Path of Building export strings or open any local PoB XML file from disk."] },
        { term: "Path of Exile account", text: ["Sign in with your Path of Exile account on the Builds tab to import your live characters directly."] },
        { term: "GGG PoE 2 planner files", text: ["Open official Path of Exile 2 ", { code: ".build" }, " files straight from your BuildPlanner folder."] },
      ],
    },
    {
      title: "Comparing and optimizing",
      items: [
        {
          term: "Side-by-side compare",
          text: ["Open the Compare tab and paste a second build link or pick a saved build. Both run through the exact same calculation engine."],
        },
        {
          term: "Node Power & Optimize",
          text: ["Run Node Power on the passive tree to rank upgrades across all CPU cores, or use Optimize to design rare gear from the real mod pool."],
        },
        {
          term: "More questions",
          text: ["See the ", { href: "/faq", text: "FAQ" }, " for supported languages, AI assistant lookups and local MCP server setup."],
        },
      ],
    },
  ],
};
