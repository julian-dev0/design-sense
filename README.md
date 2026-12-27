<p align="center">
  <img src="design-sense/assets/icon.svg" alt="design-sense icon" width="96" height="96">
</p>

<h1 align="center">design-sense</h1>

An [Agent Skill](https://agentskills.io) that makes your AI coding agent work like a **senior UI/UX and web designer**: it builds websites, apps and dashboards that look made for their subject, then opens every page, menu, dialog and state in a real browser, fixes what it finds and shows the proof before calling it done.

Works with Claude Code, Codex, Gemini CLI and any agent that reads `SKILL.md` skills. Formerly `design-better-inputs`; the form guidance is still included.

![Four sections of a shop for old bean varieties built with design-sense: poured beans on light blue, a type case on pink, a sowing calendar with pods on yellow, climbing vines on dark brown](docs/example.png)

A shop for 18 old bean varieties, built with mode 4 and no photos: every bean, pod and vine is drawn in code from the variety's data. Three sketches were compared, then the page was walked, looked at and corrected over several rounds. Shop, prices and address are invented.

## Install

```bash
npx skills add julian-dev0/design-sense
```

Or copy the folder by hand:

```bash
git clone https://github.com/julian-dev0/design-sense.git
cp -r design-sense/design-sense ~/.claude/skills/    # Claude Code
cp -r design-sense/design-sense ~/.codex/skills/     # Codex
cp -r design-sense/design-sense ~/.gemini/skills/    # Gemini CLI
```

Start a new session afterwards. If you had `design-better-inputs` installed, remove it; this skill replaces it.

## Pick a mode

The skill first asks what you want, then loads only that mode's files. It asks in your language and skips the question when your request already makes it clear.

| # | Mode | What you get |
|---|---|---|
| 1 | New design | Directions to choose from, a design system, the build and a review loop |
| 2 | Improve a design | Redesign (new look) or polish (identity stays) |
| 3 | Unslop | The AI look removed, features and content kept |
| 4 | Company or landing page | A new design built to sell, with parts from the bundled Taste Skill |
| 5 | Image first | Design images first, then code (needs an image generator) |
| 6 | Review / audit | Every page, menu, dialog and state walked; findings by severity and a score; nothing changed |
| 7 | Single topics | Forms, motion, copy, apps, type, layout, color, bolder or quieter, edge cases, responsive, performance |
| 8 | Design system | A brand reference, a `DESIGN.md` for your project, or cleaning up tokens and components |

## The problem

Ask an AI agent for a website and you get something that works but looks like every other generated page: the same centered hero, three icon cards, a purple gradient, or lately a cream background with a fancy serif and one green accent. Underneath, small things are broken: grey text that fails contrast, inputs without labels, a layout that scrolls sideways on phones.

Models converge on the same safe defaults. Good designers don't: they start from the subject, make deliberate choices, and look critically at what they built.

## What a new design goes through

1. **Understands the job** before designing: who uses it, on what device, the one job of the screen, real content instead of lorem ipsum.
2. **Names the surface** (selling, working, reading, buying, showing) and spends boldness only where it pays off.
3. **Writes three ideas** taken from the subject, each a different world with its own ground, type and color. Thirteen starting points, from quiet Swiss precision to dense professional, serve as the thing to beat, not as recipes. It names the current AI house style and steers away from it unless the subject calls for it.
4. **Shows all three as rendered sketches in one picture** and lets you choose there, with a recommendation (it chooses itself when you said "just build" or nobody is there to answer). Descriptions all sound good; pictures don't.
5. **Builds a system first**: type scale, OKLCH color roles with light and dark themes, spacing scale, radii, shadows, motion tokens.
6. **Builds complete**: every state (empty, loading, error, success, long content), accessible forms, purposeful motion, specific copy.
7. **Avoids the AI look**: a reference of what gives generated design away (layout grammar, palettes, type, icons, motion, copy phrases) with what to do instead, plus a self-test.
8. **Walks, looks, judges, fixes, proves**: a binding loop, see below. Then it redesigns the weakest section once more.
9. **Remembers the design**: offers to save brief and tokens to a `DESIGN.md`, so the next session continues the same look.

The guidance is grounded in research on what people respond to: snap judgments in 50 ms, why simple and familiar layouts win first impressions, how people scan, why real photos beat stock, how speed and accessibility affect results. Sources are listed in `references/evidence.md`.

## The loop: no "done" without proof

Every design job ends in the same loop (`references/workflow.md`):

1. **Inventory** of all pages, submenus, dialogs, pop-ups and states, from the source and the running page.
2. **Walk**: `scripts/walk.mjs` opens them in a real browser at phone and desktop width, fills in the forms up to the state after sending, photographs each state and measures it.
3. **Close the gaps** by hand: empty, loading, error, long content, roles, gestures.
4. **Look** at every state and judge it as the intended visitor; 13 areas get a score from 1 to 5.
5. **Fix** by severity, at the cause.
6. **Prove** by walking again against the first run: fixed, still open, new.

It stops when everything on the list was seen, no serious finding is open and no area scores below 4. If that is not reached after three rounds, it says what is still open. Small changes get a small version of the loop.

## What's inside

```
design-sense/
  SKILL.md                    mode menu, quality floor, generic tells
  modes/                      one short file per mode: what to do and what to read
  references/
    evidence.md               research on what appeals to people, with sources
    directions.md             ideas from the subject; 13 starting points to beat
    composition.md            one idea for the whole page, first-view forms, rhythm, drawing in code, comparing sketches
    visual-system.md          type, color, spacing, layout, depth, icons, imagery, tokens
    apps.md                   app design: navigation, iOS and Android rules, permissions, store assets, sources
    patterns.md               landing pages, dashboards, docs, shops, mobile, components, states
    forms.md                  inputs, date/time, scheduling editors, validation
    motion.md                 timing, easing, choreography, reduced motion
    copy.md                   headlines, buttons, errors, empty states
    ai-tells.md               what makes design look AI-generated, what to do instead
    workflow.md               the binding loop: inventory, walk, look, fix, prove, when to stop
    critique.md               judging like a person: first impression, worst-case data, score, severity
    moves.md                  bolder, quieter, simpler, more color, more character; variants to compare
    harden.md                 states, errors, languages, edge cases, first use
    responsive.md             phone to wide screen, touch and mouse, print and email
    performance.md            loading, response and frame rate
    design-md/                134 reference DESIGN.md files from VoltAgent/awesome-design-md (MIT)
    taste-skill/              Taste Skill by Leonxlnx: guide, references, scripts, assets (MIT, ~40 MB)
    image-to-code/            image-first web design guide by Leonxlnx (MIT)
    web-design-guidelines/    UI review guide by Vercel (MIT)
    unslop/                   de-slop redesign passes, RTL and CJK rules by Damir Sokolovsky (CC BY 4.0)
  scripts/
    walk.mjs                  finds, opens, photographs and measures every page, menu, dialog and state (Playwright)
    audit.js                  measures a rendered page: overflow, contrast, labels, targets, focus, zoom, stock phrases...
    contrast.mjs              contrast checker for hex, rgb and oklch colors (Node, no dependencies)
  NOTICE.md, licenses/        third-party credits and license texts
  agents/openai.yaml          display metadata for OpenAI-based agents
  assets/icon.svg
```

The agent reads only the files of the chosen mode, so simple requests stay cheap.

## Usage

The skill triggers on its own for UI work. Examples:

- "Build a landing page for my climbing gym."
- "Redesign this dashboard, it looks cluttered."
- "Make the signup form better on mobile."
- "Review the UI of this page and fix what a designer would fix."
- "Build docs for our CLI tool."

For the review loop, the agent needs a way to render pages: a browser tool, Playwright, or your dev server. Without one it still follows the checklists but tells you what it could not verify visually.

### The walker

```bash
node design-sense/scripts/walk.mjs http://localhost:3000 --out /tmp/walk
node design-sense/scripts/walk.mjs http://localhost:3000 --out /tmp/walk2 --baseline /tmp/walk
```

It needs Node and [Playwright](https://playwright.dev). It follows the links of your site and, on every page at 390 and 1440 px, opens menus, nested submenus, dialogs, tabs and popovers, submits forms empty and filled in, step by step, and checks keyboard focus, Escape, dark mode and overflow from 320 to 1920 px. You get contact sheets, a table of everything it saw (and what it could not reach), and a list of findings. `--help` lists the options.

It is careful by default: only local addresses, HTTP requests that write data are blocked, and buttons named like "Delete", "Pay" or "Send" are listed instead of clicked. WebSocket traffic is not blocked, so use test data.

### The audit script

Run `scripts/audit.js` in any page (paste into the browser console, or `page.evaluate` in Playwright). It reads the page, sends nothing, and reports problems like:

```
error   contrast     Text contrast 2.99:1, needs 4.5:1 (11px)        label "FROM"
error   label        Field has only a placeholder, no label           input "Email"
warning input-size   Field text is 13px; under 16px makes iOS zoom   input "Email"
warning target       Target is 40x23px; minimum 24x24, aim for 44x44  a "Install"
warning headings     Heading level jumps from h2 to h4                h4 "Global options"
```

### The contrast checker

```bash
node design-sense/scripts/contrast.mjs "#5b6168" "#fafaf9" "oklch(0.72 0.14 250)" "oklch(0.2 0.01 250)"
```

## Inspired by

Version 2.1 takes ideas, rewritten in this skill's own words, from other good design skills. They are worth a look:

- [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) by Anthropic: newer generic tells, checking the plan before building.
- [Emil Kowalski's skills](https://github.com/emilkowalski/skills): motion details, breaking UI with worst-case data.
- [interface-design](https://github.com/Dammyjay93/interface-design): saving the design for later sessions, tests for default choices.
- [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) by Vercel: browser details that get missed.
- [taste-skill](https://github.com/Leonxlnx/taste-skill): checking copy by script.

Version 2.2 adds a micro-interaction menu and a few CSS rules, rewritten from two TikToks by @charles.unemployed (the transitions video credits Jakub Antalik). Version 2.3 adds polish rules from a third one.

Version 2.4 draws on five clips.

- Paywall design by [@charles.unemployed](https://www.tiktok.com/@charles.unemployed/video/7717035465089518869) and [@timbuildingapps](https://www.tiktok.com/@timbuildingapps/video/7709217454983073057).
- [Brand palette examples by @paulxwieg](https://www.tiktok.com/@paulxwieg/video/7718408390480809249).
- Animation [techniques](https://www.tiktok.com/@charles.unemployed/video/7709207277240159494) and [UX principles](https://www.tiktok.com/@charles.unemployed/video/7707328302939163956) from @charles.unemployed.

Version 2.5 bundles the reference design systems from [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) by VoltAgent (MIT, license included in `references/design-md/`).

Version 2.6 bundles [taste-skill](https://github.com/Leonxlnx/taste-skill) and [image-to-code](https://github.com/Leonxlnx/imagegen-skills) by Leonxlnx and [web-design-guidelines](https://github.com/vercel-labs/agent-skills) by Vercel; each folder has its license and source commit. This makes the skill about 45 MB. The Taste Skill scripts start a headless browser and may download fonts, photos and map data (Google Fonts, Wikimedia, Overpass). Photo and icon credits are in the `credits.json` files; brand logos remain trademarks of their owners.

Version 2.7 adds [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), licensed CC BY 4.0, not MIT; see `references/unslop/`.

Version 3.0 turns the skill into a router: a short `SKILL.md` asks for one of eight modes and loads only its files.

Version 3.1 adds an app design reference with platform rules, store asset sizes and linked sources.

Version 4.0 merges the design guidance of [impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus (Apache 2.0): its review rubric, design moves, hardening, responsive, motion and performance advice, rewritten and reconciled with this skill's rules. Its program (live browser mode, hooks, detector) is not included; if you want those, install impeccable. New in this version and written for it: the binding loop, `walk.mjs` and the extended `audit.js`. Details in [NOTICE.md](design-sense/NOTICE.md).

## Limits

- A skill improves judgment and process; it does not replace a human designer for brand strategy, user research or real photography.
- Automated checks catch only part of accessibility and nothing about taste; that is why the loop makes the agent look at every state. It helps, but test important products with real users and assistive technology.
- Font and palette suggestions are starting points. Your brand always wins.

## Contributing

Issues and pull requests are welcome, especially new directions, better patterns and corrections to the research notes.

## License

[MIT](LICENSE), except for the parts listed in [NOTICE.md](design-sense/NOTICE.md): guidance adapted from impeccable (Apache 2.0) and the bundled `unslop` folder (CC BY 4.0).
