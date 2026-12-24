<p align="center">
  <img src="design-sense/assets/icon.svg" alt="design-sense icon" width="96" height="96">
</p>

<h1 align="center">design-sense</h1>

An [Agent Skill](https://agentskills.io) that makes your AI coding agent work like a **senior UI/UX and web designer**: it builds websites, apps and dashboards that look made for their subject, and it reviews its own work the way a real visitor would before calling it done.

Works with Claude Code, Codex, Gemini CLI and any agent that reads `SKILL.md` skills. Formerly `design-better-inputs`; the form guidance is still included.

![A bouldering gym landing page built with design-sense: workshop yellow, a large condensed headline and a photo of a climber](docs/example.png)

Built with mode 4 from one prompt, one run; prices and address are invented. Photo: [Holds along an indoor boulder problem](https://commons.wikimedia.org/wiki/File:Holds_along_an_indoor_boulder_problem.jpg) by Bobjgalindo, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), cropped.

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
| 6 | Review / audit | Findings by severity, nothing changed |
| 7 | Single topics | Forms, motion, copy or app design |
| 8 | Design system | A brand reference or a `DESIGN.md` for your project |

## The problem

Ask an AI agent for a website and you get something that works but looks like every other generated page: the same centered hero, three icon cards, a purple gradient, or lately a cream background with a fancy serif and one green accent. Underneath, small things are broken: grey text that fails contrast, inputs without labels, a layout that scrolls sideways on phones.

Models converge on the same safe defaults. Good designers don't: they start from the subject, make deliberate choices, and look critically at what they built.

## What a new design goes through

1. **Understands the job** before designing: who uses it, on what device, the one job of the screen, real content instead of lorem ipsum.
2. **Names the surface** (selling, working, reading, buying, showing) and spends boldness only where it pays off.
3. **Proposes two or three directions** in a few lines each and lets you choose before building (it skips the question when you said "just build" or nobody is there to answer). Directions come from the subject, not from habit: 13 starting points, from quiet Swiss precision to bold poster, warm craft to dense professional, plus dials for density, temperature, contrast and formality. It names the current AI house style and steers away from it unless the subject calls for it.
4. **Builds a system first**: type scale, OKLCH color roles with light and dark themes, spacing scale, radii, shadows, motion tokens.
5. **Builds complete**: every state (empty, loading, error, success, long content), accessible forms, purposeful motion, specific copy.
6. **Avoids the AI look**: a reference of what gives generated design away (layout grammar, palettes, type, icons, motion, copy phrases) with what to do instead, plus a self-test.
7. **Looks at its own work like a person**: renders screenshots on desktop and phone, answers first-impression questions as the intended visitor, walks through tasks as different people, breaks the layout with worst-case data (long names, zero items, "1 members"), runs a measurement script, and scores 12 areas. It does not call a page done while any area scores below 4 of 5; after about three rounds it says what is still open.
8. **Remembers the design**: offers to save brief and tokens to a `DESIGN.md`, so the next session continues the same look.

The guidance is grounded in research on what people respond to: snap judgments in 50 ms, why simple and familiar layouts win first impressions, how people scan, why real photos beat stock, how speed and accessibility affect results. Sources are listed in `references/evidence.md`.

## What's inside

```
design-sense/
  SKILL.md                    mode menu, quality floor, generic tells
  modes/                      one short file per mode: what to do and what to read
  references/
    evidence.md               research on what appeals to people, with sources
    directions.md             deriving a visual direction; 13 starting points
    visual-system.md          type, color, spacing, layout, depth, icons, imagery, tokens
    apps.md                   app design: navigation, iOS and Android rules, permissions, store assets, sources
    patterns.md               landing pages, dashboards, docs, shops, mobile, components, states
    forms.md                  inputs, date/time, scheduling editors, validation
    motion.md                 timing, easing, choreography, reduced motion
    copy.md                   headlines, buttons, errors, empty states
    ai-tells.md               what makes design look AI-generated, what to do instead
    critique.md               the human-eye review loop and scoring rubric
    design-md/                134 reference DESIGN.md files from VoltAgent/awesome-design-md (MIT)
    taste-skill/              Taste Skill by Leonxlnx: guide, references, scripts, assets (MIT, ~40 MB)
    image-to-code/            image-first web design guide by Leonxlnx (MIT)
    web-design-guidelines/    UI review guide by Vercel (MIT)
    unslop/                   de-slop redesign passes, RTL and CJK rules by Damir Sokolovsky (CC BY 4.0)
  scripts/
    audit.js                  measures a rendered page: overflow, contrast, labels, targets, focus, zoom, stock phrases...
    contrast.mjs              contrast checker for hex, rgb and oklch colors (Node, no dependencies)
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

## Limits

- A skill improves judgment and process; it does not replace a human designer for brand strategy, user research or real photography.
- Automated checks catch only part of accessibility. The review loop helps, but test important products with real users and assistive technology.
- Font and palette suggestions are starting points. Your brand always wins.

## Contributing

Issues and pull requests are welcome, especially new directions, better patterns and corrections to the research notes.

## License

[MIT](LICENSE)
