<!-- Adapted in part from impeccable (Apache-2.0, Copyright 2025 Paul Bakaus) and changed. See NOTICE.md. -->
# Moves: change the character of an existing design

For requests like "make it bolder", "calmer", "simpler", "more color", "more alive". Each move keeps content, function, copy and identity. If the concept itself is wrong, say so and offer a redesign instead of polishing it.

**Before any move:** name in one sentence what is wrong now and what should be true afterwards. Stay inside the named area. **After it:** compare before and after at 390 and 1440 px, and check that nothing outside the scope moved.

| Asked for | Move | Do | Do not |
|---|---|---|---|
| Bolder, less boring | **Amplify** | Take one thing this design already owns (its type, a color, a crop, a shape) and push it clearly: a real size jump, a color owning a whole region, a full-bleed image. Everything around it gets quieter | Add gradients, glow, extra fonts or effects. Raise everything at once, which is loud and still flat |
| Calmer, too loud | **Quiet** | Find the two or three loudest causes. Fewer accents, lower saturation (about 70-85 %), one weight step down, more space, shorter motion | Turn it gray and generic; the point of view stays |
| Simpler, cluttered | **Distill** | Name the one goal. Remove what nobody would miss, combine duplicates, hide the rare behind a clear label, flatten containers | Remove functions, decision information or accessibility. List what you removed |
| More color | **Colorize** | Decide a strategy first: accents only, one color on 30-60 % of the surface, or a full palette with 3-4 roles. The strongest color owns one region on purpose | Sprinkle color evenly; use color as the only signal |
| Better type | **Typeset** | Check that each role is recognizable without reading it. Fewer sizes, clearer steps, right measure | Change the brand font unasked |
| Better layout | **Re-space** | Fix grouping first (closer inside, further between), then alignment, then rhythm between sections | Solve grouping with more boxes |
| More personality | **Delight** | One idea from the subject at an earned moment: first success, empty state, finished task. It must survive the hundredth time and never delay the task | Jokes in errors, confetti for routine saves |
| Spectacular | **Push** | Offer two or three ideas with cost and risk, let the user pick one. Extraordinary depends on the job: in a table it is 100,000 rows without a stutter. Provide a fallback, pause off screen, hold 60 fps | More than one such moment, or an effect without which the page says nothing |

**Test for bold and push:** remove all effects. If the composition is still strong, they add something; if nothing is left, fix the composition first.

## Variants to choose from

When the user wants options for one element: build two or three that differ in structure, not only in color, behind a temporary switch (for example `?variant=b`) in the real page with real content. Show screenshots side by side, recommend one, let the user pick, then delete the others and the switch.

## Extract into the system

Turn a repeated pattern into a token or component when it occurs three or more times **with the same meaning**. Same look with a different purpose stays separate. Name tokens by role (`--surface-raised`), migrate every use, delete the old code, and compare screenshots before and after: extraction must not change the look.
