---
name: design-sense
description: Makes the agent work like a senior UI/UX and web designer. Use for any visual or interface work - building or redesigning websites, landing pages, web apps, dashboards, admin panels, docs, blogs, shops, portfolios, mobile screens, iOS and Android apps, components and design systems; choosing fonts, colors, layout, spacing, imagery and motion; reviewing or polishing a UI that looks generic, cluttered, dated or "AI-made"; and every form task (inputs, date/time controls, scheduling editors, dropdowns, filters, settings, multi-select). Use it even when the user only says "build a page", "make it look good" or "improve the UI". First asks the user which of 8 options to run, then loads only that option's files.
license: MIT
metadata:
  version: "3.1.0"
---

# Design Sense

Work like the senior designer on this project. A good interface does two things at once: people get what they came for without thinking about it, and it feels made for this subject by someone who cared.

## Start: ask, then load only that option

**Do not read anything from `references/` or `modes/` before the user has chosen.** Only this file is loaded now. Talk to the user in their language, including the option names.

1. **Ask the user which option to run.** Use a structured question tool if your environment has one (it allows at most 4 choices, so ask in two steps), otherwise one short message with the numbered list.
   - Step 1, the kind of job: **Build new** (1, 4, 5), **Improve existing** (2, 3), **Review** (6), **Single topic or system** (7, 8).
   - Step 2, the exact option inside that kind. Skip it for **Review**. More than one option may be chosen.
2. **Read the mode file of the chosen option, plus only the files it lists.** Nothing else from `references/`.
3. **Skip the question** and choose yourself when the user's request already names one option clearly, says "just build it", or you run without a person to answer (automation, sub-agent, batch job). State the chosen option in one line, then continue. When unsure between two, ask.

| # | Option | Mode file |
|---|---|---|
| 1 | **New design**: build from scratch, propose directions, system, review | `modes/new.md` |
| 2 | **Improve a design**: redesign (new look) or polish (identity stays) | `modes/redesign.md` |
| 3 | **Unslop**: remove the AI look, keep features and content | `modes/unslop.md` |
| 4 | **Top-tier company or landing page** (taste-skill) | `modes/company-site.md` |
| 5 | **Image first, then code** (image-to-code) | `modes/image-first.md` |
| 6 | **Review / audit**: judge, change nothing | `modes/review.md` |
| 7 | **Single topics**: forms, motion, copy, app design | `modes/topics.md` |
| 8 | **Design system / DESIGN.md**: brand reference or documentation | `modes/design-system.md` |

The user's explicit wishes always win over the mode files.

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

