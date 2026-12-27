<!-- Adapted in part from impeccable (Apache-2.0, Copyright 2025 Paul Bakaus) and changed. See NOTICE.md. -->
# Not looking AI-made

People now recognize generated interfaces within seconds, and the recognition costs trust: a page that looks generated suggests nobody cared, so why trust the product. This file lists what gives it away and what to do instead. It is practitioner consensus collected from designers and developers in 2025-2026, not controlled research; single tells prove little, but several together read as "AI".

## Why generated design looks generated

- **Averaging.** Models reproduce the most common patterns in their training data: the median landing page, the default component library, the most popular font. The result is competent and anonymous.
- **Screenshot bias.** Output is tuned to look impressive in a screenshot, not to serve a specific business, so it is full of decoration that does no work.
- **Happy path only.** Demo data, no empty, error or loading states, no edge cases.
- **No point of view.** No decision that a real person would have had to defend, so nothing is memorable.
- **Fixes become the next tell.** When everyone learned to avoid purple gradients and Inter, agents moved to cream backgrounds, Fraunces and terracotta. Avoiding a list is not enough; the real fix is specificity.

## The tells, and what to do instead

### Layout grammar

| Tell | Instead |
|---|---|
| The fixed sequence: hero, three feature cards, logo strip, testimonials, pricing with the middle plan raised, FAQ accordion, "Ready to get started?" band, footer | Order sections by the visitor's questions for this business. Drop sections that answer nobody's question; add the ones this subject needs (a menu, a timetable, a map, a live demo) |
| Everything centered, every section full width and the same height | Asymmetric compositions, a clear grid with deliberate breaks, varied section rhythm (dense, airy, full-bleed, narrow) |
| Uniform everything: same radius, same padding, same card height, same gap | Vary on purpose: the primary element bigger, closer and heavier, secondary ones recede; tight clusters and generous gaps |
| Three identical cards with an icon in a rounded square, title, two lines | Alternating rows with real visuals, one annotated screenshot, a comparison, a list with bold leads; cards only when content is a set of equal items |
| Bento grid with arbitrary tile sizes | Tile size follows importance, every tile shows something real, or no bento |
| The metric template: three to four big numbers in cards with a small arrow, sparkline or ring, whatever the user came to do | The one number that needs a decision, with its context; the rest in a table |
| A dialog for everything | Edit in place, expand the row, or use a page; a modal only when the user must decide before going on |
| Everything visible at once (table next to form next to export panel) | Progressive disclosure: show what this step needs |
| The stock hero: one huge number, a small label, a row of three stats, a gradient accent | Open with the thing most typical of this subject: the product, the place, the timetable, a working demo |

### Visual surface

| Tell | Instead |
|---|---|
| Purple-to-blue or indigo-to-pink gradients, gradient text, glowing orbs and blurred blobs behind the hero | Color with meaning: one accent for action, color from the subject's world; gradients only when they depict something (light, sky, material) |
| Default framework palettes (Tailwind indigo-500/600, slate, zinc; shadcn defaults) | A palette derived from the brand or subject, defined as your own tokens; remove default palette classes so they cannot creep back |
| `rounded-2xl` + `shadow-lg` on every card; glassmorphism panels | One shape vocabulary chosen for the direction: maybe square with borders, maybe soft without shadows; shadows only for things that float |
| Hard offset shadows (`4px 4px 0`) and thick black outlines as instant "character" | Only when the whole direction is neobrutalist by choice |
| Thin colored left border on panels and callouts as decoration | Only where it encodes something (a status, a quote); otherwise drop it |
| Dark mode with neon accent as the default look, typically near-black with one acid green or vermilion | Light or dark chosen for the audience and context |
| The fake newspaper: hairline rules everywhere, square corners, dense columns, on something that is not for reading | Structure that follows the content; editorial devices only for editorial content |
| The 2026 version: cream or paper background, serif display, forest green, terracotta or oxblood, one italic word in the headline, tracked all-caps eyebrow labels | Fine for warm, crafted subjects when executed specifically; elsewhere a reflex. Decide background, type genre and accent per subject |

### Typography

| Tell | Instead |
|---|---|
| One default sans for everything (Inter, Roboto, Poppins, DM Sans), weights only regular and bold; in a dense tool a neutral sans is fine, there the tell is the missing scale | A deliberate pairing with real contrast, tuned tracking on display sizes, more than one emphasis tool (size, weight, color, space) |
| One word of the headline in italic, gradient or accent color | Let the whole headline carry the weight, or emphasize the word that actually matters in the sentence, rarely |
| Small all-caps tracked labels above every heading ("FEATURES", "HOW IT WORKS") | No label above a heading by default; the heading says it. Exceptions: the brief or the existing system uses them, or the label is real data (a date, a category) |
| Numbering 01/02/03 on things that are not steps | Numbers only for real sequences |
| Labels built as "WORD — fragment" | A normal sentence or a plain heading |
| Monospace as a costume for "technical" | Monospace for code, IDs and aligned figures |
| Monospace meta lines with middle dots ("v2.4 · MIT · 2k stars") everywhere | Plain text, or a real data display where data matters |

### Icons and imagery

| Tell | Instead |
|---|---|
| A Lucide/Heroicons icon on every feature, heading and list item; icons in tinted rounded squares | Icons where they speed recognition (navigation, actions, status); otherwise none |
| Emoji as icons or bullet points | Typography, numbers, real icons, or nothing |
| Abstract 3D shapes, floating gradient spheres, illustration-pack people with tiny heads | Real product screenshots, real photos of the place and people, diagrams that explain, illustration drawn for this brand |
| Fake dashboards and fake app screenshots with lorem data | Real or realistic UI showing believable data for this product |
| Fake logo walls ("Trusted by" with invented brands) | Only real customers, real press, real numbers; otherwise leave the section out |

### Motion and interaction

| Tell | Instead |
|---|---|
| Every section fades and slides up on scroll; every card lifts on hover; shimmering borders | Motion that answers an action or explains a change; one signature moment at most |
| Typing-effect headlines, counting-up numbers on every stat | Static text that is readable immediately |
| Only the happy path exists | Empty, loading, error, long-content and success states designed |
| Polite but vague errors ("Something went wrong") | Specific errors that say what happened and what to do |

### Copy

Copy is the fastest giveaway, because readers notice language before they analyze layout.

| Tell | Instead |
|---|---|
| Buzzword openers and filler: unlock, elevate, empower, transform, seamless, streamline, leverage, robust, cutting-edge, next-generation, revolutionize, supercharge, game-changing, delve, "in today's fast-paced world" | Plain verbs and concrete outcomes: what it does, for whom, with what result |
| Generic headlines: "The future of X", "Build without limits", "Your all-in-one platform", "X, reimagined" | A headline only this business could use; test: could a competitor paste it unchanged? |
| Feature titles made of two abstract nouns: "Seamless Integration", "Powerful Analytics" | Concrete titles: "Imports your Shopify orders every 5 minutes" |
| Triplet taglines: "Fast. Simple. Secure." | One specific sentence |
| Em dashes and colons in every second sentence; every paragraph the same length | Varied sentence rhythm, ordinary punctuation, some short sentences |
| Invented round stats ("10,000+ happy customers", "99.9% satisfaction") | Real, specific numbers, or none |
| Testimonials from "Sarah J., Marketing Director" praising in general terms | Real names and specific results, or no testimonials |
| "Ready to get started?" closing band | A closing line specific to the offer, or let the page end with something useful (contact, hours, next step) |

Read the copy aloud. If the owner of the business would not say it to a customer, rewrite it.

## The deeper fix: signs of a human decision

Removing tells leaves a page neutral. What makes it feel authored is evidence that someone made specific decisions:

- **Specific content.** Real names, prices, places, dates, quirks. "Closed Mondays because that's when we mill the flour" beats any visual effect.
- **One decision that costs something.** A typeface not everyone would choose, an unusual layout for the most important section, a color from the subject's world, a strong opinion in the copy.
- **Rhythm and contrast.** Not everything the same size and spacing; a clear hierarchy with big differences between levels.
- **Material from the subject.** Its signs, documents, packaging, tools and vocabulary used as design elements.
- **Imperfection where it belongs.** Real photos instead of perfect renders, a handwritten note from the owner, a slightly irregular grid in a craft context. Not sloppy, just not sterile.
- **Care in the details.** Correct typographic quotes and dashes for the language, aligned numbers, considered empty states, a favicon, a real 404 page.

## Self-test

Before handing over, check:

1. Swap the business name for a competitor's. Does the page still work unchanged? Then it is generic.
2. Count the tells from the tables above (`audit.js` flags many as `tell-*`, but cannot see all). More than two that are not deliberate choices: fix them.
3. Search the code for defaults: framework palette classes (`indigo-`, `violet-`, `purple-`), `rounded-2xl`/`rounded-3xl` everywhere, `bg-gradient-to-`, `backdrop-blur` on content panels.
4. Search the copy for the buzzwords above, and for em dashes and triplets.
5. Is there at least one element a visitor would remember tomorrow, and does it come from the subject? Point to where it shows up on the page; "the overall feel" does not count.
6. Read only your CSS variable and class names. Could someone guess the subject (`--crust`, `--flour`), or could they belong to any project?
