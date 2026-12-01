# Verification evidence

Verified locally on December 1, 2026 against the production static build.

- `npm run build`: passed; Astro/TypeScript reports zero errors and zero warnings. Lucide’s deprecated GitHub brand icon produces non-blocking editor hints.
- Playwright: **30 passed, 6 skipped**, across 1440×1000 desktop, iPhone 13 Chromium emulation, iPad Mini Chromium emulation, plus 360px width checks. Skips are deliberate viewport-specific cases (mobile navigation and small-width checks on desktop/tablet; desktop OS checks on mobile/tablet).
- axe: zero automated WCAG 2.2 AA violations on the homepage, documentation index, and all four guides in every primary viewport.
- Final mobile Lighthouse: **99 performance, 100 accessibility, 100 best practices, 100 SEO**. Raw report: `lighthouse-mobile.json`. This is a local synthetic run, not a guarantee for every visitor or a deployed production measurement.
- npm dependency audit after final dependency installation: **zero vulnerabilities**.
- `git diff --check`: passed.

Screenshots were visually inspected and informed typography, contrast, and responsive refinements. `desktop-preview.jpg` and `mobile-preview.jpg` are review artifacts. Full-resolution PNG screenshots and Playwright traces/reports are generated locally and ignored by Git; CI uploads the screenshot/report artifacts.

Browser checks cover feature and platform tabs, arrow/Home/End keyboard navigation, memory/CPU charts, real-release asset selection using isolated API fixtures, network-failure fallback, all three desktop OS recommendations, clipboard contents, screenshot expansion/Escape, navigation, local links, no-JavaScript rendering, reduced motion, and small-screen overflow.

The tests emulate devices in Chromium. Physical devices, Safari, Firefox, screen readers, and deployed Cloudflare response headers have not been manually tested. Header configuration is supplied in `public/_headers`; Cloudflare deployment itself has not been performed.

![Desktop website](desktop-preview.jpg)

![Mobile website](mobile-preview.jpg)
