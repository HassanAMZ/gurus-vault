---
guru: jen-simmons
id: EEOJZy_Gge4
title: "Flexibility & The Fold – new possibilities with CSS Grid"
date: 20180118
kind: video
format: teaching
value: high
channel: @LayoutLand
duration: 13:36
url: https://www.youtube.com/watch?v=EEOJZy_Gge4
transcript: youtube-captions
tags: [responsive-design, viewport, layout, data-visualization, interface-design, visual-hierarchy, navigation, css-grid, spacing, typography, debugging, intrinsic-sizing, overflow]
---

# Flexibility & The Fold – new possibilities with CSS Grid

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · video · 20180118 · 13:36 · [watch](https://www.youtube.com/watch?v=EEOJZy_Gge4)

Jen Simmons shows how CSS Grid can make layouts respond to viewport height as well as width, keeping important content visible together when space allows. Using an author’s homepage redesign, she demonstrates how fractional spacing, content-sized rows, and bounded image sizes create a layout that compresses in stages before scrolling becomes necessary.

## Lessons

- [2:35](https://www.youtube.com/watch?v=EEOJZy_Gge4&t=155s) Design around what fits inside the actual viewport rather than assuming a fixed position for the fold. Why: Viewport width, height, and aspect ratio vary, but modern CSS can adapt the composition to the available space. #responsive-design #viewport #layout
- [3:06](https://www.youtube.com/watch?v=EEOJZy_Gge4&t=186s) Size maps and data visualizations to fit fully within the viewport, even when they appear farther down a page. Why: A graphic can use the largest practical size without forcing users to scroll to see its remaining parts. #data-visualization #viewport #layout
- [3:37](https://www.youtube.com/watch?v=EEOJZy_Gge4&t=217s) Keep related application controls visible together by adjusting their size or arrangement to the available space. Why: Toolbars, buttons, and other interactive elements may need to remain in the same view to work well as a group. #interface-design #responsive-design #layout
- [6:15](https://www.youtube.com/watch?v=EEOJZy_Gge4&t=375s) Let secondary decorative graphics shrink on short screens so navigation and other important content remain visible. Why: In the homepage example, the house illustration is less important than the links and can surrender space first. #visual-hierarchy #navigation #responsive-design
- [7:15](https://www.youtube.com/watch?v=EEOJZy_Gge4&t=435s) Use a single-column grid when the main task is distributing vertical space; multiple columns are unnecessary. Why: The demonstrated layout gets its flexibility from row sizing rather than horizontal placement. #css-grid #spacing #layout
- [8:15](https://www.youtube.com/watch?v=EEOJZy_Gge4&t=495s) Use empty 3fr and 1fr rows to divide leftover vertical space into 75% above the content and 25% below. Why: After the middle rows receive their required space, the browser distributes the remainder in a 3:1 ratio. #css-grid #spacing #viewport
- [9:16](https://www.youtube.com/watch?v=EEOJZy_Gge4&t=556s) Use max-content for the headline row and account for the headline’s margins when evaluating its height. Why: In the example, that row accommodates both the heading and its top and bottom margins. #css-grid #typography #spacing
- [9:47](https://www.youtube.com/watch?v=EEOJZy_Gge4&t=587s) Inspect margins inside nested navigation elements before changing grid sizing to remove unexpected space. Why: The apparent extra navigation height comes from margins on the unordered list and list items. #css-grid #debugging #spacing
- [11:47](https://www.youtube.com/watch?v=EEOJZy_Gge4&t=707s) Combine empty fr rows with a minmax(100px, 350px) graphic row to make the layout compress in two stages. Why: The empty spacing rows shrink to zero first; only then does the graphic shrink from 350px toward its 100px minimum. #css-grid #responsive-design #intrinsic-sizing
- [12:18](https://www.youtube.com/watch?v=EEOJZy_Gge4&t=738s) Allow vertical scrolling once flexible elements reach their minimum sizes instead of continuing to squeeze essential content. Why: After the graphic reaches 100px, the headline and navigation retain their heights, so further viewport reduction produces overflow. #overflow #responsive-design #navigation

## Cases

- [4:40](https://www.youtube.com/watch?v=EEOJZy_Gge4&t=280s) **Author’s book and writing website**: The existing homepage uses a fixed-width layout, while a conventional responsive version still ignores viewport height. → In her demonstration redesign, Simmons uses CSS Grid to adapt the homepage in both dimensions. Flexible empty rows collapse first, then the decorative house shrinks, preserving the headline and navigation until scrolling is necessary. #css-grid #responsive-design #visual-hierarchy

## Quotes

- [6:15](https://www.youtube.com/watch?v=EEOJZy_Gge4&t=375s) "the entire layout responds to both the horizontal and the vertical direction"
- [11:47](https://www.youtube.com/watch?v=EEOJZy_Gge4&t=707s) "by combining fr units in a min max definition we end up with a kind of two-stage responsiveness"
