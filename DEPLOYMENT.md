# Cloudflare Pages deployment

This is a static Astro site. It needs no adapter, Worker, database, token in frontend code, or paid service.

## Connect the repository

1. In Cloudflare, create a **Pages** project by importing `raman118/rlc-website` from GitHub. Select Pages rather than the Workers framework wizard.
2. Use these build settings:

   | Setting                | Value                                   |
   | ---------------------- | --------------------------------------- |
   | Production branch      | `main` (after the website PR is merged) |
   | Root directory         | Repository root                         |
   | Framework preset       | Astro, or None with the values below    |
   | Build command          | `npm run build`                         |
   | Build output directory | `dist`                                  |
   | Node version           | 22 (also recorded in `.node-version`)   |

3. Set `SITE_URL` to the final production origin, for example `https://rlc-website.pages.dev` or your custom domain. The example is a configuration default, **not a claim of a deployed site**. Set the same production origin for branch previews to keep canonical links pointed to production.
4. Enable preview deployments for pull requests if desired. Confirm the homepage, `/docs/usage/`, `/404.html`, `/robots.txt`, and `/sitemap.xml` after the first deployment.
5. To change domains later, update `SITE_URL`, rebuild, then configure the custom domain in Pages.

`wrangler.toml` records the static output directory. `public/_headers` adds security policy, privacy restrictions, and long-lived caching for hashed bundles. There are no Pages Functions. The generated `404.html` supplies the static 404 page.

Cloudflare’s [build configuration reference](https://developers.cloudflare.com/pages/configuration/build-configuration/) lists `npm run build` and `dist` for Astro. New Cloudflare framework guides prefer Workers, but this project deliberately emits plain static files for the requested Pages hosting.

## Local verification

```sh
npm ci
npm run build
npx playwright install chromium
npm test
npm run preview -- --ignore-lock
```

If using an existing Chromium installation:

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm test
```

The executable-path override applies to the entire suite, including the desktop, mobile, and tablet Chromium emulations. Playwright tests verify behavior and automated WCAG 2.2 AA rules; they are not a substitute for assistive-technology or physical-device testing.

## Releases and data freshness

The download island detects desktop OS, checks the public GitHub Releases API, selects only a matching asset actually returned by GitHub, and falls back to the bundled snapshot on a network failure or API rate limit. Draft and prerelease entries are excluded. Unavailable platforms show release guidance rather than fabricated assets. The GitHub API is called directly from the browser and requires no secrets.

The site starts with no published release assets. Package build tooling and native playback verification are distinct. Preserve the development and platform qualifications when updating content.

Refresh the dated repository statistics and release fallback explicitly before a content deployment:

```sh
npm run sync:github
npm run build
npm test
```

The script fails without overwriting the previous snapshot if any API request fails. Review and commit the resulting data change. Homepage statistics are a dated snapshot; they are not labeled live. Runtime release checks do not automatically republish the static site.

Benchmarks come from the final matched Linux audit in `src/data/benchmark.json`. A public copy is available at `/data/benchmark.json`. Recompute chart medians from selected complete runs; do not mix excluded passes into them. Methodology and limitations must travel with any new benchmark data.

## Source and visual provenance

The local RLC checkout inspected on December 1, 2026 had unpublished commits and pre-existing uncommitted documentation/packaging changes. Links to those commits would not resolve publicly. `/reference/` contains the exact inspected documentation and its original license. `/reference/provenance.json` records the base revision, caveat, and SHA-256 hashes. These are a dated evidence archive, not live upstream documentation. The local RLC source was never modified.

`public/assets/rlc-icon.svg` is the original application branding copied from the inspected checkout. The hero is a real RLC application screenshot playing `still.svg`, original vector desert artwork created for the website. It was captured in an isolated Xvfb display, then bounded to the actual 960×540 application window and encoded as WebP. The exterior window chrome is website presentation. No private lecture footage or desktop content is used. Feature illustrations are labeled as illustrations.

## Publishing

The task authorized pushing reviewable website milestones and opening a pull request. It did not authorize merging the PR or publishing the media player’s releases. No Cloudflare deployment has been performed. Connect the repository using the settings above when ready; merging to the configured production branch will trigger Pages deployment.
