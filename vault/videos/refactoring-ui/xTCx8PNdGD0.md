---
guru: refactoring-ui
id: xTCx8PNdGD0
title: "Building Workcation with Tailwind CSS (Part 6)"
date: 20190627
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 53:11
url: https://www.youtube.com/watch?v=xTCx8PNdGD0
transcript: youtube-captions
tags: [responsive-design, layout, tailwind, design-tokens, components, typography, spacing, landing-pages, css, code-organization, color, interaction, visual-hierarchy, images, svg, maintainability]
---

# Building Workcation with Tailwind CSS (Part 6)

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20190627 · 53:11 · [watch](https://www.youtube.com/watch?v=xTCx8PNdGD0)

Adam builds a responsive landing-page hero in Tailwind CSS, starting with a stacked mobile layout and adapting it into a split text-and-image layout on desktop. He demonstrates typography adjustments, controlled image cropping, width constraints, responsive line breaks, and an SVG diagonal overlay, while exposing the complexity of reusing one image across very different layouts.

## Lessons

- [5:14](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=314s) Implement the mobile layout first, then work upward through the breakpoints. Why: Starting with the stacked version establishes the basic content and styling before introducing desktop positioning. #responsive-design #layout #tailwind
- [10:56](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=656s) Use matching design tokens in Figma and Tailwind for details such as corner radii and shadows. Why: The mockup already uses Tailwind-compatible styles, allowing its image treatment to map directly to rounded-lg and shadow-xl. #design-tokens #components #tailwind
- [12:58](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=778s) Tighten the line height of large, multiline headlines instead of keeping the default text spacing. Why: The default leaves excessive space between the headline lines; leading-tight produces a more cohesive heading. #typography #spacing #landing-pages
- [16:07](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=967s) Give a navigation link inline-block display before styling it as a padded call-to-action. Why: An ordinary inline link does not handle the intended button-like padding and layout as reliably. #components #css #landing-pages
- [17:39](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=1059s) Order utility classes with display and spacing first, then visual treatments such as color, rounding, and shadows. Why: Layout-affecting properties change surrounding elements, while decorative properties have less structural impact. #tailwind #css #code-organization
- [18:40](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=1120s) Add an explicit hover treatment to the primary call-to-action, such as a lighter background shade. Why: Changing the indigo shade gives the otherwise static link a visible response to pointer interaction. #components #color #interaction
- [20:46](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=1246s) Increase the hero headline from 30px to 36px at the 640px breakpoint rather than keeping one size everywhere. Why: The wider layout has room for a larger heading while retaining the same basic stacked composition. #typography #responsive-design #landing-pages
- [21:21](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=1281s) Reassess font weight visually when substituting a different typeface. Why: The replacement font looks lighter at the same nominal weight, so switching the headline to bold better matches the intended appearance. #typography #visual-hierarchy
- [21:52](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=1312s) Control headline wrapping with a line break that is hidden by default and displayed from the small breakpoint upward. Why: A wider screen can fit more words on one line, but that automatic wrapping may weaken the intended headline composition. #typography #responsive-design #tailwind
- [22:59](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=1379s) Pair a fixed image height and full width with object-cover and object-center to crop without distortion. Why: Explicit dimensions alone warp the photo; object-fit fills the area proportionally and lets the excess image extend beyond the crop. #images #css #responsive-design
- [24:34](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=1474s) Keep a successful narrow layout centered at a maximum width until there is enough space for a genuinely different layout. Why: Available screen space does not need to be filled; stretching the composition at every intermediate size can make it worse. #layout #spacing #responsive-design
- [29:38](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=1778s) Use desktop-only absolute positioning to move an image out of a stacked content sequence into a side panel. Why: The image sits between the logo and headline on mobile, making simple flex reordering insufficient for the desired two-column desktop structure. #layout #css #responsive-design
- [34:23](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=2063s) Adjust the image focal position at desktop sizes instead of assuming a centered crop always works. Why: The tall side-panel crop frames the subject better with left alignment, although the result still varies with viewport proportions. #images #responsive-design #layout
- [35:26](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=2126s) For a flush 7/12 text and 5/12 image split, remove outer horizontal padding and apply padding inside the text section. Why: Padding on the outer container makes the fractional widths reference different usable spaces and leaves an unwanted gap beside the image. #layout #spacing #css
- [37:35](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=2255s) Create a diagonal image edge by overlaying an SVG triangle filled with the page background color. Why: A small polygon placed over the image achieves the cutout without elaborate CSS shape techniques. #svg #images #landing-pages
- [43:46](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=2626s) Set preserveAspectRatio="none" when an SVG overlay must stretch to fill a tall, narrow area. Why: The SVG otherwise preserves its original proportions, preventing the triangle from covering the full intended height. #svg #css #layout
- [48:07](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=2887s) Consider separate mobile and desktop image elements when sharing one element creates excessive positioning complexity. Why: Reusing a single image across radically different markup positions made a supposedly quick responsive demonstration much harder to implement. #responsive-design #components #maintainability

## Quotes

- [24:34](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=1474s) "just cuz you have a bunch of space doesn't mean you have to fill all the space right"
- [47:34](https://www.youtube.com/watch?v=xTCx8PNdGD0&t=2854s) "there's a surprising amount of complexity here"
