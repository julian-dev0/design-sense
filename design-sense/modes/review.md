# Option 6: Review / audit

Judge everything, change nothing. Files, data and settings of the project stay untouched; evidence goes to a temporary folder.

**Load:** `references/workflow.md`, `references/critique.md`, `references/ai-tells.md`. When code is available also `references/web-design-guidelines/references/command.md` (the rules; skip its output format). For an app, `references/apps.md`. Only if the product needs it: `references/forms.md`, `references/harden.md`, `references/responsive.md`, `references/performance.md`.

1. **Scope.** "Audit", "check everything" or no limit named means **full**. A named page or flow means **focused**.
2. **Inventory, walk, close the gaps, look:** `workflow.md` steps 1 to 4. Do the two most important tasks of the product yourself, start to end.
3. **Read the code** for what a screenshot cannot show: semantics, focus handling, hard-coded values next to tokens, duplicated components, missing states.
4. **Judge** with `critique.md`: scores, blockers, AI-look test. Write your own judgment down before you read the walker's findings, so the list does not decide what you see.
5. **Verify every finding** before it goes in the report: look at the screenshot or the code line. Merge findings with one cause. Drop what you cannot show. Then go through the ledger once more: every `error` id is in your report, merged into another finding, or refuted with a reason; none disappears silently.
6. **Report** in the format at the end of `critique.md`, in the chat first. Offer the fixes in order of effect; do not start them unasked.

An honest review of an average product scores 2 to 4 in most areas. If everything lands at 4 or 5, look again.
