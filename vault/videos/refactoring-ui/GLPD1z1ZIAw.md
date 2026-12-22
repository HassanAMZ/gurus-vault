---
guru: refactoring-ui
id: GLPD1z1ZIAw
title: "Building a blog section for Tailwind UI"
date: 20200324
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 36:46
url: https://www.youtube.com/watch?v=GLPD1z1ZIAw
transcript: youtube-captions
tags: [responsive-design, components, tailwind, workflow, layout, spacing, cards, typography, visual-hierarchy, images, color, css, css-grid, landing-pages, content, flexbox, backgrounds, positioning, interaction, html]
---

# Building a blog section for Tailwind UI

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20200324 · 36:46 · [watch](https://www.youtube.com/watch?v=GLPD1z1ZIAw)

Adam builds a responsive, three-column blog section in Tailwind CSS from Steve's Figma design, starting with the mobile layout. He demonstrates spacing and typography choices, responsive width constraints, equal-height cards, and a layered background that makes the cards appear to overlap two sections.

## Lessons

- [4:23](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=263s) Build the mobile layout first, then add larger-screen changes after the basic card works. Why: He completes the single-column layout before checking the desktop breakpoint, where relatively few changes are needed. #responsive-design #components #tailwind
- [4:57](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=297s) Implement the content structure before tackling decorative background effects. Why: He identifies the two-tone background as the difficult part and postpones it so the content can be built independently. #workflow #layout #components
- [5:29](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=329s) Build one reusable card before duplicating it, separating the image from a content area with 24px padding. Why: All three cards share the same structure, so styling one first avoids repeating unfinished work. #components #spacing #cards
- [10:08](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=608s) Style the section heading with 36px type, 40px line height, tight tracking, extra-bold weight, and a dark gray. Why: These settings reproduce the heading treatment in Steve's design rather than relying on browser defaults. #typography #visual-hierarchy #tailwind
- [11:15](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=675s) Translate measured spacing into utilities: 64px section padding, 20px below the heading, and 48px before the cards. Why: He reads the Figma distances and maps them to py-16, mt-5, and mt-12. #spacing #layout #tailwind
- [12:24](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=744s) Use a 192px-tall, full-width image with object-cover inside an 8px-rounded card with overflow hidden. Why: This approximates the design's roughly 197px image height while keeping the photo cropped and contained by the rounded corners. #images #cards #tailwind
- [13:32](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=812s) Differentiate card text roles with a small indigo category, a 20px semibold dark title, and a lighter gray description. Why: He assigns separate size, weight, and color treatments to match the category, headline, and body hierarchy in the design. #visual-hierarchy #typography #color
- [16:09](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=969s) Prefer a consistent vertical-margin direction; use margin-top when you want the spacing utility to move its own element. Why: He finds this more direct than margin-bottom, which moves the following element, and avoids mixing directions around collapsing margins. #spacing #css #layout
- [17:45](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=1065s) Use CSS Grid and gap even for the mobile single-column card list. Why: One gap value controls every interval and carries over to the desktop grid without replacing individual card margins. #css-grid #spacing #responsive-design
- [19:17](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=1157s) Constrain the single-column card group to 512px and center it instead of letting it fill every available width. Why: The unconstrained cards look excessively wide at intermediate viewport sizes; the design specifies a 512px limit. #layout #responsive-design #cards
- [20:17](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=1217s) Keep the cards stacked until the 1024px breakpoint, then switch to three columns without automatically enlarging the type. Why: Steve's desktop design changes the column layout but retains the existing font sizes. #responsive-design #css-grid #typography
- [21:18](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=1278s) Remove the mobile max-width constraint when activating the three-column grid. Why: Keeping the narrow maximum width on the whole grid squeezes the desktop cards instead of letting them use the available space. #responsive-design #layout #tailwind
- [22:52](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=1372s) Review section spacing in a complete marketing page, not only in an isolated component preview. Why: He has found that sections with acceptable standalone spacing often need more separation when stacked together. #spacing #landing-pages #components
- [25:01](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=1501s) Test cards with descriptions of roughly two, three, and four lines before considering the layout finished. Why: Different content lengths expose misaligned author rows that identical placeholder content hides. #content #cards #layout
- [26:02](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=1562s) Use column flex layouts, a growing content area, and space-between to keep author rows aligned at the bottoms of equal-height cards. Why: Descriptions have different lengths, so natural document flow leaves the author blocks at different heights. #flexbox #cards #layout
- [32:05](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=1925s) Create a two-tone overlapping background with an absolute inset layer, then place the content in a separate relative wrapper. Why: A percentage-height white block over the gray background creates the split independently of the cards, while the wrapper keeps content above it. #backgrounds #positioning #landing-pages
- [34:14](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=2054s) Adjust the background split responsively so it does not land too close to the card image boundary. Why: He finds the halfway split visually awkward on larger screens and moves it to about two-thirds of the section height. #responsive-design #backgrounds #visual-hierarchy
- [34:44](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=2084s) Cap the overall section content at approximately 1280px on wide screens. Why: Zooming out reveals that the layout still needs an outer width constraint, beyond the earlier mobile card limit. #layout #responsive-design #landing-pages
- [35:16](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=2116s) If the author needs a separate link, make the image and main content clickable rather than wrapping the entire card in one link. Why: A whole-card anchor would conflict with the separate author anchor because links cannot be nested. #interaction #cards #html

## Quotes

- [16:09](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=969s) "I try to only use margin top or margin bottom"
- [22:52](https://www.youtube.com/watch?v=GLPD1z1ZIAw&t=1372s) "when you stack them together in a marketing page you end up wanting to have more space"
