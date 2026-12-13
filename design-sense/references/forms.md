# Forms and inputs

Read this for any form, input field, filter bar, settings page, date/time control, scheduling editor or multi-select. The goal is controls that make entering and editing information faster, not merely prettier: calm, compact, clearly grouped.

Forms are where interfaces lose people. Every extra field, unclear label or premature error costs completions; Baymard's checkout research finds the field count matters more than the number of steps, and that most checkouts could drop to about 8 fields from an average of 11.3.

## 1. Inspect before changing

- Read project instructions, design tokens, existing shared components, form state, validation, and relevant pages. Identify the actual user workflow, input types, and repeated patterns.
- Preserve the existing brand, light/dark themes, layout outside the requested scope, data contracts, permissions, validation, and behaviors. Do not introduce a new UI library if existing primitives can provide the solution.
- Reuse and improve shared components rather than scattering page-specific styles. Add only the variants needed by the task; an explicit local edit does not authorize an app-wide redesign.

## 2. Choose a control by intent

| Intent | Preferred pattern |
|---|---|
| Free text, email, password | Soft filled field with persistent label, optional meaningful leading icon, suitable input type and autocomplete |
| Currency, duration, units | Numeric field with integrated unit suffix; preserve locale and accepted precision |
| Small bounded integer | Minus / editable value / plus stepper, with bounds and disabled states |
| Start and end time | One visual time-range surface, separate editable start/end values, subtle arrow, calculated duration when useful |
| Date or date range | Single date picker or paired range surface with clear start/end and calendar access |
| 2–4 short mutually exclusive choices | Segmented control or compact labeled option buttons; avoid hiding important choices in a dropdown |
| Many choices | Accessible select/combobox; search when the list is long, with selected indicator and clear empty/no-result state |
| Small multi-select set | Toggle chips or compact multi-select buttons (e.g. weekdays) |
| Large multi-select set | Searchable list with checkboxes and removable selections |
| Immediately applied binary setting | Labeled switch, optionally with explanatory text |
| Form consent or deferred binary choice | Checkbox |
| Long notes | Auto-growing or appropriately sized textarea |
| Repeated optional records | Compact summaries, add action, reveal editor on demand; don't show dozens of empty fields |

Use native controls or proven accessible primitives beneath custom styling. Do not replace native selects, dates, or times with brittle simulated divs. Prefer platform-appropriate pickers on mobile where they improve usability. Preserve manual entry, accepted values and precision, and full keyboard access. For long options or narrow layouts, use a select instead of forcing segmented controls.

## 3. Compose fields around the task

- Keep labels visible above or alongside controls; never rely on placeholder text as the label.
- Group semantically related inputs in a shared surface with subtle dividers, not multiple competing boxes. Each individual input still needs its own accessible name and focus target.
- For schedules, show each weekday as a compact row, with the actual time blocks and availability status. Empty days stay compact: a short status chip such as “Not set” and an add action, with the meaning explained once at the top, not repeated on every row. Distinguish unspecified from explicitly unavailable.
- Use progressive disclosure for optional fields: an add button creates a row, existing rows support edit and remove, and users can add multiple time windows. Keep saved data visible; never hide required or invalid fields.
- Example: Monday | [clock 08:00 → 16:00 | 8 h] [Available] [remove]; Tuesday | No entry [+ Add]. On mobile, stack the controls inside the day row without clipping.
- Preserve overnight shifts, date boundaries, overlap checks, time zone rules, validation, and save semantics defined by the project. Derive durations from actual data, not visual examples.
- Keep primary actions where users expect them. Avoid decoration, cards inside cards, duplicate icons, crowded rows, and gratuitous confirmation steps.

## 4. Visual language

Use the project's semantic tokens first (see `visual-system.md` for building them). If you must invent field styling:

- Fields sit one step away from their parent surface: slightly darker than the card in light themes, slightly lighter in dark themes, with a quiet border where contrast is low. Never black fields on a near-black card.
- Field height: 40–44px by default, approximately 36–40px for deliberate dense desktop variants. Maintain generous touch areas (aim for 44px).
- Field radius: 8–10px; horizontal padding: 12px; icons: 16–18px. Text inside inputs, selects and textareas: at least 16px on touch devices (e.g. `font-size: max(1rem, 1em)`), because iOS Safari zooms the page when a smaller field gets focus; 14px is fine for labels and for desktop-only dense views. Avoid tiny text, default high-contrast white outlines, overly rounded pills for every field, and black-on-black inputs.
- Prefer soft filled surfaces with clear boundaries against the parent. Add a subtle outline if needed for contrast. Keep default borders quiet; show a distinct focus ring, not only a color change. Use roughly 150ms transitions and respect reduced motion.
- Use the existing accent for selection and focus. Keep one color for "selected/focused" and, if the brand needs it, a stronger one for the primary commit action, so the two never compete.
- Use semantic success, warning, error, and neutral indicators with readable text or icons; do not rely on color alone. Display units, values, placeholder, labels, and disabled states with distinct hierarchy.

## 5. Implement complete interaction states

- Cover empty, filled, hover, keyboard focus, active/selected, disabled, read-only, invalid, and loading states where applicable.
- Associate labels, descriptions, and error messages with controls; use aria-invalid when appropriate. Maintain meaningful focus order, visible focus, screen-reader announcements for dynamic changes, and keyboard navigation. Restore focus after closing popovers or deleting rows.
- Follow native semantics and accessibility patterns for comboboxes, radios, checkboxes, switches, and spinbuttons. Escape closes popovers, selection works by keyboard, and popovers must not clip behind dialogs or containers.
- Provide actionable inline error text without moving or hiding it; preserve values after validation failures. Do not trap focus or swallow submit/Enter behavior. Do not change immediate vs deferred saving without authorization.
- Make all controls work with keyboard, mouse, and touch. Use appropriate mobile keyboards; avoid hover-only actions. Support long labels, localized dates/times, narrow widths, zoom, and high contrast.

### Typing, autofill and validation

- Set `autocomplete` to the specific token (`email`, `current-password`, `new-password`, `one-time-code`, `street-address`, `postal-code`, `cc-number`). Use `inputmode` for the on-screen keyboard and `enterkeyhint` for the Enter key label.
- Do not use `type="number"` for codes, postal codes, phone or card numbers: it drops leading zeros and changes the value on scroll. Use `type="text"` with `inputmode="numeric"`.
- Keep one value in one field. Do not split codes or phone numbers into auto-advancing boxes, and never block paste or password managers.
- Accept common harmless variations where the data format permits them, such as spaces in a pasted numeric code. Normalize to the expected format at validation and preserve exact values for fields such as passwords.
- Show errors after the user has finished with a field or tried to submit, not while they are still typing for the first time. Prefer `:user-invalid` over `:invalid`, and keep `aria-invalid` in sync because CSS does not set it.
- Do not disable the submit button to enforce validation; let the user submit and point to what is wrong. Disabling it while a valid submission is in flight is fine.
- Auto-growing textareas: use `field-sizing: content` with `min-height` and `max-height`, and check browser support; where it is missing, keep a usable fixed height or the project's existing resize helper.
- When Enter submits, ignore it while an input method is composing (`event.isComposing`), otherwise users typing Japanese, Chinese or Korean submit half-written text.

### Long forms on phones

- Put the first field to fill in on the first screen. A week overview, progress chart or explanation above it pushes the actual task out of view; keep such summaries to one line or move them below.
- A sticky save bar is good for long forms: compact, solid background, showing what is unsaved or invalid, with page padding so it never covers the last field.

## 6. Verify the form

- Run the project's tests, type checks and build.
- Check populated and empty forms in both themes at desktop and 360px: layout, contrast, overflow, popovers, alignment. `scripts/audit.js` flags unlabeled fields, small input text and small targets.
- Exercise tab navigation, editing, validation, selection, add/remove rows, clearing values, and saving; verify data submitted to the existing backend remains compatible. Test overnight/date-range boundaries when relevant.
- Verify common components remain consistent and that existing functionality is not lost. Fix problems found within scope; report what could not be visually or functionally verified.
