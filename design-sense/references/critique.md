# Critique: look at it like a person

Code that looks right can render wrong, and a design that passes every rule can still feel lifeless. Judge the rendered result the way the people who will use it would, during the work and not only at the end, and do not hand over a design that fails that judgment.

## When

- **After the first full draft** of a page or screen, before polishing details.
- **After every significant change**, quickly.
- **Before handing over**, completely.

## 1. Get real eyes on it

Render the page and look at screenshots; do not judge from the code alone.

- Use whatever the environment offers: a browser or preview tool, Playwright (`npx playwright screenshot --viewport-size=1440,900 file.html shot.png`), the IDE preview, or the project's dev server.
- Capture at least: desktop (about 1440 x 900), mobile (390 x 844), the full page as well as the first screen, and both themes if both exist. Add hover, focus, open-menu and error states for interactive work.
- Look at the image itself, not at a description of it. Zoom in on details (alignment, icon sizes, text rag) and zoom out for the whole composition.

If rendering is truly impossible, say so in the handover, run through the checklists below against the code, and name what could not be checked visually.

## 2. First impression, as a visitor

Look at the first screen for about five seconds, then look away and answer honestly, as the intended visitor rather than as the designer:

1. What is this, and who is it for?
2. What is the most important thing on the screen? Is it the thing that should be?
3. What would I click first?
4. Do I trust it? Does anything look broken, fake, cheap or unfinished?
5. Does it feel like this subject, or like a template that could be anything?
6. What feeling does it give me, and is that the intended one?
7. Will I remember anything about it tomorrow?

If any answer is wrong or vague, that is the first thing to fix, before any detail.

Then the **squint test**: blur the screenshot (or squint). The main heading, the primary action and the overall structure must still be clear. If everything melts into an even texture, hierarchy is missing.

## 3. Walk through it as real people

Pick the two or three people this design is for and do their task with them, step by step, on the screenshots or in the live page:

- **The first-time visitor** on a phone, in a hurry, slightly skeptical. Can they understand the offer and act within one or two screens?
- **The returning user** doing their most frequent task. How many steps, how much reading, how many decisions?
- **Someone who struggles:** using only the keyboard, with zoom at 200 %, with low vision, or using a screen reader. Can they get through? Is focus always visible? Does anything rely on color alone?
- **The edge case:** empty account, very long names, an error, slow network, a different language.
- **The scroller:** scroll to the very end on a phone. Is anything hidden under a sticky bar? Do fixed elements overlap content or each other?

Note every moment of hesitation, confusion or doubt. Those moments are the real design problems.

## 4. Break it with real-world data

Demo data is kind: short names, round counts, every field filled. Swap in the worst values a real user could plausibly produce, mixed across the first rows, then look again at 320 px and at 200 % zoom.

Try: a long double-barrelled name and a one-word one; a long email address with no spaces; a missing avatar, photo or optional field; zero items, exactly one item, and as many as the product realistically holds; a seven-digit amount; a button label 30 % longer, as in German.

| What breaks | Fix |
|---|---|
| Long text pushes things off screen inside flex or grid | `min-width: 0` on the text column, `minmax(0, 1fr)` in grid |
| An email or URL runs past the edge | `overflow-wrap: anywhere` |
| Avatar or icon squashed, action button pushed out | `flex-shrink: 0` on the fixed-size parts |
| Badge or button label wraps badly | `white-space: nowrap` on the badge; width from content, never fixed |
| "1 members" | `Intl.PluralRules` or separate strings |
| Digits jump or columns misalign | `font-variant-numeric: tabular-nums` |
| `undefined`, `NaN`, a lone dash, an empty gap | Format with `Intl`, and leave out lines that have no value |
| Cut-off text nobody can read in full | Wrap identifying text (names, titles); truncate only secondary text and offer the full value; shorten file names in the middle; never truncate amounts or dates |

## 5. Measure what can be measured

Run `scripts/audit.js` in the rendered page (browser console, or `page.evaluate` in Playwright) at desktop and at 390 px width. It reports horizontal overflow, low text contrast, small input text, small touch targets, missing labels and alt text, missing `lang`, heading order, missing focus styles, missing reduced-motion handling, disabled zoom, `transition: all`, dark pages without `color-scheme`, clickable `div`s and stock marketing phrases. Fix every finding or justify it.

## 6. Score it

Score each line from 1 to 5 against what a senior designer would expect for this type of surface:

| Area | Ask |
|---|---|
| **Purpose** | Is it obvious what this is, for whom, and what to do? |
| **Hierarchy** | One clear focal point per view; reading order follows importance? |
| **Typography** | Fitting faces, clear scale, comfortable measure and line height, nice rag? |
| **Color** | Coherent palette with roles, accent used for meaning, contrast passes in all themes? |
| **Space and alignment** | Consistent scale, grouping by proximity, shared alignment lines, nothing cramped? |
| **Fit and distinctiveness** | Feels made for this subject; no generic tells; one memorable element? |
| **Content and copy** | Specific, real, scannable, consistent words; no filler? |
| **Interaction and states** | Feedback, focus, hover, loading, empty, error, success all designed? |
| **Responsiveness** | Mobile is a designed composition, not a squeezed desktop? |
| **Accessibility** | Keyboard, screen reader names, contrast, targets, reduced motion? |
| **Performance** | Few fonts, optimized images, no layout shift, no heavy effects? |
| **Craft** | Details right at 100 % zoom: icon alignment, consistent radii and shadows, no orphans, no stray styles? |

**Gate:** do not hand over while any area scores below 4, or while the first-impression answers in step 2 are wrong. Fix the lowest score first, render again, and re-score. Stop polishing when every area is at 4 or more and another round would only change taste, not quality. If an area is still below 4 after about three rounds, stop and hand over with that area named as open, with the reason. Never report it as passed.

## 7. Does it look AI-made?

Run the self-test at the end of `ai-tells.md`: the competitor-swap test, the tells count, the code and copy searches, and the "remember tomorrow" question. For each tell you find, decide: is it a deliberate choice for this brief? If not, replace it with something from the subject's own world. A design that reads as generated fails the gate, even with perfect scores elsewhere.

## 8. Final pass

- Remove one thing: the weakest decoration, the redundant line of copy, the extra border.
- Check the page at 100 % zoom on a normal laptop width (1280-1440 px); this is where most people will see it.
- Re-read all copy once, aloud if possible.
- In the handover, list what was checked (widths, themes, states, audit) and anything not verified.

## Reviewing someone else's UI

When asked for a review or audit:

1. Steps 1-6 as above.
2. Report findings ordered by impact on users, each with: where, what is wrong, why it matters (cite the principle or evidence briefly), and a concrete fix.
3. Separate "broken" (bugs, accessibility failures) from "weak" (hierarchy, copy, consistency) and "taste" (alternatives that would also work).
4. Mention what works well, so it is kept.
