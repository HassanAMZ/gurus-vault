---
guru: jen-simmons
id: tFKrK4eAiUQ
title: "Incredibly Easy Layouts with CSS Grid"
date: 20180116
kind: video
format: teaching
value: high
channel: @LayoutLand
duration: 9:02
url: https://www.youtube.com/watch?v=tFKrK4eAiUQ
transcript: youtube-captions
tags: [css-grid, layout, gallery, html, structure, images, spacing, css, responsive, intrinsic-sizing, sizing]
---

# Incredibly Easy Layouts with CSS Grid

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · video · 20180116 · 9:02 · [watch](https://www.youtube.com/watch?v=tFKrK4eAiUQ)

Jen demonstrates a responsive image gallery built with just two CSS Grid layout declarations and no media queries. She explains how automatic placement, implicit rows, and repeat(auto-fit, minmax(200px, 1fr)) let the browser adjust column counts and widths to the available space.

## Lessons

- [0:30](https://www.youtube.com/watch?v=tFKrK4eAiUQ&t=30s) Choose which grid dimensions and item positions to specify explicitly, and let the browser determine the rest. Why: Grid can calculate unspecified track counts, track sizes, and item positions rather than requiring every detail in CSS. #css-grid #layout
- [1:00](https://www.youtube.com/watch?v=tFKrK4eAiUQ&t=60s) For a simple gallery, let grid auto-placement distribute items into cells instead of assigning each image a position. Why: The default placement algorithm puts successive items into successive cells, which already produces the demonstrated gallery structure. #css-grid #gallery #layout
- [2:34](https://www.youtube.com/watch?v=tFKrK4eAiUQ&t=154s) Apply Grid to the parent whose direct children should become the gallery items. Why: In the example, main is the grid container and its directly nested images become grid items; deeper descendants do not. #css-grid #html #structure
- [3:36](https://www.youtube.com/watch?v=tFKrK4eAiUQ&t=216s) Set gallery images to display: block to remove the unwanted space beneath inline images. Why: Images are inline by default, so their line box can leave extra space below them. #images #spacing #css
- [4:08](https://www.youtube.com/watch?v=tFKrK4eAiUQ&t=248s) Give gallery images width: 100% so they resize with their grid cells. Why: As a column expands or contracts, the image follows the available cell width. #images #responsive #css-grid
- [4:39](https://www.youtube.com/watch?v=tFKrK4eAiUQ&t=279s) Build the responsive gallery with display: grid and grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)). Why: These two layout declarations handle both column widths and changing column counts without media queries. #css-grid #responsive #layout
- [5:09](https://www.youtube.com/watch?v=tFKrK4eAiUQ&t=309s) Leave rows undefined when the gallery should create as many content-height rows as necessary. Why: The browser generates implicit rows automatically and sizes each row to the images it contains. #css-grid #intrinsic-sizing #gallery
- [6:11](https://www.youtube.com/watch?v=tFKrK4eAiUQ&t=371s) Use auto-fit inside repeat() when the available width should determine how many column patterns fit. Why: A numeric repeat count fixes the number of repetitions, while auto-fit asks the browser to fit as many as the space permits. #css-grid #responsive #sizing
- [7:15](https://www.youtube.com/watch?v=tFKrK4eAiUQ&t=435s) With a 200px column minimum, keep two equal columns at 580px and switch to three at 600px in this gap-free example. Why: Three columns cannot fit below 600px; the 1fr maximum lets the existing columns share the available width equally. #css-grid #responsive #intrinsic-sizing

## Quotes

- [4:39](https://www.youtube.com/watch?v=tFKrK4eAiUQ&t=279s) "we don't need any media queries whatsoever"
- [8:18](https://www.youtube.com/watch?v=tFKrK4eAiUQ&t=498s) "two lines of layout code sixteen lines total"
