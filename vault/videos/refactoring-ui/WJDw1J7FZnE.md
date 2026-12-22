---
guru: refactoring-ui
id: WJDw1J7FZnE
title: "Building a Fancy Responsive Tile Grid with Tailwind CSS"
date: 20210819
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 13:28
url: https://www.youtube.com/watch?v=WJDw1J7FZnE
transcript: youtube-captions
tags: [layout, responsive-design, css-grid, breakpoints, tailwind, spacing, alignment, typography, components, css]
---

# Building a Fancy Responsive Tile Grid with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210819 · 13:28 · [watch](https://www.youtube.com/watch?v=WJDw1J7FZnE)

This video shows how to build a responsive tile layout with Tailwind CSS, moving from one stacked column to two columns and then four. It demonstrates how to preserve a logical content order while using grid placement, nested grids, aspect ratios, and breakpoint-specific spacing to change the visual arrangement.

## Lessons

- [1:33](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=93s) Write the HTML in a logical content order first, then use CSS Grid to create the visual arrangement. Why: The same heading, paragraphs, and tiles need different positions at different viewport widths, so the markup should not follow just one screenshot. #layout #responsive-design #css-grid
- [1:03](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=63s) Start with a single-column layout, introduce two columns at a custom 540px breakpoint, and add four columns at the medium breakpoint. Why: The narrowest view needs stacked content, while the two reference layouts require progressively more horizontal space. #responsive-design #breakpoints #tailwind
- [2:04](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=124s) Set up the grid container with gap-4, p-4, and max-w-5xl before positioning individual items. Why: The gap provides consistent spacing between children, padding keeps content off the viewport edges, and the maximum width bounds the layout. #spacing #layout #tailwind
- [3:35](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=215s) To center the entire layout vertically and horizontally, make the body a grid with place-items-center and min-h-screen. Why: The viewport-height minimum gives the body enough vertical space for centering to be visible. #layout #alignment #tailwind
- [4:36](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=276s) Let a heading occupy a full grid row while constraining its text to fewer columns with a nested grid. Why: The heading can reserve two outer columns without its text filling both, keeping the intended empty space beside it. #css-grid #typography #layout
- [5:39](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=339s) Match a nested grid's gap to its parent grid when their column boundaries need to align. Why: Without the matching gap, the heading's inner cell extends into the parent grid's gutter. #css-grid #spacing #alignment
- [6:11](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=371s) Use a 1:1 aspect ratio for responsive square tiles instead of assigning new heights at every breakpoint. Why: Aspect ratio preserves the tile shape as its column width changes, avoiding repeated breakpoint-specific height adjustments. #responsive-design #components #css
- [6:42](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=402s) Reset a tile's fixed height to auto at the breakpoint where its aspect ratio takes over. Why: The initial short rectangles use a fixed height, but the square layout needs height to follow the available width. #responsive-design #css #tailwind
- [7:43](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=463s) Place only the exceptional items explicitly, such as moving a paragraph to row 2, column 2, and let the other tiles flow automatically. Why: A targeted placement changes the visual order without requiring separate markup or coordinates for every tile. #css-grid #layout #responsive-design
- [9:17](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=557s) When the outer grid expands to four columns, update the heading's nested grid to three columns and span its text across two. Why: Leaving the nested grid at two columns makes the text occupy one and a half outer columns rather than aligning with the wider layout. #css-grid #alignment #typography
- [9:50](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=590s) Override earlier placement rules at larger breakpoints: move the paragraph back to column 1 and give it a two-column span. Why: The two-column layout's column-2 start still applies unless explicitly overridden for the four-column arrangement. #responsive-design #css-grid #tailwind
- [10:20](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=620s) Add md:pr-12 when a two-column paragraph sits too close to its neighboring tile. Why: A wider column span alone does not guarantee comfortable separation between text and adjacent content. #spacing #typography #layout
- [11:20](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=680s) Create an intentional empty grid cell by setting the following tile to start in column 2 at the medium breakpoint. Why: That explicit start leaves the desired blank space and shifts the subsequent automatically placed tiles into position. #css-grid #layout #spacing

## Quotes

- [1:33](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=93s) "we're going to use CSS grid to organize the elements on the page like we want"
- [7:13](https://www.youtube.com/watch?v=WJDw1J7FZnE&t=433s) "as the size changes they keep their proportion all the time"
