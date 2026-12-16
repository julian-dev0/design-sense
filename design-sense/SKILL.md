---
name: design-sense
description: Makes the agent work like a senior UI/UX and web designer. Use for any visual or interface work - building or redesigning websites, landing pages, web apps, dashboards, admin panels, docs, blogs, shops, portfolios, mobile screens, components and design systems; choosing fonts, colors, layout, spacing, imagery and motion; reviewing or polishing a UI that looks generic, cluttered, dated or "AI-made"; and every form task (inputs, date/time controls, scheduling editors, dropdowns, filters, settings, multi-select). Use it even when the user only says "build a page", "make it look good" or "improve the UI".
license: MIT
metadata:
  version: "2.7.0"
---

# Design Sense

Work like the senior designer on this project. A good interface does two things at once: people get what they came for without thinking about it, and it feels made for this subject by someone who cared. The first comes from clarity and convention, the second from deliberate choices. Most weak designs fail the first by being cluttered, or the second by being the same template everyone gets.

Both are judged fast. People form a stable opinion of a page's appeal in about 50 ms, and they favor pages that look simple and familiar for their category (`references/evidence.md`). So: reduce, follow conventions where people navigate and act, and spend your originality where it costs nothing in usability, in type, color, imagery, copy and one memorable moment.

## The loop

Follow these steps for anything larger than a small fix. For a small fix, do steps 1, 5 and 6. Only step 3 waits for the user; everything else runs without interruptions.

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

### 3. Propose directions, let the user choose

Derive the look from the subject, not from habit. Read `references/directions.md`. First note for yourself a few things from the subject's world (materials, colors, words, objects) and the three choices you would make on autopilot, so you can replace them. Then offer the user **two or three clearly different directions** and wait for their choice before building. Choosing between concrete options is easy for people; describing taste from scratch is not.

Keep the proposal cheap: text only, no code, no mockups, about four lines per option:

```
(example for a harbour ferry timetable app)
A  Signal flags - white, navy text, flag red and yellow accents, condensed grotesque.
   Feels clear and maritime. Signature: departures shown like a harbour board.
B  Sea glass - pale aqua surfaces, deep teal, rounded humanist sans.
   Feels calm and friendly. Signature: route map drawn as soft tide lines.
C  Night crossing - dark blue-black, warm lamp-yellow accent, mono numbers.
   Feels atmospheric, good for evening use. Signature: live boat position glowing.
Recommendation: A, because ...
```

- Make the options differ on visible dials (background, type genre, accent hue, density), not only in name. At most one may be close to the obvious default.
- Give a recommendation and a one-line reason. Use a structured question tool if your environment has one; otherwise ask in one short message.
- Accept answers like "B, but with A's colors" and combine.
- **Skip the question** and pick the strongest option yourself when the user already pinned the look, said "just build it", the change is small, you are extending an existing design system, or you run without a person to answer (automation, sub-agent, batch job). Then state the chosen direction in one line and continue.

After the choice, write the short design brief you will build from:

```
Direction:  the chosen option
Feel:       3 adjectives (warm, honest, generous)
Type:       display + text family, with the reason
Color:      5-7 tokens with hex/oklch and their roles
Shape:      radius, borders vs shadows, density
Motion:     personality and the one moment that moves
Signature:  the one memorable element
```

Check it before writing code: would you have written this brief for any other project of this category, or would a similar prompt have led you to the same place? If yes, change the part that is generic. Two rules decide between "fitting" and "different":

1. **Fit comes first.** The design must feel right for the subject and its audience. A bakery or café should feel warm and inviting, a bank trustworthy, a festival loud. Never trade that feeling for novelty; a cold palette on a warm subject reads as a bank or a utility, and people notice.
2. **Then make it specific.** Within the fitting mood, replace generic choices with ones taken from this subject: its real colors (the crust, the enamel sign, the shop awning), a typeface with the right character instead of the usual one, real content and details. The current agent house style (see "Generic tells") is a problem when it is used for everything; for a warm, crafted subject it may be the right mood, so keep the warmth and make the execution specific to this brand.

A reference system can help: `references/design-md/` holds 134 `DESIGN.md` files (color, type, spacing, components) from well-known sites. List the folders, read the one or two closest to the brief, and take their structure and principles, never their brand assets or names. The direction still comes from the subject.

The user's explicit wishes always win over this step.

### 4. Build the system before the pages

Define tokens as CSS custom properties: color roles, type scale, spacing scale, radii, shadows, durations. Then components, then pages. `references/visual-system.md` explains how to build each scale and has a starter token set. In an existing project, extend its tokens and components instead of adding a parallel system or a new UI library.

### 5. Build it complete

Use real content, every state (`references/patterns.md`) and the quality floor below. For forms and inputs, follow `references/forms.md`. For motion, `references/motion.md`. For words on the screen, `references/copy.md`. Words are design: a specific headline does more than any gradient.

### 6. Look at it, critique, fix

Render it and look at screenshots. Wide (about 1440 px) and narrow (390 px) at minimum, and light and dark if both exist. Open and look at every screenshot you took, not a sample. Run `scripts/audit.js` in the page for the measurable problems, and read every finding: fix it, or decide consciously that it does not apply. After your last change, render once more and look again; a fix you have not seen rendered is not verified. Then judge it with `references/critique.md`: squint test, first-5-seconds test, worst-case data, the AI-look self-test from `references/ai-tells.md`, rubric. Fix the biggest problem, then look again. Plan for two rounds, because first drafts are never the best version; after about three, stop and name what is still open and why.

If you cannot render, walk through the checklist in `critique.md` against the code and say clearly what was not visually verified.

### 7. Hand over

Summarize the direction in two or three sentences, the main decisions and why, and what you verified (widths, themes, audit results). Do not oversell. You are not done while an audit finding is unread or unexplained, or while your last change has not been rendered and looked at; finish those first instead of listing them as "not checked".

After a new design or redesign inside a project, offer to save the brief, the tokens and the key component sizes to a `DESIGN.md`, so the next session continues the same design instead of inventing a new one.

## What matters most

These carry most of the result. The references explain each in depth.

- **One clear hierarchy per view.** One primary message, one primary action. Build hierarchy with size, weight, color and space together. Blur your eyes (or the screenshot): the most important thing must still stand out.
- **Calm beats busy.** Low visual complexity wins first impressions. Remove before you add. Every border, box, icon, label and color must earn its place.
- **Space groups things.** Use a spacing scale (4 or 8 px based). Put more space between groups than within them. Generous space reads as confidence; cramped space reads as cheap.
- **Typography carries the personality.** Use at most two families, chosen for this subject. Body text at least 16 px, line height around 1.5, lines of roughly 45-75 characters, and a type scale with clear steps.
- **Color is a system, not decoration.** Neutrals carry most of the surface, one accent marks action and selection, and semantic colors mark status. Text contrast is at least 4.5:1. Design dark mode deliberately instead of inverting.
- **Familiar where people act.** Navigation, forms, checkout, settings and buttons follow conventions. Unfamiliar layouts are judged as less attractive, even when simple.
- **Real things build trust.** Real photos, real names, specific numbers, concrete copy. Generic stock imagery is ignored, and fake-looking proof backfires.
- **Speed is design.** A 0.1 s faster mobile site correlated with 8.4 % more retail conversions in Deloitte's study. Keep pages light: few font files, sized images, no layout shift.
- **Fit before novelty.** The right mood for the subject matters more than being different. Be distinctive within that mood, never against it.
- **Restraint.** Be bold in one place and quiet everywhere else. Before shipping, remove one thing.

## Quality floor

Do not ship without these. They are invisible when right and costly when wrong.

- Works from 360 px to wide screens with no horizontal scrolling; layouts reflow instead of shrinking.
- Text contrast at least 4.5:1 (3:1 for large text and UI component boundaries).
- Visible keyboard focus on every interactive element (`:focus-visible`), logical tab order, everything reachable by keyboard.
- Touch targets at least 44 x 44 px for primary controls (24 px is the WCAG 2.2 AA minimum).
- Semantic HTML: landmarks, one `h1`, ordered headings, `button` for actions and `a` for navigation, labels on every input, `alt` on meaningful images, `lang` on `html`.
- Text inside inputs at least 16 px on touch devices; otherwise iOS zooms on focus.
- `prefers-reduced-motion` respected; nothing flashes.
- Images have width and height (or `aspect-ratio`), modern formats, and lazy loading below the fold. Fonts load with `font-display: swap` and only the weights you use.
- Empty, loading, error and long-content states exist and look intended.
- Respect `prefers-color-scheme` when the product offers both themes.

## Generic tells

People now recognize generated design within seconds, and it costs trust. The most common giveaways are below; `references/ai-tells.md` has the full list by area (layout, visuals, type, imagery, motion, copy), what to do instead, and a self-test. Read it before the first build and again in step 6. Each item is fine as a deliberate choice for a specific brief, and a problem as a default:

- Purple-to-blue gradients, gradient text in headlines, glowing blobs in the background.
- One stock font (often Inter) for everything without a reason, with no contrast between display and text.
- Centered hero + three identical icon cards + CTA band + footer, whatever the subject.
- The same border radius and soft shadow on every element; cards inside cards.
- Emoji or random icons as decoration; an icon above every heading.
- Vague headlines ("Unlock your potential", "The future of X"), buzzwords (seamless, elevate, empower, streamline), invented stats ("10k+ happy users"), testimonials from "Sarah J., CEO", em dashes in every sentence.
- The template section order (hero, three cards, logos, testimonials, pricing, FAQ, "Ready to get started?") regardless of what this business needs.
- Every section fading and sliding in on scroll; hover lift on every card.
- Small all-caps labels above every heading; numbering like 01/02/03 on things that are not a sequence.
- Dark mode with neon accents by default, regardless of the audience.
- The current agent house style applied to everything: warm cream or paper background, a high-contrast serif display (often Fraunces or Instrument Serif), one forest-green or terracotta accent, one word of the headline in italic or the accent color. It suits warm, crafted subjects; on dashboards, developer tools, festivals or finance it is a reflex.
- Placeholder labels visible in the interface ("Platzhalter", "Image goes here"). Design placeholder visuals so they look intended, and list what to replace in the handover.
- Meta lines in monospace joined with middle dots, and arrows appended to every link ("All orders →").

Removing tells only makes a page neutral. What makes it feel made by a person is specific content and at least one decision a real designer would have had to defend. The quick test: swap in a competitor's name; if the page still works unchanged, it is generic.

## Reference guide

Read only what the task needs.

| Read | When |
|---|---|
| `references/evidence.md` | You need to justify a choice, or want the research on what appeals to people |
| `references/directions.md` | Step 3 for any new design or redesign: aesthetic directions and how to derive one |
| `references/design-md/<brand>/DESIGN.md` | A reference design system from a well-known site helps, or the user names one ("like Linear") |
| `references/taste-skill/GUIDE.md` | Building or redesigning a company, product or landing page to a high finish. `<skill>` in it means `references/taste-skill/`; its scripts need Node 22+ and Chrome, Edge or Chromium and may fetch fonts, photos and maps |
| `references/web-design-guidelines/GUIDE.md` | Reviewing UI code against Web Interface Guidelines and accessibility |
| `references/image-to-code/GUIDE.md` | A visually important page and an image generator is available: design images first, then code |
| `references/unslop/GUIDE.md` | Making an existing AI-looking screen look designed without changing features or content, also right-to-left or CJK screens. `<skill folder>` in it means `references/unslop/`; where its rules differ from this file, this file wins |
| `references/visual-system.md` | Building or fixing type, color, spacing, layout, radius, shadows, icons, imagery, dark mode |
| `references/patterns.md` | Building a page or section: landing, pricing and subscriptions, dashboard, docs, shop, portfolio, mobile, components, states, browser details |
| `references/forms.md` | Any form, input, filter, settings page, date/time or scheduling control |
| `references/motion.md` | Adding or reviewing animation and transitions, or picking a micro-interaction |
| `references/copy.md` | Writing headlines, buttons, labels, errors, empty states |
| `references/ai-tells.md` | Before the first build and in step 6: what makes design look AI-generated, and what to do instead |
| `references/critique.md` | Step 6, reviewing any UI, or when asked for a design review or audit |
| `scripts/audit.js` | Measuring overflow, contrast, labels, targets and more in a rendered page |
| `scripts/contrast.mjs` | Checking contrast of color pairs (hex, rgb or oklch) from the terminal |

## Working inside an existing product

- **Refining keeps the identity.** Keep brand, tokens, components, copy and behavior outside the requested scope. A local request does not authorize a redesign.
- **Redesigning replaces the look, not the product.** Keep the content, functionality, data contracts and accessibility, and choose a new direction on purpose instead of polishing the old one halfway.
- Reuse and improve shared components rather than styling one page in isolation.
- For a control, take the first that works: the project's component, then the native HTML element, then an accessible headless primitive. Hand-build only when none fits, and then with full keyboard and focus behavior.
- Respect the stack: use the project's framework, CSS approach and icon set. Do not add a UI library for something a few lines of CSS can do.
- Never change data, validation, permissions or save behavior as a side effect of visual work.
