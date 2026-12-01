export const repo = "https://github.com/raman118/rlc";
export const sourceCommit = "3a7b902ae73c6c91726e91296b2ff48db10ae33a";
export const source = (file: string) => `/reference/${file.split("#")[0]}`;
export const docs = [
  {
    slug: "installation",
    title: "Installation",
    description: "Choose your platform. Understand the current release status.",
    icon: "download",
  },
  {
    slug: "usage",
    title: "Make yourself at home",
    description: "Playback, keyboard shortcuts, playlists, and subtitles.",
    icon: "play",
  },
  {
    slug: "troubleshooting",
    title: "Troubleshooting",
    description: "Practical answers when playback needs a little attention.",
    icon: "wrench",
  },
  {
    slug: "development",
    title: "Build something good",
    description: "Architecture, local builds, and your first contribution.",
    icon: "code",
  },
];
