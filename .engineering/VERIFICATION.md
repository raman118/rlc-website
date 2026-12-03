# Verification log

The existing repo provides Astro static builds, three Playwright Chromium viewports, axe and Lighthouse. The previous website's audit is historical. Each checkpoint records new browser evidence.

## WEB-01 · Shell and authentic preview

- Build passed. Astro reported zero errors and zero warnings with existing Lucide brand-icon hints.
- Chromium reviewed at 1440×1000, 768×1024, 390×844 and 360×800 in light and dark. Eight shell runs exercised the matching screenshot, Enter/Escape focus return, sample playback and pause on close, solid-surface persistence, page width, console errors and scoped WCAG axe checks.
- Visual corrections included hiding the menu button on wide layouts, fitting the hero headline to two lines and separating the preview caption on compact screens. Browser captures are under `evidence/shell-*.png` locally.
- Initial full regression run had three axe failures in the older, hard-coded homepage surfaces under the new light scheme. WEB-02 replaces those surfaces and reruns the full page audit.

## WEB-02 · Product, benchmarks and distribution

- Built successfully with zero Astro diagnostics. The production browser suite passed 39 cases, with six viewport-specific skips. Tests cover browser video, native screenshot comparison, benchmark metric changes, preview installer examples, exact clipboard contents, and release integration with stable-asset and network-failure fixtures.
- Reviewed full-page Chromium captures at 1440, 768, 390 and 360px in both appearances. The token-based homepage passed axe in all eight cases. The layout review led to a compact two-column mobile feature index, aligned preview tools and a native playback-dock detail in the first feature panel.
- Independent responsive QA found that visible-only hydration could swallow a first click on a benchmark control. First-load hydration now initializes the shared React controls together.
- Confirmed both benchmark JSON files match the starting revision. Refreshed the repository snapshot on December 3 through GitHub. Zero stable releases, zero stars, zero forks, one contributor. The local RLC executable reported 0.1.0.
- Browser captures are under `evidence/product-*.png` locally. The separate Linux dark, light, playlist and subtitle captures are documented in `public/assets/README.md`.

## WEB-03 · Documentation and final verification

- Added six guide routes linked from a searchable directory, with deep links to 23 topics. An independent Chromium review verified navigation, filtering, keyboard behavior and 60 local links across the eight sitemap URLs.
- Reviewed the homepage, documentation index and user guide in both appearances at 1440, 768 and 390px, and exercised the compact homepage at 360px. Corrected the open mobile menu on viewport changes and added space above deep-linked search. Captures are in `evidence/` and `.cache/responsive/`.
- Verified the static build with Node.js 22.23.4. The extended Playwright suite passed 45 checks with six intentional viewport skips. Both light and dark passed the axe suite, including all docs routes.
- Lighthouse 13.6.0 recorded homepage 99/100/100/100 mobile and 100/100/100/100 desktop under local Brotli delivery. Documentation scored 100 across both profiles. The uncompressed mobile comparison scored 91/100/100/100. See the [verification report](../evidence/README.md) for conditions, limitations, and captured artifacts.
- Font preload and moving the entrance animation to the action group eliminated measured layout shift. The Open Graph JPEG uses the captured Linux interface. Unused Motion and Tailwind dependencies were removed. Benchmark inputs still match the starting revision.

## WEB-04 · Closeout and regression verification

- Independent review found three release and accessibility refinements. The compact navigation closes when focus enters the page. The download panel lists only the formats with matching assets for published releases. The silent browser video has a visible description of the scene associated with the video.
- The static production build with Node.js 26.12.0 passed with zero Astro errors, warnings, or hints. Playwright passed 45 checks with six viewport-specific skips in Chromium 155.0.8059.84. The suite exercised keyboard menu exit, the AppImage-only release fixture, the video's accessible description, axe in both color schemes, and local links and fragments across all eight indexed routes.
- Captured and reviewed the changed views at 1440×1000, 768×1024, and 390×844 in light and dark, including the mobile menu and the next focused link. The unchanged homepage composition remains represented by the committed preview images. Fresh captures and raw Lighthouse reports are available locally in `.cache/web-04/`.
- Verified on December 4, 2026 local time that the public GitHub Releases page showed zero releases. Both benchmark JSON files still match the pre-redesign revision `0b9d0cf`.

Lighthouse 13.6.0 used headless Chromium on Linux and the documented local Brotli audit server. Mobile used simulated throttling and desktop used the Lighthouse desktop preset.

| Page and profile | Performance | Accessibility | Best practices | SEO | LCP |
| --- | ---: | ---: | ---: | ---: | ---: |
| Homepage mobile | 99 | 100 | 100 | 100 | 2.1 s |
| Homepage desktop | 100 | 100 | 100 | 100 | 0.5 s |
| Documentation mobile | 100 | 100 | 100 | 100 | 0.8 s |
| Documentation desktop | 100 | 100 | 100 | 100 | 0.2 s |

All four runs passed the console-error audit. Mobile homepage CLS was 0.00085 and the other runs recorded zero. The earlier uncompressed mobile result of 91 for performance remains in [the original verification report](../evidence/README.md). This checkpoint covers local Chromium and automated accessibility checks. Cloudflare delivery, other browser engines, physical devices, and screen-reader behavior remain unverified.

## WEB-05 · White editorial redesign

- Reviewed the [Mac](https://www.apple.com/mac/), [iPhone](https://www.apple.com/iphone/) and [macOS](https://www.apple.com/os/macos/) product pages in Chromium. The reference review covered their compact navigation, full-width transitions, headline scale and use of product imagery.
- Verified the ten specified computed palette values, white canvas under a dark OS preference, section order, 48px header and 1024px navigation cap, desktop typography, 1100px editorial cap, 1400px showcase cap, 1200px hero image at 16:9, and 96–128px desktop section padding.
- Captured and inspected all four requested viewport sizes. The visual pass corrected the hero description's line break and kept all feature tabs on one line at 768px. The link review replaced a GitHub stargazer link that returned 404 with the recorded star count.
- Recaptured six native application views from the available local preview executable without modifying the application checkout. Both benchmark JSON files and the product reference snapshots match the starting revision. The live GitHub endpoint returned an empty releases list.
- Final browser evidence and Lighthouse reports are in [evidence/editorial](../evidence/editorial/README.md).

## Platform availability and homepage

The production build generated nine pages. Playwright passed 45 tests across desktop, tablet and mobile, with six skipped. The suite covered documentation links, platform switching, keyboard navigation, contrast and reduced motion. Full-page Chromium captures at 1920×1080, 1440×900, 768×1024 and 390×844 showed the platform announcement above the player preview. Measured document width matched each viewport. Captures are local to the application checkout under target/website-*.png.

## Homepage player framing and interface gallery

The production build generated all nine pages. Chromium full-page captures at 1920×1080, 1440×900, 768×1024 and 390×844 showed the centered player and its controls in one frame, alternating gallery rows on larger screens and a single column on mobile. Document width matched each viewport. Local captures are under the application checkout’s target/refresh-*.jpg. The production Playwright suite passed 45 checks with six skipped, including automated accessibility, keyboard navigation, the sample player, documentation links and release selection.
