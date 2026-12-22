---
guru: jen-simmons
id: jBwBACbRuGY
title: "“Everything You Know About Web Design Just Changed” by Jen Simmons—An Event Apart video"
date: 20190402
kind: talk
format: teaching
value: high
channel: other
duration: 1:01:24
url: https://www.youtube.com/watch?v=jBwBACbRuGY
transcript: youtube-captions
tags: [html, css, accessibility, layout, positioning, resilience, images, sizing, typography, responsive-design, media-queries, flexbox, css-grid, components, spacing, alignment, overlap, art-direction, cropping, fr-units, overflow, minmax, prototyping, design-process, devtools, viewport]
---

# “Everything You Know About Web Design Just Changed” by Jen Simmons—An Event Apart video

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20190402 · 1:01:24 · [watch](https://www.youtube.com/watch?v=jBwBACbRuGY)

Jen traces the history of web layout to explain why CSS Grid enables a different approach, which she calls intrinsic web design. She shows how to combine layout systems, content-aware sizing, intentional whitespace, overlap, and viewport height to create flexible designs, then argues that their behavior must be refined in the browser.

This is a 1:01:24 video. These are selected points only; watch it for the full teaching.

## Lessons

- [16:05](https://www.youtube.com/watch?v=jBwBACbRuGY&t=965s) Use HTML for meaningful content and controls, CSS for presentation, and JavaScript for added behavior (*Separation of concerns*). Why: Separating these responsibilities preserves the clean, reusable, accessible structure that earlier layout hacks sacrificed. #html #css #accessibility
- [17:35](https://www.youtube.com/watch?v=jBwBACbRuGY&t=1055s) Reserve absolute positioning for local overlays rather than positioning every element on a page. Why: Absolutely positioned elements leave normal flow, so font changes or edited content can cause collisions instead of automatically moving neighboring elements. #layout #positioning #resilience
- [19:07](https://www.youtube.com/watch?v=jBwBACbRuGY&t=1147s) Use floats to wrap text around an image, not to build an entire page layout. Why: Text wrapping is their intended function; whole-page float layouts were a workaround for missing layout tools. #layout #images #css
- [22:15](https://www.youtube.com/watch?v=jBwBACbRuGY&t=1335s) Keep a photo or headline at a fixed size when that better serves the design instead of making every element fluid (*Intrinsic web design*). Why: Modern layout tools allow fixed-size content to coexist with flexible surrounding space. #sizing #images #typography
- [22:45](https://www.youtube.com/watch?v=jBwBACbRuGY&t=1365s) Treat responsive layout as the combination of a flexible grid, flexible images, and media queries (*Responsive web design*). Why: Flexible elements adapt continuously, while breakpoints let the composition change when the available width becomes unsuitable. #responsive-design #images #media-queries
- [26:50](https://www.youtube.com/watch?v=jBwBACbRuGY&t=1610s) Choose layout methods per component: Flexbox inside cards, Grid for card collections, and normal flow where no special arrangement is needed. Why: Her nested example combines multiple layout contexts because different parts of the interface need different behavior. #flexbox #css-grid #components #layout
- [34:01](https://www.youtube.com/watch?v=jBwBACbRuGY&t=2041s) Create intentional flexible whitespace with alignment, viewport-height units, and empty grid rows (*Intrinsic web design*). Why: These tools control vertical space and placement directly rather than leaving accidental gaps or relying only on margins and padding. #spacing #alignment #css-grid
- [35:31](https://www.youtube.com/watch?v=jBwBACbRuGY&t=2131s) Use overlapping grid placements when a composition should become denser without shrinking its content (*Intrinsic web design*). Why: Grid allows items to span and share cells, so elements can slide behind one another as available space changes. #css-grid #overlap #art-direction
- [37:34](https://www.youtube.com/watch?v=jBwBACbRuGY&t=2254s) Consider sizing an image from its height when the surrounding grid is organized around rows (*Intrinsic web design*). Why: Grid gives the vertical dimension meaningful constraints, making height-driven image scaling useful alongside the usual width-driven approach. #images #sizing #css-grid
- [38:35](https://www.youtube.com/watch?v=jBwBACbRuGY&t=2315s) Use object-fit: cover when an image must fill both a specified width and height and cropping is acceptable. Why: The browser crops the image to fill the box without distorting its aspect ratio; she explicitly notes that cropping is unsuitable for some content. #images #cropping #css
- [41:09](https://www.youtube.com/watch?v=jBwBACbRuGY&t=2469s) Use max-content for an unwrapped text width and min-content for the narrowest width that avoids overflowing the text (*Intrinsic sizing*). Why: In her sentence example, max-content fits the entire phrase on one line, while min-content is determined by the longest word. #sizing #typography #css
- [42:10](https://www.youtube.com/watch?v=jBwBACbRuGY&t=2530s) Use fr tracks for flexible grid columns that retain content-based minimums, but test whether the whole grid still fits (*Intrinsic web design*). Why: Unlike percentage widths, the demonstrated fr tracks stop shrinking at their content minimums; once all tracks reach those limits, the group can overflow. #css-grid #fr-units #overflow
- [44:10](https://www.youtube.com/watch?v=jBwBACbRuGY&t=2650s) Use minmax(0, 1fr) when a grid track must shrink below its usual content-based minimum. Why: An explicit zero minimum overrides the default minimum behavior that otherwise prevents the track from becoming narrower. #css-grid #minmax #overflow
- [45:14](https://www.youtube.com/watch?v=jBwBACbRuGY&t=2714s) Combine bounded minmax tracks with fr tracks to give different columns different stages of flexibility (*Intrinsic web design*). Why: In her 250–600px example, the bounded column stays at 600px while fr tracks shrink, then contracts after those tracks reach their content minimums. #css-grid #minmax #sizing
- [48:16](https://www.youtube.com/watch?v=jBwBACbRuGY&t=2896s) Build reusable components with content-sized rows and flexible tracks so they can adapt to their containing block without viewport breakpoints (*Intrinsic web design*). Why: Her example combines a center column capped at 40ch, fr tracks, and auto-height text rows, and resizes without media queries. #components #css-grid #responsive-design
- [52:50](https://www.youtube.com/watch?v=jBwBACbRuGY&t=3170s) Design for missing fonts, unavailable styles, user preferences, and different network conditions rather than one guaranteed rendering. Why: The browser and user can alter or bypass presentation, so resilient code matters more than reproducing an approved screenshot exactly. #resilience #accessibility #typography
- [54:22](https://www.youtube.com/watch?v=jBwBACbRuGY&t=3262s) Finish layout decisions in a working browser prototype, not solely in high-fidelity drawings (*Intrinsic web design*). Why: Choosing between fr units, minmax, and other sizing behaviors requires seeing how the browser actually calculates the layout. #prototyping #design-process #css-grid
- [54:52](https://www.youtube.com/watch?v=jBwBACbRuGY&t=3292s) Use browser design tools to inspect grid tracks and directly adjust shapes and typography. Why: She demonstrates Firefox tools that expose grid structure, editable shape points, and font controls, making browser-based design easier to understand and refine. #devtools #css-grid #typography
- [58:27](https://www.youtube.com/watch?v=jBwBACbRuGY&t=3507s) For a height-aware composition, use auto text rows, a 100–350px image row, and flexible whitespace split 3:1 above and below (*Intrinsic web design*). Why: In her example, flexible space disappears first, the image then shrinks to 100px, and further compression produces overflow rather than endlessly shrinking the content. #viewport #css-grid #spacing #overflow

## Quotes

- [26:19](https://www.youtube.com/watch?v=jBwBACbRuGY&t=1579s) "The answer is yes, you're going to be using all of them."
