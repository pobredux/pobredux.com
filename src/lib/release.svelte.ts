import { REPO_URL } from "./links.js";

export const RELEASES_URL = `${REPO_URL}/releases`;
export const LATEST_URL = `${RELEASES_URL}/latest`;

const API = "https://api.github.com/repos/pobredux/pob-redux/releases/latest";
const CACHE_KEY = "pobredux:release";
const CACHE_TTL = 10 * 60 * 1000;

interface Asset {
  name: string;
  size: number;
  url: string;
}

interface Release {
  tag: string;
  url: string;
  published: string | null;
  assets: Asset[];
}

type Arch = "x64" | "arm64";

export type Kind = "exe" | "dmg" | "appimage" | "deb" | "rpm";

const LINUX: Record<Arch, Record<"appimage" | "deb" | "rpm", RegExp>> = {
  x64: {
    appimage: /_amd64\.AppImage$/i,
    deb: /_amd64\.deb$/i,
    rpm: /\.x86_64\.rpm$/i,
  },
  arm64: {
    appimage: /_aarch64\.AppImage$/i,
    deb: /_arm64\.deb$/i,
    rpm: /\.aarch64\.rpm$/i,
  },
};

function readCache(): Release | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const c = JSON.parse(raw);
    return c && Date.now() - c.at < CACHE_TTL ? c.data : null;
  } catch {
    return null;
  }
}

function writeCache(data: Release) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
  } catch {}
}

const mb = (bytes: number) => `${Math.round(bytes / 1048576)} MB`;

class ReleaseState {
  data = $state<Release | null>(null);
  arch = $state<Arch>("x64");

  #find(re: RegExp) {
    return this.data?.assets.find((a) => re.test(a.name)) ?? null;
  }

  get linuxArch(): Arch {
    return this.#find(LINUX[this.arch].appimage) ? this.arch : "x64";
  }

  #pattern(kind: Kind): RegExp {
    if (kind === "exe") return /-setup\.exe$/i;
    if (kind === "dmg") return /\.dmg$/i;
    return LINUX[this.linuxArch][kind];
  }

  href(kind: Kind) {
    return this.#find(this.#pattern(kind))?.url ?? LATEST_URL;
  }

  get tag() {
    return this.data?.tag ?? null;
  }

  get url() {
    return this.data?.url ?? LATEST_URL;
  }

  date(locale: string) {
    if (!this.data?.published) return null;
    return new Date(this.data.published).toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  }

  size(kind: Kind) {
    const a = this.#find(this.#pattern(kind));
    return a ? mb(a.size) : null;
  }

  get linuxSize() {
    const sizes = (this.data?.assets ?? []).filter((a) => /\.(AppImage|deb|rpm)$/i.test(a.name)).map((a) => Math.round(a.size / 1048576));
    return sizes.length ? `${Math.min(...sizes)}\u2013${Math.max(...sizes)} MB` : null;
  }

  async load() {
    this.arch = document.documentElement.dataset.arch === "arm64" ? "arm64" : "x64";
    const cached = readCache();
    if (cached) {
      this.data = cached;
      return;
    }
    try {
      const r = await fetch(API, { headers: { Accept: "application/vnd.github+json" } });
      if (!r.ok) return;
      const d = await r.json();
      const data: Release = {
        tag: d.tag_name,
        url: d.html_url,
        published: d.published_at,
        assets: (d.assets ?? []).map((a: { name: string; size: number; browser_download_url: string }) => ({
          name: a.name,
          size: a.size,
          url: a.browser_download_url,
        })),
      };
      writeCache(data);
      this.data = data;
    } catch {}
  }
}

export const release = new ReleaseState();
