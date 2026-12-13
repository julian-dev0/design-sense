# Design directions

A direction is the set of choices that make a design feel like it belongs to its subject: type, color, shape, density, imagery, motion and voice. This file shows how to derive one and gives starting points. The starting points are not templates. Adapt them, combine them, and change at least one thing per project.

## 1. Derive it from the subject

Answer these before picking anything:

1. **Materials and places.** What does this subject's world physically look like? A bakery has flour, wood, paper bags, chalkboards. A law firm has paper, stone, ink. A synth maker has knobs, panels, LED segments. Those textures, colors and shapes are your raw material.
2. **Vernacular.** What signs, packaging, documents and tools does the field already use? Train tickets, lab reports, menus, sheet music, nautical charts. Borrowing a vernacular makes a design feel native instead of generic.
3. **Audience and situation.** Age, expertise, device, frequency, stress level. A tool used eight hours a day wants calm density; a campaign seen once wants impact.
4. **Emotion.** What should people feel: safe, excited, calm, impressed, at home, in control? Pick one primary feeling.
5. **Competition.** What do the three closest competitors look like? Stay recognizable for the category (familiarity helps), but differ in at least one visible dimension.
6. **Constraints.** Existing brand, logo colors, accessibility needs, languages, tech stack.

## 2. Set the dials

First write down the look that comes to mind immediately. That is the default, the one every agent would produce; treat it as the version to beat. Right now it is usually: warm off-white paper background, a high-contrast serif display, one forest-green or terracotta accent, small tracked all-caps labels. Keep its mood if the subject genuinely calls for it (warm, crafted subjects often do), but make the execution specific: the subject's own colors and details, a less common typeface with the same character. Change it completely when the subject does not call for it.


Every direction is a position on these dials. Writing them down prevents the "default middle" look:

| Dial | One end | Other end |
|---|---|---|
| Density | Airy: large space, few elements | Dense: compact, information-rich |
| Temperature | Warm: creams, reds, oranges, wood | Cool: whites, blues, greys, steel |
| Contrast | Soft: close tones, gentle shadows | Stark: black/white, hard edges |
| Expression | Quiet: neutral, restrained | Loud: big type, saturated color |
| Formality | Casual: rounded, playful, handwritten | Formal: serif, symmetric, sober |
| Era | Timeless/classic | Specific era or very current |
| Shape | Round: pills, soft corners | Sharp: square corners, rules, grids |

Choose deliberately. A "Work" surface usually sits at dense, quiet, consistent. A "Sell" or "Show" surface can push one or two dials to an extreme.

Once a direction is chosen, try the palette, typography and imagery together on a small brand board if the brief includes identity work. Use a representative screen and one other real application, such as a sign or package. Compare the base palette with and without a saturated accent, and give the accent a clear role on each surface. Check contrast where it carries text or controls.

## 3. Starting points

Font names are free families on Google Fonts unless noted. Each direction lists several options: pick by fit, and do not reach for the first option every time.

**Overused right now.** AI agents currently converge on a few display and brand faces: Fraunces, Instrument Serif, Playfair Display, Space Grotesk, Bricolage Grotesque, Geist, DM Sans and Figtree, and on a few accent colors: forest green, terracotta, and cobalt on cool grey. Do not choose these for display type or as the brand accent unless the user or the brand asks for them, or the subject clearly calls for exactly that (an institution's own blue, for example); pick another option with the same character from the lists below. Neutral text faces such as Inter or IBM Plex Sans remain fine for body text and dense Work UI. Across different projects, avoid repeating the display face you used last time. Example palettes are sketches that pass contrast in the roles named (checked with `scripts/contrast.mjs`); build the full system with `visual-system.md`.

### Quiet precision

Modernist, Swiss-inspired clarity. Grids, alignment and typography do the work; almost no decoration.

- **Fits:** B2B software, finance, architecture, engineering, consultancies, data products.
- **Type:** one strong grotesque in several weights: Inter Tight, Instrument Sans, Hanken Grotesk, Public Sans, Schibsted Grotesk, IBM Plex Sans. Tight letter-spacing on large sizes.
- **Color:** near-white and near-black with cool or neutral greys; a single saturated accent (signal red, cobalt, emerald). Example: bg `#FAFAF9`, text `#0F1113`, muted `#5B6168`, line `#E3E5E8`, accent `#D93025`.
- **Layout:** strict 12-column grid, strong left alignment, asymmetric compositions, generous margins, big numbers.
- **Shape:** small radii (0-6 px), hairline rules instead of boxes, almost no shadows.
- **Imagery:** precise product shots, diagrams, data visualizations, architectural photography.
- **Motion:** minimal, crisp, short.
- **Signature ideas:** an oversized headline set tight on the grid; a precise data diagram as hero.
- **Watch out:** can become cold or empty. Give it one human element: real photography, warm copy, or one bold color moment.

### Editorial

Magazine and newspaper thinking: strong headlines, reading comfort, typographic hierarchy.

- **Fits:** media, blogs, essays, cultural institutions, publishers, research, long-form storytelling.
- **Type:** expressive serif headlines with a readable text face: Newsreader, Source Serif 4, Literata, Spectral, Libre Caslon, Crimson Pro, Petrona; pair with a plain grotesque for UI and captions.
- **Color:** paper whites, ink blacks, one rich accent (oxblood, deep blue, forest). Example: bg `#FBFAF7`, text `#1A1A1A`, muted `#6B6B6B`, accent `#9B1B30`.
- **Layout:** multi-column grids, varied article widths, pull quotes, captions, generous reading measure, clear section breaks.
- **Shape:** square corners, rules and dividers, very little shadow.
- **Imagery:** large editorial photography, illustrations, full-bleed images with captions.
- **Motion:** almost none; reading is the experience.
- **Signature ideas:** a dramatic headline treatment; drop caps; a strong cover-story layout.
- **Watch out:** a "newspaper costume" on a product that is not about reading. Use editorial only when content is the product.

### Warm craft

Human, local, made-by-hand. Feels like a place you could walk into.

- **Fits:** bakeries, restaurants, cafés, small shops, makers, hospitality, family businesses, local services.
- **Type:** a characterful serif, slab or soft display (Young Serif, Gloock, Bitter, Zilla Slab, Alegreya, Vollkorn, DM Serif Display), with a friendly sans for text (Work Sans, Nunito Sans, Karla, Mulish, Be Vietnam Pro). Optionally one handwritten accent used sparingly.
- **Color:** warm off-whites, earthy tones (flour, crust, terracotta, olive, mustard), dark brown instead of black. Example: bg `#FBF6EE`, text `#2B2118`, muted `#7A6A58`, accent `#A8432D`, second accent `#5F7A3A`.
- **Layout:** relaxed, slightly irregular, photos that overlap or break the grid, menu-like lists.
- **Shape:** soft radii, paper textures in moderation, stamp or label shapes.
- **Imagery:** real photos of the place, the people and the products; close-ups of texture. This direction lives or dies on real photography.
- **Motion:** gentle and slow; nothing techy.
- **Signature ideas:** a menu or price list designed like the physical one; a hand-drawn map; opening hours shown like a shop sign.
- **Watch out:** kitsch (too many textures and script fonts). One handmade touch is charming, five are a costume.

### Friendly product

Approachable software that non-experts enjoy using.

- **Fits:** consumer apps, SaaS for small businesses, education, personal finance, health apps, productivity.
- **Type:** rounded or humanist sans with personality: Plus Jakarta Sans, Manrope, Outfit, Onest, Urbanist, Albert Sans, Red Hat Display, Nunito.
- **Color:** light, clean base; one confident brand color plus one or two supporting tints; soft semantic colors. Example: bg `#FFFFFF`, surface `#F4F6FA`, text `#18212F`, muted `#5B6576`, brand `#2559E6`, support fill `#FFB547` (with dark text).
- **Layout:** clear product screenshots, alternating text and image rows, comparison and pricing that are easy to scan.
- **Shape:** medium radii (8-16 px), soft layered shadows, pill buttons fit well here.
- **Imagery:** real product UI (clean, with realistic data), simple illustrations, friendly photography.
- **Motion:** responsive micro-interactions, smooth state changes, one delightful moment (a completed checklist, a success state).
- **Signature ideas:** an interactive product demo in the hero; a playful empty state.
- **Watch out:** this is closest to the generic SaaS template. Fight it with a specific brand color (not indigo/violet by default), real screenshots, concrete copy and one unusual layout decision.

### Technical instrument

Feels like a precise tool for experts: honest, information-dense, fast.

- **Fits:** developer tools, APIs, infrastructure, security, scientific and engineering software, hardware.
- **Type:** neutral grotesque plus a good monospace for code and data: IBM Plex Sans / Plex Mono, Archivo / JetBrains Mono, Familjen Grotesk / DM Mono, Red Hat Text / Red Hat Mono, Chivo / Chivo Mono (more character). Use tabular numbers.
- **Color:** either dark (charcoal, not pure black) or crisp light; one functional accent taken from the product (amber, cyan, coral) plus syntax-highlight colors. Near-black with acid green is the reflex version. Example dark: bg `#131920`, surface `#1B232C`, text `#E6E8EB`, muted `#93A0AD`, accent `#F2A93B` (dark text on accent fills).
- **Layout:** grids that show structure, code samples next to explanations, tables, keyboard shortcuts, terminal or diagram heroes.
- **Shape:** small radii, thin borders, subtle grid lines or dot patterns.
- **Imagery:** real code, real terminal output, architecture diagrams, product UI. Not abstract 3D blobs.
- **Motion:** fast and functional, typed-out code at most once.
- **Signature ideas:** a working code example or live API call in the hero; a diagram that animates the data flow once.
- **Watch out:** neon-on-black "hacker" clichés, unreadable low-contrast grey text, monospace for everything.

### Bold poster

Big type, strong color, confident composition. Built to be noticed.

- **Fits:** campaigns, events, festivals, music, activism, sports, youth brands, launches.
- **Type:** condensed or heavy display faces at huge sizes: Anton, Archivo Black, Big Shoulders Display, Unbounded, Syne, Climate Crisis; a simple grotesque for text.
- **Color:** two or three saturated colors with hard contrast, or black, white and one loud color. Example: `#FFE600` yellow and `#FF3B30` red fields with `#111111` text, `#FFFFFF` paper. White text on that red fails contrast; use black.
- **Layout:** type as image, overlapping elements, extreme scale contrast, edge-to-edge sections, intentional grid breaks.
- **Shape:** hard edges, thick rules, cut-outs, stickers.
- **Imagery:** high-contrast photography, duotones, collage.
- **Motion:** one punchy, rhythmic moment (marquee, scale, reveal), tied to music or the event date.
- **Signature ideas:** the date or name as giant type filling the screen; a countdown designed as part of the poster.
- **Watch out:** readability and accessibility at small sizes; keep body text calm and long text out of the loud style.

### Quiet luxury

Restraint signals quality. Space, fine type and excellent imagery.

- **Fits:** fashion, jewelry, watches, premium hotels, real estate, architecture and design studios, fine dining.
- **Type:** refined serif or high-contrast display (Cormorant Garamond, Bodoni Moda, Italiana, Gloock, Marcellus) with a light, wide sans for UI (Jost, Montserrat light, Albert Sans).
- **Color:** muted neutrals (ivory, stone, taupe, charcoal), maybe one deep tone (bottle green, navy, burgundy); no bright accents. Example: bg `#F6F3EE`, text `#1C1B19`, muted `#6E675E`, deep accent `#2F3B33`.
- **Layout:** lots of space, large images, few words, slow pacing, centered compositions allowed.
- **Shape:** sharp or barely rounded, thin lines, no heavy shadows.
- **Imagery:** professional photography is mandatory; one image per screen rather than grids.
- **Motion:** slow fades and gentle parallax, never bouncy.
- **Signature ideas:** a full-screen image with a single line of type; a product rotating slowly.
- **Watch out:** too little information (no prices, unclear navigation) and tiny, thin grey text that fails contrast.

### Playful color

Energetic, colorful, friendly. Joy is the point.

- **Fits:** kids, games, creative communities, consumer brands, food and drink, entertainment.
- **Type:** rounded, bouncy or quirky display (Fredoka, Baloo 2, Rubik, Grandstander, Gluten for very playful), simple rounded text sans.
- **Color:** several bright, harmonious colors on a light or tinted background; colored sections. Example: bg `#FFF7EC`, text `#1F1B2E`, fills `#FF6B4A` `#3DA5FF` `#FFC93C` `#6BCB77` (all with the dark text color; these brights fail as text on the light background).
- **Layout:** stickers, shapes, illustrations, tilted elements, card collections.
- **Shape:** big radii, blobs, thick outlines, chunky buttons with visible depth.
- **Imagery:** custom illustration, mascots, playful photography.
- **Motion:** springy, bouncy micro-interactions; celebratory moments.
- **Signature ideas:** a mascot that reacts; buttons that feel physical.
- **Watch out:** chaos. Keep a strict system underneath: limited palette roles, consistent spacing, readable text.

### Natural calm

Soft, slow, organic. Lowers the pulse.

- **Fits:** wellness, mental health, yoga, outdoor and travel, sustainability, organic products, healthcare that should feel human.
- **Type:** gentle serif or soft sans: Lora, Newsreader, Alegreya, Mulish, Nunito Sans, Karla.
- **Color:** desaturated greens, sand, clay, sky; low contrast between surfaces, still high contrast for text. Example: bg `#F5F2EA`, text `#27322B`, muted `#58645A`, fills `#93B095` sage and `#D9A47E` clay (with dark text).
- **Layout:** airy, flowing sections, organic shapes as section dividers, large nature photography.
- **Shape:** large soft radii, organic curves, no hard rules.
- **Imagery:** nature, light, hands, real people at ease.
- **Motion:** slow, breathing; ease-in-out curves.
- **Signature ideas:** a breathing animation; seasonal color shifts.
- **Watch out:** wishy-washy low-contrast text, and the generic "spa template" look. Ground it with specific photography and concrete copy.

### Era revival

Deliberate reference to a specific period: mid-century, 70s, 80s, 90s web, Y2K, early computing.

- **Fits:** brands with heritage, nostalgia products, music, fashion, games, events with a theme.
- **Type:** faces typical of the era: 70s (Cooper-like soft serifs such as Young Serif, Recoleta-like DM Serif Display), mid-century (Josefin Sans, Jost), 80s/computing (Space Mono, VT323 for accents), 90s/Y2K (Syne, Unbounded, chrome effects in moderation).
- **Color:** the era's palette: 70s browns, oranges, mustards; mid-century teal, coral, mustard; Y2K silver, iridescent blue.
- **Layout:** the era's graphic devices: rainbow stripes, halftones, window chrome, grid paper.
- **Watch out:** pastiche that hurts usability. Keep modern usability under a period skin; name the exact era instead of "retro".

### Cinematic dark

Immersive, atmospheric, image-led. The interface steps back.

- **Fits:** film, gaming, music, photography, nightlife, automotive, premium tech launches.
- **Type:** strong display (Big Shoulders Display, Syne, Bebas Neue, Cormorant for a filmic touch) with a clean text sans.
- **Color:** deep charcoals and tinted darks (not pure black), light text with careful contrast, one atmospheric accent from the imagery. Example: bg `#0C0D10`, surface `#15171C`, text `#ECEDEF`, muted `#9097A1`, accent `#E9B44C`.
- **Layout:** full-bleed video and imagery, layered depth, long scroll sequences.
- **Shape:** sharp, thin lines, glows only if motivated by the subject.
- **Imagery:** high-quality stills and video are essential.
- **Motion:** cinematic but controlled; scroll-linked sequences with reduced-motion fallbacks.
- **Watch out:** heavy pages (compress video, lazy load), grey-on-black text below 4.5:1, and autoplaying sound.

### Civic clarity

Trustworthy, plain, accessible for everyone. Function first, dignity always.

- **Fits:** government, public services, health information, banking, insurance, utilities, NGOs, education institutions.
- **Type:** highly legible sans: Public Sans, Atkinson Hyperlegible, Source Sans 3, Noto Sans (for many languages), Lexend.
- **Color:** white backgrounds, dark text, one trustworthy institutional color, strong semantic colors. Example: bg `#FFFFFF`, text `#1B1F24`, muted `#4A5562`, primary `#0B5CAD`, success `#1E7A3C`, error `#B3261E`.
- **Layout:** single column, clear headings, step-by-step flows, generous text size (18 px body works well), clear links.
- **Shape:** modest radii, clear borders on inputs, obvious buttons.
- **Imagery:** real people and places of the community, simple icons with labels.
- **Motion:** essentially none.
- **Watch out:** this direction is about clarity, not blandness. Good copy and careful hierarchy make it feel respectful.

### Dense professional

Maximum information with minimum noise, for people who live in the tool.

- **Fits:** trading, analytics, monitoring, CRM, ERP, admin consoles, scheduling, logistics.
- **Type:** compact, highly legible sans with tabular figures: IBM Plex Sans, Roboto Flex, Source Sans 3, Inter; 13-14 px for dense data on desktop is acceptable, 16 px for inputs on touch.
- **Color:** neutral surfaces with subtle elevation steps; color reserved for status and data; one brand accent for selection.
- **Layout:** sidebars, toolbars, split panes, data tables, compact cards; keyboard shortcuts; sticky headers.
- **Shape:** small radii, 1 px borders, minimal shadows, compact spacing (4 px base).
- **Imagery:** charts and data, no decoration.
- **Motion:** instant feedback, no decorative animation.
- **Watch out:** density without hierarchy. Align numbers, group related data, and keep a clear primary action per view.

## 4. Mixing and adapting

- **Base plus accent.** Pick one base direction for structure, and borrow one element from another for character: Quiet precision + one Warm craft photo treatment; Civic clarity + Friendly product illustrations.
- **Shift a dial.** Take a starting point and push one dial further: Editorial but dense, Luxury but warm, Technical but light.
- **Use the brand.** If the brand has colors or a typeface, they override the palette and type suggestions; keep the rest of the direction.
- **Same product, several surfaces.** The marketing site can be Bold poster while the app is Dense professional, connected by shared brand color, logo and voice.

## 5. Example derivations

- **Climbing gym:** chalk, plywood walls, colored holds, route grades. → Bold poster on a chalk-white base, hold colors as the palette, grade labels as a typographic device, real photos of members.
- **Tax advisor for freelancers:** paperwork, deadlines, relief. → Civic clarity with Friendly product warmth, a calendar of deadlines as the signature element, plain copy that names real tax terms.
- **Open-source database:** queries, speed, reliability. → Technical instrument, light theme to stand out from dark competitors, a real query with timing in the hero.
- **Natural wine bar:** handwritten bottle labels, small producers, evenings. → Warm craft at night: dark warm background, label-like typography, a changing list of wines by the glass.
- **Shift scheduling tool:** rosters, coverage, mobile staff. → Dense professional for planners on desktop, Friendly product for staff on mobile; one shared accent for "my shifts".
