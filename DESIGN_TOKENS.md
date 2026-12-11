# Design tokens

Concept: the site is a piece of Everwood's work. Measured, tactile, finished. These tokens become the Tailwind theme and CSS custom properties at Checkpoint 2.

## Colour

Three brand colours from the brief. The neutrals and the brass ink below are tints and shades of those three; they add no new hues.

| Token | Hex | Use |
|---|---|---|
| `paper` | `#F5F1EA` | Page background, text on dark sections |
| `walnut` | `#2B1E16` | Body text, headlines, dark sections, footer |
| `brass` | `#A8834A` | The one accent: buttons, rules, focus ring, active filter, large numerals |
| `brass-ink` | `#7A5A2B` | Brass for small text and links on `paper` only (see contrast) |
| `paper-deep` | `#EDE6DA` | Alternate section band, form fields, image placeholders |
| `walnut-soft` | `#5E4F44` | Secondary text, captions, meta on `paper` |
| `line` | `#D8CFC2` | Hairlines and dividers on `paper` |
| `paper-muted` | `#C9AE80` | Secondary text on `walnut` |

### Contrast (WCAG 2.2)

| Pair | Ratio | Allowed for |
|---|---|---|
| walnut on paper | 14.35 | All text |
| walnut on paper-deep | 13.02 | All text |
| walnut-soft on paper | 6.97 | All text |
| brass-ink on paper | 5.61 | All text, links |
| brass on walnut | 4.62 | All text on dark sections |
| walnut on brass | 4.62 | Primary button label |
| brass on paper | 3.10 | Large text (24px+, or 18.66px bold), icons, borders, focus ring only. **Never small text.** |
| paper-muted (#C9AE80) on walnut | 7.58 | All text |

Primary button: `brass` fill, `walnut` label. Secondary: `walnut` 1px border, `walnut` label. On dark: `brass` border and label.
Focus ring: 2px `brass` outline with 3px offset on light, 2px `paper` on images.

## Type

- **Headlines:** Fraunces (variable, Google Fonts). Optical size axis on, `SOFT` 30, weight 340 to 420. Light weights at large sizes read as carved rather than printed.
- **Body and UI:** Manrope (variable, Google Fonts), 400 / 500 / 600.
- Both self-hosted via `@fontsource-variable` for performance and no third-party request. Subset to Latin.

| Token | Size (mobile → desktop) | Line height | Font | Use |
|---|---|---|---|---|
| `display` | clamp(2.75rem, 7vw, 6rem) | 1.0 | Fraunces 340 | Hero headline |
| `h1` | clamp(2.25rem, 5vw, 4.25rem) | 1.05 | Fraunces 360 | Page titles |
| `h2` | clamp(1.75rem, 3.2vw, 3rem) | 1.1 | Fraunces 380 | Section titles |
| `h3` | clamp(1.25rem, 2vw, 1.75rem) | 1.2 | Fraunces 420 | Card titles, steps |
| `lede` | clamp(1.125rem, 1.6vw, 1.375rem) | 1.5 | Manrope 400 | Intro paragraphs |
| `body` | 1.0625rem (17px) | 1.65 | Manrope 400 | Body copy, max 64ch |
| `small` | 0.875rem | 1.5 | Manrope 500 | Captions, meta |
| `eyebrow` | 0.75rem, tracking 0.16em, uppercase | 1.4 | Manrope 600 | Section labels, facts-panel keys |
| `numeral` | clamp(2.5rem, 4vw, 3.5rem) | 1 | Fraunces 340, tabular | Proof strip, process step numbers |

## Space and layout

- Base unit 4px. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192.
- Section padding: 96px mobile, 160px desktop. Whitespace is a premium signal; keep it.
- Grid: 12 columns, 24px gutter (16px under 640px), max content width 1360px, outer margin clamp(20px, 5vw, 72px).
- Asymmetric image grids: the default split is 7/5 or 8/4, never 6/6. Images may break out to the viewport edge on one side.
- Breakpoints: 360 (min supported), 640, 1024, 1280, 1536.
- Image ratios: 4:5 (portrait tiles), 3:2 (case study grid), 16:9 and 21:9 (full-bleed heroes), 1:1 (material close-ups).

## Shape and surface

- Corner radius: 0 for images and sections, 2px for buttons and inputs. Joinery is square.
- Borders: 1px `line`. No drop shadows except a single soft shadow on the sticky header after scroll (`0 1px 0 line`).
- Texture: macro grain close-ups (cropped from real project photos, never stock) used at low opacity behind dark sections and on card hover.

## Motion

- Feel: slow and eased, like a hand plane. Long, even strokes; no bounce, no spring.
- Easing: `--ease-plane: cubic-bezier(0.65, 0, 0.35, 1)` for movement; `cubic-bezier(0.22, 1, 0.36, 1)` for reveals.
- Durations: 200ms (hover, focus), 600ms (reveals), 900 to 1200ms (image transitions). Scroll-linked pieces use scrub, not time.
- Reveals: 16px rise plus fade, staggered 80ms. Never hide content until JS runs; content is visible by default.
- `prefers-reduced-motion: reduce`: all scroll scenes become still images, reveals are instant, slider and Pattern Studio still work.
