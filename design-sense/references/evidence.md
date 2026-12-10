# What people respond to

Research findings that should shape design decisions, each with what it means in practice. Numbers are quoted with their limits; use them to argue for a choice, not as laws.

## First impressions are fast and they stick

- **Finding.** Visual appeal ratings after 50 ms of exposure agreed with ratings after 500 ms (Lindgaard et al., 2006). Follow-up work found 500 ms ratings correlated strongly with ratings after 10 seconds.
- **Finding.** Two properties predicted those snap judgments best: low visual complexity and high prototypicality, meaning the page looks like what people expect for its category. Simple and familiar pages were rated most appealing. Complexity registered within 17 ms; familiarity mattered as much once people looked a little longer (Tuch et al., 2012, Google/University of Basel).
- **So.** The first viewport must read as calm and recognizable for its category before it can be special. Cut clutter first. Put originality into type, color, imagery and voice, not into where the navigation or the call to action lives.

## Looks change how usable and credible something seems

- **Finding.** People rate attractive interfaces as easier to use (Kurosu & Kashimura, 1995, ATM layouts, correlation 0.59). Caveat: the raters had not used the designs; later studies by Tractinsky found the effect also after use.
- **Finding.** In Stanford's 2002 web credibility study (2,684 participants), the "design look" of a site was the most frequently mentioned factor when judging credibility, in 46.1 % of comments. Experts judging health and finance sites mentioned design far less than consumers did.
- **So.** Polish is not vanity: alignment, consistent spacing, a coherent palette and good type make people trust the content and forgive small problems. The flip side is that polish cannot rescue a confusing flow, and experts look past it.

## People scan, then commit

- **Finding.** On text-heavy pages people scan in patterns. The F-pattern (reading across the top, then down the left edge) appears when a page gives no structure. The "layer-cake" pattern, where eyes jump between headings and subheadings, is the most effective scanning pattern NN/g observed (NN/g eyetracking, since 2006).
- **Finding.** Content above the fold received 57 % of viewing time in NN/g's 2018 eyetracking study, and the first two screenfuls 74 %. People do scroll, but attention drops with distance.
- **So.** Write headings that carry the message on their own, front-load sentences and labels with the important words, and use lists, bold key phrases and short paragraphs. Put the core message and primary action in the first screen, and make the second screen worth reaching. Do not cram everything above the fold either; a calm first screen that invites scrolling beats a dense one.

## Images: real beats decorative

- **Finding.** NN/g's eyetracking found people study images that carry information, such as products and real people who actually work at the company, and ignore generic stock photos and purely decorative "feel-good" imagery.
- **So.** Use real product shots, real team and customer photos, real screenshots and diagrams. If there is no real imagery, prefer good typography, illustration or abstract brand graphics over stock models. Never fake a screenshot of features that do not exist.

## Speed is part of the experience

- **Finding.** Deloitte's study for Google (37 brands, over 30 million sessions) found that a 0.1 s improvement in mobile site speed was associated with 8.4 % more conversions on retail sites and 10.1 % on travel sites. It is correlational, and the study was commissioned by Google.
- **So.** Fewer font files and weights, compressed and correctly sized images, no layout shift, no heavy animation libraries for simple effects. A fast plain page beats a slow beautiful one.

## Accessibility is the norm that most sites miss

- **Finding.** The WebAIM Million 2025 found detectable WCAG failures on 94.8 % of the top one million home pages. Low-contrast text was the most common issue (79.1 % of pages), followed by missing alt text (55.5 %), missing form labels (48.2 %), empty links (45.4 %) and empty buttons (29.6 %). Automated tests catch only part of WCAG.
- **So.** The most common failures are cheap to avoid: check contrast, label every input, give icon buttons accessible names, write alt text. Getting these right already puts a design ahead of most of the web.

## Touch and pointing

- **Finding.** WCAG 2.2 (2.5.8, AA) requires targets of at least 24 x 24 CSS px or enough spacing; 44 x 44 px is the enhanced level (2.5.5, AAA). Apple recommends 44 pt, Material Design 48 dp. Fitts's law: the time to hit a target grows with distance and shrinks with size.
- **So.** Make primary controls at least 44 px tall, put frequent mobile actions within thumb reach (bottom half), and keep destructive actions away from common ones.

## Reading on screen

- **Finding.** Readers prefer short to medium lines of about 45-72 characters, even though some studies measured faster reading with lines around 100 characters; comprehension did not change much (Dyson & Kipping, 1998; Dyson, 2004).
- **So.** Use a measure of roughly 60-75 characters for body text (`max-width: 65ch` is a good start). Longer lines are acceptable for dense reference content; very short lines feel choppy.

## Dark mode

- **Finding.** NN/g's review of research found better reading performance in light mode, especially for small text, while people's perceived readability did not differ much. Preference for dark mode is largely about comfort and taste.
- **So.** Follow the user's system setting when offering both themes. Do not make a product dark only because it looks "modern"; choose dark when the subject or context wants it (media, night use, creative tools), and design it carefully.

## Motion

- **Finding.** NN/g recommends 100-500 ms for most UI animations: about 100 ms for small feedback like toggles, 200-300 ms for larger changes like dialogs, and notes that animations are far more often too long than too short.
- **So.** Keep motion short, purposeful and tied to user action. See `motion.md`.

## Forms

- **Finding.** Baymard's checkout research found an average of 11.3 form fields while most checkouts need about 8; field count affects usability more than step count. 18 % of US shoppers in Baymard's 2025 survey abandoned an order because they did not want to create an account.
- **So.** Remove every field you can, offer guest checkout, and design fields carefully (see `forms.md`).

## Well-established principles

Not single studies, but long-standing findings from psychology and HCI that designers rely on:

- **Jakob's law.** People spend most of their time on other sites and expect yours to work the same way.
- **Hick's law.** Decision time grows with the number and complexity of choices. Reduce options, group them, highlight a recommended one.
- **Gestalt grouping.** Proximity, similarity, common region and continuity decide what looks related. Use space and alignment before borders and boxes.
- **Von Restorff effect.** The item that differs is remembered. Make the primary action visually distinct, and only one thing per view.
- **Serial position.** First and last items in a list are remembered best. Put key navigation and arguments there.
- **Peak-end rule.** People judge an experience by its most intense moment and its end. Invest in the key moment and in success and confirmation screens.
- **Doherty threshold.** Responses under about 400 ms keep people in flow. Show instant feedback, use optimistic UI and skeletons for slower work.

## How award juries judge

Awwwards' jury weighs design 40 %, usability 30 %, creativity 20 % and content 10 %, scored by at least 18 jurors. Even at the top of creative web design, usability counts almost as much as visual design.

## Sources

- Lindgaard, Fernandes, Dudek & Brown (2006). Attention web designers: You have 50 milliseconds to make a good first impression! Behaviour & Information Technology 25(2).
- Tuch, Presslaber, Stöcklin, Opwis & Bargas-Avila (2012). The role of visual complexity and prototypicality regarding first impression of websites. International Journal of Human-Computer Studies 70(11). https://research.google/pubs/pub38315/
- Kurosu & Kashimura (1995). Apparent usability vs. inherent usability. CHI '95 Companion. Tractinsky (1997, 2000) follow-ups.
- Fogg et al. (2002). How do people evaluate a web site's credibility? Stanford Persuasive Technology Lab / Consumer WebWatch.
- Nielsen Norman Group: F-shaped pattern (https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/), Scrolling and attention (https://www.nngroup.com/articles/scrolling-and-attention/), Photos as web content (https://www.nngroup.com/articles/photos-as-web-content/), Dark mode (https://www.nngroup.com/articles/dark-mode/), Animation duration (https://www.nngroup.com/articles/animation-duration/).
- Deloitte for Google (2020). Milliseconds make millions. https://web.dev/case-studies/milliseconds-make-millions
- WebAIM (2025). The WebAIM Million. https://webaim.org/projects/million/2025
- W3C. Understanding WCAG 2.2: Target size (minimum). https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum
- Dyson & Kipping (1998), Visible Language 32; Dyson (2004), How physical text layout affects reading from screen.
- Baymard Institute: Checkout form fields (https://baymard.com/blog/checkout-flow-average-form-fields), checkout usability research.
- Awwwards: Evaluation system. https://www.awwwards.com/about-evaluation
