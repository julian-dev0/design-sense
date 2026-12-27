<!-- Adapted in part from impeccable (Apache-2.0, Copyright 2025 Paul Bakaus) and changed. See NOTICE.md. -->
# Words on the screen

Copy is part of the design. A specific headline, a clear button and a helpful error do more for a page than any visual effect, and generic copy makes a well-designed page feel like a template.

## Principles

- **Specific beats clever.** Say what it is, for whom, and what changes. Concrete nouns, real numbers, real names.
- **The user's words, not the system's.** "Swap a shift", not "Initiate shift exchange request". Name things the way customers name them.
- **Front-load.** Put the important words first in headings, labels, links and list items; people scan the first few words.
- **One job per element.** A heading orients, a subline explains, a button acts, a hint helps. Do not make one element do three jobs.
- **Short, then shorter.** Cut filler words, redundant intros and "simply/just/easily".
- **Sentence case** for headings, buttons and labels. All caps only for very short labels, if the direction calls for it.
- **Read the whole path.** Button, dialog title, confirmation and success message are one conversation; change them together.
- **Consistent vocabulary.** One name per concept across the whole product. If the button says "Publish", the confirmation says "Published".

## Headlines

- Answer "what is this and why should I care" in under ten words.
- Weak: "Revolutionize your workflow", "The all-in-one platform", "Unlock your potential", "Built for the future".
- Strong: "Plan next week's rota in ten minutes", "Fresh sourdough, baked at 5 every morning", "Postgres with branches, like Git".
- A good test: could a competitor use the same headline unchanged? Then it is too generic.

## Buttons and links

- Start with a verb and name the outcome: "Book a table", "Start free trial", "Download invoice", "Save changes".
- Avoid "Submit", "Click here", "Learn more" without context. If "Learn more" is necessary, make the link text specific for screen readers ("Learn more about pricing").
- Primary and secondary buttons should describe different choices clearly: "Delete project" / "Keep project", not "OK" / "Cancel".

## Forms

- Labels are short nouns ("Email", "Start time"). Hints explain format or why you ask ("We only use this for shift reminders").
- Mark the minority: if most fields are required, mark the optional ones, and vice versa.
- Placeholder text is an example, never the label.

## Errors

Say what happened and how to fix it, without blame and without vague apologies.

- Weak: "Invalid input.", "Something went wrong.", "Error 422."
- Strong: "Enter a date after the start date.", "We couldn't save your changes because the connection dropped. Try again.", "That email is already registered. Sign in instead?"
- Keep the user's input. Put the message next to the problem.

## Empty states

- Explain what will be here, why it is empty, and give the first action: "No shifts planned for this week yet. Copy last week or add a shift."
- No-results: echo the query and suggest a fix.

## Confirmations and success

- Confirm what happened and what comes next: "Order placed. We'll email you when it ships, usually within 2 days."
- A little warmth is welcome here; this is the "end" in the peak-end rule.

## Numbers, dates and units

- Use the user's locale for dates, times, numbers and currency (`Intl.DateTimeFormat`, `Intl.NumberFormat`).
- Relative time for recent events ("5 min ago"), absolute dates for older ones, with the full date in a tooltip.
- Units with the number ("8 h", "€12.50"); be consistent about decimals.

## Tone

- Match the audience and the direction: warm and personal for a bakery, precise for a developer tool, calm and plain for health or government.
- Write like a knowledgeable person explaining something to a friend: plain verbs, short sentences, no jargon unless the audience uses it.
- Never fake scarcity, urgency or social proof ("Only 2 left!" when untrue, countdowns that reset). Dark patterns damage trust and are illegal in many places.

## Placeholder content

When real content is missing, write realistic content for the subject: plausible names, prices, dates, product details, a believable testimonial. Mark invented content in a code comment and in your handover, never with visible "placeholder" labels in the interface. Never lorem ipsum, "Feature one" or "John Doe". Realistic content exposes layout problems that dummy text hides.

## Internationalization

- Leave room: German and French text often runs 20-35 % longer than English.
- Avoid text in images, concatenated strings and hard-coded plural forms.
- Use the quotation marks of the page's language („so“ in German, “so” in English, « so » in French) and a real ellipsis (…).
- Keep names with their units on one line with a non-breaking space (`10&nbsp;MB`), and mark brand names and code `translate="no"` so browser translation leaves them alone.
- Support right-to-left layouts with logical CSS properties (`margin-inline-start` instead of `margin-left`).
