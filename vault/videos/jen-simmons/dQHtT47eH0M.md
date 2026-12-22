---
guru: jen-simmons
id: dQHtT47eH0M
title: "Using Flexbox + CSS Grid Together: Easy Gallery Layout"
date: 20180215
kind: video
format: teaching
value: high
channel: @LayoutLand
duration: 8:52
url: https://www.youtube.com/watch?v=dQHtT47eH0M
transcript: youtube-captions
tags: [css-grid, flexbox, cards, layout, accessibility, source-order, keyboard, responsive, spacing, alignment, progressive-enhancement, browser-support, fallbacks, components, testing, feature-queries]
---

# Using Flexbox + CSS Grid Together: Easy Gallery Layout

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · video · 20180215 · 8:52 · [watch](https://www.youtube.com/watch?v=dQHtT47eH0M)

Jen demonstrates a responsive card gallery that uses CSS Grid for the overall layout and Flexbox inside each card. She explains automatic column sizing, accessible content ordering, and how to build and test a fallback for browsers without Grid support.

## Lessons

- [0:31](https://www.youtube.com/watch?v=dQHtT47eH0M&t=31s) Use Grid for card galleries when incomplete rows should retain the same column widths as full rows. Why: Flexbox can expand the remaining cards to fill a row; forcing consistent widths adds constraints and media queries. #css-grid #flexbox #cards #layout
- [1:33](https://www.youtube.com/watch?v=dQHtT47eH0M&t=93s) Make the gallery parent a Grid container and each direct-child card a separate Flexbox container. Why: A card can participate as a grid item while its own children use a different layout system. #css-grid #flexbox #layout
- [2:34](https://www.youtube.com/watch?v=dQHtT47eH0M&t=154s) Keep meaningful source order, such as a heading before its image, and limit visual reordering to small changes. Why: Visual order can differ from reading and keyboard navigation order, so rearrangements need accessibility checks. #accessibility #source-order #keyboard
- [3:38](https://www.youtube.com/watch?v=dQHtT47eH0M&t=218s) Use grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)) with a 1rem gap to size gallery columns automatically. Why: The browser fits as many columns as space allows, gives them equal shares, and changes the column count without media queries. #css-grid #responsive #spacing
- [4:08](https://www.youtube.com/watch?v=dQHtT47eH0M&t=248s) Stack card contents with display: flex and flex-flow: column; use order: -1 and align-self: center on the image. Why: These rules create a vertical card and place its image first and centered without moving it ahead of the heading in the markup. #flexbox #cards #alignment #source-order
- [5:08](https://www.youtube.com/watch?v=dQHtT47eH0M&t=308s) Put the non-Grid layout in the base CSS and enable Grid enhancements inside @supports (display: grid). Why: Browsers without Grid skip the enhancement block while retaining the fallback and the card's Flexbox layout. #progressive-enhancement #browser-support #css-grid
- [5:38](https://www.youtube.com/watch?v=dQHtT47eH0M&t=338s) Explicitly override fallback sizing and margins when activating the Grid layout. Why: The fallback's 500px maximum width and automatic side margins would otherwise constrain the enhanced layout. #fallbacks #spacing #css-grid
- [6:40](https://www.youtube.com/watch?v=dQHtT47eH0M&t=400s) Plan fallbacks separately for each component rather than treating the entire page as one layout problem. Why: A gallery, header, and footer can each use different layout techniques and independent fallback rules. #components #fallbacks #layout
- [7:42](https://www.youtube.com/watch?v=dQHtT47eH0M&t=462s) Temporarily misspell grid in the feature query to inspect the fallback, then restore it and verify both layouts. Why: Making the support test fail prevents the Grid rules from running even in a browser that supports Grid. #testing #fallbacks #feature-queries

## Quotes

- [3:06](https://www.youtube.com/watch?v=dQHtT47eH0M&t=186s) "in general don't change the visual order too much just make small tweaks"
- [4:08](https://www.youtube.com/watch?v=dQHtT47eH0M&t=248s) "there are no media queries in this grid based layout it just works"
