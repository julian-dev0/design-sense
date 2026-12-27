<!-- Adapted in part from impeccable (Apache-2.0, Copyright 2025 Paul Bakaus) and changed. See NOTICE.md. -->
# Option 8: Design system / DESIGN.md

Use a reference system from a known brand, document a project's own system, or pull one out of grown code.

## Reference ("like Linear")

List the folders in `references/design-md/` (134 brands). Read only the one or two closest `DESIGN.md`. Take structure and principles, never brand assets or names. License and source: `references/design-md/LICENSE`, `SOURCE.md`. To build with it, continue with `modes/new.md` from step 4.

## Document

1. Collect what is there: CSS variables, theme or Tailwind config, token files, shared components, and the computed values. `system` in the walker's `report.json` counts the sizes, colors, radii and shadows really used. Read `references/visual-system.md`.
2. Write `DESIGN.md` in the project root. If one exists, show it and ask: refresh, merge or replace. Never overwrite silently.
3. Invent nothing that is not in the code. Name open points and contradictions instead of smoothing them over.

```markdown
---
colors: { primary: "#1f4d3a", on-primary: "#ffffff", surface: "#f7f7f5" }
typography: { body: { fontFamily: "...", fontSize: "16px", lineHeight: 1.55 } }
rounded: { sm: "4px", md: "8px" }
spacing: { sm: "8px", md: "16px" }
components: { button-primary: { backgroundColor: "{colors.primary}", textColor: "{colors.on-primary}", rounded: "{rounded.md}", height: "44px" } }
---
## Overview            direction, feel in 3 adjectives, the signature, who it is for
## Colors              roles, strategy, dark theme
## Typography          families and why, scale, numbers
## Layout              grid, widths, spacing rhythm, breakpoints
## Elevation & Depth   what floats, borders or shadows
## Shapes              radii, icon style
## Components          sizes, variants, all states, motion
## Do's and Don'ts     concrete, from decisions really made
```

Product truth (who it is for, what it promises, constraints, evidence) belongs in the project's own product notes, not in `DESIGN.md`. Offer a `PRODUCT.md` only if there is no such place.

## Extract and clean up

1. Find repeats: the same value or component in three or more places **with the same meaning**. Two similar things with different jobs stay separate.
2. Name tokens by role (`--surface-raised`), not by look (`--grey-3`). Extend the existing system; ask first if there is none.
3. Move every use over, delete the old code, and prove with a second walk (`--baseline`) that nothing else changed.
