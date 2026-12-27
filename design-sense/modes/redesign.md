# Option 2: Improve a design (redesign or polish)

Improve an existing interface. Paths are relative to the skill folder `design-sense/`.

If it is not clear, first ask in one line: **polish** (identity stays, only the craft improves) or **redesign** (new look, same content and function)?

1. **Read what exists:** brand, tokens, components, `DESIGN.md`, code conventions. Read `references/workflow.md`, then run the baseline before the first edit and open its contact sheets: `node <skill>/scripts/walk.mjs <local url> --out <temp dir>/1`.
2. **Polish:** load `references/workflow.md` and `references/critique.md`; from `references/visual-system.md`, `references/patterns.md`, `references/forms.md`, `references/copy.md` and `references/motion.md` only what the findings call for. Do not load `modes/new.md` and propose no new direction. Work through the findings and your own list from the contact sheets, P0 first, then hierarchy, spacing, type, states. Look at the phone sheets as closely as the desktop ones. If the concept itself is the problem, say so and suggest a redesign instead of hiding one in the polish. For every inconsistency ask what it is: a missing token, a one-off copy of a component, a different idea of the same thing, or a local mistake; fix it on that level.
3. **Redesign:** read and follow all of `modes/new.md`, especially steps 3 and 4 (three ideas, three rendered sketches, the user chooses; put the old first view beside them as a fourth). Also `references/directions.md`, `references/composition.md`, `references/visual-system.md`, `references/patterns.md`, `references/ai-tells.md`, `references/workflow.md`, `references/critique.md`. The old look is evidence of what to leave behind, not a starting point.
4. For an app (native iOS or Android, React Native, Flutter, installable web app), also read `references/apps.md`; keep its platform conventions.
5. Prove it: run the walk again with `--out <temp dir>/2 --baseline <temp dir>/1` after the last edit, look at its sheets, and quote its first two lines in the handover. Every function, route and state of the first run still exists. Name the before and after screenshots in the handover.

## Working inside an existing product

- **Refining keeps the identity.** Keep brand, tokens, components, copy and behavior outside the requested scope. A local request does not authorize a redesign.
- **Redesigning replaces the look, not the product.** Keep the content, functionality, data contracts and accessibility, and choose a new direction on purpose instead of polishing the old one halfway.
- Reuse and improve shared components rather than styling one page in isolation.
- For a control, take the first that works: the project's component, then the native HTML element, then an accessible headless primitive. Hand-build only when none fits, and then with full keyboard and focus behavior.
- Respect the stack: use the project's framework, CSS approach and icon set. Do not add a UI library for something a few lines of CSS can do.
- Never change data, validation rules, permissions or save behavior as a side effect of visual work.

**Part of polish, even though it touches words or script:**

- Vague labels, dialog questions and errors. "Are you sure? OK / Cancel" becomes "Cancel the Monday 08:00 firing? Keep firing / Cancel firing". Facts, prices and claims stay as they are.
- How an error is shown: at the field, tied to it, focus on the first one. Which input is valid stays as it is.
- Browser `alert()` and `confirm()` become a designed dialog that does the same thing.
- Keyboard, focus and Escape in every overlay; anything reachable only by hover.
- A dead control: wire it when the behavior is obvious and local (open, close, copy, filter, print). When it needs a server or a product decision, report it; never fake a success message.
