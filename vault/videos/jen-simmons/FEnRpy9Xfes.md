---
guru: jen-simmons
id: FEnRpy9Xfes
title: "Basics of CSS Grid: The Big Picture"
date: 20180213
kind: video
format: teaching
value: high
channel: @LayoutLand
duration: 15:25
url: https://www.youtube.com/watch?v=FEnRpy9Xfes
transcript: youtube-captions
tags: [css-grid, html, layout, page-layout, nested-grids, subgrid, browser-support, flexbox, components, cards, grid-areas, writing-modes, internationalization, spacing, tracks, placement, grid-lines, auto-placement, styling, visual-design, art-direction, decoration]
---

# Basics of CSS Grid: The Big Picture

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · video · 20180213 · 15:25 · [watch](https://www.youtube.com/watch?v=FEnRpy9Xfes)

Jen explains the mental model behind CSS Grid: containers, direct-child items, tracks, cells, areas, gaps, and numbered lines. She shows how to combine nested grids with Flexbox, distinguish explicit from browser-created tracks, and style elements rather than the invisible grid itself, while describing limitations of Grid Level 1 at the time of recording.

## Lessons

- [2:05](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=125s) Plan the HTML hierarchy around placement: only a grid container's direct children become items on that grid. Why: A grid on the body can position its header, main, aside, and footer, but not elements nested inside the article. #css-grid #html #layout
- [2:37](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=157s) Avoid stray text directly inside a grid container when you need explicit control over every item. Why: The browser wraps direct text content in anonymous items and places those on the grid too. #css-grid #html #layout
- [4:37](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=277s) Define separate grids for page structure and nested content instead of expecting one grid to govern the whole page. Why: An article needs its own grid to arrange its headings, paragraphs, and figures because the body grid cannot reach those descendants. #css-grid #page-layout #nested-grids
- [5:39](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=339s) For the Grid Level 1 environment described in this video, use nested grids rather than relying on subgrid. Why: At the time of recording, subgrid was still being discussed and was not available in browsers. #css-grid #subgrid #browser-support
- [6:40](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=400s) Let an element be both a grid item and a Flexbox container when its outer and inner layouts have different needs. Why: A list item can participate in its parent's grid while arranging its own image and paragraph with Flexbox. #css-grid #flexbox #components
- [7:12](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=432s) For the demonstrated card collection, use Grid to arrange the cards and Flexbox to arrange each card's contents. Why: The overall card layout is better served by Grid, while the simpler arrangement inside each card works well with Flexbox. #cards #css-grid #flexbox
- [8:12](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=492s) Design each grid area as a rectangle containing one or more cells; an L-shaped area is invalid. Why: Grid Level 1 permits rectangular areas only, so an irregular composition must be assembled from separate rectangles. #css-grid #grid-areas #layout
- [9:13](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=553s) Account for writing mode when reasoning about rows and columns, and use tracks as the generic term for either. Why: In a vertical writing mode, columns run horizontally and rows vertically, while track-definition rules remain the same. #css-grid #writing-modes #internationalization
- [9:44](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=584s) Use gaps for empty spacing; if a narrow space must contain content, define it as a track instead. Why: Gaps default to zero and cannot contain content, whereas narrow tracks can hold elements. #css-grid #spacing #tracks
- [10:47](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=647s) Calculate placement using boundary lines: spanning from line 3 to line 5 covers two columns, not three. Why: CSS Grid numbers the lines around tracks, unlike older layout frameworks that commonly numbered the columns themselves. #css-grid #placement #grid-lines
- [11:20](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=680s) Use negative line numbers to target boundaries from the end of the explicit grid, with -1 marking its final line. Why: Negative numbering counts backward across the same grid rather than extending from a zero point like Cartesian coordinates. #css-grid #grid-lines #placement
- [12:21](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=741s) Distinguish tracks you declare explicitly from tracks the browser creates implicitly. Why: If you define columns but omit rows, the browser can automatically create the rows needed for the content. #css-grid #tracks #auto-placement
- [13:23](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=803s) Apply borders, backgrounds, and other visual styling to HTML elements rather than expecting grid cells to render them. Why: In Grid Level 1, the grid is a CSS layout structure, not a collection of directly styleable elements. #css-grid #styling #visual-design
- [14:24](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=864s) To add a decorative stripe or rule across otherwise empty grid space, place an element there and style it. Why: A positioned element can span the required track or area and carry the background or border that empty grid cells cannot. #css-grid #art-direction #decoration

## Quotes

- [10:15](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=615s) "grid gaps are by definition void of all content"
- [13:23](https://www.youtube.com/watch?v=FEnRpy9Xfes&t=803s) "the grid itself exists in CSS only"
