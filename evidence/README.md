# Earlier redesign verification

See [WEB-05 verification](editorial/README.md) for the current white editorial site.

Verified the production build on December 4, 2026 in Asia/Kolkata. The Lighthouse reports record December 3 in UTC.

## Lighthouse

| Page and profile | Performance | Accessibility | Best practices | SEO | LCP |
| --- | ---: | ---: | ---: | ---: | ---: |
| Homepage · mobile · Brotli | 99 | 100 | 100 | 100 | 2.1 s |
| Homepage · desktop · Brotli | 100 | 100 | 100 | 100 | 0.5 s |
| Documentation · mobile · Brotli | 100 | 100 | 100 | 100 | 0.8 s |
| Documentation · desktop · Brotli | 100 | 100 | 100 | 100 | 0.2 s |
| Homepage · mobile · uncompressed | 91 | 100 | 100 | 100 | 3.5 s |

Lighthouse 13.6.0 ran in headless Chromium 155.0.8059.84 on Linux. The default mobile profile used a 412×823 viewport and simulated throttling. The desktop preset used 1350×940 and its simulated desktop settings. All four Brotli runs recorded zero CLS, zero Total Blocking Time, and passed the console error audit.

The measured build used Node.js 22.23.4 and was served from loopback with Brotli quality 5 for compressible files and the repository’s asset cache lifetimes. The uncompressed run used identical build files. The homepage transferred 160 KiB with Brotli. See the [audit commands](../DEPLOYMENT.md#lighthouse) and raw homepage reports for [mobile](lighthouse-mobile.json) and [desktop](lighthouse-desktop.json). The documentation and uncompressed JSON runs are in the local `.cache/lighthouse/` folder.

## Browser checks

- The pinned Node production build passed with zero Astro errors, warnings, or hints.
- Playwright completed 45 checks with six viewport-specific skips. Coverage includes real browser sample playback, focus return, native screenshot comparison, platform detection, release fallback and asset matching, chart metrics, documentation search and deep links, keyboard navigation, and reduced motion and transparency.
- Automated axe checks passed for the homepage and all seven documentation pages in light and dark across desktop, tablet, and mobile Chromium. An independent crawl checked 60 local links and their fragments.
- Visual review covered 1440, 768, 390 and 360px. [Desktop](desktop-preview.jpg), [tablet](tablet-preview.jpg), [mobile](mobile-preview.jpg), and [documentation](docs-preview.jpg) captures are committed. Additional QA captures are under `evidence/` and `.cache/responsive/` locally.
- No physical-device, Safari, Firefox, screen-reader, or deployed Cloudflare tests were performed. These results describe the local Chromium build.

## Product data

Both benchmark JSON files match the pre-redesign revision. The development screenshots, archive hashes, and public release snapshot are documented in the [media provenance](../public/assets/README.md) and [engineering log](../.engineering/VERIFICATION.md).
