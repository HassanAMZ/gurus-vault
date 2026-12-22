---
guru: jen-simmons
id: qNtJ5p3h2A4
title: "Responsive Mondrian – a demo of CSS Grid"
date: 20180123
kind: video
format: teaching
value: high
channel: @LayoutLand
duration: 13:26
url: https://www.youtube.com/watch?v=qNtJ5p3h2A4
transcript: youtube-captions
tags: [layout, art-direction, asymmetry, html, accessibility, images, css-grid, content, responsive, intrinsic-layout, sizing, auto-placement, visual-order, dense-packing, experimentation]
---

# Responsive Mondrian – a demo of CSS Grid

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · video · 20180123 · 13:26 · [watch](https://www.youtube.com/watch?v=qNtJ5p3h2A4)

Jen Simmons recreates a Mondrian painting as a responsive website to demonstrate asymmetrical layouts with CSS Grid. She explains content-first HTML, automatically adapting columns, item spans, and dense packing that rearranges blocks without media queries or explicit placement.

## Lessons

- [2:02](https://www.youtube.com/watch?v=qNtJ5p3h2A4&t=122s) Explore asymmetrical compositions instead of defaulting to mirror-symmetrical page layouts. Why: Mondrian's unequal blocks suggest alternatives to the symmetrical arrangements common on websites. #layout #art-direction #asymmetry
- [3:03](https://www.youtube.com/watch?v=qNtJ5p3h2A4&t=183s) Represent meaningful visual content with HTML images rather than recreating everything in CSS. Why: Separate image elements preserve the painting's brushstrokes and allow alternative text for screen-reader users. #html #accessibility #images
- [4:04](https://www.youtube.com/watch?v=qNtJ5p3h2A4&t=244s) Establish HTML that conveys the essential content or interface before adding layout styles. Why: The demonstration first presents the images in normal flow, then applies Grid without changing their underlying representation. #html #css-grid #content
- [5:39](https://www.youtube.com/watch?v=qNtJ5p3h2A4&t=339s) Use repeat(auto-fit, minmax(80px, 1fr)) to let available width determine the column count. Why: The browser adds or removes columns at the 80-pixel minimum, while equal fractional units distribute remaining space without media queries. #css-grid #responsive #intrinsic-layout
- [6:42](https://www.youtube.com/watch?v=qNtJ5p3h2A4&t=402s) Set grid-auto-rows: 80px to give automatically created rows a consistent height. Why: Grid can determine how many rows are needed while the declaration keeps every row 80 pixels tall. #css-grid #sizing #layout
- [7:43](https://www.youtube.com/watch?v=qNtJ5p3h2A4&t=463s) Size selected items with row and column spans, but leave their positions to Grid's auto-placement algorithm. Why: An item can span four columns and four rows while the browser relocates it as the available column count changes. #css-grid #responsive #auto-placement
- [10:18](https://www.youtube.com/watch?v=qNtJ5p3h2A4&t=618s) Use grid-auto-flow: dense to backfill gaps, recognizing that visual order can differ from HTML order. Why: A later, smaller item can occupy a hole that an earlier, larger item could not fit, producing a more tightly packed layout. #css-grid #visual-order #dense-packing
- [12:22](https://www.youtube.com/watch?v=qNtJ5p3h2A4&t=742s) Use experimental compositions to discover layout behavior before applying the techniques to practical projects. Why: Recreating paintings revealed surprising Grid behavior and allowed many variations to be explored quickly. #experimentation #css-grid #art-direction

## Quotes

- [7:13](https://www.youtube.com/watch?v=qNtJ5p3h2A4&t=433s) "what we're not doing is telling them where to go on the grid"
- [12:22](https://www.youtube.com/watch?v=qNtJ5p3h2A4&t=742s) "I learn a lot doing these experiments"
