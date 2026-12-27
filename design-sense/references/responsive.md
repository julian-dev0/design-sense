<!-- Adapted in part from impeccable (Apache-2.0, Copyright 2025 Paul Bakaus) and changed. See NOTICE.md. -->
# Responsive: recompose, do not shrink

A narrow screen is a different situation (one hand, short attention, touch), not a small desktop. Ask per width: what comes first, what is combined, what changes its form?

## Method

1. Start with the content at 320-390 px in the order of importance. DOM order, visual order and tab order match.
2. Widen until it looks wrong; **that** is the breakpoint. Two or three are usually enough.
3. Components react to their container (`@container`), pages to the viewport. A card in a sidebar must not think it is on a desktop.
4. Use fluid values between breakpoints (`clamp()`, `minmax(0, 1fr)`, `auto-fit`), with a `rem` part in type so that zoom works.
5. On very wide screens, limit the measure and use the space for a second column or larger media instead of stretched lines.

| Wide | Narrow, usually better than stacking everything |
|---|---|
| Top navigation with submenus | Short visible bar or menu button; submenus as accordions, not hover |
| Sidebar with detail | List, then detail, with a working Back |
| Data table | Keep the table with a frozen first column when people compare; otherwise rows with label and value. Always reachable: every column |
| Filter column | Button with active count, opens a sheet; result count stays visible |
| Dialog | Full-screen or bottom sheet, action within reach, own scrolling, `max-height: 100dvh` |
| Hover information | Visible, or behind a tap |
| Row actions | Menu at the row, not hidden behind hover |

Never remove a core function on the phone. If it is missing, say so in the interface.

## Input, not width

- `@media (hover: hover)` for hover effects, `(pointer: coarse)` for larger targets. A tablet may have a mouse, a laptop a touchscreen.
- Main actions in thumb reach. Swipes always have a visible alternative (WCAG 2.5.7).
- Custom drag areas set `touch-action`, so vertical scrolling across them does not trigger them.

## Phone details

- `100dvh` or `svh` instead of `100vh`; `env(safe-area-inset-*)` with `viewport-fit=cover`.
- Sticky bars together under about 20 % of the height; `scroll-padding` so focus and anchors are not covered.
- With the on-screen keyboard open, field, error and submit button stay reachable. Correct `inputmode`, `autocomplete`, `enterkeyhint`.
- Landscape phone (844 x 390): a dialog and a sticky header must still leave content.
- Images: `srcset` with `sizes`, `picture` for a different crop. Check that the subject stays in the crop.

## Verify

320, 390, 768, 1440 and 1920 px, landscape phone, 200 % zoom. Look just before and after each breakpoint; most faults sit there. State what the evidence is: emulated viewport, simulator or real device. Emulation does not prove touch feel, keyboard behavior or performance.

Print and email are their own media: print hides navigation, expands links and avoids breaks inside rows; email needs tables, inline styles and a 600 px width.
