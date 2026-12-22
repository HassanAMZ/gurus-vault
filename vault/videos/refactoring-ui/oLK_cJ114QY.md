---
guru: refactoring-ui
id: oLK_cJ114QY
title: "Rebuilding Allbirds.com with Tailwind CSS (Part 2)"
date: 20201202
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:04:28
url: https://www.youtube.com/watch?v=oLK_cJ114QY
transcript: youtube-captions
tags: [typography, visual-hierarchy, css, color, animation, components, accessibility, spacing, layout, tailwind, forms, debugging, responsive, testing, css-grid, images, workflow, prototyping, ecommerce]
---

# Rebuilding Allbirds.com with Tailwind CSS (Part 2)

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20201202 · 1:04:28 · [watch](https://www.youtube.com/watch?v=oLK_cJ114QY)

This live coding session rebuilds an Allbirds product listing with Tailwind CSS, refining typography, product controls, a newsletter form, and responsive layouts. It teaches practical techniques for keyboard focus states, image overlays, square thumbnails, and debugging borders or rings hidden beneath images.

This is a 1:04:28 video. These are selected points only; watch it for the full teaching.

## Lessons

- [3:35](https://www.youtube.com/watch?v=oLK_cJ114QY&t=215s) When substituting a brand font, compare letterforms as well as weight, then retune typography throughout the interface. Why: Quicksand resembles the original font more closely than Poppins, but its lighter appearance requires heavier headings and body text. #typography #visual-hierarchy
- [4:36](https://www.youtube.com/watch?v=oLK_cJ114QY&t=276s) Fade between gradient backgrounds by stacking two gradient layers and animating the upper layer's opacity. Why: He explains that a direct transition between gradient background images does not produce the desired animation. #css #color #animation
- [12:21](https://www.youtube.com/watch?v=oLK_cJ114QY&t=741s) Rotate a decorative child element rather than the interactive button itself. Why: Rotating the entire color-selector button also rotates its focus treatment, producing an awkward keyboard-focus appearance. #components #accessibility #css
- [13:23](https://www.youtube.com/watch?v=oLK_cJ114QY&t=803s) When replacing a browser outline, provide an explicit focus ring with a contrasting color and an offset. Why: He recreates the color selector's focus treatment with a two-pixel dark ring and a one-pixel offset before removing the default outline. #accessibility #components #color
- [15:32](https://www.youtube.com/watch?v=oLK_cJ114QY&t=932s) Translate estimated pixel spacing into nearby spacing-scale values rather than inventing a value for every gap. Why: For a product-card gap estimated at 52–56 pixels, he compares spacing values 12, 14, and 16, then chooses space-y-14. #spacing #layout #tailwind
- [26:22](https://www.youtube.com/watch?v=oLK_cJ114QY&t=1582s) If an input's blue focus treatment survives outline removal, check whether the forms plugin is adding a ring. Why: The unexpected blue treatment comes from the Tailwind forms plugin, so removing the outline alone does not work; the ring must also be disabled. #forms #debugging #tailwind
- [29:09](https://www.youtube.com/watch?v=oLK_cJ114QY&t=1749s) Give keyboard focus the same high-contrast button treatment used for hover. Why: The reference signup button switches to a white background with dark text on both hover and focus, and he reproduces the focus styling. #accessibility #components #color
- [31:17](https://www.youtube.com/watch?v=oLK_cJ114QY&t=1877s) After building the narrow mobile layout, test it immediately below the next breakpoint before adding larger-screen changes. Why: He checks the page at 639 pixels to confirm the mobile layout still makes sense just below Tailwind's 640-pixel breakpoint. #responsive #layout #testing
- [34:54](https://www.youtube.com/watch?v=oLK_cJ114QY&t=2094s) Keep the browser's default focus indicator when a custom treatment is unnecessary. Why: He verifies that the chevron button already has an accessible browser focus style and leaves it intact. #accessibility #components
- [35:25](https://www.youtube.com/watch?v=oLK_cJ114QY&t=2125s) Use responsive breakpoints to change component structure, not just enlarge the mobile version. Why: At roughly 768 pixels, the reference introduces a large product preview; he subsequently adds an md grid and hides that preview below md. #responsive #css-grid #components
- [45:17](https://www.youtube.com/watch?v=oLK_cJ114QY&t=2717s) Constrain an image gradient to the bottom half using absolute positioning when percentage height is unreliable. Why: The half-height approach runs into parent-height constraints; combining inset-0 with top-1/2 produces the intended lower-half overlay. #css #layout #images
- [46:19](https://www.youtube.com/watch?v=oLK_cJ114QY&t=2779s) Separate an overlay's positioning wrapper from the element that styles its text. Why: He uses an outer element for bottom positioning and an inner element for padding, weight, size, and color so the two concerns can be adjusted independently. #components #typography #layout
- [50:09](https://www.youtube.com/watch?v=oLK_cJ114QY&t=3009s) Use an aspect-ratio constraint for square thumbnails that must share a flexible row. Why: He combines equal flex growth, min-width zero, and a 1:1 aspect ratio rather than relying on fixed thumbnail dimensions. #responsive #images #layout
- [57:00](https://www.youtube.com/watch?v=oLK_cJ114QY&t=3420s) If an image covers an inset selection ring, render the ring on an absolutely positioned overlay above the image. Why: Hiding the image reveals that the parent's ring exists underneath it; an inset-zero span brings the selected-state treatment above the image. #components #debugging #css
- [59:14](https://www.youtube.com/watch?v=oLK_cJ114QY&t=3554s) During an exploratory rebuild, prioritize the major layout and interaction techniques before polishing every small discrepancy. Why: After spending substantial time on thumbnail states, he explicitly moves on rather than perfecting every remaining focus detail. #workflow #prototyping

## Quotes

- [12:21](https://www.youtube.com/watch?v=oLK_cJ114QY&t=741s) "let's not rotate the actual button because it's just a weird thing to do in hindsight"
- [59:14](https://www.youtube.com/watch?v=oLK_cJ114QY&t=3554s) "we could spend all day on every detail"
- [1:03:27](https://www.youtube.com/watch?v=oLK_cJ114QY&t=3807s) "it's crazy how much work goes into just building one little page"
