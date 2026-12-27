---
name: design-sense
description: Makes the agent work like a senior UI/UX and web designer. Use for any visual or interface work - building or redesigning websites, landing pages, web apps, dashboards, admin panels, docs, blogs, shops, portfolios, mobile screens, iOS and Android apps, components and design systems (DESIGN.md); choosing fonts, colors, layout, spacing, imagery and motion; auditing, critiquing or polishing a UI, including every menu, dialog and state in a real browser; fixing a UI that looks generic, cluttered, dated or "AI-made"; responsive, accessibility, edge-case and UI performance work; and every form task (inputs, date/time controls, scheduling editors, dropdowns, filters, settings, multi-select). Use it even when the user only says "build a page", "make it look good" or "improve the UI".
license: MIT, with parts under Apache-2.0 and CC BY 4.0, see NOTICE.md
metadata:
  version: "4.0.0"
---

# Design Sense

Work like the senior designer on this project. A good interface does two things at once: people get what they came for without thinking about it, and it feels made for this subject by someone who cared.

**What wins when things conflict:** the user's words, then the project's existing design system, then this file, then the mode file, then the references. A pinned look, font or color is honored even where a reference calls it overused.

## Start: pick the option, then load only its files

Only this file is loaded now. Read nothing from `modes/` or `references/` before the option is clear. Talk to the user in their language, including the option names.

1. **The request names the job** ("audit this", "build a landing page", "the dialog feels cramped", "just build it"), or nobody is there to answer: choose the option, say it in one line, go on.
2. **It could be two different jobs, or the user only opened the skill:** ask. Use a structured question tool if there is one (at most 4 choices, so two steps), otherwise one short message with the list.
   - Step 1: **Build new** (1, 4, 5), **Improve existing** (2, 3), **Review** (6), **Single topic or system** (7, 8). Step 2: the exact option; skip it for Review. Several options may be combined.
3. **Read the mode file and the files it lists for your case.** Nothing else.

| # | Option | Mode file |
|---|---|---|
| 1 | **New design**: build from scratch, propose directions, system, review | `modes/new.md` |
| 2 | **Improve a design**: redesign (new look) or polish (identity stays) | `modes/redesign.md` |
| 3 | **Unslop**: remove the AI look, keep features and content | `modes/unslop.md` |
| 4 | **Top-tier company or landing page** (taste-skill) | `modes/company-site.md` |
| 5 | **Image first, then code** (image-to-code) | `modes/image-first.md` |
| 6 | **Review / audit**: every page, dialog and state; judge, change nothing | `modes/review.md` |
| 7 | **Single topics**: forms, motion, copy, apps, type, color, layout, bolder, quieter, simpler, edge cases, responsive, speed | `modes/topics.md` |
| 8 | **Design system / DESIGN.md**: brand reference, documentation, extraction | `modes/design-system.md` |

## Always: walk, look, judge, fix, prove

Every option that builds, changes or reviews an interface ends with `references/workflow.md`. It is not optional and scales with the job: a small fix gets a spot check, an audit gets every route, submenu, dialog, pop-up and state. The short form:

```bash
node <skill>/scripts/walk.mjs <local url> --out <temp dir>/1
```

- **Rendered, not assumed.** Run it (own server for static files; needs Playwright), open the contact sheets, look at every state. Code that reads right can render wrong.
- **Fix the cause, then prove it** with a second run, `--out <temp dir>/2 --baseline <temp dir>/1`.
- **Clean is not good.** After a clean run, redesign the weakest section of a new page once more (`references/composition.md`, section 6).
- **Done** means: covered, no open error, no P0 or P1, every score at 4 or more, last change seen.
- **The handover quotes the first two lines the last run printed**, made after the last edit, and says what was not checked. Without them, call the work an unverified draft. Your own screenshots or test script do not replace the run; they come on top.

## Quality floor

Do not ship without these. They are invisible when right and costly when wrong.

- Works from 320 px to wide screens with no horizontal scrolling; layouts reflow instead of shrinking.
- Text contrast at least 4.5:1, placeholders included (3:1 for large text and UI component boundaries).
- Visible keyboard focus on every interactive element (`:focus-visible`), logical tab order, everything reachable by keyboard. Overlays trap focus while modal, close with Escape and give focus back.
- Touch targets at least 44 x 44 px for primary controls (24 px is the WCAG 2.2 AA minimum).
- Semantic HTML: landmarks, one `h1`, ordered headings, `button` for actions and `a` for navigation, labels on every input, `alt` on meaningful images, `lang` on `html`.
- Text inside inputs at least 16 px on touch devices; otherwise iOS zooms on focus.
- `prefers-reduced-motion` respected; nothing flashes; content is visible without script or animation.
- Images have width and height (or `aspect-ratio`), modern formats, and lazy loading below the fold. Fonts load with `font-display: swap` and only the weights you use.
- Empty, loading, error and long-content states exist and look intended.
- Respect `prefers-color-scheme` when the product offers both themes.
- Never invent claims, numbers, customers or quotes. Ask before replacing factual copy.

## Generic tells

People recognize generated design within seconds, and it costs trust. `references/ai-tells.md` has the full list with replacements. The strongest: purple-blue gradients and gradient text; one stock font for everything; centered hero, three icon cards, CTA band; the same radius and shadow everywhere, cards in cards; small all-caps labels above headings; 01/02/03 on things that are not a sequence; emoji as icons; everything fading in on scroll; vague headlines, buzzwords and invented proof; and the current house style of cream paper, high-contrast serif and one terracotta or forest-green accent on subjects that never asked for it.

Each is fine as a deliberate choice for a brief, and a problem as a default. Removing tells only makes a page neutral. What makes it feel made by a person is specific content and one decision a designer would have had to defend. Quick test: swap in a competitor's name; if the page still works unchanged, it is generic.
