# Design tokens file (template)

Instance location: `knowledge/design-tokens.md`. Frozen after the founder pins the direction on a prototype (DEC row). Extend, do not restart: new components use these tokens. A new direction needs a new DEC row.

```
---
pinned_on: YYYY-MM-DD
pinned_by_decision: DEC-____
prototype: <path or URL of the approved prototype>
---
```

## Direction in words
- Three adjectives for the look and feel:
- What it must never look like:
- Reference the founder pointed to (describe, no copyrighted copies):

## Colour
| Token | Value | Use | Contrast on background (ratio) |
|---|---|---|---|
| color-bg | | page background | |
| color-text | | body text | must be at least 4.5:1 |
| color-muted | | secondary text | at least 4.5:1 |
| color-primary | | primary action fill | text on it at least 4.5:1 |
| color-accent | | highlights | |
| color-border | | dividers, inputs | non-text elements at least 3:1 |
| color-error | | form errors | at least 4.5:1 |
| color-focus | | focus ring | at least 3:1 |

## Type
| Token | Family | Size (mobile / desktop) | Weight | Line height |
|---|---|---|---|---|
| font-heading | | | | |
| font-body | | | | |
| font-small | | | | |
- Fonts self-hosted: yes / no. Fallback stack:

## Space and layout
- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 64 (edit)
- Max content width:
- Breakpoints:
- Minimum touch target: 44 px recommended, 24 px minimum (WCAG 2.2)

## Components (one line each: purpose, states, rules)
| Component | States | Rules |
|---|---|---|
| Primary button | default, hover, focus, disabled | one primary action per view |
| Sticky mobile bar | default | never covers focused fields; scroll padding set |
| Form field | default, focus, error | label always visible; error text linked |
| Product card | default, sold out | price, name, one image, no invented badges |
| Banner / consent | default | never covers the hero text on mobile |

## Imagery rules
- Real photos only unless the founder approves otherwise (M05-R05); alt text required; aspect ratios; modern formats; crop rules per viewport.

## Motion
- Respect reduced-motion setting; no autoplay with sound.

## Change log
| Date | Change | DEC |
|---|---|---|
