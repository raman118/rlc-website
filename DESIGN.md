# RLC website design system

RLC is a local media player. Frame the actual application like a film still and let its image supply the strongest color. Pair it with compact, left-aligned editorial copy. The homepage flows from the player to a visual feature index, the benchmark lab, platform distribution, and a reading list.

## Foundations

| Role | Dark | Light |
| --- | --- | --- |
| Canvas | `#141620` | `#f5f2ed` |
| Recessed canvas | `#10121a` | `#ede9e2` |
| Solid surface | `#1d202c` | `#fffdf9` |
| Text | `#f5f1ec` | `#20212c` |
| Muted text | `#b5b4c2` | `#5e5b68` |
| Accent text | `#f4ad79` | `#863d24` |

Use the self-hosted Inter variable face. Use the display scale for page headlines, the section scale for main headings, and 16–18px for reading. Reserve 13–14px for control labels, captions and supporting metadata. Use tabular figures for charts and system monospace for commands and shortcuts.

Use a 4px spacing unit, with 8, 12, 16, 24, 32, 48, 64 and 96px steps. Keep reading columns near 65 characters. The fluid content frame caps at 1280px. Consolidate desktop compositions into one column at 900px. Use compact navigation at 760px and adjust control wrapping around 480px. Keep the screenshot aspect ratio intact.

## Components and materials

- Use `.wrap`, `.button`, `.icon-button`, `.glass`, and `.section-heading` as shared primitives. See the site shell, preview, feature explorer, benchmark and download components for working examples.
- Use `.glass` for floating controls. A tinted material and a top-edge highlight establish shape. Backdrop blur is progressive enhancement. Both the system preference and the website’s solid-surface control switch to opaque material.
- Use solid panels for documentation, comparisons and distribution. Choose borders for grouping and contrast. Reserve the heaviest shadow for the native capture.
- Use Lucide outline symbols at 16–24px beside text or with accessible names. Display the existing RLC mark as the product identifier.
- Use a brief hero entrance and 160–240ms transitions for action feedback, with no looping decorative motion. Respect reduced-motion preferences. Playback starts on explicit input.

## Accessibility

Target WCAG 2.2 AA. Use semantic landmarks and headings, visible focus, 44px primary control targets, equivalent keyboard interactions, and a clear reading order. Use proper tab selection state and native dialogs with Escape and focus return. Preserve text, navigation and release information without JavaScript. Use more than color to communicate status and data. Review both appearances and small-screen text before recording verification.
