<p align="center">
  <img src="design-better-inputs/assets/icon.svg" alt="design-better-inputs icon" width="96" height="96">
</p>

<h1 align="center">design-better-inputs</h1>

An [Agent Skill](https://agentskills.io) that teaches your AI coding agent to build **better form inputs**: compact, accessible, purpose-designed controls instead of the generic browser defaults or the dense "admin panel" look.

Works with Claude Code, Codex, Gemini CLI and any agent that reads `SKILL.md` skills.

## The problem

Ask an AI agent for "a form" and you usually get a column of identical white boxes: a plain `<input type="time">` for a shift, a dropdown for a yes/no choice, twelve empty fields for optional data. It works, but it is slow to use and looks unfinished.

This skill gives the agent a clear method and a set of opinions for forms that are faster to fill in and pleasant to look at.

## What the skill does

When you build, review or redesign anything with input fields, the agent will:

1. **Inspect first.** Read your design tokens, shared components, validation and form state. It keeps your brand, themes and data contracts, and avoids adding a new UI library when your existing primitives are enough.
2. **Pick the control by intent**, not by habit:

   | Intent | Pattern |
   |---|---|
   | Free text, email, password | Soft filled field, persistent label, optional icon, correct `type` and `autocomplete` |
   | Currency, duration, units | Numeric field with built-in unit suffix |
   | Small bounded integer | Minus / value / plus stepper |
   | Start and end time | One time-range surface with arrow and calculated duration |
   | Date or date range | Date picker or paired range with calendar access |
   | 2-4 exclusive choices | Segmented control instead of a dropdown |
   | Many choices | Accessible select / combobox with search |
   | Small multi-select (weekdays) | Toggle chips |
   | Large multi-select | Searchable checklist with removable selections |
   | Instantly applied setting | Labeled switch |
   | Long notes | Auto-growing textarea |
   | Repeated optional records | Compact summaries, "add" button, editor on demand |

3. **Compose around the task.** Group related inputs in one surface, keep labels visible, use progressive disclosure for optional fields. For schedules: one compact row per weekday, empty days say "No availability specified" with a plus action, and "unspecified" is kept distinct from "unavailable".
4. **Apply a calm visual language.** Soft filled surfaces, 40-44 px fields, 8-10 px radius, visible focus ring, about 150 ms transitions, reduced-motion respected. Your own tokens win; the built-in defaults only apply if the project has none.
5. **Cover every state.** Empty, filled, hover, focus, selected, disabled, read-only, invalid, loading. Labels and errors are wired up for screen readers, everything works with keyboard, mouse and touch.
   It also gets the details right that make forms annoying when they are wrong: no zoom-on-focus on iPhones, the correct mobile keyboard and autofill, paste never blocked, errors only after the user is done typing.
6. **Verify.** Run your tests, type checks and build; when a browser is available, check light and dark themes at desktop and 360 px, tab through the form, and test validation and edge cases such as overnight shifts.

It only changes what you asked for. An explicit local edit does not turn into an app-wide redesign.

## Install

The skill lives in the [`design-better-inputs/`](design-better-inputs) folder. Copy that folder into your agent's skills directory.

**Claude Code**

```bash
git clone https://github.com/julian-dev0/design-better-inputs.git
cp -r design-better-inputs/design-better-inputs ~/.claude/skills/
```

Use `.claude/skills/` inside a repo to share it with your team instead of installing it globally.

**Codex / Gemini CLI / other agents**

```bash
cp -r design-better-inputs/design-better-inputs ~/.codex/skills/    # Codex
cp -r design-better-inputs/design-better-inputs ~/.gemini/skills/   # Gemini CLI
cp -r design-better-inputs/design-better-inputs ~/.agents/skills/   # shared agents directory
```

On Windows PowerShell, use `Copy-Item -Recurse` and `$HOME\.claude\skills\` (and so on).

**Using the `skills` CLI**

```bash
npx skills add julian-dev0/design-better-inputs
```

Restart your agent or start a new session so the skill gets loaded.

## Usage

The skill triggers on its own when your task involves forms, text fields, date/time controls, dropdowns, filters, settings or multi-selects. You can also name it explicitly:

- "Use design-better-inputs to redesign the signup form."
- "Build an availability editor for weekdays with multiple time windows, using design-better-inputs."
- "Review the settings page inputs with design-better-inputs and fix what is inconsistent."
- "Replace the native time inputs in the shift dialog with a proper time-range control."

## Repository layout

```
design-better-inputs/
  SKILL.md          the skill itself (instructions and frontmatter)
  agents/openai.yaml  display metadata for OpenAI-based agents
  assets/icon.svg   icon
```

## Notes

- The skill is plain Markdown: no scripts, no hooks, no network access. Read `SKILL.md` before you install it, it is short.
- The default colors mentioned in the skill (dark surfaces, royal blue for focus, orange for primary actions) are only a fallback for projects without tokens. Edit `SKILL.md` to match your own palette.
- It is framework-agnostic. The agent follows whatever stack and component library your project already uses.

## Contributing

Issues and pull requests are welcome, especially new control patterns, accessibility improvements and corrections.

## License

[MIT](LICENSE)
