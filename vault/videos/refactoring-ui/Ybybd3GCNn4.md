---
guru: refactoring-ui
id: Ybybd3GCNn4
title: "Designing with Tailwind CSS: The Utility-First Workflow"
date: 20190810
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 12:07
url: https://www.youtube.com/watch?v=Ybybd3GCNn4
transcript: youtube-captions
tags: [color, landing-pages, tailwind, spacing, layout, design-systems, sizing, images, shadows, components, typography, visual-hierarchy, branding, html, css, visual-consistency, workflow]
---

# Designing with Tailwind CSS: The Utility-First Workflow

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20190810 · 12:07 · [watch](https://www.youtube.com/watch?v=Ybybd3GCNn4)

This video builds a simple splash page using Tailwind’s default utility classes rather than custom CSS. It demonstrates how constrained spacing and color scales, typography, image treatments, and button styling work together to create a cohesive visual hierarchy.

## Lessons

- [0:30](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=30s) Use a very light gray background, such as gray-100 in the demonstrated palette, for a subtly off-white page. Why: The palette’s numbered shades make it easy to choose a consistent light or dark treatment across colors. #color #landing-pages #tailwind
- [1:30](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=90s) Choose padding from the shared spacing scale, and use px and py when horizontal and vertical spacing need to differ. Why: The same proportional scale provides predictable spacing without requiring custom values for each element. #spacing #layout #tailwind
- [2:01](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=121s) Use increasingly coarse spacing choices at larger sizes instead of fine-tuning every pixel. Why: Too many near-identical choices make designing harder; larger gaps in the scale prevent unproductive tweaking. #spacing #design-systems
- [3:01](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=181s) Size a logo with a height utility such as h-10 rather than letting it occupy the full available width. Why: The initial full-width logo is too tall for the intended composition. #layout #sizing #landing-pages
- [4:02](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=242s) Combine rounded corners with a diffused shadow to soften and visually lift a hero image. Why: The demonstrated rounded-lg and shadow-xl treatments give the image a softer shape and separation from the page. #images #shadows #components
- [5:35](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=335s) Judge heading size by its line wrapping, then add a stronger weight such as 700. Why: The selected size produces a pleasing wrap, while the default regular weight feels too light for a heading. #typography #visual-hierarchy #landing-pages
- [6:05](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=365s) Use a near-black gray for headings when pure black feels too harsh. Why: The darkest gray looks softer and less unnatural than the default black in this design. #color #typography
- [6:36](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=396s) Tighten line height for a large, multiline heading rather than keeping the default spacing. Why: The large text initially has more vertical separation than it needs; leading-tight brings the lines together without over-compressing them. #typography #spacing #visual-hierarchy
- [7:07](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=427s) Wrap a key heading phrase in a span and give it an accent color drawn from the logo. Why: This allows selective emphasis while keeping the heading’s accent consistent with the brand palette. #color #branding #visual-hierarchy
- [8:09](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=489s) Keep supporting copy close to its heading and use a lighter gray than the heading. Why: Tighter spacing makes the paragraph feel attached, while reduced color emphasis prevents it from competing with the headline. #spacing #typography #visual-hierarchy
- [8:39](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=519s) Implement a button-shaped CTA as a link when it navigates to another page rather than submitting a form. Why: The element should match the action it performs, even when its visual styling resembles a button. #components #html #landing-pages
- [9:39](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=579s) Set a button-styled link to inline-block before adding padding, then pair its colored background with readable text. Why: An ordinary inline link does not accommodate the intended padded button box properly. #components #css #spacing
- [10:09](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=609s) Match the CTA’s corner treatment to the hero image, and increase padding if rounded corners make the button feel too small. Why: Rounding removes visible corner area, so the demonstrated button needs more padding to retain a substantial appearance. #components #spacing #visual-consistency
- [10:39](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=639s) Use a less pronounced shadow on the CTA than on the large hero image. Why: The demonstrated shadow-lg gives the button a diffused lift without matching the image’s stronger shadow-xl treatment. #shadows #components #visual-hierarchy
- [10:39](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=639s) Add letter spacing when using uppercase button labels. Why: Uppercase text often needs extra space between letters to remain easy to read. #typography #components
- [11:09](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=669s) After making a CTA label uppercase and semibold, reassess its size and reduce it if it feels oversized. Why: The combined capitalization and heavier weight make the label appear larger; text-sm restores the intended balance. #typography #components #visual-hierarchy
- [11:40](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=700s) Build a custom-looking first pass from default utilities before reaching for custom CSS (*Utility-first CSS*). Why: The completed splash page uses only built-in utilities for its spacing, colors, type, corners, and shadows. #tailwind #workflow #landing-pages

## Quotes

- [10:39](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=639s) "when you uppercase text you often need to add a little bit of letter spacing"
- [11:40](https://www.youtube.com/watch?v=Ybybd3GCNn4&t=700s) "we did all of this work without actually having to write a single line of custom CSS"
