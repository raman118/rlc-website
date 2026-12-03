# White editorial redesign verification

The production build was verified on December 4, 2026 in Asia/Kolkata.

## Full-page captures

| Chromium viewport | Homepage |
| --- | --- |
| 1920 × 1080 | [Wide desktop](home-1920x1080.jpg) |
| 1440 × 900 | [Desktop](home-1440x900.jpg) |
| 768 × 1024 | [Tablet](home-768x1024.jpg) |
| 390 × 844 | [Mobile](home-390x844.jpg) |

[Documentation at 1440 × 900](docs-1440x900.jpg)

Screenshots use the production static build and retain the viewport width across the full scroll height. The site was captured with the browser's dark color preference to verify that it stays white. [Native application media provenance](../../public/assets/README.md)

## Browser checks

- Node.js 22.23.4 and Astro built all static routes with zero errors, warnings, or hints.
- Chromium 155.0.8059.84 ran 45 passing Playwright tests with six viewport-specific skips. Tests covered navigation, playback and preview dialogs, release matching and fallback, platform selection, documentation search, keyboard focus, motion and translucency preferences, and the benchmark selector.
- Automated axe reported no WCAG 2.2 AA violations on the homepage or seven documentation pages in either browser color preference. The automated checks ran across desktop, tablet and mobile profiles.
- A separate browser review verified 62 local link and asset targets, including navigable fragments. The public GitHub Releases API returned no releases. The production captures logged no browser console errors.
- Physical devices, Safari, Firefox, assistive technology and deployed Cloudflare Pages were outside this test run.

## Lighthouse

| Page and profile | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [Homepage · mobile](lighthouse-home-mobile.json) | 100 | 100 | 100 | 100 | 1.1 s | 0 |
| [Homepage · desktop](lighthouse-home-desktop.json) | 100 | 100 | 100 | 100 | 0.4 s | 0 |
| [Documentation · mobile](lighthouse-docs-mobile.json) | 100 | 100 | 100 | 100 | 0.8 s | 0 |
| [Documentation · desktop](lighthouse-docs-desktop.json) | 100 | 100 | 100 | 100 | 0.2 s | 0.057 |

Lighthouse 13.6.0 ran in headless Chromium 155.0.8059.84 with the default mobile profile and desktop preset. The [audit server](../../scripts/serve-audit.mjs) served the production build on loopback with Brotli quality 5 for eligible files. All four runs passed the console-error audit.
