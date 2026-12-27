---
name: ui-review
description: Review or improve the design of an app, dashboard, form or website, covering layout, spacing, type, colour, tables, empty states, mobile and accessibility. Use when the user shares a screen or asks why a design looks off, amateur or cluttered, wants a UI critique, or wants an interface made clearer.
argument-hint: "<link, screenshot, or component file>"
---

# UI review

Make the screen easier to understand and use. Good looks mostly follow from that.

Read [using the vault](../../docs/using-the-vault.md) first. Useful pages, in two goes: `node "VAULT/gurus.mjs" read topic:layout-spacing-and-hierarchy topic:typography-and-readability topic:color-and-themes topic:dashboards-and-data-visualization topic:tables-filters-and-sorting --links compact` for how it looks, and `node "VAULT/gurus.mjs" read topic:forms-and-inputs topic:interaction-and-interface-states topic:accessible-interfaces topic:responsive-and-mobile-design --links compact` for how it works. The experts are `refactoring-ui` (visual detail), `vitaly-friedman` (complex products), `michal-malewicz` and `jen-simmons` (layout and CSS).

1. **Look at the running screen**, on phone and desktop, with real data. Add a long name, an empty list and an error. Code alone won't show you the problem.
2. **Say what the person came to do** and what they should see first, second and third. Compare that with where the eye goes.
3. **Fix in this order:** what's shown and what can go, then order and grouping, spacing, type, colour, and effects last. Most "it looks off" is spacing and too many things of equal weight.
4. **Keep their system.** Use the tokens and components they have. If something is missing, say so before inventing it.
5. **Check it works for everyone:** contrast, keyboard, labels, touch size, reduced motion.

Report the few changes that matter most, each with the place, the reason and the exact fix. If you can edit the code, make them and look again on both sizes before you say it's done.
