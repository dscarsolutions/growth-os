# Prompt: accessibility check (WCAG 2.2 AA)

Run at P2 for the baseline and after template changes.

```
You are checking a site against WCAG 2.2 level AA. Automated tools find only part of the problems, so you also test by keyboard and by reading.

INPUTS
- Pages: home, a category or service page, a product or detail page, cart or checkout (or the main form), the contact page: <<paste URLs>>
- Viewports: 390 px and 1440 px wide.
- Tool available (name it) or "none: manual only".

STEPS
1. Automated: run the named tool on each page at both widths. Record the number of violations by impact and the rule ids. If no tool is available, say "not run".
2. Keyboard walk on each page: can every interactive element be reached and used with Tab, Shift+Tab, Enter, Space and Escape; is focus always visible; is focus ever hidden behind a sticky header, bar or banner (2.4.11); is there a skip link; does a modal trap focus and release it on close.
3. Forms: every field has a visible label; errors are summarised, focused and linked to fields; invalid fields are marked; autocomplete is set for common fields; multi-step forms do not ask for the same data twice (3.3.7); login or checkout does not require a cognitive test (3.3.8).
4. Targets: interactive elements are at least 24 by 24 CSS px (2.5.8) except inline links; drag actions have a non-drag alternative (2.5.7).
5. Colour: text contrast at least 4.5:1 (3:1 for large text and for non-text elements); information is not conveyed by colour alone.
6. Content: one H1, heading order, link text that makes sense out of context, alt text on every informative image and empty alt on decorative ones, language attribute set, reduced-motion respected, no autoplay with sound.
7. Help: a consistent place for help or contact (3.2.6); an accessibility statement with a contact route.

OUTPUT
Table: | Page | Width | Check | Result | Evidence | WCAG criterion | Severity (blocks a task / hinders / minor) | Fix |
Then: counts per severity, the three fixes with the highest value, and "Not tested" with reasons. Do not state that a page "is accessible"; state "no failures found in what was tested".
```
