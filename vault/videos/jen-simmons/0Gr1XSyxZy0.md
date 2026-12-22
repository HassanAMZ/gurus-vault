---
guru: jen-simmons
id: 0Gr1XSyxZy0
title: "9 Biggest Mistakes with CSS Grid"
date: 20180717
kind: video
format: teaching
value: high
channel: @LayoutLand
duration: 14:21
url: https://www.youtube.com/watch?v=0Gr1XSyxZy0
transcript: youtube-captions
tags: [css-grid, flexbox, floats, layout, intrinsic-layouts, responsive-design, sizing, breakpoints, grid-lines, placement, columns, rows, spacing, art-direction, design-systems, branding, browser-support, progressive-enhancement, experimentation, learning]
---

# 9 Biggest Mistakes with CSS Grid

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · video · 20180717 · 14:21 · [watch](https://www.youtube.com/watch?v=0Gr1XSyxZy0)

Jen Simmons explains nine common mistakes that limit what designers and developers can achieve with CSS Grid. She teaches how to combine layout tools, size layouts around content, use rows creatively, avoid unnecessary frameworks, support older browsers, and learn through experimentation.

## Lessons

- [0:31](https://www.youtube.com/watch?v=0Gr1XSyxZy0&t=31s) Combine Grid, Flexbox, and floats rather than treating Grid as a replacement for the other tools. Why: Each handles different layout needs; nested layouts can mix them, while floats remain useful for wrapping content around shapes. #css-grid #flexbox #floats #layout
- [2:01](https://www.youtube.com/watch?v=0Gr1XSyxZy0&t=121s) Mix fixed and flexible sizing instead of assigning percentage widths to every column and gap (*Intrinsic Web Design*). Why: Different parts of a layout can adapt at different rates; percentages remain useful when matching an existing percentage-based fallback. #intrinsic-layouts #responsive-design #sizing #css-grid
- [3:32](https://www.youtube.com/watch?v=0Gr1XSyxZy0&t=212s) Use minmax() with repeat(auto-fit, ...) or repeat(auto-fill, ...) to adapt columns without a media query for every change. Why: These patterns let layouts respond to available space and content, reducing manually maintained breakpoint rules. #css-grid #responsive-design #breakpoints
- [4:35](https://www.youtube.com/watch?v=0Gr1XSyxZy0&t=275s) Treat Grid placement numbers as line numbers: four columns have five lines, and lines 1 through 5 span four columns. Why: Unlike older column-based frameworks, CSS Grid numbers the boundaries between tracks rather than the columns themselves. #css-grid #grid-lines #placement
- [5:35](https://www.youtube.com/watch?v=0Gr1XSyxZy0&t=335s) Choose column counts and widths for the design rather than automatically using 12 equal columns. Why: Twelve-column conventions simplified manual percentage calculations; Grid can calculate seven, eleven, thirteen, or unequal columns. #css-grid #columns #layout
- [7:10](https://www.youtube.com/watch?v=0Gr1XSyxZy0&t=430s) Size rows deliberately to distribute extra vertical space, while generally keeping them large enough for their content. Why: Content-sized rows are useful defaults, but explicit row sizing and empty rows enable whitespace and composition that respond to viewport height. #css-grid #rows #spacing #art-direction
- [9:11](https://www.youtube.com/watch?v=0Gr1XSyxZy0&t=551s) Build a content- and brand-specific layout system in plain CSS instead of defaulting to a prefabricated Grid framework. Why: Reusable preset layouts can make sites look alike, whereas custom CSS can fit the actual users, interface, and content. #design-systems #css-grid #branding #layout
- [11:15](https://www.youtube.com/watch?v=0Gr1XSyxZy0&t=675s) Use progressive enhancement to support browsers without Grid rather than waiting for every browser to support it (*Progressive Enhancement*). Why: Fallback CSS can serve older browsers while capable browsers receive Grid; delaying learning until Internet Explorer disappears could mean waiting years. #css-grid #browser-support #progressive-enhancement
- [12:48](https://www.youtube.com/watch?v=0Gr1XSyxZy0&t=768s) Practice Grid outside shipping deadlines by recreating layouts inspired by posters, design books, or paintings. Why: Open-ended experiments reveal capabilities and visual possibilities that deadline-driven production work may leave unexplored. #experimentation #art-direction #css-grid #learning

## Quotes

- [4:35](https://www.youtube.com/watch?v=0Gr1XSyxZy0&t=275s) "the numbers are the lines"
- [9:42](https://www.youtube.com/watch?v=0Gr1XSyxZy0&t=582s) "you don't need a framework"
