# RLC website design system

Present RLC as an editorial product site. Start with a centered headline and the native Linux player. Let the application supply the strongest colors.

## Palette

| Token | Value |
| --- | --- |
| `--background` | `#FFFFFF` |
| `--background-secondary` | `#F5F5F7` |
| `--text-primary` | `#1D1D1F` |
| `--text-secondary` | `#6E6E73` |
| `--accent` | `#0071E3` |
| `--accent-hover` | `#0077ED` |
| `--border` | `#D2D2D7` |
| `--cinematic-background` | `#000000` |
| `--cinematic-text` | `#F5F5F7` |
| `--cinematic-link` | `#2997FF` |

Keep the site white regardless of OS appearance. Use silver for the Liquid Glass and release sections, black for Rust and benchmarks, and silver for the minimal footer. Use darker blue for normal-sized links on silver to meet AA contrast. Use the brighter hover blue in a contrast-adjusted button treatment. Native captures preserve their own appearance and colors.

## Type and layout

Use the system-native sans-serif stack with self-hosted, OFL-licensed Inter as a fallback. Set the desktop hero headline at 80px, weight 600, line height 1.05 and tracking −0.045em. Set section headings at 56px, weight 600 and line height 1.08. Set subsection headings at 32px and weight 600. Use 24px for the hero description, 17px at 1.5 for body text and 13px for navigation. Scale down at smaller widths. Reserve monospace for literal code and keyboard labels.

Use an 8px spacing unit. Use 96–144px vertical section padding on desktop and shorten it on tablet and mobile. Cap editorial content at 1100px, showcases at 1400px and the hero capture at 1200px. Preserve the hero capture's original aspect ratio. Center editorial section headings and use desktop columns where they help compare related content. Stack content at 760px, with additional adjustments to chart and selector density around 480px.

The homepage order is a white hero, silver Liquid Glass showcase, white playback presentation, black Rust and benchmarks, silver releases, white open-source material, and a minimal silver footer.

## Components and access

- Use a full-width sticky, translucent white header with a 48px bar, 1024px inner width, a fine divider and regular text links. Use a compact menu on mobile.
- Primary actions use solid blue and white text. Use a plain blue text link for the secondary hero action. Tabs use an active underline and follow keyboard tab conventions.
- Reserve blur for the site header, mobile navigation and interactive preview controls. Use opaque white when reduced transparency or Solid surfaces is selected. Use outline icons where they clarify an action.
- Use full-width backgrounds and simple separators. Keep motion limited to feedback and respect reduced motion. Start media on explicit input.
- Use semantic landmarks, visible focus, at least 44px targets on primary controls, readable contrast, and Escape and focus restoration for dialogs. Keep core content and links available without JavaScript.
- Use authentic native captures, with a caption or other visible context that identifies their provenance. Label browser playback and explanatory diagrams where they appear. Keep release status, benchmark limitations and raw evidence visible or directly linked.
