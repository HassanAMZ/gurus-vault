---
guru: jen-simmons
id: OxrsO4aIjyc
title: "CSS Grid like you are Jan Tschichold"
date: 20180206
kind: video
format: teaching
value: high
channel: @LayoutLand
duration: 13:50
url: https://www.youtube.com/watch?v=OxrsO4aIjyc
transcript: youtube-captions
tags: [css-grid, progressive-enhancement, layout, responsive-design, content, devtools, debugging, transforms, breakpoints, html, decoration, borders, placement, syntax, auto-placement, alignment, spacing, typography, intrinsic-layout, writing-modes, track-sizing]
---

# CSS Grid like you are Jan Tschichold

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · video · 20180206 · 13:50 · [watch](https://www.youtube.com/watch?v=OxrsO4aIjyc)

Jen Simmons recreates an early-20th-century graphic design using CSS Grid, showing how expressive layouts can remain responsive to viewport size and changing content. She explains grid placement, alignment, flexible track sizing, decorative elements, and why writing modes work better than transforms when sideways text needs to influence the surrounding layout.

## Lessons

- [1:01](https://www.youtube.com/watch?v=OxrsO4aIjyc&t=61s) Build on normal document flow so browsers without Grid still receive a readable fallback layout. Why: Her experimental design appears in Grid-capable browsers, while the same content naturally forms a conventional layout without Grid. #css-grid #progressive-enhancement #layout
- [2:03](https://www.youtube.com/watch?v=OxrsO4aIjyc&t=123s) Test an art-directed layout against both viewport changes and unexpected amounts of content. Why: A web composition must adapt when its container changes size or its text becomes longer or shorter than originally planned. #responsive-design #content #layout
- [2:34](https://www.youtube.com/watch?v=OxrsO4aIjyc&t=154s) Use the browser's Grid overlay to inspect track lines and locate the element that establishes the grid. Why: The Layout panel exposes the grid visually and links directly to its container, making placement rules easier to understand. #css-grid #devtools #debugging
- [3:05](https://www.youtube.com/watch?v=OxrsO4aIjyc&t=185s) Apply the composition's negative 45-degree rotation only at viewport widths with enough room. Why: Her smaller-screen layout omits the rotation, while larger viewports enable it once sufficient space is available. #responsive-design #transforms #breakpoints
- [4:06](https://www.youtube.com/watch?v=OxrsO4aIjyc&t=246s) Place each grid item's outer box; its nested content does not independently participate in that parent grid. Why: In the example, a content wrapper occupies a grid area as one item rather than exposing all its internal pieces for placement. #css-grid #html #layout
- [4:36](https://www.youtube.com/watch?v=OxrsO4aIjyc&t=276s) For a decorative rule with no suitable content box, place and style a separate element on the grid. Why: The grid lines themselves cannot be styled in the demonstrated implementation, so the red rule needs an element to carry its border. #css-grid #decoration #borders
- [6:42](https://www.youtube.com/watch?v=OxrsO4aIjyc&t=402s) Use grid line numbers to define spans: grid-column: 3 / 6 covers three columns, and grid-row: 5 occupies one row. Why: The column endpoints define the span, while an omitted row endpoint defaults to the next grid line. #css-grid #placement #syntax
- [7:43](https://www.youtube.com/watch?v=OxrsO4aIjyc&t=463s) Specify only the placement axes you need and let Grid auto-placement resolve the rest. Why: Her first heading has explicit column placement but no row placement, so the auto-placement algorithm finds its row. #css-grid #auto-placement #layout
- [8:14](https://www.youtube.com/watch?v=OxrsO4aIjyc&t=494s) Treat a grid area and its content as separate sizes, then use alignment to position the content within that area. Why: Unlike the older column frameworks she compares it with, Grid allows content to be smaller than its allocated rows or columns. #css-grid #alignment #spacing
- [9:15](https://www.youtube.com/watch?v=OxrsO4aIjyc&t=555s) Do not rely on a rotation transform when sideways text must determine surrounding track sizes. Why: Transforms change the visual presentation without changing layout calculations, so the rotated heading would not reserve the needed space. #transforms #typography #intrinsic-layout
- [11:18](https://www.youtube.com/watch?v=OxrsO4aIjyc&t=678s) Use writing-mode: vertical-rl for sideways text that participates in layout and stacks additional lines from right to left. Why: Writing modes support vertical text flow, giving her the desired heading orientation while allowing its dimensions to affect the grid. #writing-modes #typography #css-grid
- [12:18](https://www.youtube.com/watch?v=OxrsO4aIjyc&t=738s) Mix auto and fractional tracks to combine content-driven sizing with proportional structure. Why: Her columns use auto, 1fr, 1fr, 1fr, and 0.5fr; her rows use auto, 1fr, 1fr, auto, and auto to balance equal tracks with content-sized ones. #css-grid #track-sizing #intrinsic-layout
- [13:20](https://www.youtube.com/watch?v=OxrsO4aIjyc&t=800s) Change item placement at breakpoints while preserving enough space for content to remain intact without overlap. Why: The example rearranges its items at different widths rather than forcing one fixed composition into every viewport. #responsive-design #breakpoints #css-grid

## Quotes

- [9:15](https://www.youtube.com/watch?v=OxrsO4aIjyc&t=555s) "transforms don't alter the calculations of the layout"
- [13:20](https://www.youtube.com/watch?v=OxrsO4aIjyc&t=800s) "always allow the content to not overlap to be fully itself"
