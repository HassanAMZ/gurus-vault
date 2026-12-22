---
guru: jen-simmons
id: 4O2FSuLkTSc
title: "\"Everything You Know About Web Design Just Changed\" by Jen Simmons — View Source 2018"
date: 20181031
kind: talk
format: teaching
value: high
channel: other
duration: 50:43
url: https://www.youtube.com/watch?v=4O2FSuLkTSc
transcript: youtube-captions
tags: [html, layout, semantics, accessibility, css, positioning, content, design-systems, art-direction, responsive, media-queries, css-grid, flexbox, components, multicolumn, intrinsic-layout, sizing, typography, variable-fonts, spacing, overlap, intrinsic-sizing, overflow, fr-units, images, minmax, viewport, collaboration, prototyping, design-process, devtools, debugging]
---

# "Everything You Know About Web Design Just Changed" by Jen Simmons — View Source 2018

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20181031 · 50:43 · [watch](https://www.youtube.com/watch?v=4O2FSuLkTSc)

Jen Simmons introduces intrinsic web design: using modern CSS to build layouts that respond to content and available space without sacrificing art direction. She explains how Grid, Flexbox, flow, intrinsic sizing, whitespace, overlap, and viewport-aware rows work together, and why these designs need to be explored and finished in the browser.

## Lessons

- [4:04](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=244s) Use HTML tables for tabular information, not as a general page-layout system. Why: Tables represent structured data appropriately; their historical use for layout was a workaround for missing tools. #html #layout #semantics
- [10:42](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=642s) Keep content and controls in semantic HTML, presentation in CSS, and interactive behavior in JavaScript (*Separation of concerns*). Why: Content and native controls should remain usable when CSS disappears, including in reader modes and saved-reading tools. #html #accessibility #css
- [11:43](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=703s) Reserve absolute positioning for bounded elements with predictable dimensions, rather than entire content-driven pages. Why: Absolutely positioned elements leave normal flow, making developers responsible for preventing overlaps as text changes size. #positioning #layout #content
- [16:50](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=1010s) Standardize a team's design system without treating twelve equal columns as a universal requirement (*Design systems*). Why: Shared templates help coordination, but industry-wide adoption of the same column system made many sites visually repetitive. #design-systems #layout #art-direction
- [17:51](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=1071s) Recognize responsive web design as the combination of a flexible grid, flexible media, and media queries (*Responsive web design*). Why: These three ingredients let layouts resize and switch arrangements when the existing composition stops working. #responsive #layout #media-queries
- [21:58](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=1318s) Choose layout tools per container: Flexbox can organize a card's contents while Grid arranges the collection of cards. Why: Grid and Flexbox solve different problems and can be nested together rather than selected as competing frameworks. #css-grid #flexbox #components
- [22:58](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=1378s) Leave containers in normal flow when their children only need to stack; add Grid, Flexbox, or multicolumn where needed. Why: Her nested example uses several layout systems, but some containers already behave correctly without additional layout rules. #layout #css-grid #flexbox #multicolumn
- [25:59](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=1559s) Design around the web's intrinsic behavior rather than merely reproducing older responsive layouts with simpler code (*Intrinsic web design*). Why: Modern sizing and layout tools change the compositions that are possible, not just the implementation effort. #intrinsic-layout #art-direction #css
- [27:30](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=1650s) Distinguish wrapping and reflow from shrinking and enlarging when deciding how a layout should adapt (*Intrinsic web design*). Why: Moving cards onto fewer columns and making individual cards smaller are separate behaviors that can be combined. #responsive #layout #sizing
- [28:32](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=1712s) Consider a variable font's width axis when text needs to fit less space without reducing its font size. Why: A variable font can become narrower or wider while retaining the same font-size setting. #typography #variable-fonts #responsive
- [29:33](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=1773s) Let whitespace absorb changes in available space instead of always resizing the content itself (*Intrinsic web design*). Why: Grid and Flexbox provide more control over alignment and empty space than breakpoint-specific margin and padding adjustments alone. #spacing #css-grid #responsive
- [31:03](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=1863s) Use Grid overlap as another adaptation strategy, letting elements slide over one another as space contracts (*Intrinsic web design*). Why: Overlapping items can occupy less total space without slicing images into pieces or shrinking every element. #css-grid #overlap #art-direction
- [33:38](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=2018s) Mix fixed lengths, content-based sizes, fractions, percentages, and minmax() within a single grid. Why: Different sizing rules let tracks respond differently instead of forcing every column to scale proportionally. #css-grid #sizing #intrinsic-layout
- [34:42](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=2082s) Use max-content for an unwrapped text width and min-content for the narrowest width allowed by its unbreakable content. Why: These sizes derive from the content itself, unlike a percentage width that can become narrower than a word. #intrinsic-sizing #typography #overflow
- [36:14](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=2174s) Account for the default content minimum of fr tracks; they can stop shrinking and make the overall grid overflow. Why: In her four-column example, each track retains its min-content width even when the containing space becomes smaller. #css-grid #fr-units #overflow
- [36:44](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=2204s) Combine width: 100%, a fixed image height, and object-fit: cover when images should crop instead of changing height. Why: Her grid images follow their column widths while retaining a consistent vertical dimension. #images #css #sizing
- [37:47](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=2267s) Combine three 1fr columns with a minmax(250px, 600px) column to create two stages of compression. Why: In the demonstration, the fractional columns shrink to their content minimums before the bounded column contracts from 600px toward 250px. #css-grid #minmax #responsive
- [39:19](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=2359s) Use a fixed typographic gap such as 2em when percentage gutters become too narrow or too wide. Why: Grid lets the browser calculate the remaining track space without requiring percentage-based gutters. #spacing #css-grid #typography
- [40:51](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=2451s) Apply mixed sizing rules to rows as well as columns to make components adapt in both dimensions (*Intrinsic web design*). Why: Her example combines auto-height text rows with percentage and fractional rows, producing a flexible component without media queries. #css-grid #components #responsive
- [43:58](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=2638s) Design for viewport height as well as width using vertical viewport units, Grid rows, and vertical alignment (*Intrinsic web design*). Why: These tools allow compositions to respond to the screen's bottom edge rather than treating vertical space as uncontrolled. #viewport #css-grid #layout
- [44:59](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=2699s) For a viewport-height composition, combine auto text rows, a 100–350px image row, and spare space divided 3:1 above and below (*Intrinsic web design*). Why: With min-height: 100vh, the empty space collapses first; when the content still cannot fit, the page can scroll. #viewport #spacing #css-grid #images
- [46:01](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=2761s) Have designers and CSS developers prototype together in the browser rather than treating a static handoff as the finished design. Why: Dynamic layouts require decisions about changing space and content that a fixed PDF cannot fully specify. #collaboration #prototyping #design-process
- [47:32](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=2852s) Use a grid inspector to expose track lines, line numbers, and named areas while learning or debugging Grid. Why: Seeing the actual grid makes placement and sizing behavior easier to understand than inspecting an invisible structure. #css-grid #devtools #debugging
- [48:32](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=2912s) Explore variable-font axes on the actual page with browser font controls, then copy the resulting CSS into the source. Why: The font editor reveals available axes and previews changes against the site's real content and styles. #typography #variable-fonts #devtools

## Quotes

- [8:40](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=520s) "do not make your own scrollbars"
- [46:32](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=2792s) "this kind of design will be finished in the browser"
- [50:05](https://www.youtube.com/watch?v=4O2FSuLkTSc&t=3005s) "not get stuck with the idea that things are the way they're supposed to be"
