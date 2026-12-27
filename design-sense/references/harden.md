<!-- Adapted in part from impeccable (Apache-2.0, Copyright 2025 Paul Bakaus) and changed. See NOTICE.md. -->
# Harden: states, edge cases, languages, first use

Demo data is kind; production is not. Go through the parts the interface really has.

## Every view that shows data

| State | Shows |
|---|---|
| Loading | Skeleton in the final layout for content, spinner only for a short action; nothing under about 300 ms. Never invent progress |
| Empty, first use | What belongs here, why it helps, one action to start |
| Empty, no results | The search or filter that caused it, and a way to clear it |
| Empty, no permission | Who can grant access. Do not pretend there is no data |
| Error | What failed, why if known, what to do now. Keep what the user typed |
| Partial | Show what loaded, mark what did not, offer retry there. One broken widget never blanks the page |
| Stale or offline | Age of the data, what still works, what happens to unsent changes |
| Success | What was done and what happens next; undo where possible |
| Not allowed | Explain what is missing when people would expect the function; hide it otherwise |
| Long content | Wrap names and titles, shorten only secondary text and offer the full value |
| Very much | Paging or virtual list; search and position survive going back |

Map server answers to a useful reaction: 400/422 to the field, 401 to sign-in and back to the same place, 403 to an explanation, 404 to a way out, 409 to a comparison of both versions, 429 to a wait time, 5xx to retry.

## Actions

- Protect against double submit, but keep the button's name and width while it works.
- Two quick requests can answer in the wrong order: ignore the outdated one.
- Destructive: prefer undo. Otherwise confirm with the object and the consequence ("Delete 'Spring menu'? 12 dishes will be removed."), buttons named after the action, never "OK".
- Leaving with unsaved changes warns; coming back restores the draft.
- Interrupted gestures (`pointercancel`, second finger, window blur) return to a defined state.

## Text and languages

- Leave 30-40 % room for translation; no fixed widths on buttons, tabs or labels. Test German or Finnish.
- Complete sentences with placeholders, never glued fragments. Plurals with `Intl.PluralRules`; dates, numbers, currencies and lists with `Intl`.
- Right to left: logical properties (`margin-inline`, `inset-inline`, `text-align: start`), mirror directional icons only, isolate mixed-direction names with `<bdi>`.
- No `text-transform: uppercase` where the language breaks (Turkish i, German ß). Check that the font has the characters.
- Set `lang` on the page and on passages in another language.

## System settings

200 % zoom and 400 % reflow, larger system text, reduced motion, forced colors (`@media (forced-colors: active)`: borders and focus must survive without backgrounds and shadows), dark mode, cookies or storage blocked.

## First use

- Shortest way to the first real result; ask for data only when it is needed. Everything else is optional and can be skipped.
- Teach in place, at the moment of use, rather than in a tour. If a tour is needed: 3-7 steps, skippable, repeatable.
- Example data is marked as such and can be removed in one step.
- Remember what was dismissed, per user.
