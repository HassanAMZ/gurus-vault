---
guru: jen-simmons
id: TUBWDP-ZS1I
title: "Jen Simmons - Everything You Know About Web Design Just Changed"
date: 20190719
kind: talk
format: teaching
value: high
channel: other
duration: 43:09
url: https://www.youtube.com/watch?v=TUBWDP-ZS1I
transcript: youtube-captions
tags: [layout, art-direction, css-grid, alignment, components, localization, responsive-design, performance, css, html, subgrid, devtools, prototyping, debugging, placement, images, layering, typography, writing-modes, browser-support, progressive-enhancement, intrinsic-sizing, sizing]
---

# Jen Simmons - Everything You Know About Web Design Just Changed

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20190719 · 43:09 · [watch](https://www.youtube.com/watch?v=TUBWDP-ZS1I)

Jen Simmons live-codes an editorial-style layout to show how CSS Grid can handle overlapping images, rotated headlines, and nested content without JavaScript layout code. The unfinished demo explains grid placement, content-driven sizing, browser inspection tools, and progressive enhancement, using an experimental implementation of subgrid available at the time.

## Lessons

- [2:36](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=156s) Look beyond older web layouts to editorial and graphic design references when exploring CSS Grid. Why: Float-based layout constrained web design, while newer CSS tools make more varied compositions practical. #layout #art-direction #css-grid
- [7:26](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=446s) Sketch grid lines at the places where text and images must start, end, or overlap before writing placement rules. Why: The reference composition reveals alignment boundaries that can become explicit row and column lines. #layout #alignment #css-grid
- [11:30](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=690s) Build reusable layouts that tolerate different headlines and longer translated words without custom CSS for each instance. Why: Most production work uses templates and components whose content changes, rather than individually composed pages. #components #localization #responsive-design
- [12:01](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=721s) Use CSS for complex layout where possible instead of relying on JavaScript to position the page. Why: She describes JavaScript-driven layouts that stutter during scrolling and argues that visual ambition should not override performance. #performance #layout #css
- [13:04](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=784s) Choose a grid container by checking which elements are its direct children. Why: A grid on the heading can position its word spans, while a grid on the header can position the heading, paragraph, and image. #css-grid #html #components
- [15:08](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=908s) Use subgrid when nested elements need to align with the tracks of an outer grid. Why: The demo needs both the header's immediate children and the words nested inside its heading to share alignment. #subgrid #alignment #css-grid
- [16:40](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=1000s) Use the browser's Changes panel to review and copy CSS edits made during visual experimentation. Why: The demonstrated Firefox tooling records additions and removals so inspector edits can be transferred back into source files. #devtools #css #prototyping
- [17:41](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=1061s) Keep the grid overlay, layout panel, and CSS rules visible together while adjusting a composition. Why: Seeing the rendered tracks alongside the rules makes it easier to connect placement changes with their visual effects. #devtools #css-grid #debugging
- [20:52](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=1252s) Expect implicit tracks when item placement references grid lines beyond the explicitly defined grid. Why: Her image placement creates additional columns even though she has not yet declared a column template. #css-grid #placement #debugging
- [21:52](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=1312s) Count grid lines rather than columns: placement from line 1 to line 2 occupies one column. Why: Older column frameworks encouraged a different counting model, which caused her early placement mistakes. #css-grid #placement #alignment
- [24:55](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=1495s) Understand auto-placement before manually positioning every item. Why: Unplaced items fill successive cells, and the browser creates additional rows as needed rather than stacking everything in the first cell. #css-grid #placement #debugging
- [26:58](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=1618s) Prototype in CSS and observe unexpected results before deciding every layout detail. Why: Changing track sizing exposes how content affects the grid and can suggest design ideas that were not planned in advance. #prototyping #layout #css
- [31:06](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=1866s) Overlap grid items directly instead of slicing images into pieces to simulate an interlocking composition. Why: CSS Grid allows the heading, paragraph, and image to occupy intersecting grid areas, unlike the table-layout workflow she contrasts it with. #css-grid #images #art-direction
- [33:11](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=1991s) Set stacking order explicitly when overlapping text must appear in front of an image. Why: A heading word is initially hidden behind the image, and applying a positive z-index brings it forward. #css-grid #layering #typography
- [34:49](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=2089s) Treat subgrid line numbers as local coordinates that restart inside the nested container. Why: The nested layout can move to a different parent-grid position or breakpoint without rewriting all its internal placement numbers. #subgrid #responsive-design #placement
- [37:27](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=2247s) Use writing-mode to change text direction, and distinguish vertical-script layout from sideways Latin text. Why: She explains that vertical-rl serves vertical writing systems, while a sideways mode better matches the rotated headline treatment. #typography #writing-modes #css
- [38:34](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=2314s) Provide a supported fallback first, then use an @supports rule to apply a newer CSS treatment. Why: Her example combines writing-mode and rotation as a fallback, then conditionally replaces them with a sideways mode that had narrower support. #browser-support #progressive-enhancement #css
- [40:41](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=2441s) Choose track sizing according to the composition rather than making every column equal by default. Why: Equal fractional tracks do not reproduce the reference; she experiments with content-based sizing and explicit dimensions instead. #css-grid #intrinsic-sizing #layout
- [42:18](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=2538s) Inspect row sizes when positioned elements unexpectedly pile up, and define row sizing where necessary. Why: Near the end of the demo, she identifies rows collapsing to zero as a likely cause of unintended overlap. #css-grid #sizing #debugging

## Quotes

- [11:30](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=690s) "most of time we're designing components we're designing templates"
- [26:58](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=1618s) "this is why I like prototyping in code"
- [31:06](https://www.youtube.com/watch?v=TUBWDP-ZS1I&t=1866s) "you can overlap things and that's exactly what we're doing right now"
