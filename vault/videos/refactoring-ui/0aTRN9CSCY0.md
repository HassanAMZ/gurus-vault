---
guru: refactoring-ui
id: 0aTRN9CSCY0
title: "Building Workcation with Tailwind CSS (Part 1)"
date: 20190611
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:20:57
url: https://www.youtube.com/watch?v=0aTRN9CSCY0
transcript: youtube-captions
tags: [responsive, tailwind, layout, color, design-systems, vue, css, workflow, accessibility, html, dashboards, spacing, svg, components, debugging, forms, positioning, icons, flexbox, alignment, interaction-states, buttons, cards, typography, visual-hierarchy, design-implementation, backgrounds, maintainability]
---

# Building Workcation with Tailwind CSS (Part 1)

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20190611 · 1:20:57 · [watch](https://www.youtube.com/watch?v=0aTRN9CSCY0)

Adam builds the mobile version of a vacation-rental interface from a Figma design using Tailwind CSS and Vue. He demonstrates practical techniques for consistent spacing, SVG icons, search inputs, interaction states, overlapping cards, and predictable layout behavior, while explaining the trade-offs behind his implementation choices.

This is a 1:20:57 video. These are selected points only; watch it for the full teaching.

## Lessons

- [7:40](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=460s) Implement the mobile layout first, then layer breakpoint-prefixed utilities onto that foundation. Why: Unprefixed Tailwind utilities apply at every size, while each breakpoint prefix applies from that width upward. #responsive #tailwind #layout
- [11:13](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=673s) Use the same named color tokens in Figma and Tailwind so design values translate directly into classes. Why: The design's gray-900 and gray-800 styles let him identify the intended backgrounds without guessing color values. #color #design-systems #tailwind
- [13:19](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=799s) Keep Tailwind's CSS entry point in a separate file rather than inside a frequently edited Vue component. Why: After moving it, template updates become faster because Vue no longer recompiles the stylesheet on every component edit. #vue #css #workflow
- [15:21](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=921s) Give app sections descriptive headings, using visually hidden headings when visible titles would clutter the interface. Why: A hidden search-results heading can preserve section navigation for screen-reader users without changing the visual design. #accessibility #html #dashboards
- [20:33](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=1233s) Translate small discrepancies in a mockup into nearby spacing-scale values rather than reproducing every irregular pixel. Why: He rounds 17px horizontal padding to 16px and chooses 12px vertical padding while accounting for extra space in the exported logo. #spacing #design-systems #tailwind
- [22:38](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=1358s) Set an SVG's fill to currentColor so text-color utilities can control the icon's color. Why: The icon then inherits the CSS color value instead of requiring a separate hard-coded fill for each variation. #svg #color #components
- [24:09](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=1449s) Debug unexpected overflow with temporary one-pixel outlines and element isolation before applying layout workarounds. Why: His apparent width problem ultimately comes from the browser's responsive preview, not the SVG or flex layout. #debugging #layout #css
- [32:37](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=1957s) Build an input icon as an overlay inside a relative wrapper, with an absolute container pinned to the left, top, and bottom. Why: An input cannot contain the SVG itself, so the wrapper establishes the positioning context for an adjacent visual element. #forms #svg #positioning
- [35:09](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=2109s) Draw and export an icon set on matching square artboards, such as 24 × 24px, rather than tightly cropping each shape. Why: Identical width and height utilities then preserve the icons' intended relative sizes, including narrow shapes such as a minus sign. #icons #svg #design-systems
- [39:19](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=2359s) Vertically center an input icon with flex alignment inside a full-height wrapper instead of a fixed top offset. Why: The icon stays centered when the input height changes; a hard-coded seven-pixel offset would not adapt. #forms #flexbox #alignment
- [40:53](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=2453s) Increase an input's left padding to accommodate its icon, calculating from the icon inset, icon width, and desired text gap. Why: He adds those dimensions to estimate the required space, then visually refines the result to pl-10. #forms #spacing #icons
- [43:24](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=2604s) Only remove the browser's focus outline when another visible focus treatment replaces it. Why: He replaces the default outline with a contrasting input background and text color so focus remains apparent. #accessibility #forms #interaction-states
- [43:54](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=2634s) Balance icon-and-text controls optically rather than requiring identical padding values on both sides. Why: The icon's artboard already contains empty space, so its visible edge needs different padding from the text edge. #spacing #icons #components
- [48:35](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=2915s) Give keyboard focus a treatment that remains distinguishable when a button is already active. Why: Reusing the active background for focus would hide the focus state, so he chooses a separate rounded focus ring. #accessibility #buttons #interaction-states
- [49:06](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=2946s) Finish one screen's base layout before implementing its expanded, collapsed, and responsive variations. Why: He deliberately completes the mobile screen first rather than switching immediately into menu behavior and larger breakpoints. #workflow #responsive #components
- [1:02:24](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=3744s) Create an inset, overlapping card with a horizontally padded wrapper, a negative top margin, and relative positioning. Why: The wrapper narrows the card, the negative margin pulls it over the image, and positioning lets it render above the image. #cards #spacing #positioning
- [1:04:04](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=3844s) Reassess font weight when substituting a typeface instead of assuming the same named weight will look equivalent. Why: The mockup's font appears heavier at medium weight, so he uses semibold in the system font to better match it. #typography #visual-hierarchy #design-implementation
- [1:17:19](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=4639s) Give an SPA's root container a minimum height of one viewport so its background fills short pages. Why: This fills the screen without requiring changes to the public HTML template, which may be inaccessible in some app setups. #layout #css #backgrounds
- [1:17:49](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=4669s) Choose a consistent margin direction, such as top and left, rather than mixing opposing margins throughout a layout. Why: He finds one-direction spacing easier to predict and prefers top margins because they position the element carrying the declaration. #spacing #css #maintainability
- [1:18:51](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=4731s) Let conditionally inserted notices carry the margin needed to separate themselves from surrounding content. Why: An error message should create space when it appears without making a neighboring element depend on whether that message exists. #spacing #forms #components

## Quotes

- [37:09](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=2229s) "So we always make sure that we're always draw and export our icons on square artboards"
- [43:24](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=2604s) "It's okay to remove the outline as long as you provide like a different focus style, yeah."
- [1:20:24](https://www.youtube.com/watch?v=0aTRN9CSCY0&t=4824s) "And that's just one less thing to think about."
