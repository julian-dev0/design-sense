# Workflow: walk, look, judge, fix, prove

<!-- Adapted in part from impeccable (Apache-2.0, Copyright 2025 Paul Bakaus) and changed. See NOTICE.md. -->

The binding check for every option that builds, changes or reviews an interface. Problems hide in the second submenu, the nested dialog and the empty state, not on the home page. So: list every state, open it, look at it, and prove the result with a second run.

## Pick the scope first

| Scope | When | What runs |
|---|---|---|
| **Full** | Audit, redesign, new site or app, "check everything", before a release | Every route and state, all steps |
| **Focused** | One page, dialog, component or flow | `--no-crawl --routes /that/page`, all steps for its states; plus one other page that uses a shared part you changed |
| **Spot** | One value, one word, one small fix | Render the changed state at 390 and 1440, look, done |

Say which scope you chose. Never call a focused or spot check an audit of the product.

## 1. Inventory

Read the router, navigation, and every place that opens a layer (search the code for dialog, modal, sheet, drawer, popover, menu, tooltip, toast, tab, accordion). Write down routes, layers, forms, roles and themes. This list is what "all" means; the walk below is checked against it, not the other way round.

## 2. Walk

```bash
node <skill>/scripts/walk.mjs http://localhost:3000 --out <dir>/1
```

Use this script instead of writing your own; write a small one only for what it lists as not walked. It follows links (views like `#/orders` count as pages), and on every page at 390 and 1440 px opens each menu, submenu, dialog, dialog in a dialog, tab and accordion, submits forms empty and then filled with plausible data, step by step up to the result, opens what is new after that, walks through with Tab, tests Escape and focus return, switches to dark, checks 320, 768 and 1920 px for overflow, and runs `audit.js` in every state. Output: `ledger.md` (coverage and findings), `sheet-*.png` (contact sheets), single screenshots, `report.json`. Exit code 1 means errors are open.

- **Check one fix quickly:** `--no-crawl --routes "/orders" --widths 390` walks only that page; the last run before handover is always the full one.
- **Folder:** use a temporary folder or a git-ignored one. A review leaves no files in the project.
- **Programs that start empty:** a button that loads sample data is found, and every page is walked again filled. No such button? Fill it once and use `--storage`, otherwise you only judge empty states.
- **Playwright missing or not found?** Install it outside the project, `npm i --prefix <tmp> playwright && npx --prefix <tmp> playwright install chromium`, then pass `--playwright <tmp>`. Tell the user before downloading.
- **Signed-in pages, or a state made elsewhere** (a full cart): `npx playwright open --save-storage=<tmp>/state.json <url>`, then `--storage <tmp>/state.json`. Never commit that file.
- **Safe by default:** local hosts only, HTTP writes blocked, buttons named like delete, pay or send skipped and listed; a filled form is sent only while writes are blocked. Lift a limit (`--allow-writes`, `--click-all`, `--allow-remote`) only with throwaway data and the user's agreement. Navigation by GET and WebSocket messages are not blocked.
- **No browser at all, or a native app:** go through the inventory by hand with simulator, device or preview tool, and write the same table: route, width, state, how reached, screenshot, seen.

## 3. Close the gaps

Rows marked `NOT WALKED` (the row says why; one short Playwright script can open them all), dropped states, and everything in your inventory that is missing from the ledger get opened by hand. A script cannot know these, so produce them on purpose:

- **Data:** empty, one item, very many, worst-case text (`critique.md`, section 3).
- **Day:** anything with a season, deadline or opening hours is walked on a day inside and a day outside it (`--now 2027-06-15`). Out of season a visitor still gets an answer: the next date that can be booked, or when booking opens.
- **Condition:** loading, slow, offline, server error, no permission, expired session, partial failure.
- **Role:** each role that sees something different.
- **After an action:** success message, undo, validation error per field, unsaved changes.
- **Gesture:** drag, swipe, long press, right click, on-screen keyboard open.

Use the app's own fixtures, a mocked response or a dev-only switch, and remove what you added. What you could not reach is listed as open, never as passed.

## 4. Look

Open **every contact sheet** (long pages are cut into tiles), phone sheets first when time is short, and every single screenshot where something looks off, plus the base view of each page at full size. Whoever looks fills in the `Seen` column, a subagent too. An empty cell means nobody looked. The script finds what can be measured; it cannot see a weak hierarchy, a vague question in a dialog, or a page without character. Expect to find problems it did not report.

Then judge with `critique.md`: first impression, people, worst-case data, score, blockers.

**Animation** needs frames, not one still: capture before, first frame, middle, end and settled, once with reduced motion. See `motion.md`.

## 5. Fix, most important first

1. **P0** a task cannot be completed, data is lost, content is unreachable.
2. **P1** missing states, keyboard or contrast failures, broken layout at a supported width.
3. **P2** hierarchy, flow, wording, inconsistency with the system.
4. **P3** polish.

Fix the cause in the shared component or token, not the symptom on one page: the same finding in many states is usually one cause. Batch fixes, then render. For a review, stop here and report instead (`modes/review.md`).

## 6. Prove it

```bash
node <skill>/scripts/walk.mjs http://localhost:3000 --out <dir>/2 --baseline <dir>/1
```

Read fixed, still open and **new**. New findings are regressions; fix them first. Look at the sheets again. A finding that does not apply goes into a file for `--accept`, one line each, with a reason a colleague would accept. `target` and `tell-*` warnings may be accepted for a reason; contrast, keyboard, label and overflow errors get fixed.

Large interface and a subagent available? Let one fresh agent, without your reasoning, look at the sheets and do the two main tasks. Check its findings yourself.

## 7. Stop when

- the inventory is covered, or the uncovered part is named,
- no error is open, and every warning is fixed or accepted with a reason,
- no P0 or P1 is open and every area in `critique.md` scores 4 or more,
- the last change has been rendered and looked at.

Most work gets there in two rounds. The limit is three: then, or as soon as a round fixes nothing, hand over with the open points and the reason. More rounds then only move taste around. Never raise a score because effort was spent.

## Report

Coverage (routes, states, widths, themes, roles), findings before and after, scores, accepted findings with reasons, and what was not checked. Start with the first two lines the last walk printed. Numbers come from `ledger.md`, not from memory.
