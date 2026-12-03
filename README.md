# RLC website

The static product website for the RLC Rust media player. It uses Astro, TypeScript, CSS, Lucide, and React for the feature, benchmark, and download controls. Cloudflare Pages serves the generated files.

## Develop

Use Node.js 22.23.4 or later. The Cloudflare Pages and CI version is pinned in `.node-version`.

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

Screenshots are written to `evidence/` and Playwright reports to `playwright-report/`. CI retains them as artifacts. The [verification report](evidence/README.md) records the measured Lighthouse results. See [DEPLOYMENT.md](DEPLOYMENT.md) for Cloudflare settings, release integration, and audit commands.

## Product evidence

- Claims are based on the inspected RLC source, with exact dated references and hashes under `public/reference/`.
- Application branding is reused. The hero is an actual RLC window playing original website artwork.
- The performance chart derives medians from selected runs in the final matched Linux benchmark; it includes methodology and limitations.
- Linux playback is verified within the documented bounds. Windows/macOS playback is unverified; production release approval is pending.
- Source code: <https://github.com/raman118/rlc>. The source checkout was treated as read-only.

Repository statistics are a dated snapshot. Run `npm run sync:github` to explicitly refresh it; release availability is also checked live in the visitor’s browser with a static fallback.

## Design and maintenance

Use the [RLC design system](DESIGN.md) and the [project-local design skill](.agents/skills/rlc-web-design/SKILL.md) for website changes. The [task queue](.engineering/TASKS.md) and [verification log](.engineering/VERIFICATION.md) record checkpoints.

## Project layout

- `src/pages/`: static homepage, documentation, SEO endpoints, and 404
- `src/components/`: native hero preview and React controls
- `src/data/`: benchmark evidence and GitHub snapshot
- `src/styles/`: responsive visual system and local typography
- `public/assets/`: original artwork, application icon, Linux interface captures, sample video, social image
- `public/reference/`: inspected RLC source documentation and original LGPL license
- `tests/`: Playwright interaction, responsive, and axe accessibility checks

RLC’s code, copied documentation, and application branding retain their original LGPL-2.1-or-later terms; see `public/reference/LICENSE`. Third-party packages retain their own licenses. Website-specific code and artwork are authored for the repository owner; no broader website license is implied.
