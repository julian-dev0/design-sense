<!-- Adapted in part from impeccable (Apache-2.0, Copyright 2025 Paul Bakaus) and changed. See NOTICE.md. -->
# Critique: judge it like a person

A design that passes every rule can still feel lifeless. `workflow.md` gets every state in front of your eyes; this file is how to judge what you see. Judge the rendered result, never the code alone.

## 1. First impression, as a visitor

Look at the first screen for about five seconds, then look away and answer honestly, as the intended visitor rather than as the designer:

1. What is this, and who is it for?
2. What is the most important thing on the screen? Is it the thing that should be?
3. What would I click first?
4. Do I trust it? Does anything look broken, fake, cheap or unfinished?
5. Does it feel like this subject, or like a template that could be anything? Cover the text of the first view: on a Sell or Show page, something must still say what this is about. Shrink the whole page to a thumbnail: if every section has the same outline, the layout was not designed.
6. What feeling does it give me, and is that the intended one?
7. Will I remember anything about it tomorrow?

If any answer is wrong or vague, that is the first thing to fix, before any detail.

Then the **squint test**: blur the screenshot (or squint). The main heading, the primary action and the overall structure must still be clear. If everything melts into an even texture, hierarchy is missing.

## 2. Walk through it as real people

Pick the two or three people this design is for and do their task with them, step by step, on the screenshots or in the live page:

- **The first-time visitor** on a phone, in a hurry, slightly skeptical. Can they understand the offer and act within one or two screens?
- **The returning user** doing their most frequent task. How many steps, how much reading, how many decisions?
- **Someone who struggles:** using only the keyboard, with zoom at 200 %, with low vision, or using a screen reader. Can they get through? Is focus always visible? Does anything rely on color alone?
- **The edge case:** empty account, very long names, an error, slow network, a different language.
- **The scroller:** scroll to the very end on a phone. Is anything hidden under a sticky bar? Do fixed elements overlap content or each other?

At every step ask: do they know what to do now, do they see how, and do they notice that it worked? Count the choices at each decision; more than about four visible options of equal weight need grouping, a default, or a second step. Nobody should have to remember something from the previous screen.

Note every moment of hesitation, confusion or doubt. Those moments are the real design problems.

## 3. Break it with real-world data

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

## 4. Score it

Score each area from 1 to 5 against what a senior designer would expect for this type of surface. Give one observed reason per score, with the state it was seen in. Correct and tidy is a 3 for idea and composition: a clean template does not pass.

| Score | Means |
|---|---|
| 5 | Could be shown as an example; nothing to add |
| 4 | Right for users; only details left |
| 3 | Works, but a visible weakness a user would feel |
| 2 | Regularly gets in the way |
| 1 | Broken or missing |

| Area | Ask |
|---|---|
| **Purpose** | Is it obvious what this is, for whom, and what to do? |
| **Hierarchy** | One clear focal point per view; reading order follows importance? |
| **Typography** | Fitting faces, clear scale, comfortable measure and line height, nice rag? |
| **Color** | Coherent palette with roles, accent used for meaning, contrast passes in all themes? |
| **Space and alignment** | Consistent scale, grouping by proximity, shared alignment lines, nothing cramped? |
| **Idea and distinctiveness** | One idea that shows in the first view and still in the third section; could not belong to another subject; no generic tells? |
| **Composition** | A real peak and a rest, something beyond the content column, sections with different forms, pictures that hold up large? For tools: does the main view fit how the work is pictured? |
| **Content and copy** | Specific, real, scannable, one word per thing; errors and questions say what happens? |
| **Interaction and states** | Status visible, undo or a way back, mistakes prevented, every state designed? |
| **Navigation and flow** | Where am I, what is next, shortcuts for frequent tasks, nothing to remember? |
| **Responsiveness** | Mobile is a designed composition, not a squeezed desktop? |
| **Accessibility and speed** | Keyboard, names, contrast, targets, reduced motion; fast, no layout shift? |
| **System and craft** | Same thing looks and behaves the same everywhere; radii, icons, shadows, edges precise? |

**A score is capped at 3** when an open P1 belongs to that area, and at 2 with a P0. Areas that do not apply are left out, not given a 5.

**Gate:** every area at 4 or more, no P0 or P1 open, and the answers in section 1 right. Fix the lowest first, render, score again. When to stop: `workflow.md`, step 7. An area that stays below 4 is handed over as open, with the reason, never as passed.

## 5. Does it look AI-made?

Run the self-test at the end of `ai-tells.md`. For each tell: is it a deliberate choice for this brief? If not, replace it with something from the subject's own world. A design that reads as generated fails the gate, even with perfect scores elsewhere.

## 6. Final pass

- Remove one thing: the weakest decoration, the redundant line of copy, the extra border.
- Look at 100 % zoom on a normal laptop width (1280-1440 px); this is where most people will see it.
- Re-read all copy once, aloud if possible.

## Report format for a review

1. **Verdict** in two sentences: what it does well, what holds it back most.
2. **Coverage:** routes, states, widths, themes, roles; what was not reachable.
3. **Scores** as a table with the reason.
4. **Findings**, most important first: `P0-P3 | where (route, state, width) | what is wrong | what it costs the user | fix`. One row per cause. Separate a small "taste" list for alternatives that would also work.
5. **What works** and should stay.
6. **Next steps:** the three changes with the most effect.

Severity: **P0** blocks the task or loses data. **P1** hurts many users or fails accessibility at level AA; fix before release. **P2** annoys, has a way around. **P3** polish. When a user would write to support about it, it is at least P1.
