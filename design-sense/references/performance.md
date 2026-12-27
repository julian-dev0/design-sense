<!-- Adapted in part from impeccable (Apache-2.0, Copyright 2025 Paul Bakaus) and changed. See NOTICE.md. -->
# Performance people can feel

Measure first, change one cause, measure the same way again. Targets at the 75th percentile: **LCP under 2.5 s, INP under 200 ms, CLS under 0.1**. A local run is a hint, not field data; say which one you have.

| Symptom | Look for | Fix |
|---|---|---|
| Main content late | Large hero image, render-blocking CSS or script, font, client-only rendering | Right size in AVIF or WebP with `srcset`; hero not lazy and `fetchpriority="high"`; critical CSS first; render on the server |
| Content jumps | Images without size, late banners, font swap, inserted content | `width`/`height` or `aspect-ratio`, reserved space, fallback font with `size-adjust`, never insert above what is being read |
| Click feels slow | Long tasks, heavy re-render, synchronous layout | Visible feedback at once, split work, render less, read layout first and write afterwards |
| Scrolling stutters | Blur, large shadows, scroll listeners, thousands of nodes | `transform` and `opacity` only, `IntersectionObserver` or CSS scroll timelines, `content-visibility: auto`, virtual list |
| Too much download | Unused library, all font weights, whole icon set, third parties | Split per route, one variable font as a subset, single icons, load third parties on demand |

- Lazy loading only below the first screen.
- `will-change` only during an animation. Pause loops, video and canvas when off screen or the tab is hidden.
- Optimistic updates for actions that rarely fail, with a visible way back when they do.
- Do not trade away readability, focus or content for a number, and do not add memoization without a measurement.
- Report before, after, conditions (device, network, build). Production build, not the dev server.
