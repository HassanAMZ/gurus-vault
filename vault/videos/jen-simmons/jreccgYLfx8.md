---
guru: jen-simmons
id: jreccgYLfx8
title: "“Modern Layouts: Getting Out of Our Ruts” by Jen Simmons – An Event Apart Austin 2015"
date: 20180906
kind: talk
format: teaching
value: high
channel: other
duration: 1:01:45
url: https://www.youtube.com/watch?v=jreccgYLfx8
transcript: youtube-captions
tags: [typography, readability, layout, scrolling, visual-hierarchy, responsive-design, landing-pages, art-direction, content-strategy, css-shapes, images, cms, transforms, media-queries, columns, viewport-units, flexbox, alignment, cards, prototyping, workflow, css-grid, grids, progressive-enhancement, browser-support, testing, collaboration]
---

# “Modern Layouts: Getting Out of Our Ruts” by Jen Simmons – An Event Apart Austin 2015

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20180906 · 1:01:45 · [watch](https://www.youtube.com/watch?v=jreccgYLfx8)

Jen Simmons challenges repetitive web layouts and shows how CSS Shapes, transforms, multi-column layout, viewport units, Flexbox, and CSS Grid enable more expressive designs. She argues that layout should serve the content, adapt to different screens and content lengths, and use progressive enhancement rather than look identical in every browser. Browser-support claims and predictions reflect the talk's 2015 context.

This is a 1:01:45 video. These are selected points only; watch it for the full teaching.

## Lessons

- [1:09](https://www.youtube.com/watch?v=jreccgYLfx8&t=69s) Constrain text line length instead of letting paragraphs expand across every available pixel. Why: Wider screens created extra space, but longer lines made typography harder to read. #typography #readability #layout
- [3:42](https://www.youtube.com/watch?v=jreccgYLfx8&t=222s) Use visually separated sections to create a sequence of reading experiences within one scrolling page. Why: Color bands and other section boundaries can provide page-like transitions without requiring navigation to another URL. #layout #scrolling #visual-hierarchy
- [4:44](https://www.youtube.com/watch?v=jreccgYLfx8&t=284s) Do not mistake familiar hero sections and three-column blocks for requirements of responsive design. Why: Repeated layouts come from designers copying conventions, not from responsive design imposing those structures. #responsive-design #layout #landing-pages
- [15:21](https://www.youtube.com/watch?v=jreccgYLfx8&t=921s) Choose the layout around the content's purpose rather than forcing every page into the same template. Why: Fashion magazines coordinate photographs, advertisements, and neighboring pages to tell a coherent visual story. #art-direction #layout #content-strategy
- [17:53](https://www.youtube.com/watch?v=jreccgYLfx8&t=1073s) Add shape-outside: circle() to a floated image when surrounding text should follow its circular silhouette (*CSS Shapes Level 1*). Why: Her demo changes a conventional rectangular text wrap into a circular wrap with one additional CSS declaration. #css-shapes #typography #images
- [19:24](https://www.youtube.com/watch?v=jreccgYLfx8&t=1164s) For CMS-managed images, use a mask URL to define text wrapping instead of hand-coding each image's outline (*CSS Shapes Level 1*). Why: The content system can supply the mask, allowing the wrapping shape to vary with the image. #css-shapes #cms #images
- [23:33](https://www.youtube.com/watch?v=jreccgYLfx8&t=1413s) Use a static CSS rotation to give a headline or text block direction and movement without animation (*CSS Transforms*). Why: The examples show that angled typography changes a composition's energy even when nothing moves. #typography #transforms #art-direction
- [25:06](https://www.youtube.com/watch?v=jreccgYLfx8&t=1506s) Apply media queries to individual design details, keeping elaborate rotations or shapes only at screen sizes where they work (*CSS Media Queries*). Why: Any styling can be conditional, so a treatment suitable for a wide screen need not appear on a narrow one. #responsive-design #media-queries #layout
- [28:12](https://www.youtube.com/watch?v=jreccgYLfx8&t=1692s) For short multi-column passages, set a preferred column width, such as 200 pixels, and let the browser choose the column count (*CSS Multi-column Layout*). Why: The browser can move between one, two, and three columns without a separate breakpoint for each count. #typography #responsive-design #columns
- [30:44](https://www.youtube.com/watch?v=jreccgYLfx8&t=1844s) Treat long-form multi-column reading as an unresolved usability tradeoff rather than an automatic improvement. Why: Readers may need to scroll to the bottom of one column and then return to the top to continue in the next. #readability #columns #scrolling
- [34:53](https://www.youtube.com/watch?v=jreccgYLfx8&t=2093s) Use viewport-relative units when a composition needs dimensions tied directly to the screen (*CSS Viewport Units*). Why: Her example uses 100vh for full viewport height, 50vw for half viewport width, and 6vw for proportional headline sizing. #responsive-design #viewport-units #typography
- [35:25](https://www.youtube.com/watch?v=jreccgYLfx8&t=2125s) Check image aspect ratios before independently setting viewport-based width and height. Why: The portrait in her demo becomes distorted when both dimensions change without preserving its proportions. #images #viewport-units #responsive-design
- [37:27](https://www.youtube.com/watch?v=jreccgYLfx8&t=2247s) Reserve full-screen introductory covers for content that benefits from a substantial editorial entrance. Why: She praises their use for major magazine stories but explicitly rejects applying them to every article or startup website. #art-direction #landing-pages #visual-hierarchy
- [38:59](https://www.youtube.com/watch?v=jreccgYLfx8&t=2339s) Center an element horizontally and vertically by making its parent a flex container and giving the element auto margins (*CSS Flexbox*). Why: Within Flexbox, auto margins can absorb available space in both directions rather than only horizontally. #flexbox #alignment #layout
- [42:02](https://www.youtube.com/watch?v=jreccgYLfx8&t=2522s) Use Flexbox for card rows whose items need matching heights despite different amounts of content (*CSS Flexbox*). Why: Each row can stretch its cards to its tallest item while allowing another row to have a different height. #flexbox #cards #content-strategy
- [42:34](https://www.youtube.com/watch?v=jreccgYLfx8&t=2554s) Learn a new layout technique by improving one small component before rebuilding an entire page. Why: She practiced Flexbox by vertically aligning category links with different line counts, gaining experience through a low-risk detail. #prototyping #flexbox #workflow
- [44:37](https://www.youtube.com/watch?v=jreccgYLfx8&t=2677s) Define columns and rows on a Grid container, then place content by its starting and ending grid lines (*CSS Grid Layout*). Why: CSS Grid provides explicit control over both dimensions instead of relying on column-only frameworks or float workarounds. #css-grid #layout #alignment
- [47:39](https://www.youtube.com/watch?v=jreccgYLfx8&t=2859s) Choose grid proportions for the visual tone you want instead of automatically using equal-width columns (*Dynamic Grids*). Why: Her examples contrast the stability of equal divisions with the organic feeling of golden-ratio divisions and the tension of irregular ones. #grids #art-direction #visual-hierarchy
- [50:12](https://www.youtube.com/watch?v=jreccgYLfx8&t=3012s) Define essential content first, then allow decorative layout details to vary across browsers (*Progressive Enhancement*). Why: A biography remains usable when its photograph and text are available, even if text wraps around a rectangle rather than a circle. #progressive-enhancement #browser-support #content-strategy
- [51:45](https://www.youtube.com/watch?v=jreccgYLfx8&t=3105s) Write an explicit display fallback before an enhanced display declaration when the baseline behavior matters (*Progressive Enhancement*). Why: A browser that does not understand display: flex ignores it and retains the preceding display: block declaration. #progressive-enhancement #flexbox #browser-support
- [55:16](https://www.youtube.com/watch?v=jreccgYLfx8&t=3316s) Translate inspiration from print or other media into scrolling, fluid web experiences rather than copying fixed pages. Why: Web layouts must accommodate unknown screen dimensions and scrolling instead of predictable paper edges and page turns. #responsive-design #art-direction #layout
- [56:47](https://www.youtube.com/watch?v=jreccgYLfx8&t=3407s) Test layouts in real HTML and CSS with one-word and 12-word headlines, 150- and 400-character teasers, and mixed image orientations. Why: Real content varies, and working prototypes reveal failures that idealized static examples conceal. #prototyping #content-strategy #testing
- [57:17](https://www.youtube.com/watch?v=jreccgYLfx8&t=3437s) Make required content constraints part of the CMS and editorial workflow, not just the visual mockup. Why: If a layout cannot accommodate certain images or content lengths, the whole team must decide how the publishing system will handle them. #cms #content-strategy #workflow
- [57:48](https://www.youtube.com/watch?v=jreccgYLfx8&t=3468s) Show designers working browser demos of unfamiliar CSS capabilities, and pair designers with developers to explore them. Why: Designers cannot request possibilities they have never seen; tangible prototypes make new layouts understandable and actionable. #prototyping #collaboration #workflow

## Quotes

- [15:21](https://www.youtube.com/watch?v=jreccgYLfx8&t=921s) "Layout should serve the content."
- [42:34](https://www.youtube.com/watch?v=jreccgYLfx8&t=2554s) "So, don't change everything. Change one small little thing."
- [53:45](https://www.youtube.com/watch?v=jreccgYLfx8&t=3225s) "But, the hardest part really isn't changing our CSS, it's changing our thinking."
