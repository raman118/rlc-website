# RLC website

A cinematic, accessible static website for the RLC Rust media player. Built with Astro, React, TypeScript, Tailwind CSS, Motion, and Lucide. Designed for Cloudflare Pages without a backend or paid services.

## Develop

Requires Node.js 22+ (use the version in `.node-version`).

```sh
npm ci
npm run dev
```

## Build and verify

```sh
npm run build
npx playwright install chromium
npm test
```

The static output is `dist/`. The test suite covers desktop, mobile, and tablet Chromium, feature tabs and keyboard navigation, benchmark metrics, release asset matching and API fallback, OS recommendation, screenshot expansion, documentation links, no-JavaScript fallback, reduced motion, and automated accessibility.

Screenshots are written to `evidence/`; reports to `playwright-report/`. CI retains them as artifacts. See [DEPLOYMENT.md](DEPLOYMENT.md) for Cloudflare settings, browser overrides, data refresh, source provenance, and release behavior.

## Product evidence

- Claims are based on the inspected RLC source, with exact dated references and hashes under `public/reference/`.
- Application branding is reused. The hero is an actual RLC window playing original website artwork.
- The performance chart derives medians from selected runs in the final matched Linux benchmark; it includes methodology and limitations.
- Linux playback is verified within the documented bounds. Windows/macOS playback is unverified; production release approval is pending.
- No release asset, package-registry listing, feature, or benchmark is invented.
- Source code: <https://github.com/raman118/rlc>. The source checkout was treated as read-only.

Repository statistics are a dated snapshot. Run `npm run sync:github` to explicitly refresh it; release availability is also checked live in the visitor’s browser with a static fallback.

## Project layout

- `src/pages/`: static homepage, documentation, SEO endpoints, and 404
- `src/components/`: small React islands for interactive showcases
- `src/data/`: benchmark evidence and GitHub snapshot
- `src/styles/`: responsive visual system and local typography
- `public/assets/`: original artwork, application icon, actual screenshot, social image
- `public/reference/`: inspected RLC source documentation and original LGPL license
- `tests/`: Playwright interaction, responsive, and axe accessibility checks

RLC’s code, copied documentation, and application branding retain their original LGPL-2.1-or-later terms; see `public/reference/LICENSE`. Third-party packages retain their own licenses. Website-specific code and artwork are authored for the repository owner; no broader website license is implied.
