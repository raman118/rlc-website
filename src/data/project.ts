export const repo = "https://github.com/raman118/rlc";
export const source = (file: string) => `/reference/${file}`;
export const localReference = (file: string) => source(`2026-12-03/${file}`);

export const docs = [
  {
    slug: "getting-started",
    title: "Getting started",
    description: "Check availability and play your first local file.",
    topics: [
      {
        id: "availability",
        title: "Where RLC runs",
        keywords: "platform linux windows macos version release",
      },
      {
        id: "first-play",
        title: "Open a local file",
        keywords: "video audio open file drag drop first run",
      },
    ],
  },
  {
    slug: "installation",
    title: "Installation",
    description:
      "Platform status, supported package formats, and source builds.",
    topics: [
      {
        id: "platforms",
        title: "Choose your platform",
        keywords:
          "linux windows macos flatpak appimage pacman system requirements",
      },
      {
        id: "approved-release",
        title: "Install an approved package",
        keywords: "download checksum signing SHA256SUMS tar.gz DEB RPM MSI DMG",
      },
      {
        id: "source-build",
        title: "Build from source",
        keywords: "cargo rust compiler linux FFmpeg libass",
      },
      {
        id: "removal",
        title: "Remove RLC",
        keywords: "uninstall package manager config",
      },
    ],
  },
  {
    slug: "usage",
    title: "User guide",
    description:
      "Playback, subtitles, track selection, playlists, and accessibility settings.",
    topics: [
      {
        id: "playback",
        title: "Playback controls",
        keywords: "seek speed dock volume pause fullscreen",
      },
      {
        id: "shortcuts",
        title: "Keyboard shortcuts",
        keywords: "hotkeys space tab escape arrow controls",
      },
      {
        id: "subtitles",
        title: "Subtitles",
        keywords: "captions srt ass ssa embedded external text track",
      },
      {
        id: "playlists",
        title: "Playlists and audio tracks",
        keywords: "queue m3u m3u8 audio track repeat",
      },
      {
        id: "configuration",
        title: "Configuration and appearance",
        keywords:
          "config toml glass interface light dark high contrast reduced motion transparency recent files",
      },
    ],
  },
  {
    slug: "troubleshooting",
    title: "Troubleshooting",
    description: "Diagnose file, audio, graphics, and subtitle issues.",
    topics: [
      {
        id: "file",
        title: "Check the media file",
        keywords: "codec probe file path fails",
      },
      {
        id: "audio-window",
        title: "Audio and display",
        keywords: "no audio no window device renderer vulkan wayland x11",
      },
      {
        id: "missing-subtitles",
        title: "Subtitles are missing",
        keywords: "captions srt ass text track",
      },
      {
        id: "hardware-decoding",
        title: "Hardware decoding",
        keywords: "acceleration vaapi graphics",
      },
      {
        id: "known-limits",
        title: "Known limitations",
        keywords: "HDR streaming bitmap fallback",
      },
      {
        id: "issue-report",
        title: "Report an issue",
        keywords: "bug reproduction feedback",
      },
    ],
  },
  {
    slug: "development",
    title: "Developer guide",
    description: "Architecture, validation, and contribution guidelines.",
    topics: [
      {
        id: "architecture",
        title: "Architecture",
        keywords: "rust crates core FFmpeg wgpu cpal libass workspace",
      },
      {
        id: "media-pipeline",
        title: "The media pipeline",
        keywords: "audio video sync clock decoding bounded queues",
      },
      {
        id: "validation",
        title: "Build and validate",
        keywords: "cargo test check benchmark",
      },
      {
        id: "contributing",
        title: "Contribution guidelines",
        keywords: "pull requests code of conduct contribute issues",
      },
    ],
  },
  {
    slug: "project",
    title: "Roadmap and changelog",
    description: "Project priorities, unreleased changes, and release history.",
    topics: [
      {
        id: "roadmap",
        title: "Roadmap",
        keywords: "planning milestones priorities packaging roadmap",
      },
      {
        id: "changelog",
        title: "Changelog",
        keywords: "unreleased changes version history 0.1.0 release notes",
      },
    ],
  },
] as const;
