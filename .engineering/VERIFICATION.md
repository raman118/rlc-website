# Verification log

The existing repo provides Astro static builds, three Playwright Chromium viewports, axe and Lighthouse. The previous website's audit is historical. Each checkpoint records new browser evidence.

## WEB-01 · Shell and authentic preview

- Build passed. Astro reported zero errors and zero warnings with existing Lucide brand-icon hints.
- Chromium reviewed at 1440×1000, 768×1024, 390×844 and 360×800 in light and dark. Eight shell runs exercised the matching screenshot, Enter/Escape focus return, sample playback and pause on close, solid-surface persistence, page width, console errors and scoped WCAG axe checks.
- Visual corrections included hiding the menu button on wide layouts, fitting the hero headline to two lines and separating the preview caption on compact screens. Browser captures are under `evidence/shell-*.png` locally.
- Initial full regression run had three axe failures in the older, hard-coded homepage surfaces under the new light scheme. WEB-02 replaces those surfaces and reruns the full page audit.
