# Option 2: Improve a design (redesign or polish)

Improve an existing interface. Paths are relative to the skill folder `design-sense/`.

If it is not clear, first ask in one line: **polish** (identity stays, only the craft improves) or **redesign** (new look, same content and function)?

1. **Read what exists:** brand, tokens, components, `DESIGN.md`, code conventions. Screenshot the current state (1440 px and 390 px) and look at all of them.
2. **Polish:** only steps 1, 5 and 6 of `modes/new.md` with `references/visual-system.md`, `references/critique.md`, and `references/forms.md` or `references/motion.md` if needed. Propose no new direction.
3. **Redesign:** read and follow all of `modes/new.md`, especially step 3 (two or three directions, the user chooses). Also `references/directions.md`, `references/visual-system.md`, `references/patterns.md`, `references/ai-tells.md`, `references/critique.md`.
4. For an app (native iOS or Android, React Native, Flutter, installable web app), also read `references/apps.md`; keep its platform conventions.
5. Name the before and after screenshots in the handover.

## Working inside an existing product

- **Refining keeps the identity.** Keep brand, tokens, components, copy and behavior outside the requested scope. A local request does not authorize a redesign.
- **Redesigning replaces the look, not the product.** Keep the content, functionality, data contracts and accessibility, and choose a new direction on purpose instead of polishing the old one halfway.
- Reuse and improve shared components rather than styling one page in isolation.
- For a control, take the first that works: the project's component, then the native HTML element, then an accessible headless primitive. Hand-build only when none fits, and then with full keyboard and focus behavior.
- Respect the stack: use the project's framework, CSS approach and icon set. Do not add a UI library for something a few lines of CSS can do.
- Never change data, validation, permissions or save behavior as a side effect of visual work.
