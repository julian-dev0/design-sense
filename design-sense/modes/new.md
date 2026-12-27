# Option 1: New design

A new interface from scratch. Paths are relative to the skill folder `design-sense/`.

**Load each file at its step, not all at once, and do load it.** For the long ones, list the headings (`grep -n '^#' <file>`) and read only the sections named. Three gates hold the work together: **no sketch before the three ideas of step 3 are written**, **no page before the sketches of step 4 were compared as a picture**, and **no handover before the walk of step 7 has run**. Skipping the reading of step 3 is how every site ends up as the same cream page with a terracotta button and three cards.

| Step | Read | Which part |
|---|---|---|
| 3 | `references/directions.md` | Sections 1 and 2; of section 3 the starting point your subject falls into, as the thing to beat |
| 3 | `references/ai-tells.md` | All; before the ideas, not after the build |
| 4 | `references/composition.md` | All for Sell, Show, Buy; section 7 for tools |
| 5 | `references/visual-system.md` | Typography, Color, Starter tokens; the rest when you get to it |
| 6 | `references/patterns.md` | The sections for your surface and components |
| 6 | `references/copy.md`; `references/forms.md` as soon as there is a form | All |
| 7 | `references/workflow.md`, `references/critique.md` | All |

Only when the task needs them: `references/motion.md`, `references/harden.md`, `references/responsive.md`, `references/performance.md`, `references/evidence.md`, `references/design-md/<brand>/DESIGN.md`. For an app (native iOS or Android, React Native, Flutter, installable web app), `references/apps.md` from step 1 on.

## The loop

Follow these steps for anything larger than a small fix. For a small fix, do steps 1, 6 and 7 (spot check). Only the choice in step 4 waits for the user; everything else runs without interruptions.

### 1. Understand the job

Before touching pixels, answer in a few words:

- **What** is it, and **who** uses it, on which device, how often, in what mood?
- **The one job** of this screen. What should a visitor know, feel or do after 10 seconds?
- **What exists already**: brand, design system, tokens, components, code conventions, and a `DESIGN.md` or similar notes file. Inspect them first, and treat them as the brief.
- **Real content**: the actual product name, prices, features, data, names. Invent realistic content if none is given, and never use lorem ipsum, "John Doe" or "Feature 1".

If the brief is thin, make sensible assumptions, state them in one line and keep going. Ask only when a choice would change everything, such as the audience or the brand.

### 2. Name the surface

The kind of surface decides where ambition goes:

| Surface | Success looks like | Spend boldness on | Keep conventional |
|---|---|---|---|
| **Sell**: landing, marketing, pricing, campaign | Visitor understands the offer and acts | Hero, type, imagery, one signature moment | Navigation, CTA placement, pricing structure |
| **Work**: app, dashboard, admin, tool, settings | Task done fast, few errors, all day without fatigue | Precision, density, small details, empty states | Almost everything; consistency beats novelty |
| **Learn**: docs, article, blog, help | Reader finds, understands, keeps reading | Reading comfort, typography, diagrams | Search, sidebar, headings, code blocks |
| **Buy**: shop, product page, cart, checkout | Confident purchase without friction | Product imagery, merchandising | Cart, checkout, forms, trust signals |
| **Show**: portfolio, gallery, event, art, brand world | The work leaves an impression | Layout, motion, scale, the work itself | Basic navigation and contact |

One product often has several surfaces. A tool's landing page is **Sell**, its settings page is **Work**.

### 3. Write three ideas

Derive the look from the subject, not from habit. Read `references/directions.md` (sections 1 and 2) and `references/ai-tells.md`, then write this down, as text, before any file:

```
Subject:    5 to 8 things from its world: objects, materials, colors seen on them, words, documents
Autopilot:  background, type and first view this category gets by default, from you too
Idea A:     "The page is a ..." | ground and colors, each taken from a thing above | type genre | what fills the first view
Idea B:     ...
Idea C:     ...
```

- The three are different **worlds**, not three layouts in one look: other ground, other type genre, other first view. At most one may sit near the autopilot. If two share a background and a font, one is missing.
- **Fit comes first, then make it specific.** A bakery should feel inviting, a bank trustworthy, a festival loud; never trade that for novelty, a cold palette on a warm subject reads as a utility. Warm does not mean cream paper: the crust, the enamel sign and the awning are warm too, and they belong to this bakery only.
- Would you have written the same line for any other project of this category? Then replace the part that is generic.
- `references/design-md/` holds 134 `DESIGN.md` files of well-known sites. The one or two closest show structure and principles; never take brand assets or names.

### 4. Sketch the three, compare them as pictures, choose

Read `references/composition.md` and sketch each idea as a real first view plus the start of the next section, then put them side by side:

```bash
node <skill>/scripts/walk.mjs --compare a.html b.html c.html --out <temp dir>/sketches
```

Look at `compare.png`, judge as section 6 of `composition.md` says, and **show the picture to the user** with one line per sketch and your recommendation with its reason. Choosing between pictures is easy; describing taste is not. Accept answers like "B, but with A's colors". This is the only step that waits for the user.

**Choose yourself, say so in one line and continue** when the user said "just build it" or nobody is there to answer (sub-agent, automation). Still sketch: comparing is for you too. **Skip the sketches** only for a small fix, an extension of an existing design system, or a look the user pinned down; the user's explicit wishes always win over steps 3 and 4. For a tool, the three differ in **layout and way of working** (board, table, map, one search field that does everything), not in color: walk the most frequent task through each and count the taps. Fill all three with the same ten or more realistic records and use the full width; a sketch with three rows on an empty screen loses for the wrong reason.

Then write the brief you build from:

```
Idea:       the chosen sentence, and what it does to nav, prices, form, footer
Weakest:    the weak point of the chosen sketch, and how the build fixes it
Type:       display + text family, with the reason
Color:      5-7 tokens with their roles and where each comes from; how the ground changes down the page
Shape:      radius, borders vs shadows, density
Motion:     personality and the one moment that moves
```

### 5. Build the system before the pages

Define tokens as CSS custom properties: color roles, type scale, spacing scale, radii, shadows, durations. Then components, then pages. `references/visual-system.md` explains how to build each scale and has a starter token set. In an existing project, extend its tokens and components instead of adding a parallel system or a new UI library.

### 6. Build it complete

Use real content, every state (`references/harden.md` when the interface shows data) and the quality floor in `SKILL.md`. Finish what you start: no dead links, no buttons without a function, no section that stops halfway. For forms and inputs, follow `references/forms.md`. For motion, `references/motion.md`. For words on the screen, `references/copy.md`. Words are design: a specific headline does more than any gradient.

### 7. Walk, look, judge, fix, prove

Read `references/workflow.md` and `references/critique.md`, then run the walk on everything you built:

```bash
node <skill>/scripts/walk.mjs <local url> --out <temp dir>/1
```

Open its contact sheets, score the 13 areas of `references/critique.md` (the table goes into the handover; without it step 7 is not done), fix, run again with `--out <temp dir>/2 --baseline <temp dir>/1`. First drafts are never the best version: expect the first look to find real problems, fix the biggest one first, and prove the fix with a second run. When the run is clean, the page is correct, not yet good: pick its weakest section, redesign it (`composition.md`, section 6), and run once more.

### 8. Hand over

Summarize the direction in two or three sentences, the main decisions and why, and the evidence: the first two lines printed by the last walk, themes, scores, what is still open. List placeholders the user has to replace. Do not oversell.

After a new design or redesign inside a project, offer to save it as `DESIGN.md` (format in `modes/design-system.md`), so the next session continues the same design instead of inventing a new one.

## What matters most

These carry most of the result. The references explain each in depth.

- **One clear hierarchy per view.** One primary message, one primary action, offered in one place: the same action in the navigation, as a big button and on every row is three times noise. Build hierarchy with size, weight, color and space together. Blur your eyes (or the screenshot): the most important thing must still stand out.
- **Calm beats busy.** Low visual complexity wins first impressions. Remove before you add. Every border, box, icon, label and color must earn its place.
- **Space groups things.** Use a spacing scale (4 or 8 px based). Put more space between groups than within them. Generous space reads as confidence; cramped space reads as cheap.
- **Typography carries the personality.** Use at most two families, chosen for this subject. Body text at least 16 px, line height around 1.5, lines of roughly 45-75 characters, and a type scale with clear steps.
- **Color is a system, not decoration.** Neutrals carry most of the surface, one accent marks action and selection, and semantic colors mark status. Text contrast is at least 4.5:1. Design dark mode deliberately instead of inverting.
- **Familiar where people act.** Navigation, forms, checkout, settings and buttons follow conventions. Unfamiliar layouts are judged as less attractive, even when simple.
- **Real things build trust.** Real photos, real names, specific numbers, concrete copy. Generic stock imagery is ignored, and fake-looking proof backfires.
- **Speed is design.** A 0.1 s faster mobile site correlated with 8.4 % more retail conversions in Deloitte's study. Keep pages light: few font files, sized images, no layout shift.
- **Fit before novelty.** The right mood for the subject matters more than being different. Be distinctive within that mood, never against it.
- **Restraint.** Be bold in one place and quiet everywhere else. Before shipping, remove one thing.

