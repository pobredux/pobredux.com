import type common from "../../messages/en/common.json";
import type home from "../../messages/en/home.json";
import type install from "../../messages/en/install.json";
import type lost from "../../messages/en/lost.json";
import type mac from "../../messages/en/mac.json";
import type team from "../../messages/en/team.json";
import type { Locale } from "./locales.js";

export interface Item {
  term: string;
  text: string;
  code?: string;
}

export interface Section {
  id: string;
  title: string;
  lede?: string;
  items: Item[];
}

export interface Doc {
  title: string;
  seoTitle?: string;
  description: string;
  updated?: string;
  lede: string;
  artAlt: string;
  sections: Section[];
}

export type Common = typeof common;

interface Files {
  common: Common;
  home: typeof home;
  install: typeof install;
  lost: typeof lost;
  mac: typeof mac;
  linux: typeof mac;
  team: Omit<typeof team, "sections"> & { sections: Section[] };
  import: Doc;
  faq: Doc;
  developers: Doc;
  privacy: Doc;
  "code-signing": Doc;
}

const FILES = import.meta.glob("../../messages/*/*.json", { import: "default" });

export const messages = <K extends keyof Files>(locale: Locale | undefined, file: K) =>
  FILES[`../../messages/${locale ?? "en"}/${file}.json`]() as Promise<Files[K]>;
