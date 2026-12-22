---
guru: jen-simmons
id: -hmOZU7Zk10
title: "Innovative & Practical Graphic Design with CSS Grid"
date: 20180201
kind: video
format: teaching
value: high
channel: @LayoutLand
duration: 14:20
url: https://www.youtube.com/watch?v=-hmOZU7Zk10
transcript: youtube-captions
tags: [semantic-html, css-grid, layout, accessibility, headings, source-order, testing, browser-support, progressive-enhancement, fallbacks, css, debugging, developer-tools, viewport-units, sizing, placement, grid-lines, nesting, nested-grids, alignment, writing-modes]
---

# Innovative & Practical Graphic Design with CSS Grid

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · video · 20180201 · 14:20 · [watch](https://www.youtube.com/watch?v=-hmOZU7Zk10)

Jen recreates a jazz concert poster to demonstrate how CSS Grid can support expressive graphic design while preserving meaningful HTML. She explains browser fallbacks, nested grids, explicit item placement, viewport-based sizing, alignment, and debugging with Firefox’s Grid Inspector.

## Lessons

- [0:00](https://www.youtube.com/watch?v=-hmOZU7Zk10) Identify the content structure before designing the grid: headings, an event list, ticket information, and a logo. Why: The poster’s visual arrangement is not its underlying structure; the events belong in an unordered list. #semantic-html #css-grid #layout
- [1:31](https://www.youtube.com/watch?v=-hmOZU7Zk10&t=91s) Add a visually hidden heading when the visual design alone explains what a content section contains. Why: A schedule heading makes the event list understandable when someone experiences the page without its visual layout. #accessibility #semantic-html #headings
- [2:02](https://www.youtube.com/watch?v=-hmOZU7Zk10&t=122s) Review the page with CSS disabled to check whether its source order and content organization make sense. Why: The unstyled page exposes the reading sequence and default heading structure before layout rules obscure them. #source-order #accessibility #testing
- [3:02](https://www.youtube.com/watch?v=-hmOZU7Zk10&t=182s) Provide a basic layout first, then put Grid-specific enhancements inside @supports (display: grid) (*Progressive enhancement*). Why: Browsers without Grid retain a usable float-based layout, while supporting browsers receive the more elaborate design. #css-grid #browser-support #progressive-enhancement
- [4:06](https://www.youtube.com/watch?v=-hmOZU7Zk10&t=246s) Judge a fallback by whether it works for its audience, not whether it exactly matches the enhanced layout (*Progressive enhancement*). Why: She accepts uneven float placement because the content remains usable and the arrangement suits the jazz poster. #fallbacks #layout #browser-support
- [4:40](https://www.youtube.com/watch?v=-hmOZU7Zk10&t=280s) Inside the Grid feature query, reset fallback widths to auto and remove unwanted margins; floats need no explicit reset. Why: Fixed widths and margins can interfere with the new layout, but Grid ignores floats applied to grid items. #css-grid #fallbacks #css
- [5:40](https://www.youtube.com/watch?v=-hmOZU7Zk10&t=340s) Use the Grid Inspector to reveal each grid, assign contrasting overlay colors, and show line numbers. Why: The example has separate grids on main and the event list, so distinct overlays clarify which grid controls each element. #debugging #css-grid #developer-tools
- [6:42](https://www.youtube.com/watch?v=-hmOZU7Zk10&t=402s) Define four event columns with grid-template-columns: repeat(4, 14vw), a 1vw gap, and automatically sized rows. Why: Each column scales with viewport width, while the browser calculates the rows without an explicit row template. #css-grid #viewport-units #sizing
- [7:43](https://www.youtube.com/watch?v=-hmOZU7Zk10&t=463s) Place items using start and end grid lines; grid-column: 3 / 4 occupies the track between lines 3 and 4. Why: Grid placement references boundary lines, and the inspector lets her verify and change those positions directly. #css-grid #placement #grid-lines
- [9:51](https://www.youtube.com/watch?v=-hmOZU7Zk10&t=591s) Apply outer-grid placement to the containing section rather than expecting its nested heading and paragraph to be grid items. Why: The direct children of the grid container participate in that grid; deeper descendants do not automatically participate. #css-grid #nesting #semantic-html
- [11:24](https://www.youtube.com/watch?v=-hmOZU7Zk10&t=684s) Preserve meaningful HTML and use nested grids rather than flattening the markup just to simplify placement. Why: In this pre-subgrid example, flattening would damage list semantics, screen-reader interpretation, SEO, and future CSS-only redesigns. #semantic-html #accessibility #nested-grids
- [12:25](https://www.youtube.com/watch?v=-hmOZU7Zk10&t=745s) When separate nested grids must line up, shared viewport-based dimensions can keep their tracks aligned. Why: She uses viewport units so both grids share a sizing reference, while acknowledging that she is still exploring alternatives. #nested-grids #viewport-units #alignment
- [12:57](https://www.youtube.com/watch?v=-hmOZU7Zk10&t=777s) Use align-self: center to center an item within its grid area along the block axis, not necessarily a universally vertical axis. Why: She contrasts start, center, and end, then explains that align follows the block direction while justify follows the inline direction. #alignment #css-grid #writing-modes

## Quotes

- [4:06](https://www.youtube.com/watch?v=-hmOZU7Zk10&t=246s) "everybody gets a layout"
- [11:54](https://www.youtube.com/watch?v=-hmOZU7Zk10&t=714s) "what's most important is to set the HTML keep that HTML lock down"
