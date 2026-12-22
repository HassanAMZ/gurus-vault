---
guru: jen-simmons
id: 5Z7lSSMwRgo
title: "\"Real Art Direction on the Web\" - View Source Conference talk by Jen Simmons"
date: 20160928
kind: talk
format: teaching
value: high
channel: other
duration: 31:41
url: https://www.youtube.com/watch?v=5Z7lSSMwRgo
transcript: youtube-captions
tags: [art-direction, visual-hierarchy, branding, content-design, layout, typography, landing-pages, css, responsive-design, feature-queries, browser-support, css-grid, images, intrinsic-sizing, alignment, spacing, frameworks, web-development, accessibility, html, content-order, auto-placement, debugging, developer-tools, prototyping, design-process]
---

# "Real Art Direction on the Web" - View Source Conference talk by Jen Simmons

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20160928 · 31:41 · [watch](https://www.youtube.com/watch?v=5Z7lSSMwRgo)

Jen Simmons explains how web art direction uses typography, imagery, spacing, and layout to communicate a deliberate feeling rather than repeat familiar templates. This 2016 talk demonstrates CSS Grid and supporting CSS features, showing how to preserve readable content and fallback layouts while experimenting with more expressive designs.

## Lessons

- [1:10](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=70s) Decide what conversation the design should have with its audience before choosing its visual style (*Art direction*). Why: Typography, color, and imagery create conscious or subconscious associations that shape expectations before people read the content. #art-direction #visual-hierarchy #branding
- [3:13](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=193s) Identify the central idea of a website or app, then organize words and visuals to communicate it (*Editorial design*). Why: Even sparse interfaces convey different personalities: the document-editor examples suggest either dependable utility or quiet focus. #content-design #layout #typography
- [4:45](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=285s) Choose a layout that reinforces the content instead of automatically selecting a familiar website template. Why: The architecture magazine example communicates energy through its composition, while its cluttered website loses that connection to the story. #art-direction #layout #landing-pages
- [6:45](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=405s) Use a prominent initial letter to mark the reading entry point when body text starts away from the upper-left corner. Why: A strong visual cue lets readers find the beginning even when photographs and headlines occupy the top of the composition. #typography #visual-hierarchy #layout
- [7:46](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=466s) Use initial-letter sizing tied to text lines, such as a four-line initial, rather than manually enlarging a letter. Why: The browser can maintain alignment when fonts fail to load, readers enlarge text, or someone changes line height. #css #typography #responsive-design
- [8:47](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=527s) Put an enhancement and its dependent styling inside an @supports block, leaving a usable baseline outside it (*Progressive enhancement*). Why: Unsupported declarations are skipped individually; without grouping, decorative margins and colors can remain after the feature they depend on disappears. #css #feature-queries #browser-support
- [9:50](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=590s) Keep a fallback layout for older browsers and apply Grid-specific layout and supporting styles inside @supports (display: grid) (*Progressive enhancement*). Why: This lets capable browsers receive the richer design without waiting for every user to upgrade. #css-grid #feature-queries #browser-support
- [11:22](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=682s) Use viewport units to size elements relative to the browser window; her full-height header uses height: 100vh without JavaScript. Why: Viewport-relative dimensions respond to the available window, though she cautions that designs must still accommodate very small screens. #responsive-design #css #layout
- [13:25](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=805s) When an image needs both a constrained width and height, use object-fit: cover to crop it instead of distorting it. Why: Her example preserves the photograph's proportions inside a box that is 50% wide and 400 pixels tall. #images #css #responsive-design
- [14:59](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=899s) Build Grid columns from the proportions and constraints the content needs, rather than defaulting to 12 equal columns. Why: Grid can combine a 1:1.6 ratio, fixed pixel widths, flexible space, and content-sized tracks in the same layout. #css-grid #layout #intrinsic-sizing
- [16:01](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=961s) Treat an item's alignment within its grid area as a separate decision from the size of that area. Why: Content can be smaller than its track and can sit at the center, bottom, or side rather than always filling or starting at the top. #css-grid #alignment #spacing
- [17:36](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=1056s) Use explicit grid rows to distribute content vertically instead of packing every element toward the top. Why: Float-based layouts tend to pull elements upward, while Grid provides direct control over rows and intentional empty space. #css-grid #spacing #layout
- [18:06](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=1086s) Learn Grid's native layout capabilities before adding a third-party layout framework. Why: She treats Grid as a browser-provided framework that already supplies capabilities developers previously needed external systems to obtain. #css-grid #frameworks #web-development
- [18:37](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=1117s) Establish a meaningful HTML reading order before positioning content visually. Why: Screen readers, reading services, and experiences without CSS depend on source order rather than the finished visual arrangement. #accessibility #html #content-order
- [20:10](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=1210s) Choose between explicit placement, automatic placement, or a mixture instead of manually positioning every grid item. Why: Grid can place unspecified items itself, and her responsive image-grid example needs only two layout declarations. #css-grid #auto-placement #responsive-design
- [21:12](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=1272s) Use grid-auto-flow: dense when automatically placed items of different sizes leave gaps you want to fill. Why: The dense placement mode can move later items into earlier spaces instead of leaving holes in the composition. #css-grid #auto-placement #layout
- [23:13](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=1393s) Give experimental visual layouts meaningful underlying content rather than building them from empty decorative containers. Why: For her painting recreation, she chose a sequence of color images so the nonvisual experience could communicate a list of colors. #accessibility #html #art-direction
- [26:29](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=1589s) Use writing modes to change text orientation and transforms to rotate the larger composition. Why: Her experimental layout separates those jobs, then returns to a straight arrangement at smaller screen sizes. #typography #css #responsive-design
- [28:00](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=1680s) Inspect visible grid lines while debugging placement instead of judging only the rendered content. Why: Seeing the grid makes it easier to understand why elements landed somewhere unexpected and distinguish layout mistakes from browser behavior. #css-grid #debugging #developer-tools
- [30:35](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=1835s) Learn Grid through repeated experiments and disposable prototypes rather than expecting to master it in one weekend. Why: She says understanding it took her at least six months and recommends prototyping current designs even if production later uses another implementation. #css-grid #prototyping #design-process

## Quotes

- [1:10](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=70s) "it's about having a conversation with the audience"
- [18:37](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=1117s) "the order of the HTML matters"
- [30:35](https://www.youtube.com/watch?v=5Z7lSSMwRgo&t=1835s) "you're not going to be able to learn grid over one weekend"
