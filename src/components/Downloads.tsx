import { useEffect, useState } from "react";
import {
  Apple,
  Check,
  CircleAlert,
  Code2,
  Copy,
  Download,
  Monitor,
  Terminal,
} from "lucide-react";
import snapshot from "../data/github.json";
import { localReference, repo } from "../data/project";

type Platform = "Linux" | "Windows" | "macOS";
type Asset = { name: string; url: string; size: number };
type Release = { tag: string; url: string; assets: Asset[] };
type GitHubRelease = {
  tag_name: string;
  html_url: string;
  draft: boolean;
  prerelease: boolean;
  assets: { name: string; browser_download_url: string; size: number }[];
};
const buildCommand = "cargo build --locked --release -p rlc --bins";
const releaseDate = new Intl.DateTimeFormat("en", {
  dateStyle: "long",
  timeZone: "UTC",
}).format(new Date(snapshot.checkedAt));
const platformInfo = {
  Linux: {
    icon: Terminal,
    detail: "x86_64 · Local playback verified",
    formats: "AppImage, DEB, RPM, tar.gz, Pacman, Flatpak",
    requirements:
      "64-bit Linux with a working graphics and audio stack. Match glibc and libstdc++ to the package build metadata.",
    install:
      "Verify SHA256SUMS, then make the AppImage executable or install the DEB or RPM using your package manager.",
  },
  Windows: {
    icon: Monitor,
    detail: "x64 · Native playback unverified",
    formats: "Portable ZIP, EXE, MSI",
    requirements:
      "Current build target is Windows Server 2022 x64. Desktop Windows requirements await device testing.",
    install:
      "After native verification and release approval, follow the published instructions for the signed EXE or MSI.",
  },
  macOS: {
    icon: Apple,
    detail: "Apple Silicon & Intel · Native playback unverified",
    formats: "DMG, app bundle",
    requirements:
      "The configured deployment target is macOS 15 or later. Native playback, signing and notarization await verification.",
    install:
      "After release approval, choose the notarized DMG for your Mac’s architecture and follow the release instructions.",
  },
};
const previews = {
  Linux: [
    [
      "Network install",
      "curl -fsSL https://github.com/raman118/rlc/releases/download/v0.1.0/rlc-install.sh | sh -s -- --version 0.1.0",
    ],
    [
      "Offline install, with the archive and SHA256SUMS",
      "sh rlc-install.sh --archive rlc-0.1.0-linux-x86_64.tar.gz --checksums SHA256SUMS",
    ],
  ],
  Windows: [
    [
      "PowerShell install",
      "& ([scriptblock]::Create((Invoke-WebRequest 'https://github.com/raman118/rlc/releases/download/v0.1.0/rlc-install.ps1').Content)) -Version 0.1.0",
    ],
  ],
  macOS: [],
};
const packageTypes = [
  [".appimage", "AppImage"],
  [".deb", "DEB"],
  [".rpm", "RPM"],
  [".tar.gz", "tar.gz"],
  [".flatpak", "Flatpak"],
  [".pkg.tar.zst", "Pacman"],
  ["setup.exe", "installer"],
  [".msi", "MSI"],
  [".zip", "ZIP"],
  [".dmg", "DMG"],
] as const;

function getPackages(
  release: Release | null,
  platform: Platform,
  arch: string,
) {
  const platformPattern =
    platform === "Linux"
      ? /^rlc-.*-linux-x86_64(?=[.-])/i
      : platform === "Windows"
        ? /^rlc-.*-windows-x86_64(?=[.-])/i
        : new RegExp(`^rlc-.*-macos-${arch}(?=[.-])`, "i");
  const pacman = /^rlc-bin-.*-x86_64\.pkg\.tar\.zst$/i;
  const assets =
    release?.assets.filter(
      (asset) =>
        asset.url.startsWith(`${repo}/releases/download/`) &&
        /^[a-z\d._-]+$/i.test(asset.name) &&
        (platformPattern.test(asset.name) ||
          (platform === "Linux" && pacman.test(asset.name))),
    ) ?? [];

  return packageTypes.flatMap(([suffix, format]) => {
    const asset = assets.find((entry) =>
      entry.name.toLowerCase().endsWith(suffix),
    );
    return asset ? [{ ...asset, format }] : [];
  });
}

export default function Downloads() {
  const [platform, setPlatform] = useState<Platform>("Linux");
  const [detected, setDetected] = useState<Platform | null>(null);
  const [architecture, setArchitecture] = useState("arm64");
  const [release, setRelease] = useState<Release | null>(
    (snapshot.releases as Release[])[0] ?? null,
  );
  const [status, setStatus] = useState(`Last verified ${releaseDate}`);
  const [copiedCommand, setCopiedCommand] = useState("");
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
      .then(async (response) => {
        if (!response.ok) throw new Error("GitHub Releases unavailable");
        const data: GitHubRelease[] = await response.json();
        if (!Array.isArray(data)) throw new Error("Unexpected release payload");
        const live = data.find(
          (entry) => entry.draft === false && entry.prerelease === false,
        );
        if (
          live &&
          (!live.html_url.startsWith(`${repo}/releases/tag/`) ||
            !Array.isArray(live.assets))
        ) {
          throw new Error("Unexpected release metadata");
        }
        setRelease(
          live
            ? {
                tag: live.tag_name,
                url: live.html_url,
                assets: live.assets.map(
                  ({ name, browser_download_url, size }) => ({
                    name,
                    url: browser_download_url,
                    size,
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
  const packages = getPackages(release, platform, architecture);
  const [primary, ...others] = packages;
  const appImage = packages.find((asset) => asset.format === "AppImage");
  const command = appImage
    ? `chmod +x '${appImage.name}'\n./'${appImage.name}'`
    : buildCommand;
  const copied = copiedCommand === command;

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedCommand(command);
      setTimeout(() => setCopiedCommand(""), 2000);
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
              type="button"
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
              onKeyDown={(event) => {
                let index = i;
                if (event.key === "ArrowRight") index = (i + 1) % all.length;
                else if (event.key === "ArrowLeft")
                  index = (i + all.length - 1) % all.length;
                else if (event.key === "Home") index = 0;
                else if (event.key === "End") index = all.length - 1;
                else return;
                event.preventDefault();
                setPlatform(all[index]);
                document.getElementById(`os-${all[index]}`)?.focus();
              }}
            >
              <PlatformIcon size={19} aria-hidden="true" />
              {p}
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
            <Icon size={25} aria-hidden="true" />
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
                onChange={(event) => setArchitecture(event.target.value)}
              >
                <option value="arm64">Apple Silicon</option>
                <option value="x86_64">Intel</option>
              </select>
            </label>
          )}
        </div>
        <div className="release-state">
          <CircleAlert size={19} aria-hidden="true" />
          <div>
            <strong>
              {primary
                ? `${release?.tag} · Published on GitHub`
                : "No verified download available yet"}
            </strong>
            <p>
              {primary
                ? "Read the release notes and verify SHA256SUMS before installing."
                : "0.1.0 is a development preview. Production release approval is pending."}
            </p>
          </div>
        </div>
        <dl className="package-details">
          <div>
            <dt>Package formats</dt>
            <dd>
              {primary
                ? packages.map(({ format }) => format).join(", ")
                : `${info.formats} · tooling only`}
            </dd>
          </div>
          <div>
            <dt>System requirements</dt>
            <dd>{info.requirements}</dd>
          </div>
          <div>
            <dt>Installation</dt>
            <dd>{info.install}</dd>
          </div>
        </dl>
        <div className="download-actions">
          <a
            className="button button-primary"
            href={primary?.url ?? `${repo}/releases`}
          >
            <Download size={17} aria-hidden="true" />
            {primary ? `Download ${primary.format}` : "Check GitHub Releases"}
          </a>
          {primary && release && (
            <a className="button button-secondary" href={release.url}>
              Release notes
            </a>
          )}
        </div>
        {others.length > 0 && (
          <ul className="package-alternatives">
            {others.map((item) => (
              <li key={item.name}>
                <a className="text-link" href={item.url}>
                  Download {item.format}
                </a>
              </li>
            ))}
          </ul>
        )}
        <div className="command-box">
          <div>
            <span>
              <Code2 size={16} aria-hidden="true" />{" "}
              {appImage
                ? "Run after checksum verification"
                : "Build from a configured source checkout"}
            </span>
            <button
              type="button"
              aria-label={
                appImage ? "Copy installation command" : "Copy build command"
              }
              onClick={copy}
            >
              {copied ? (
                <Check size={16} aria-hidden="true" />
              ) : (
                <Copy size={16} aria-hidden="true" />
              )}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <pre tabIndex={0} aria-label="Build or installation command">
            <code>{command}</code>
          </pre>
        </div>
        {previews[platform].length > 0 && !primary && (
          <details className="preview-install-commands">
            <summary>Preview installation commands</summary>
            <p>
              These commands are for a future approved 0.1.0 release. The
              referenced assets are unpublished.
            </p>
            {previews[platform].map(([label, preview]) => (
              <div key={label}>
                <p>
                  <strong>{label}</strong>
                </p>
                <pre tabIndex={0} aria-label={label}>
                  <code>{preview}</code>
                </pre>
              </div>
            ))}
            <a className="text-link" href={localReference("DISTRIBUTION.md")}>
              Distribution reference
            </a>
          </details>
        )}
        <p className="release-check" role="status">
          {status}.
        </p>
      </div>
    </div>
  );
}
