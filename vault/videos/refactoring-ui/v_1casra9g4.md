---
guru: refactoring-ui
id: v_1casra9g4
title: "Live Stream"
date: 20200416
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:01:58
url: https://www.youtube.com/watch?v=v_1casra9g4
transcript: youtube-captions
tags: [tailwind, testing, plugins, css, cascade, configuration, design-tokens, javascript, color, quality-assurance, spacing, layout, components, borders, debugging, lists, api-design, naming, flexbox, responsive, browser-support, developer-experience]
---

# Live Stream

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20200416 · 1:01:58 · [watch](https://www.youtube.com/watch?v=v_1casra9g4)

Adam builds and tests new Tailwind utilities for spacing list items and adding dividers, using prototype names such as stack-x and stack-y. He explains how parent-controlled styling simplifies reusable components, why divided lists need padding rather than margins, and how margin-based spacing breaks when flex items wrap.

This is a 1:01:58 video. These are selected points only; watch it for the full teaching.

## Lessons

- [9:36](https://www.youtube.com/watch?v=v_1casra9g4&t=576s) Start a plugin test with the simplest successful configuration; refine test names as additional scenarios emerge. Why: Writing the basic behavior first makes it clearer which separate tests and descriptions are actually needed. #tailwind #testing #plugins
- [18:10](https://www.youtube.com/watch?v=v_1casra9g4&t=1090s) Make generated CSS order explicit in tests instead of checking only which declarations exist. Why: Equivalent-looking collections can produce different cascade behavior when their output order changes. #css #testing #cascade
- [27:12](https://www.youtube.com/watch?v=v_1casra9g4&t=1632s) Let specialized utility settings inherit shared scales by default while allowing independent overrides. Why: Divider widths can reuse border widths, but projects may still need different values for the two. #tailwind #configuration #design-tokens
- [31:36](https://www.youtube.com/watch?v=v_1casra9g4&t=1896s) Do not assume JavaScript object keys preserve the order in which you write them when numeric keys are involved. Why: His test fails because JavaScript places numeric keys before the nonnumeric default key. #javascript #testing #css
- [38:38](https://www.youtube.com/watch?v=v_1casra9g4&t=2318s) Derive divider colors from border colors so custom border colors are automatically available for dividers. Why: Adding a border color without making it available to a closely related divider utility would be surprising. #color #configuration #tailwind
- [41:21](https://www.youtube.com/watch?v=v_1casra9g4&t=2481s) Rebuild generated CSS fixtures and inspect the diff before accepting a utility change. Why: The diff exposes an unintended formatting change and lets him verify that only the intended classes were added. #testing #css #quality-assurance
- [44:34](https://www.youtube.com/watch?v=v_1casra9g4&t=2674s) Control spacing between repeated children from their parent, choosing the axis to match the layout. Why: He switches a list between vertical spacing and a horizontal flex row by changing the parent utilities. #spacing #layout #tailwind
- [46:43](https://www.youtube.com/watch?v=v_1casra9g4&t=2803s) For a divided list, use padding inside each item to control breathing room rather than margins between items. Why: Margins separate the items while their borders remain attached to them, making dividers look like individual top borders. #spacing #components #borders
- [48:59](https://www.youtube.com/watch?v=v_1casra9g4&t=2939s) Check the actual DOM when using sibling-based spacing or divider selectors with a rendering framework. Why: An Alpine template element remains before the rendered items, so the first visible item incorrectly receives a divider. #css #components #debugging
- [52:22](https://www.youtube.com/watch?v=v_1casra9g4&t=3142s) Use a parent divider utility instead of conditionally adding a top border when a loop index exceeds zero. Why: This removes index-dependent class bindings and gives every repeated item the same styling rules. #components #tailwind #lists
- [55:31](https://www.youtube.com/watch?v=v_1casra9g4&t=3331s) Prefer focused spacing and divider utilities over a generalized selector variant when those are the actual recurring needs. Why: He finds broad variant names either misleading for other properties or too verbose to use comfortably. #api-design #tailwind #naming
- [58:07](https://www.youtube.com/watch?v=v_1casra9g4&t=3487s) Restrict sibling-margin spacing to layouts that do not wrap. Why: After wrapping, an item can retain its left margin at the start of a new row and become misaligned with the container. #spacing #flexbox #responsive
- [59:10](https://www.youtube.com/watch?v=v_1casra9g4&t=3550s) Use native row and column gaps for wrapping flex layouts when target browsers support them. Why: The demonstration shows gap preserving consistent spacing across rows without adding unwanted margins at container edges; browser support was limited during this 2020 stream. #spacing #flexbox #browser-support

## Quotes

- [18:41](https://www.youtube.com/watch?v=v_1casra9g4&t=1121s) "in CSS order is really important"
- [46:43](https://www.youtube.com/watch?v=v_1casra9g4&t=2803s) "your mechanism for controlling this space is going to be the padding on the children"
- [52:53](https://www.youtube.com/watch?v=v_1casra9g4&t=3173s) "all the items always have the exact same classes"
