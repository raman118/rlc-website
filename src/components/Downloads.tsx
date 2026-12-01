import { useEffect, useState } from "react";
import {
  Download,
  Monitor,
  Apple,
  Terminal,
  Copy,
  Check,
  ExternalLink,
  CircleAlert,
} from "lucide-react";
import snapshot from "../data/github.json";
type Platform = "Linux" | "Windows" | "macOS";
type Asset = { name: string; url: string; size: number };
type Release = { tag: string; url: string; assets: Asset[] };
const repo = "https://github.com/raman118/rlc";
const platformInfo = {
  Linux: {
    icon: Terminal,
    detail: "x86_64 · Linux playback verified",
    formats: "AppImage, DEB, RPM · distribution tooling implemented",
    note: "AppImage, DEB, and RPM payload playback has been exercised locally. Host runtime requirements depend on the package build.",
    command: "cargo build --locked --release -p rlc --bins",
  },
  Windows: {
    icon: Monitor,
    detail: "x64 · Playback not yet verified",
    formats: "Portable ZIP, EXE, MSI · distribution tooling implemented",
    note: "Windows packages have generators and CI definitions. Native builds, installation, and playback remain unverified.",
    command: "cargo build --locked --release -p rlc --bins",
  },
  macOS: {
    icon: Apple,
    detail: "Apple Silicon & Intel · Playback not yet verified",
    formats: "DMG, app bundle · distribution tooling implemented",
    note: "Native macOS builds, playback, signing, and notarization remain unverified. macOS 15+ is the configured build target.",
    command: "cargo build --locked --release -p rlc --bins",
  },
};
export default function Downloads() {
  const [platform, setPlatform] = useState<Platform>("Linux");
  const [detected, setDetected] = useState<Platform | null>(null);
  const [architecture, setArchitecture] = useState("arm64");
  const [release, setRelease] = useState<Release | null>(
    (snapshot.releases as Release[])[0] ?? null,
  );
  const [status, setStatus] = useState("Last verified December 1, 2026");
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const ua = navigator.userAgent;
    const os: Platform | null = /Android|iPhone|iPad/i.test(ua)
      ? null
      : /Windows/i.test(ua)
        ? "Windows"
        : /Macintosh|Mac OS/i.test(ua)
          ? "macOS"
          : /Linux/i.test(ua)
            ? "Linux"
            : null;
    if (os) {
      setPlatform(os);
      setDetected(os);
    }
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    fetch("https://api.github.com/repos/raman118/rlc/releases?per_page=20", {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw Error();
        const live = data.find((r) => !r.draft && !r.prerelease);
        setRelease(
          live
            ? {
                tag: live.tag_name,
                url: live.html_url,
                assets: live.assets.map(
                  (a: {
                    name: string;
                    browser_download_url: string;
                    size: number;
                  }) => ({
                    name: a.name,
                    url: a.browser_download_url,
                    size: a.size,
                  }),
                ),
              }
            : null,
        );
        setStatus("Release availability checked live on GitHub");
      })
      .catch(() =>
        setStatus(
          "Live check unavailable · showing last verified release data",
        ),
      )
      .finally(() => clearTimeout(timeout));
    return () => {
      controller.abort();
      clearTimeout(timeout);
    };
  }, []);
  const info = platformInfo[platform];
  const Icon = info.icon;
  const asset = release?.assets.find(
    (a) =>
      a.url.startsWith(`${repo}/releases/download/`) &&
      (platform === "Linux"
        ? /linux.*x86_64.*\.AppImage$/i.test(a.name)
        : platform === "Windows"
          ? /windows.*x86_64.*setup\.exe$/i.test(a.name)
          : new RegExp(`macos.*${architecture}.*\\.dmg$`, "i").test(a.name)),
  );
  const command =
    asset && platform === "Linux"
      ? `chmod +x '${asset.name}'\n./'${asset.name}'`
      : info.command;
  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus("Copy unavailable · select and copy the command manually");
    }
  }
  return (
    <div className="download-panel">
      <div
        className="platform-tabs"
        role="tablist"
        aria-label="Download platform"
      >
        {(Object.keys(platformInfo) as Platform[]).map((p, i, all) => {
          const PlatformIcon = platformInfo[p].icon;
          return (
            <button
              role="tab"
              id={`os-${p}`}
              aria-label={p}
              aria-description={
                detected === p
                  ? "Recommended for your detected operating system"
                  : undefined
              }
              aria-controls="download-content"
              aria-selected={p === platform}
              tabIndex={p === platform ? 0 : -1}
              key={p}
              onClick={() => setPlatform(p)}
              onKeyDown={(e) => {
                let index = i;
                if (e.key === "ArrowRight") index = (i + 1) % all.length;
                else if (e.key === "ArrowLeft")
                  index = (i + all.length - 1) % all.length;
                else if (e.key === "Home") index = 0;
                else if (e.key === "End") index = all.length - 1;
                else return;
                e.preventDefault();
                setPlatform(all[index]);
                document.getElementById(`os-${all[index]}`)?.focus();
              }}
            >
              <PlatformIcon size={21} />
              {p}
              {detected === p && <span className="recommended">For you</span>}
            </button>
          );
        })}
      </div>
      <div
        className="download-content"
        id="download-content"
        role="tabpanel"
        aria-labelledby={`os-${platform}`}
        tabIndex={0}
      >
        <div className="download-platform">
          <div className="os-icon">
            <Icon size={32} />
          </div>
          <div>
            <h3>RLC for {platform}</h3>
            <p>{info.detail}</p>
          </div>
          {platform === "macOS" && (
            <label className="arch-label">
              Architecture
              <select
                value={architecture}
                onChange={(e) => setArchitecture(e.target.value)}
              >
                <option value="arm64">Apple Silicon</option>
                <option value="x86_64">Intel</option>
              </select>
            </label>
          )}
        </div>
        <p className="format-description">{info.formats}</p>
        <div className="release-state">
          <CircleAlert size={19} />
          <div>
            <strong>
              {asset
                ? `${release?.tag} · GitHub release asset`
                : "No verified download available yet"}
            </strong>
            <p>
              {asset
                ? "Read the release notes and verify SHA256SUMS before running your package."
                : "RLC is in early development. Production release approval is pending; package registry entries have not been published."}
            </p>
          </div>
        </div>
        <p className="platform-note">{info.note}</p>
        <div className="download-actions">
          {asset ? (
            <a className="button button-primary" href={asset.url}>
              <Download size={17} />
              Download{" "}
              {asset.name.endsWith(".AppImage")
                ? "AppImage"
                : platform === "macOS"
                  ? "DMG"
                  : "installer"}
            </a>
          ) : (
            <a className="button button-primary" href={`${repo}/releases`}>
              <GithubMark />
              Check GitHub Releases
            </a>
          )}
          <a className="button button-ghost" href="/docs/installation/">
            Installation guide
            <ExternalLink size={15} />
          </a>
        </div>
        <div className="command-box">
          <div>
            <span>
              {asset && platform === "Linux"
                ? "AFTER DOWNLOADING · VERIFY CHECKSUMS FIRST"
                : "DEVELOPERS · FROM A CONFIGURED SOURCE CHECKOUT"}
            </span>
            <button aria-label="Copy build command" onClick={copy}>
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <pre tabIndex={0} aria-label="Build or installation command">
            <code>{command}</code>
          </pre>
        </div>
        <p className="release-check" role="status">
          {status}. <a href={`${repo}/releases`}>View all releases</a>
        </p>
      </div>
    </div>
  );
}
function GithubMark() {
  return <Download size={17} />;
}
