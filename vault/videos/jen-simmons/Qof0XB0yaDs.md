---
guru: jen-simmons
id: Qof0XB0yaDs
title: "Jen Simmons: Designing with Grid"
date: 20170620
kind: talk
format: teaching
value: high
channel: other
duration: 46:24
url: https://www.youtube.com/watch?v=Qof0XB0yaDs
transcript: whisper-large-v3-turbo
tags: [layout, design-systems, branding, css, process, css-grid, flexbox, code, auto-placement, vertical-space, asymmetry, responsive, fr-unit, alignment, visual-hierarchy, spacing, grouping, density, overlap, landing-pages, tooling, learning, cms, robustness, viewport, scrolling, design-process, prototyping, data-visualization, dashboards, viewport-units, white-space, interaction, min-content, max-content, typography]
---

# Jen Simmons: Designing with Grid

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20170620 · 46:24 · [watch](https://www.youtube.com/watch?v=Qof0XB0yaDs)

A conference talk introducing CSS Grid as the first real page-layout system for the web. It covers core Grid concepts (explicit vs implicit grids, rows, unequal and content-sized tracks, alignment, and min-content/max-content/fr) and argues for breaking out of identical 12-column layouts. It borrows from graphic design, posters and film to show overlap, white space, viewport-aware framing, storyboarding and vertical space. The transcript becomes a repeated garbage loop after about 38:08, so the end of the talk is missing.

## Lessons

- [6:41](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=401s) Make custom layouts part of your design system and brand vocabulary, the same way you customize fonts and colors, instead of dropping everything into a generic 12-column grid. Why: Custom fonts and colors poured into the same symmetrical 12-column template is why every website looks alike. #layout #design-systems #branding
- [7:46](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=466s) Drop old 'always do X' layout rules, such as always fixed or always percents, and re-test them with the new CSS. Why: Many new layout properties shipped at once, so those old assumptions no longer hold. #layout #css #process
- [9:50](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=590s) Only direct children of a grid container land on its grid, so nest a grid or flexbox inside an element like the article to lay out its inner content. Why: Grid is not a page-wide framework like Bootstrap. Each container defines its own space, and Grid and Flexbox are meant to be combined. #css-grid #flexbox #layout
- [11:26](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=686s) When placing an item, give the grid line where it starts and the line where it ends, not the column it sits in. Why: This trips up anyone used to column-based frameworks until it becomes habit. #css-grid #code
- [12:27](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=747s) Choose how much to define yourself and how much to leave to the browser. You can set row and column counts and sizes explicitly, or let the browser size tracks and place items with the auto-placement algorithm, or mix both (*explicit vs implicit grid*). Why: Letting the browser compute layout decisions is something the web never had before. #css-grid #auto-placement #layout
- [13:59](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=839s) Use grid rows to place content vertically on the page, not just to line items up horizontally. Why: The web has had no true rows since table layouts. #css-grid #layout #vertical-space
- [14:32](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=872s) Make tracks unequal and asymmetrical, or based on ratios. Why: In Grid, unequal track sizes are as easy to write as equal ones. #css-grid #asymmetry #layout
- [15:05](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=905s) Mix track types in one responsive grid, for example: a fixed first column, then 2fr and 1fr columns, then a last column sized by its content. Why: Tracks can either size the content or be sized by it, which earlier responsive methods could not combine. #css-grid #responsive #fr-unit
- [16:06](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=966s) Let content be smaller than its track or area, then use start, center and end alignment to position it, including deliberately off-alignment placements. Why: Grid separates the track from its content, so lining everything up becomes an option rather than a requirement. #css-grid #alignment #layout
- [17:42](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=1062s) Put the most important item where people look first: higher and larger, brighter, or more prominent than everything else (*visual hierarchy*). Why: Users scan to the big, bright thing first, so hierarchy tells them where to find what matters. #visual-hierarchy #layout
- [18:13](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=1093s) Group related items close together and separate unrelated groups with space, so users read the groups as associations (*proximity*). Why: People's brains assume that items placed near each other belong together. #spacing #visual-hierarchy #grouping
- [18:51](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=1131s) Control density on purpose and spread content out instead of packing everything to the top. Why: Floats forced dense layouts, like soap floating to the top of a pool. Grid lets you leave space. #spacing #density #layout
- [19:54](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=1194s) Overlap and layer elements on the grid, using z-index and translucency, as magazines do. Even teaser cards can break out of their boxes (*graphic design of the web*). Why: Overlap was effectively impossible on the web before Grid and now works well. #overlap #layout #landing-pages
- [20:25](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=1225s) Use the Firefox inspector's grid overlay (the waffle icon next to display: grid) to see and study grids, including other people's. Why: The Firefox team built this tool because looking at real grids is the fastest way to learn Grid. #css-grid #tooling #learning
- [21:30](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=1290s) Build every layout assuming it will be responsive and fed by a CMS with content of unknown length, so it stays robust rather than fragile. Why: You never know how long the real content will be. #responsive #cms #robustness
- [24:10](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=1450s) Design for how a page is revealed through the viewport as the user scrolls, not for a full-length static comp or a letter-sized PDF. Why: Users know scroll depth by muscle memory, such as jumping to Amazon reviews, yet teams still review tall or letter-sized PDFs that misrepresent the experience. #viewport #scrolling #design-process
- [26:22](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=1582s) Storyboard key frames of a page, such as the top, halfway down and three-quarters down, as quick low-fidelity static sketches before building (*web storyboards*). Why: Film storyboards plan the viewer's experience without pixel precision. The web obsesses over above-the-fold and ignores the frames that come after. #design-process #prototyping #viewport
- [28:01](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=1681s) Design to all four edges of the viewport, including the bottom, using viewport units and grid rows so key content fits the screen. Examples: a data visualization that always fits, or an app interface. Why: Designers have ignored the fourth edge because they had no control over it. Viewport units plus grid rows now provide that control. #viewport #data-visualization #dashboards #css-grid
- [29:31](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=1771s) To fit any aspect ratio, size elements in viewport units, for example a circle at 50vmin (half the shorter side) and a panel at 100vh tall. Why: This was her method for making the multi-aspect-ratio examples hold their composition. #viewport-units #responsive #css
- [30:33](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=1833s) Treat white space as a primary layout tool and leave room for breathing, rather than filling every gap. Why: She cites the Vignelli Canon: bad layouts are a cacophony of type sizes and images with no breathing space. Grid now makes white space practical. #white-space #spacing #layout
- [32:10](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=1930s) Reconsider horizontal scrolling for some content. Why: Trackpads and touch screens make horizontal scrolling feel natural, and it already works fine in native apps. #scrolling #interaction #layout
- [33:24](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=2004s) Use long vertical space deliberately, and look to non-Western design traditions that handle vertical compositions well. Why: People scroll a lot, and web design inherited a Western, letter-sized print mindset. #vertical-space #scrolling #layout
- [35:35](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=2135s) Use max-content to make a track exactly as wide as an unwrapped phrase, and min-content for a track squeezed as small as possible without overflow. This lets grid lines align to the edges of text. Why: In her Bauhaus postcard rebuild, max-content pinned grid lines to the start and end of a phrase while the layout stayed responsive. #css-grid #min-content #max-content #typography
- [37:08](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=2228s) Use fr units instead of percentage math for equal columns with gaps. Why: Percentages force decimal-point and calc() fiddling once gaps are added, which is why teams leaned on frameworks like Bootstrap. #fr-unit #css-grid #spacing

## Quotes

- [5:28](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=328s) "It's almost as if the whole industry is using the same wordpress theme."
- [7:11](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=431s) "We are now officially in the kitten unicorn era."
- [16:37](https://www.youtube.com/watch?v=Qof0XB0yaDs&t=997s) "We can line things up with grid, but we don't have to."
