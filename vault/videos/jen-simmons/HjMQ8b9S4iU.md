---
guru: jen-simmons
id: HjMQ8b9S4iU
title: "Jen Simmons: Revolutionize your page: Real art direction on the web"
date: 20161108
kind: talk
format: teaching
value: high
channel: other
duration: 43:09
url: https://www.youtube.com/watch?v=HjMQ8b9S4iU
transcript: youtube-captions
tags: [art-direction, typography, branding, app-design, layout, design-systems, css-grid, spacing, visual-hierarchy, editorial-design, css, drop-caps, browser-support, flexbox, viewport-units, responsive-design, images, shapes, navigation, alignment, accessibility, html, content-structure, intrinsic-layouts, auto-placement, fallbacks, debugging, developer-tools]
---

# Jen Simmons: Revolutionize your page: Real art direction on the web

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20161108 · 43:09 · [watch](https://www.youtube.com/watch?v=HjMQ8b9S4iU)

Jen Simmons explains how deliberate choices in typography, imagery, spacing, and layout communicate a product’s character, rather than merely filling a standard template. She demonstrates CSS tools for editorial-style layouts, distinguishes Grid from Flexbox, and shows how semantic HTML and progressive enhancement let richer designs coexist with simpler fallbacks. Browser-support figures and release predictions reflect the talk’s 2016 context.

## Lessons

- [2:14](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=134s) Define the feelings and associations a page should evoke before choosing its typography, colors, and layout (*Art direction*). Why: Audiences form impressions from visual presentation before reading, so those choices participate in the message. #art-direction #typography #branding
- [3:48](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=228s) Art-direct application interfaces too: choose whether the experience should feel practical and collaborative or quiet and writer-focused. Why: She contrasts Google Docs with Byword to show how layout and typography communicate different purposes even with little visible content. #app-design #typography #layout
- [7:25](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=445s) Choose the layout that serves the project, then customize or replace framework components to implement it. Why: Repeated use of the same equal-width, 12-column frameworks lets tools dictate designs rather than the content’s needs. #layout #design-systems #css-grid
- [8:28](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=508s) Use empty space to guide attention and create calm areas within otherwise crowded pages. Why: The design references she cites treat negative space as a navigation aid and a respite from frantic browsing. #spacing #visual-hierarchy #layout
- [10:00](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=600s) Place headlines and article openings where the composition needs them, rather than automatically at the upper-left corner. Why: Her print example remains easy to navigate because hierarchy and a prominent opening letter establish where reading begins. #visual-hierarchy #typography #editorial-design
- [11:02](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=662s) Use initial-letter to size a drop cap by the number of text lines it should occupy instead of repeatedly adjusting font-size. Why: The browser calculates the alignment and preserves it when font size, line height, or the loaded font changes. #typography #css #drop-caps
- [12:03](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=723s) Put a drop cap’s color, weight, margin, and initial-letter declaration inside the same feature query (*Progressive enhancement*). Why: Without that grouping, unsupported browsers can apply the decorative styling while failing to produce the intended drop cap. #css #browser-support #typography
- [13:03](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=783s) Write a broadly supported baseline, then use @supports with a property-value test to override it with enhanced layout rules (*Progressive enhancement*). Why: Browsers that cannot use the enhancement skip the conditional block while retaining the baseline experience. #css #browser-support #css-grid
- [14:05](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=845s) For a viewport-height opening panel, set the header to 100vh and center its heading with display:flex and margin:auto. Why: Her example fills the initial viewport while placing the article immediately below it when the reader scrolls. #css #flexbox #viewport-units
- [14:35](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=875s) Use vh, vw, vmin, and vmax when spacing or sizing should respond to the viewport rather than only the content container. Why: These units expose the viewport’s dimensions, allowing intentional space and placement relative to its edges. #responsive-design #spacing #viewport-units
- [16:37](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=997s) When an image box needs both a specified width and height, use object-fit:cover if cropping is acceptable. Why: It fills the box while preserving the image’s proportions instead of distorting the subject. #images #css #responsive-design
- [17:09](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=1029s) Adjust object-position when a centered crop removes the wrong part of an image. Why: Moving the image’s positioning point changes which edges are cropped rather than always cropping evenly around the center. #images #css #art-direction
- [17:40](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=1060s) Use clipping, masks, or shaped text wrapping when rectangular boxes undermine the desired composition. Why: These tools allow polygonal edges and text flowing around shapes such as circles instead of forcing every visible element into a rectangle. #css #shapes #editorial-design
- [18:41](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=1121s) Use Flexbox for one-dimensional arrangements such as navigation bars and toolbars, not for coordinating a two-dimensional grid. Why: Wrapped flex rows calculate their sizes independently, so items do not inherently align with items in other rows. #flexbox #layout #navigation
- [20:14](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=1214s) Use Grid when rows and columns must coordinate, including collections whose final row has fewer items. Why: Grid calculates both dimensions together, avoiding the extra widths and media queries needed to control stretching flex items. #css-grid #responsive-design #layout
- [20:45](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=1245s) Let grid columns have different widths and align content within cells instead of requiring every item to fill an identical column. Why: Grid separates the layout cell from its content, enabling compositions beyond the equal-column framework model. #css-grid #alignment #layout
- [21:50](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=1310s) Practice CSS alignment properties while learning Flexbox because that knowledge also applies to Grid. Why: The alignment model spans both layout systems, making the learning investment reusable. #flexbox #css-grid #alignment
- [22:50](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=1370s) Reserve empty grid rows or center an item inside a larger multi-cell area to create deliberate whitespace. Why: Grid can hold elements at chosen positions rather than continually packing everything toward the top. #css-grid #spacing #visual-hierarchy
- [24:51](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=1491s) Write HTML in a meaningful reading order before designing the visual arrangement, including useful headings absent from the visual design (*Semantic HTML*). Why: Screen readers, reader modes, and reading services may present the content without the site’s CSS. #accessibility #html #content-structure
- [25:53](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=1553s) Build a usable fallback layout first, then apply Grid through @supports without making the HTML order depend on the visual composition (*Progressive enhancement*). Why: Her poster experiment keeps the content understandable in older browsers while enhanced browsers receive the more expressive arrangement. #css-grid #accessibility #browser-support
- [27:54](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=1674s) Use repeat(auto-fit, minmax(280px, 1fr)) to let a grid choose its column count while keeping columns at least 280px wide. Why: The browser fits as many columns as the available space allows and distributes remaining width equally, reducing manual breakpoint rules. #css-grid #responsive-design #intrinsic-layouts
- [28:55](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=1735s) Use grid-auto-flow:dense when differently sized grid items should backfill available gaps. Why: Default sparse placement skips spaces that cannot fit the next item; dense placement can revisit those spaces with later items. #css-grid #auto-placement #layout
- [37:34](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=2254s) Prefer a different usable fallback layout over a Grid polyfill when older browsers lack the enhanced layout (*Progressive enhancement*). Why: She recommends accepting different presentations rather than requiring every browser to reproduce the same Grid design. #css-grid #browser-support #fallbacks
- [38:05](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=2285s) Debug Grid with a tool that displays grid lines and lets you inspect each grid separately. Why: Seeing the underlying tracks makes it easier to understand placement and locate mistakes while learning. #css-grid #debugging #developer-tools
- [40:09](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=2409s) Ship optional visual enhancements before universal support when unsupported browsers still receive a usable presentation (*Progressive enhancement*). Why: Her shape example gives supported browsers a richer outline while other browsers simply retain a rectangle. #browser-support #css #fallbacks
- [42:11](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=2531s) Learn Grid’s native capabilities instead of immediately wrapping it in another fixed 12-column framework. Why: She treats Grid itself as a built-in layout framework whose broader capabilities reward a lasting investment in learning. #css-grid #design-systems #layout

## Quotes

- [7:25](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=445s) "layout shouldn't be a multiple choice question layout should be an essay question"
- [25:53](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=1553s) "source order matters your HTML matters your semantics matter"
- [40:09](https://www.youtube.com/watch?v=HjMQ8b9S4iU&t=2409s) "you don't have to keep everybody hostage and force everyone to see a square"
