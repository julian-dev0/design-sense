<!-- Adapted in part from impeccable (Apache-2.0, Copyright 2025 Paul Bakaus) and changed. See NOTICE.md. -->
# Patterns

How to build common pages, sections and components well, with alternatives to the defaults. Pick what serves the content; none of these sections is mandatory.

## Landing and marketing pages

A landing page answers, in order: What is this? Is it for me? Why believe it? What do I do next? Structure the page around those questions, not around a fixed list of sections.

### Navigation

- Logo left, 3-6 links, one primary action right. Sticky only if the page is long, and then compact.
- On mobile: a menu button that opens a full panel or sheet; keep the primary action visible.
- Link labels say where they go ("Pricing", "Docs"), not marketing slogans.

### Hero

The first screen must say what the thing is and who it is for, in plain words, with one primary action that is visible without scrolling at 1440 x 900 and 390 x 844. Choose the hero type from the subject:

| Hero type | Use when |
|---|---|
| **Product in action**: real screenshot, video or live demo | Software and apps; showing beats telling |
| **Statement**: big typography, little else | A strong, simple idea or a brand with a voice |
| **Immersive image or video** | Places, food, fashion, travel, events |
| **Interactive**: try it right there (calculator, editor, search) | When the first use is the best argument |
| **The object**: product photo, 3D only if it adds information | Physical products |
| **Proof-led**: result, number or quote as headline | When credibility is the main barrier |

- Headline: what it does for whom, concrete. "Rosters your team can trust, built in minutes" beats "The future of scheduling".
- Subline: one or two sentences of specifics.
- Actions: one primary button, optionally one quiet secondary link (demo, pricing). Not three equal buttons.
- Keep the actions next to the message they belong to (directly under the subline, same alignment). Buttons floating at the far edge of a wide screen get missed.
- Let the next section peek into the first screen, so the page invites scrolling; avoid a large empty band below the hero.
- Avoid the default package: centered headline, gradient word, two buttons, a floating screenshot with glow, logo strip. Use it only if it truly is the best fit.

### Proof

- Real customer logos only with permission; a few recognizable ones beat a wall of 30.
- Testimonials with full name, role, company and photo, and a specific statement ("cut our planning from 6 hours to 40 minutes"). Generic praise is ignored.
- Numbers must be true and specific: "2,184 teams" is more believable than "2,000+".
- Case studies, ratings from review platforms, press mentions, certifications, as relevant to the audience.

### Explaining features

Alternatives to the three-icon-card row:

- **Alternating rows:** text on one side, real screenshot or image on the other; good for 3-5 major features.
- **Tabs or a stepper** with one large visual that changes; good when features belong to one workflow.
- **A single annotated screenshot** with callouts.
- **Bento grid** only when tile sizes reflect importance, and every tile shows something real.
- **Before/after or comparison table** when the main argument is "better than the old way".
- **A list of benefits** with short bold leads, when visuals add nothing.

Lead with the outcome, then the feature: "Swap shifts without calling the manager", not "Shift swap module".

### Pricing

- Two to four plans, with the recommended one highlighted (Von Restorff) by a border or label, not by making the others hard to read.
- Price, billing period, what is included, and the main limit visible without clicks. Monthly/yearly toggle shows the saving honestly.
- A comparison table below for details; an FAQ about billing, cancellation and trials.
- Same button wording per plan type ("Start free trial", "Contact sales").

#### In-app subscriptions

- Offer an optional upgrade at a point where its benefit makes sense, such as after the first useful result. Keep the dismissal easy to find and preserve the free path.
- Beside the main action, show what is due today, the amount charged per billing period and whether the plan renews. Give the billed total more weight than any weekly or monthly equivalent. Keep plan selection and the selected term clear.
- A short trial timeline can show when access starts, when cancellation avoids the first charge, and when and how much the user will pay. Use the actual localized amounts and dates. Mention a reminder only if the product sends it, and give users a clear way to manage or cancel the subscription.
- On a long paywall, consider a compact sticky action with its billing summary. Check that the bar leaves the last item and keyboard focus fully visible. Use relevant, verified reviews near the decision if they address a real objection.
- If the product already runs experiments, compare one meaningful change at a time and check trial cancellations and refunds alongside sign-ups.

For app-store purchases, consult [Apple's subscription guidance](https://developer.apple.com/app-store/subscriptions/) and [Google Play's subscription policy](https://support.google.com/googleplay/android-developer/answer/9900533/).

### FAQ and final call to action

- FAQ answers real objections (price, security, migration, cancellation) in two or three sentences each. Use `details`/`summary` for native accordions.
- End with a short, specific final call to action that repeats the primary action. A strong closing section matters (peak-end rule).

### Footer

Useful links grouped by intent, contact, legal, language switch. Not a second sitemap of everything.

## Local businesses

Bakeries, cafés, restaurants, shops, salons, practices, studios. Most visitors come with one of three questions: Is it open? Where is it? What do they offer? Many are on a phone, often nearby.

- The first mobile screen answers "open now?" with today's hours, the address or a map link, and a tap-to-call or booking action. Do not push this below a large hero image.
- Show the offer concretely: menu or product list with prices, the services with duration and price.
- Real photos of the place, the people and the products do more than any graphic. Without photos, use the subject's own materials (signs, packaging, chalkboards) rather than generic illustrations.
- Practical details people search for: parking, accessibility, payment methods, holidays and special hours, how to order ahead.

## Product UI: apps and dashboards

### App shell

- Sidebar navigation for 5+ sections on desktop (collapsible), top bar for fewer. On mobile, a bottom tab bar for 3-5 primary destinations; the rest goes under "More". A menu that breaks into two or three rows is a layout error.
- Page header: title, short context, primary action right. Filters and search directly above the content they affect.
- **Counter, till, reception, warehouse:** the first screen starts with the fastest input, one search field for people and things, focused on load, and the work due now right below it. A menu of tasks in front of the work costs a tap per customer.
- Keep the layout stable across pages; people build muscle memory.

### Dashboards

- Start from the questions users ask ("Are we covered next week?", "Which orders are late?"). Each question becomes one widget. Delete widgets that answer nobody's question.
- Top: the few numbers that need attention, each with context (trend, target, comparison period). A number without context is decoration.
- Choose charts by the question: line for change over time, bar for comparing categories, stacked bar for parts of a whole over time, scatter for relationships, table when people need exact values. Avoid pie charts with more than three or four slices, 3D charts, and dual axes.
- Charts: direct labels instead of legends where possible, muted gridlines, one highlight color for what matters, accessible color palettes that do not rely on red versus green alone.
- Link every number to the detail behind it.

### Tables

- Left-align text, right-align numbers, use tabular figures, align headers with their content.
- Row height 40-48 px (compact 32-36), subtle row separators or zebra striping, not both. Sticky header for long tables.
- Sorting on the header, filtering above, bulk actions appearing when rows are selected.
- On mobile: turn rows into stacked cards with the key value prominent, or allow horizontal scroll inside the table container only.
- Empty table: say why it is empty and how to fill it.

### Settings

- Group by topic with clear headings; most important and most used first.
- Decide per page: instant save (switches, with a brief confirmation) or explicit save (a sticky save bar showing unsaved changes). Never mix both on one page.
- Destructive settings in a separate, clearly marked section, with confirmation that states the consequence.

## Reading: docs, articles, blogs

- Comfortable measure (60-75 ch), 17-20 px body, generous line height, clear heading levels with anchor links.
- Docs: left sidebar for structure, right "on this page" outline on wide screens, search always available (with a keyboard shortcut), breadcrumbs, previous/next links at the end.
- Code blocks: syntax highlighting with sufficient contrast, copy button, language label, horizontal scroll inside the block only.
- Callouts (note, warning) visually distinct but quiet.
- Articles: strong title, deck (summary), author and date, a lead image if meaningful, pull quotes and figures with captions. Estimated reading time if long.

## Commerce

- **Product listing:** large consistent images, name, price, key variant info; filters that show counts; sorting; no infinite scroll without a way to reach the footer.
- **Product page:** image gallery with zoom, name, price, variants as visible options (not hidden dropdowns when there are few), stock and delivery estimate, one dominant "Add to cart", reviews with distribution, details in organized sections, returns and shipping info near the button.
- **Cart and checkout:** guest checkout, as few fields as possible, show total cost including shipping early, progress for multi-step flows, trust signals near payment, edit without losing data. See `forms.md`.

## Portfolios and showcases

- The work is the hero. Large images, few words, fast loading, easy navigation between projects.
- Each project: context, role, what changed, and the result in a sentence or two.
- One experimental idea (layout, motion, cursor, transitions) can define the site; keep navigation and contact obvious.

## Mobile app screens

For a real app (native or installable), read `references/apps.md`.

- Primary actions in the thumb zone (bottom half), bottom tab bar for main destinations, back navigation where people expect it.
- Sticky bars (save bars, bottom navigation, cookie notes) stay compact, at most about 15 % of the screen height, have a solid background and a top border or shadow, and the page gets bottom padding of at least their height so nothing is hidden underneath. Check the last element of the page is fully visible.
- The first mobile screen shows the task itself. Summaries, charts and overviews go below the first task or behind a toggle; one compact summary line is enough on top.
- Sheets (bottom drawers) for secondary tasks, full screens for focused tasks.
- Respect safe areas, system fonts and gestures; follow platform conventions (iOS Human Interface Guidelines, Material Design) unless the brand needs otherwise.
- Large titles, generous touch targets, minimal text input (pickers, defaults, autofill).

## Components

### Buttons

- Hierarchy: one **primary** (filled accent) per view, **secondary** (outlined or tinted), **tertiary** (text-only), **destructive** (danger color, usually secondary style until confirmation).
- Height 40-48 px (36 px in dense desktop UI), horizontal padding about 1.5-2x the height's half, label in sentence case with a verb ("Save changes", "Book a table").
- States: hover, active (pressed), focus-visible, disabled (and why it is disabled, if not obvious), loading (keep width, show spinner, prevent double submit).
- For a small icon button, make the button's hit area larger than its glyph with padding. Keep adjacent hit areas separate.

### Links

Distinguishable from text not only by color (underline in body text), clear hover and focus states, visited states for content sites.

### Cards

Use a card when content is a self-contained, clickable or movable unit. Do not wrap every section in a card. Make the whole card clickable via one link (with the other interactive elements on top). Avoid cards inside cards.

### Dialogs, sheets, popovers

- Use the native `<dialog>` element (`showModal()`) for modal dialogs and the `popover` attribute for menus and tooltips where supported. They handle focus, Escape and stacking.
- Modal only when the user must respond before continuing. Title states the decision, buttons state the outcome ("Delete project", "Keep project").
- Return focus to the trigger on close.
- Before a dialog, check whether editing in place, an expanding row or a page does it better. A dialog on a dialog is a sign the flow is wrong.
- Menus, tooltips and popovers must not sit inside a container that clips (`overflow`, `transform`); use the top layer. They stay on screen at 320 px and near every edge.
- On phones a dialog becomes a sheet or a full screen; its header and main action stay visible while the content scrolls, also with the keyboard open.
- Submenus open by click and keyboard, not only by hover. Diagonal pointer movement toward them does not close them.

### Feedback

- **Toasts** for brief confirmations ("Shift saved") with undo where possible; not for errors that need action.
- **Inline messages** for errors and warnings next to their cause.
- **Banners** for page-level or system-level status.
- Announce dynamic messages to screen readers (`role="status"` or `aria-live="polite"`).

### Navigation patterns

Tabs for switching views of the same object, segmented controls for 2-4 options, breadcrumbs for deep hierarchies, pagination or "load more" for long lists. Current location always visible. When a later step depends on a previous choice, show that choice and let users go back to edit it.

## Browser details that get missed

- **State in the URL:** filters, tabs, sorting and page number survive reload, back and sharing a link.
- **Destructive actions** offer undo, or ask first.
- **Dark themes:** set `color-scheme` so scrollbars and native controls match, give native `select` explicit text and background colors (Windows needs it), and set `<meta name="theme-color">` to the page background.
- **Full-height sections:** `100vh` is taller than the visible area on mobile while the browser toolbar shows. Use `min-height: 100svh` for heroes and full screens, so nothing moves when the address bar hides; use `100dvh` only where the box must follow the visible area, such as an app shell.
- **Carousels and scroll rows:** fade the edges with `mask-image: linear-gradient(90deg, transparent, black 15% 85%, transparent)`, which works on any background. Keep focused items and the first and last card fully readable.
- **Sticky headers:** `scroll-margin-top` on anchor targets, and make sure the header never covers the focused element.
- **Highlights stick out, text stays put:** an active or hover background extends beyond the text column (negative `margin-inline` with matching `padding-inline`), so the active row does not jump sideways.
- **Fading overlaps** (avatar stacks, layered shapes): put `opacity` on the group, not on each item, or the overlaps show through.
- **Before publishing:** a real `title` and meta description, a favicon, and `og:title`, `og:description`, `og:image` (absolute URL, about 1200 x 630). Search results and chat previews show these, so no framework defaults like "Create Next App".
- **Dialogs and sheets:** `overscroll-behavior: contain`, so scrolling inside does not move the page behind.
- **Notched phones:** pad full-bleed and bottom-fixed elements with `env(safe-area-inset-*)`.
- **Gestures:** every swipe or drag also works with a tap and the keyboard.
- **Moving content** that starts by itself and runs longer than 5 seconds gets a pause control.

## States

Every screen and component has more states than the happy path: `harden.md` lists them and what each one shows. Design them with the page, not after it.
