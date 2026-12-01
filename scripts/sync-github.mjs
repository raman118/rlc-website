import { writeFile } from "node:fs/promises";
const base = "https://api.github.com/repos/raman118/rlc";
async function get(path = "") {
  const response = await fetch(base + path, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "rlc-website",
    },
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`GitHub ${path}: ${response.status}`);
  return response.json();
}
// Explicit refresh only: a failed API request must never overwrite the last verified snapshot.
const [repo, releases, contributors] = await Promise.all([
  get(),
  get("/releases?per_page=20"),
  get("/contributors?per_page=100"),
]);
const snapshot = {
  checkedAt: new Date().toISOString(),
  stars: repo.stargazers_count,
  forks: repo.forks_count,
  contributors: contributors.map(({ login, html_url, contributions }) => ({
    login,
    url: html_url,
    contributions,
  })),
  releases: releases
    .filter((r) => !r.draft && !r.prerelease)
    .map((r) => ({
      tag: r.tag_name,
      url: r.html_url,
      assets: r.assets.map((a) => ({
        name: a.name,
        url: a.browser_download_url,
        size: a.size,
      })),
    })),
};
await writeFile(
  new URL("../src/data/github.json", import.meta.url),
  JSON.stringify(snapshot, null, 2) + "\n",
);
console.log(
  `Verified ${snapshot.releases.length} stable releases and ${snapshot.contributors.length} contributors.`,
);
