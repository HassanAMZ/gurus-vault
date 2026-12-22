---
guru: jen-simmons
id: aYgMExb-mlo
title: "“Revolutionize Your Page” by Jen Simmons – An Event Apart Orlando 2016"
date: 20180906
kind: talk
format: teaching
value: high
channel: other
duration: 1:00:05
url: https://www.youtube.com/watch?v=aYgMExb-mlo
transcript: youtube-captions
tags: [art-direction, typography, branding, interface-design, design-systems, layout, components, css-grid, frameworks, graphic-design, responsive-design, spacing, visual-hierarchy, editorial-design, css, browser-support, progressive-enhancement, viewport-units, flexbox, alignment, accessibility, images, asymmetry, css-shapes, cms, intrinsic-sizing, multicolumn, html, source-order, automation, debugging, developer-tools, content-design, design-process, grid-design, experimentation, collaboration]
---

# “Revolutionize Your Page” by Jen Simmons – An Event Apart Orlando 2016

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20180906 · 1:00:05 · [watch](https://www.youtube.com/watch?v=aYgMExb-mlo)

Jen Simmons shows how art direction, visual hierarchy, and custom grids can make websites communicate a specific story instead of repeating framework templates. She demonstrates CSS techniques for typography, images, whitespace, and responsive layouts, then explains a content-first design process and progressive enhancement. Browser-support details and rollout predictions reflect the 2016 talk, not current compatibility.

This is a 1:00:05 video. These are selected points only; watch it for the full teaching.

## Lessons

- [2:08](https://www.youtube.com/watch?v=aYgMExb-mlo&t=128s) Define the story and feeling a page should convey before choosing its typography, imagery, and layout (*Art direction*). Why: Visual choices trigger subconscious associations even when viewers cannot identify the references behind them. #art-direction #typography #branding
- [4:42](https://www.youtube.com/watch?v=aYgMExb-mlo&t=282s) Treat application interfaces as storytelling surfaces, not merely collections of functional controls. Why: Google Docs and Byword convey different attitudes toward work and writing through sparse but distinct visual choices. #interface-design #branding #typography
- [8:15](https://www.youtube.com/watch?v=aYgMExb-mlo&t=495s) Build reusable components around your project's design needs rather than adopting a framework's default page layouts (*Atomic design*). Why: Component systems help teams work consistently and efficiently without requiring every project to use the same few compositions. #design-systems #layout #components
- [9:45](https://www.youtube.com/watch?v=aYgMExb-mlo&t=585s) Use CSS Grid's full layout capabilities instead of reducing it to another equal-width, 12-column framework. Why: Grid already provides browser-native layout infrastructure; recreating old framework restrictions discards much of its power. #css-grid #layout #frameworks
- [10:15](https://www.youtube.com/watch?v=aYgMExb-mlo&t=615s) Study established graphic design work for layout ideas, then adapt those ideas to responsive web behavior. Why: A century of graphic design offers useful principles, but web layouts need translation rather than literal print reproduction. #graphic-design #layout #responsive-design
- [10:45](https://www.youtube.com/watch?v=aYgMExb-mlo&t=645s) Use deliberate empty space to guide attention and create asymmetry rather than filling every available area. Why: Negative space creates visual paths through content, while spacious compositions help viewers concentrate. #spacing #visual-hierarchy #layout
- [13:18](https://www.youtube.com/watch?v=aYgMExb-mlo&t=798s) Use strong visual hierarchy to make unconventional reading entry points understandable. Why: A prominent headline and drop cap can direct readers even when the article does not begin in the upper-left corner. #visual-hierarchy #typography #editorial-design
- [15:52](https://www.youtube.com/watch?v=aYgMExb-mlo&t=952s) Put an enhancement and its dependent styling inside an @supports query that tests both a property and a value (*Feature queries*). Why: Without the guard, unsupported drop caps can leave behind a small colored letter and unwanted margin; unsupported queries skip the entire block. #css #browser-support #progressive-enhancement
- [16:55](https://www.youtube.com/watch?v=aYgMExb-mlo&t=1015s) Write a usable fallback layout first, then place Grid-specific rules inside an @supports block (*Progressive enhancement*). Why: Browsers without the enhancement retain the baseline layout rather than applying an incomplete version of the new design. #css-grid #browser-support #progressive-enhancement
- [19:00](https://www.youtube.com/watch?v=aYgMExb-mlo&t=1140s) Use viewport-based font sizes cautiously and consider combining them with conventional font sizes through calc(). Why: Typography must remain usable for people who enlarge or shrink text rather than responding only to screen dimensions. #typography #accessibility #viewport-units
- [21:00](https://www.youtube.com/watch?v=aYgMExb-mlo&t=1260s) Use object-fit: cover when an image must fill independently specified width and height without being stretched. Why: The demonstrated 50%-wide, 400px-tall image crops instead of distorting the subject; this is suitable only when cropping is acceptable. #images #css #responsive-design
- [23:32](https://www.youtube.com/watch?v=aYgMExb-mlo&t=1412s) Test small asymmetric crops and offsets when perfectly rectangular, centered imagery sends the wrong visual message. Why: Trimming a photograph's edges and shifting its position noticeably changes its character without complicated code. #art-direction #images #asymmetry
- [25:35](https://www.youtube.com/watch?v=aYgMExb-mlo&t=1535s) For CMS-driven imagery, generate masks automatically instead of hand-authoring text-wrap coordinates for every image. Why: Image-based masks allow the surrounding text flow to follow changing content without bespoke polygon work on each item. #css-shapes #cms #images
- [28:39](https://www.youtube.com/watch?v=aYgMExb-mlo&t=1719s) Choose Flexbox for layouts whose items should size themselves within individual rows or columns. Why: Flexbox calculates each line independently and does not coordinate item sizes with neighboring rows. #flexbox #layout #intrinsic-sizing
- [30:11](https://www.youtube.com/watch?v=aYgMExb-mlo&t=1811s) Use CSS multicolumn when a gallery should flow into similarly tall columns while preserving image aspect ratios. Why: The browser can create and rebalance columns as space changes, producing the demonstrated gallery without JavaScript or image cropping. #multicolumn #images #responsive-design
- [32:43](https://www.youtube.com/watch?v=aYgMExb-mlo&t=1963s) Choose Grid when items need consistent alignment across both rows and columns, including an incomplete final row. Why: Grid understands both dimensions, whereas the demonstrated Flexbox layout stretches the last few items across their row. #css-grid #flexbox #alignment
- [34:13](https://www.youtube.com/watch?v=aYgMExb-mlo&t=2053s) Separate an item's size and alignment from the size of its grid track. Why: Grid items can occupy less than their allocated space and align to an edge or center rather than always filling the track. #css-grid #alignment #spacing
- [39:20](https://www.youtube.com/watch?v=aYgMExb-mlo&t=2360s) Keep meaningful HTML source order and semantics fixed while experimenting with visual arrangements. Why: The underlying document must still make sense to screen readers, search engines, reading tools, and the simplest mobile presentation. #html #accessibility #source-order
- [42:24](https://www.youtube.com/watch?v=aYgMExb-mlo&t=2544s) Use grid-auto-flow: dense when filling earlier gaps is desirable and visual reordering is acceptable. Why: Dense placement backfills holes with later items that fit, so the displayed sequence can differ from the original sequence. #css-grid #source-order #layout
- [50:33](https://www.youtube.com/watch?v=aYgMExb-mlo&t=3033s) Inspect visible grid lines when debugging whether the tracks or the item placement are wrong. Why: Seeing the underlying grid makes it easier to distinguish an incorrectly defined grid from an incorrectly positioned element. #css-grid #debugging #developer-tools
- [51:04](https://www.youtube.com/watch?v=aYgMExb-mlo&t=3064s) Start page design with representative content, defined fields, and an HTML document in a deliberate source order. Why: Consistently structured dates, titles, and descriptions can be rearranged reliably, and semantic decisions can inform the design. #content-design #html #design-process
- [52:37](https://www.youtube.com/watch?v=aYgMExb-mlo&t=3157s) Test a reusable layout against the full range of content, including the shortest and longest names and different image types. Why: The packaging example achieved consistency by adjusting its grid until it accommodated the entire product line. #design-systems #content-design #grid-design
- [53:37](https://www.youtube.com/watch?v=aYgMExb-mlo&t=3217s) Compare odd-column grids with even-column grids instead of assuming 12 columns is the right starting point. Why: The cited design case found that using an odd number of columns materially changed the result. #grid-design #layout #experimentation
- [57:13](https://www.youtube.com/watch?v=aYgMExb-mlo&t=3433s) Ship visual enhancements when unsupported browsers still receive a complete, usable alternative (*Progressive enhancement*). Why: A rectangular wrap or ordinary opening letter can remain perfectly serviceable while supporting browsers receive shapes or drop caps. #progressive-enhancement #browser-support #css
- [59:16](https://www.youtube.com/watch?v=aYgMExb-mlo&t=3556s) Begin stakeholder conversations about new layout possibilities alongside technical experimentation. Why: Changing colleagues', clients', and managers' expectations can take longer than learning the CSS itself. #design-process #collaboration #experimentation

## Quotes

- [7:45](https://www.youtube.com/watch?v=aYgMExb-mlo&t=465s) "I don't think that layout should be a multiple choice question though."
- [39:20](https://www.youtube.com/watch?v=aYgMExb-mlo&t=2360s) "Let the order of your content and the semantics of your content be a constraint that you never violate"
- [56:43](https://www.youtube.com/watch?v=aYgMExb-mlo&t=3403s) "You can use something and not use it at the exact same time."
