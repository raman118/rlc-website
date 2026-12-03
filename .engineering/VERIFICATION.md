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
