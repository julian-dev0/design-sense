<!-- Adapted in part from impeccable (Apache-2.0, Copyright 2025 Paul Bakaus) and changed. See NOTICE.md. -->
# Motion

Motion explains change: where something came from, where it went, what responded to the user. Decorative motion that explains nothing is noise, and it is one of the fastest ways to make a page feel templated.

## When to animate

Good reasons:

- **Feedback:** a button press, a toggle, a saved state, a drag.
- **Continuity:** an element expanding into a detail view, a sheet sliding from the edge it lives on, a list item moving to its new place.
- **Attention:** one notification, one new item, one error. Once, not on a loop.
- **Character:** one signature moment that expresses the brand (a hero sequence, a celebratory success state).

Weak reasons: "it looks modern", making a page feel less empty, animating every section on scroll.

## How often will people see it?

The more often something happens, the less it may move.

| Seen | Animate? |
|---|---|
| All day: keyboard shortcuts, command palette, switching rows or tabs by key | No |
| Many times a day: hover, list navigation | Barely, under 150 ms |
| Now and then: dialogs, drawers, toasts | Yes, standard timing |
| Rarely: first run, finishing something big | This is where delight fits |

## Timing

| Kind | Duration |
|---|---|
| Small feedback (hover, press, toggle, checkbox) | 80-150 ms |
| Small element changes (tooltip, dropdown, accordion) | 150-250 ms |
| Larger changes (dialog, sheet, page section) | 200-350 ms |
| Big moves across the screen, page transitions | 300-500 ms |
| The one authored moment of a Sell or Show page | up to 800 ms, seen once, never blocks reading or clicking |

- Elements entering can take slightly longer than elements leaving; exits should be quick.
- Use the shortest duration that does not feel abrupt. Too long is much more common than too short.
- Never make people wait for an animation to finish before they can act.

## Easing

- **Entering, leaving, responding:** ease-out (fast start, gentle stop), e.g. `cubic-bezier(0.2, 0.8, 0.2, 1)`. Make exits shorter than entrances. Avoid ease-in in interfaces: its slow start reads as lag.
- **Moving on screen:** ease-in-out, e.g. `cubic-bezier(0.65, 0, 0.35, 1)`.
- **Springs** can make direct manipulation feel continuous. Use little or no bounce for utilitarian controls and save noticeable overshoot for playful moments.
- Avoid `linear` except for continuous loops like spinners and progress, and avoid the default `ease` everywhere.

## Micro-interaction menu

The small transitions that generated UI skips unless someone asks. It is a menu, not a checklist: take what explains a change on this surface, and check "How often will people see it?" first. When a request only says "add animations", choose effects by name from here and say which, instead of defaulting to generic fades. The detail in the second column is what makes each one feel crafted.

| Interaction | The craft detail |
|---|---|
| **Frequent** (keep it barely there) | |
| Icon swap (play/pause) | Old and new icon cross over with a little scale; the outgoing one blurs (`blur(4px)`) as it fades |
| Checkbox check | The tick draws itself (`stroke-dashoffset`) |
| "Learn more" hover | The chevron opens up and moves away from the label |
| Avatar group hover | The neighbors lift a little too, less than the hovered one |
| Card stack hover | Cards fan out with a small spring overshoot |
| Sticky nav with a glass effect | Translucent fill plus `backdrop-filter`, a solid fill as fallback; text stays readable over the busiest content behind it |
| **Now and then** | |
| Text state swap ("processing" to "completed") | Soft blur crossfade instead of a hard replace |
| Number change | Digits pop in one after another, not the whole number at once |
| Error shake | A brief shake with diminishing swings can draw attention on submit. Keep the inline error visible and skip the shake with reduced motion. |
| Input clear | The words dissolve one by one, each leaving a faint shadow |
| Skeleton to content | Blurred crossfade, no hard jump, same geometry |
| Text reveal | The second line trails the first |
| Waiting text ("Searching the web") | A soft-edged highlight sweeps across the letters |
| AI or media placeholder | A shifting color glow along the edges instead of a grey sweep |
| Dropdown from a button | The button morphs into the menu |
| Toast | Leaves faster than it arrives |
| Jump to a section | `scroll-behavior: smooth` for in-page anchors, never a script that takes over scrolling; `scroll-margin-top` keeps the heading clear of a sticky nav |
| Back to top | Long pages only; appears after a screen or two, never covers content or controls, and moves focus to the top too |
| Plus button to actions | Liquid stretch as the actions split off (gooey filter) |
| **Rare** (delight fits) | |
| Success check | Arrives out of a heavy blur |
| Like button | Particles scatter around the icon |
| Publish or finish | Confetti bursts and lands on the button |
| **Sell and Show only** | |
| 3D tilt on a card or product | A glare follows the cursor |
| Magnetic button | Pulls a few pixels toward a nearby pointer and springs back; the hit area stays put |
| Cursor spotlight | A soft radial light follows the pointer over one dark surface |
| Custom cursor | Only where it says something ("drag", "view"); text fields keep the native cursor |
| Scroll reveal | One section that earns it, not every section; content is visible without script or animation support |

Timing, easing, stagger and origin follow the sections above. Visible bounce and particles belong to playful directions. Keep blur and goo filters on small elements. Hover effects need `@media (hover: hover)`, and the information must not depend on them. With `modes/company-site.md` (option 4), the taste-skill's stricter motion rules win; it bans several of these. With reduced motion, drop tilt, magnetic pull, spotlight, the custom cursor, scroll reveals, shake, particles and confetti, and replace blur and movement with a quick fade.

Collected from a TikTok by @charles.unemployed (inspired by Jakub Antalik) and an Instagram reel by @alan.buildz, December 2026.

## Choreography

- Related elements move together; stagger lists by 20-50 ms per item and cap the total (stagger the first 6-8 items, show the rest at once).
- One focal motion at a time. Several things animating at once compete.
- Keep direction consistent: things come from where they live (a sidebar from the side, a toast from its corner).
- Pick one orchestrated moment per page instead of scattered effects.
- For a stepper, short slides can show progress. Bring the next step in from the forward side and reverse the direction when going back. Follow the writing direction and show the new step without movement in reduced motion.
- For a rare, expressive motion, define the start, the key pose and the settle. Pick one device that reinforces the action, such as a small wind-up before a launch, a curved path that connects two objects, or a slight deformation on impact.

## Details that make it feel right

- **Press feedback:** buttons shrink slightly while pressed (`:active { transform: scale(0.97) }`).
- **Never grow from nothing:** enter from about `scale(0.95)` plus `opacity: 0`, not from `scale(0)`.
- **Popovers grow from their trigger** (set `transform-origin` toward it); dialogs stay centered.
- **Tooltips** can delay the first pointer hover in a group and skip that delay for nearby triggers for a short window. Make the tooltip available on keyboard focus too.
- **Drag release** should feel continuous. If a sheet or card settles with a spring, pass its measured release velocity to the spring. At the ends of a custom carousel, reduce movement as the user drags farther past the limit, then return to the edge. Keep button and keyboard navigation available.
- **Hover moves a child, not the hit area.** If the card itself lifts away from the pointer, it flickers at the edge: `.card:hover .card-surface { translate: 0 -4px }`.
- **Visible by default.** Content is there without script; animation adds to it. Never start text at `opacity: 0` and wait for an observer.
- **Interruptible:** for things triggered rapidly (toasts, toggles) use transitions, which retarget midway; keyframe animations restart from zero.
- **Name the properties:** `transition: transform 160ms, opacity 160ms`, never `transition: all`.

## Implementation

- Animate position with `transform` and fades with `opacity`. Avoid animating layout properties, shadows or filters on large areas.
- For an accordion, scope `interpolate-size: allow-keywords` to the component to transition from `height: 0` to `height: auto` in [supporting browsers](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interpolate-size). Use the existing accordion primitive, a grid-row transition or an instant toggle as a fallback.
- If existing transitions make theme colors switch at different speeds, suspend those transitions while applying the palette. Restore them after the new styles take effect.
- Frame-based motion (sprites, `steps()`, video, canvas) runs at 24 fps or more; below that it looks choppy.
- Entry animations for elements that appear: `@starting-style` with transitions; for page and state transitions, the View Transitions API.
- Scroll-driven animations (`animation-timeline: view()`) run off the main thread; use them sparingly and with a fallback that shows content without animation.
- Pause loops, canvas and video when off screen or the tab is hidden. Set `will-change` only while something moves.
- Avoid animation libraries for simple effects; CSS covers most needs.
- Hover effects only on devices that hover: `@media (hover: hover) and (pointer: fine)`.

## Reduced motion

Respect the user's setting. Remove movement, keep meaning:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Better still, design the reduced variant: replace slides and zooms with quick fades, stop parallax and autoplaying video, keep state changes visible. Never flash content more than three times per second.

## Check motion in frames

A still image cannot prove motion. Capture before, first frame, middle, end and about 300 ms later, at normal speed and with reduced motion, and trigger it twice quickly. Look for: the entrance playing again on every state change; a dip where old and new are both half transparent; the old element lingering; a jump at the first or last frame; layout moving next to it; a click that is ignored until it ends.

## Loading and perceived speed

- Show feedback within 100 ms of an action, even if the work takes longer.
- Skeleton screens for content that will appear in a known layout; avoid skeleton shimmer that runs forever.
- Optimistic updates for actions that almost always succeed (likes, toggles, reordering), with a clear rollback on failure.
- Progress indicators with real progress for operations longer than a few seconds.
