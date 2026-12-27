<!-- Adapted in part from impeccable (Apache-2.0, Copyright 2025 Paul Bakaus) and changed. See NOTICE.md. -->
# Visual system

How to build the scales that make a design coherent: typography, color, spacing, layout, shape, depth, icons and imagery. End of file: a starter token set.

## Typography

### Choosing typefaces

- **Start from the voice.** Serif: tradition, editorial, warmth, authority. Grotesque/neo-grotesque: neutral, modern, precise. Humanist sans: friendly, readable. Geometric sans: clean, constructed, sometimes cold. Rounded: playful, soft. Condensed/heavy display: loud, urgent. Monospace: technical, honest.
- **One or two families.** One family in several weights is often enough. With two, make the contrast obvious (serif display + sans text, or expressive display + neutral text). Two similar sans-serifs side by side look like a mistake.
- **Check the job.** Text faces need open shapes, clear distinction between `Il1` and `O0`, good italics, and the languages you need. Display faces only need to look great large.
- **Load little.** Two families, three or four weights total, `woff2`, `font-display: swap`, and preload the main text face. Variable fonts can replace several files.
- **Avoid the reflex.** If you are about to use the font you used last time, or the framework default, decide on purpose. Neutral defaults are fine for Work surfaces; Sell and Show surfaces usually need a face with character.

### Type scale

Use a modular scale: each step multiplies by a ratio.

| Ratio | Feel | Use for |
|---|---|---|
| 1.125-1.2 | Compact, calm | Apps, dashboards, dense UI |
| 1.25-1.333 | Balanced | Most websites, product marketing |
| 1.414-1.618 | Dramatic | Editorial, posters, campaign pages |

Example at 16 px base, ratio 1.25: 12.8, 16, 20, 25, 31, 39, 49, 61. Round to whole pixels. Limit yourself to five or six sizes in one interface. Neighboring roles differ in at least two of size, weight and color, so each is recognizable without reading. In apps use fixed `rem` sizes, not fluid ones.

Make large sizes fluid so they scale between mobile and desktop:

```css
--text-display: clamp(2.5rem, 1.6rem + 4vw, 5rem);
```

Keep a `rem` part in every `clamp()` so browser zoom still works.

### Setting text

- **Body:** 16-18 px on the web (18-20 px for reading-heavy pages), line height 1.5-1.7. Dense UI: 14 px for secondary text is acceptable on desktop, never for inputs on touch devices.
- **Headings:** line height tightens as size grows (1.1-1.25 for headings, 0.9-1.05 for display lines as long as descenders and umlauts stay clear of the next line). Large display type often needs slightly negative letter-spacing (-0.01 to -0.03 em, never below -0.04). In tools, docs and forms, display text above about 6 rem needs a reason; on a page that sells or shows, the idea is the reason. Small all-caps labels, where they are used at all, need positive spacing (+0.04 to +0.08 em).
- **Measure:** 60-75 characters for body (`max-width: 65ch`). Never full-width paragraphs on desktop. A wider measure needs more line height.
- **Light on dark** looks thinner and tighter: a little more line height and tracking, sometimes one weight step more.
- **Paragraphs** are separated by space or by indent, not both.
- **No jump when the font loads:** a fallback `@font-face` on a local font with `size-adjust` and `ascent-override`.
- **Labels centered to the eye:** `text-box: trim-both cap alphabetic` on the text inside a button or badge, where supported.
- **Weight for hierarchy:** combine size with weight and color. A 600 weight heading at a modest size often looks more refined than a huge 400 heading.
- **Numbers:** `font-variant-numeric: tabular-nums` in tables, prices and timers so digits align.
- **Codes and IDs:** `font-variant-numeric: slashed-zero` (or a font that marks the zero), so nobody mixes up 0 and O.
- **Small text is never thin.** Hairline and light weights break up at small sizes; use 400 or more for body text and labels.
- **Hanging quotes.** Let the opening quote mark of a large quote hang outside the text edge, so every line starts on one line: `hanging-punctuation: first` (Safari only), elsewhere a negative `text-indent` tuned to the font.
- **Rag and breaks:** `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs. Avoid orphans in headlines by editing the copy.
- **Alignment:** left-align body text. Center only short blocks (a hero line, a short CTA). Never justify on the web without hyphenation.
- **Emphasis:** one emphasis method at a time. Bold or color, not bold, italic, underlined and colored at once.

## Color

### Roles before values

Define colors by role, then assign values:

| Role | Purpose |
|---|---|
| `--bg` | Page background |
| `--surface`, `--surface-2` | Cards, panels, raised areas, inputs |
| `--border`, `--border-strong` | Dividers, input borders |
| `--text`, `--text-muted`, `--text-subtle` | Primary, secondary, tertiary text |
| `--accent`, `--accent-hover`, `--on-accent` | Primary actions, selection, links, focus |
| `--success`, `--warning`, `--danger`, `--info` | Status, each with a soft background variant |
| `--focus` | Focus ring (often the accent) |

### Strategy before palette

Decide how much color the surface carries, then pick values:

| Strategy | Color covers | Fits |
|---|---|---|
| **Accent only** | Actions, selection, status | Work, Learn, Buy |
| **One committed color** | 30-60 % of the view, in clear regions | Sell, brands with one strong color |
| **Full palette** | 3-4 colors, each with a fixed role | Events, education, food, culture |
| **Drenched** | The background itself | Campaigns, Show |

The strongest color owns one deliberate region instead of being sprinkled. Light or dark follows from where and when people use it, not from the category.

### The background is a decision

The background color sets the mood more than anything else on the page, so choose it, do not inherit it. Options: pure or cool white (clean, clinical, modern), a tinted light color taken from the brand hue (fresh, branded), warm off-white or paper (craft, food, hospitality, print; right for those subjects, but overused elsewhere by AI agents), mid-tone or saturated color fields (bold, campaign), dark neutrals (media, tools, night). Different sections may use different backgrounds to create rhythm.

### Building a palette

1. **Pick the brand or accent hue** from the subject and the direction, not from habit. Indigo-to-violet is the most overused default; choose it only on purpose.
2. **Build ramps in OKLCH.** OKLCH has perceptually even lightness, so steps look even across hues. Make a ramp of 10-12 steps from about L 0.98 to L 0.15, lowering chroma at the very light and very dark ends.

   ```css
   --brand-50:  oklch(0.97 0.02 250);
   --brand-500: oklch(0.58 0.14 250);
   --brand-900: oklch(0.28 0.08 250);
   ```

3. **Tint the neutrals when it ties things together.** Greys with a tiny amount of the brand hue (chroma 0.005-0.02) sit better next to a colored brand. Next to photos, data colors or a strict black-and-white brand, plain greys are right.
   Use that one hue for every grey: text, borders, surfaces and buttons. Warm and cool greys mixed on one page are a common AI tell.
4. **Proportions.** Neutrals carry most of the surface; the accent covers a small share and marks what matters. The 60-30-10 idea (dominant, secondary, accent) is a useful rough guide, not a rule.
5. **Semantic colors** get their own hues: green for success, amber for warning, red for danger, blue for info. Adjust their lightness so they fit the palette and pass contrast; never rely on color alone (add icons or text).
   Muted text on a colored surface is a darker or lighter step of that hue, not grey. Prefer solid colors over stacked transparency, so contrast stays predictable.
6. **Check contrast** with `scripts/contrast.mjs`: body text at least 4.5:1, large text (24 px, or 19 px bold) and UI boundaries at least 3:1. Aim higher for long reading. APCA is a newer, perception-based model that is useful for tuning, but WCAG 2 ratios are still the compliance standard.

### Dark themes

- Use dark greys, not pure black (around L 0.13-0.20). Pure black with white text causes halation and makes elevation impossible.
- Express elevation with lighter surfaces, not shadows: each raised level slightly lighter.
- Lower chroma and raise lightness of accents so they do not vibrate on dark backgrounds.
- Body text slightly off-white (around L 0.9-0.93), not pure white.
- Re-check every contrast pair; dark themes fail on muted text most often.
- Implement both themes with the same tokens:

  ```css
  :root { color-scheme: light dark; --bg: light-dark(#fbfaf8, #121316); }
  ```

  or redefine the tokens inside `@media (prefers-color-scheme: dark)` and a `[data-theme]` attribute for a manual switch. In that case also set `color-scheme: dark` in the dark block, so scrollbars, date pickers and other native controls follow.

### Gradients, texture, effects

Use gradients when they mean something: light, sky, material, a brand's identity. Subtle noise or paper texture can add warmth. Glassmorphism, glows and heavy blur are expensive to render, often hurt contrast, and are among the most recognizable template tells; use them only when the direction calls for it.

Interpolate gradients in OKLCH, `linear-gradient(90deg in oklch, blue, orange)`, so the middle does not turn grey. It travels through the hues in between (blue to orange passes pink), so look at the result.

Ease fades and scrims: a two-stop fade to `transparent` leaves a visible edge where it ends. Add a few intermediate stops that follow an ease curve.

## Spacing

- **One scale, based on 4 px:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Use only these values.
- **Group with space first,** then alignment, then a line; a box is the last resort. Headings have more space above than below. Use `gap`, not margins on children.
- **Proximity rule:** space inside a group is smaller than space between groups. A label sits 4-8 px from its field; fields are 16-24 px apart; sections are 64-128 px apart on desktop.
- **Density levels:** define compact, default and comfortable as variants of the same scale, not ad-hoc numbers.
- **Section rhythm:** vary section spacing and background to create rhythm, but keep it on the scale. Identical spacing everywhere is monotone; random spacing looks broken.
- **Optical adjustments:** icons and text often need a pixel or two of correction to look centered; trust your eyes over the numbers there.

## Layout

- **Width.** About 65-75 ch for reading columns, 1100-1280 px as the base column of a marketing page, wider for dashboards. The base column is a line to return to, not a box for every section: on Sell and Show pages some content should leave it (`composition.md`, section 3). Use `min()` and `clamp()` for fluid gutters: `padding-inline: clamp(1rem, 4vw, 3rem)`.
- **Grid.** A 12-column grid on desktop, 4-6 on mobile. Align everything to it; break it only on purpose (an image bleeding to the edge, an oversized headline).
- **Composition.** Asymmetry (for example 7/5 or 8/4 splits) usually looks more designed than everything centered or 50/50. Alternate composition between sections to keep scrolling interesting.
- **Alignment.** Fewer alignment lines look calmer. Left edges of headings, text and buttons should line up.
- **Responsive.** Design mobile and desktop as separate compositions of the same content, not one shrunk version. Use CSS grid with `auto-fit`/`minmax()`, container queries for components that live in different widths, and `clamp()` for type and space.
- **Order.** Source order, visual order and tab order are the same at every width.
- **Hierarchy check.** In a screenshot, blur or squint: you should still see the main heading, the primary action and the structure. If everything has equal weight, hierarchy is missing.

## Shape and depth

- **Radius scale:** for example 4, 8, 12, 20 px and full (pills). Small elements get small radii, large containers larger ones. Nested elements: inner radius = outer radius minus the padding between them, so corners look concentric.
- **Consistent shape language.** Decide: soft or sharp, borders or shadows. Mixing randomly is a common amateur tell.
- **Borders vs. shadows.** Borders separate flat areas cheaply and work well in dense UI. Shadows imply elevation: use them for things that float (menus, dialogs, dragged items), not for every card.
- **Alpha borders.** For dividers and card edges prefer a translucent color such as `rgb(0 0 0 / 0.12)` (white alpha on dark surfaces) over a solid hex, so it blends into any background. Input and control boundaries still need 3:1.
- **Better shadows:** layer a tight dark shadow with a wide soft one, tint them with the background hue, keep them low-opacity, and keep the light source consistent (light from above).

  ```css
  --shadow-md: 0 1px 2px oklch(0.2 0.02 250 / 0.08), 0 6px 20px oklch(0.2 0.02 250 / 0.08);
  ```

- **Elevation levels:** at most three or four (flat, raised, overlay, modal).

## Icons

- One icon family per product, one stroke width, one corner style. Mixing filled and outlined icons without meaning looks careless.
- Size icons to the text they accompany (16-20 px next to body text) and align them optically.
- Match the icon stroke to the text weight beside it: a hairline icon next to bold text looks weak. Choose the one family width to suit the text icons usually sit beside.
- Icons support labels; they rarely replace them. Icon-only buttons need an accessible name and, usually, a tooltip.
- Do not put an icon on every heading or list item by reflex. Use icons where they speed up recognition (navigation, actions, status).
- Use inline SVG or a well-maintained set (Lucide, Phosphor, Heroicons, Material Symbols, Tabler). Never use emoji as interface icons.

## Imagery

- **Real over stock.** Real product, real people, real places. If none exist, use typography, data or a drawing that holds up (`composition.md`, section 4).
- **One treatment.** Consistent crop ratios, color grading, corner radius and framing across all images.
- **Product shots on white** over a light tinted surface: `mix-blend-mode: multiply` makes the white disappear. It also tints the product slightly and does not work on dark surfaces; use a cutout there.
- **Composition.** Leave space for text where images carry overlays, and ensure text over images keeps 4.5:1 contrast (scrim, gradient overlay or a solid panel).
- **Product UI screenshots** should show realistic, tidy data and be cropped to the relevant part. A framed browser window is optional.
- **Performance:** `width`/`height` or `aspect-ratio`, `srcset`/`sizes`, AVIF or WebP, `loading="lazy"` below the fold, `fetchpriority="high"` on the hero image.
- **Alt text** describes what matters in context; decorative images get `alt=""`.

## Starter tokens

A neutral starting point to adapt, not to ship unchanged. Change the hue, the fonts and the radius to match the chosen direction.

```css
:root {
  color-scheme: light dark;

  /* hue of the brand, used to tint neutrals */
  --h: 250;

  --bg:           light-dark(oklch(0.985 0.004 var(--h)), oklch(0.16 0.01 var(--h)));
  --surface:      light-dark(oklch(1 0 0),                oklch(0.20 0.012 var(--h)));
  --surface-2:    light-dark(oklch(0.965 0.006 var(--h)), oklch(0.24 0.014 var(--h)));
  --border:       light-dark(oklch(0.90 0.008 var(--h)),  oklch(0.32 0.014 var(--h)));
  --text:         light-dark(oklch(0.22 0.015 var(--h)),  oklch(0.93 0.008 var(--h)));
  --text-muted:   light-dark(oklch(0.45 0.015 var(--h)),  oklch(0.72 0.012 var(--h)));
  --accent:       light-dark(oklch(0.52 0.14 var(--h)),   oklch(0.72 0.14 var(--h)));
  --on-accent:    light-dark(oklch(0.99 0 0),             oklch(0.16 0.01 var(--h)));
  --danger:       light-dark(oklch(0.53 0.19 27),         oklch(0.72 0.15 27));
  --success:      light-dark(oklch(0.52 0.13 150),        oklch(0.75 0.13 150));

  --font-display: "Your Display", Georgia, serif;
  --font-text:    "Your Text", system-ui, sans-serif;
  --font-mono:    ui-monospace, "SFMono-Regular", Menlo, monospace;

  --text-sm: 0.875rem;  --text-base: 1rem;  --text-lg: 1.25rem;
  --text-xl: 1.563rem;  --text-2xl: 1.953rem; --text-3xl: clamp(2rem, 1.4rem + 2.6vw, 3.052rem);
  --text-display: clamp(2.5rem, 1.5rem + 4.5vw, 4.768rem);

  --space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px;
  --space-5: 24px; --space-6: 32px; --space-7: 48px; --space-8: 64px; --space-9: 96px;

  --radius-sm: 6px; --radius-md: 10px; --radius-lg: 16px; --radius-full: 999px;

  --shadow-sm: 0 1px 2px oklch(0.2 0.02 var(--h) / 0.06);
  --shadow-md: 0 1px 2px oklch(0.2 0.02 var(--h) / 0.06), 0 8px 24px oklch(0.2 0.02 var(--h) / 0.08);

  --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  --dur-fast: 120ms; --dur-base: 200ms; --dur-slow: 320ms;
}
```

`light-dark()` needs a recent browser (Baseline 2024). For older targets, define the light values on `:root` and override them in `@media (prefers-color-scheme: dark)`.
