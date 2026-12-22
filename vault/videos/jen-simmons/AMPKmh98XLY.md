---
guru: jen-simmons
id: AMPKmh98XLY
title: "“Designing Intrinsic Layouts” by Jen Simmons—An Event Apart video"
date: 20200310
kind: talk
format: teaching
value: high
channel: other
duration: 59:07
url: https://www.youtube.com/watch?v=AMPKmh98XLY
transcript: youtube-captions
tags: [html, components, accessibility, seo, layout, fallbacks, css, css-grid, headers, devtools, debugging, spacing, intrinsic-sizing, overflow, flexbox, navigation, wrapping, alignment, placement, typography, overlap, art-direction, responsive, breakpoints, browser-support, audience, feature-queries, design-workflow, images, experimentation]
---

# “Designing Intrinsic Layouts” by Jen Simmons—An Event Apart video

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20200310 · 59:07 · [watch](https://www.youtube.com/watch?v=AMPKmh98XLY)

Jen Simmons demonstrates how to build content-aware layouts with CSS Grid, Flexbox, and intrinsic sizing rather than making every element scale proportionally. Through three design demos, she explains track sizing, wrapping, alignment, overlapping elements, accessibility, and progressive enhancement for browsers without Grid support.

## Lessons

- [3:09](https://www.youtube.com/watch?v=AMPKmh98XLY&t=189s) Inspect the HTML delivered to the browser even when a framework or component system generates it. Why: The rendered document reveals structural problems that may require changes to components or the underlying application architecture. #html #components #accessibility
- [8:15](https://www.youtube.com/watch?v=AMPKmh98XLY&t=495s) Use semantic headings, paragraphs, and lists so content remains understandable when read aloud or extracted from its visual design. Why: Screen readers and article-reading tools use element meanings to interpret content, and semantic structure also benefits search engines. #html #accessibility #seo
- [9:17](https://www.youtube.com/watch?v=AMPKmh98XLY&t=557s) Establish a readable, lightly styled flow layout before adding advanced layout features (*Progressive enhancement*). Why: That basic presentation can remain usable in browsers that do not support the enhanced layout technology. #layout #fallbacks #css
- [10:51](https://www.youtube.com/watch?v=AMPKmh98XLY&t=651s) Replace float-based header layouts with purpose-built layout tools rather than maintaining percentage widths and clearing hacks. Why: The float example becomes fragile when navigation grows and offers poor control over vertical alignment. #layout #css-grid #headers
- [12:55](https://www.youtube.com/watch?v=AMPKmh98XLY&t=775s) Use the browser's Grid inspector to examine tracks instead of assuming that display: grid creates multiple columns. Why: Grid initially produces a single column unless more columns are defined, so enabling it may barely change the page. #css-grid #devtools #debugging
- [13:27](https://www.youtube.com/watch?v=AMPKmh98XLY&t=807s) Check existing margins when converting flow content into grid items. Why: Margins that previously collapsed no longer collapse between grid items, which can unexpectedly increase spacing. #css-grid #spacing #debugging
- [19:34](https://www.youtube.com/watch?v=AMPKmh98XLY&t=1174s) Prefer fr tracks over percentage tracks when distributing remaining space around content and gaps. Why: In the demonstrated default sizing, fr tracks respect content minimums, while percentages can become narrower than their contents and overflow when gaps are added. #css-grid #intrinsic-sizing #overflow
- [22:06](https://www.youtube.com/watch?v=AMPKmh98XLY&t=1326s) Use max-content for a track that should fit its contents instead of expanding proportionally with the viewport (*Intrinsic web design*). Why: A fixed-width logo does not need a growing column, and a content-sized track can automatically adjust when the logo changes. #css-grid #intrinsic-sizing #headers
- [24:12](https://www.youtube.com/watch?v=AMPKmh98XLY&t=1452s) Combine Grid for the header structure with Flexbox on the navigation list. Why: Layout modes apply locally: the header's direct children can be grid items while the list's direct children become flex items. #css-grid #flexbox #navigation
- [26:44](https://www.youtube.com/watch?v=AMPKmh98XLY&t=1604s) If a wrapping navigation refuses to wrap, check whether its containing grid track uses max-content. Why: That track sizing requests the content's unwrapped width; changing the navigation track to auto allows it to wrap as space decreases. #navigation #wrapping #intrinsic-sizing
- [27:17](https://www.youtube.com/watch?v=AMPKmh98XLY&t=1637s) Choose Flexbox for independently arranged wrapped rows and Grid when columns must align across rows. Why: Flexbox calculates each wrapped line separately, while Grid shares column boundaries across the entire layout. #flexbox #css-grid #alignment
- [30:19](https://www.youtube.com/watch?v=AMPKmh98XLY&t=1819s) For a two-row header, make the logo span two rows and let Grid place the title and navigation into the remaining cells. Why: The auto-placement algorithm follows document order and fills available cells after accounting for the logo's span. #css-grid #headers #placement
- [31:21](https://www.youtube.com/watch?v=AMPKmh98XLY&t=1881s) Use align-self: end on a navigation item when it should sit at the bottom of its grid area. Why: This aligns the navigation with the logo without changing the overall grid structure. #alignment #navigation #css-grid
- [35:00](https://www.youtube.com/watch?v=AMPKmh98XLY&t=2100s) When splitting a heading into individually positioned letters, provide an accessible reading equivalent rather than exposing fragmented text. Why: The extra letter wrappers can make screen readers announce pieces of words instead of the intended heading. #typography #accessibility #html
- [36:00](https://www.youtube.com/watch?v=AMPKmh98XLY&t=2160s) Interpret Grid placement numbers as boundary lines, not column or row identifiers. Why: An element positioned from line 1 to line 3 spans two tracks; the inspector's line numbers make those boundaries visible. #css-grid #placement #devtools
- [40:13](https://www.youtube.com/watch?v=AMPKmh98XLY&t=2413s) Build intentional overlaps by assigning elements intersecting grid areas, then apply blending separately if the design needs it. Why: The poster-inspired demo places a decorative box and an image through row and column coordinates, with an overlay blend mode on the image. #css-grid #overlap #art-direction
- [41:14](https://www.youtube.com/watch?v=AMPKmh98XLY&t=2474s) Let different parts of a layout resize differently, and introduce a breakpoint when that composition no longer fits (*Intrinsic web design*). Why: The poster-style header works across a range with stretching navigation and fixed-size artwork, but eventually needs another arrangement. #responsive #breakpoints #art-direction
- [43:20](https://www.youtube.com/watch?v=AMPKmh98XLY&t=2600s) Assess unsupported browsers beyond Internet Explorer and account for the markets your product serves. Why: The talk identifies several non-IE browsers without Grid support and warns that global usage estimates do not represent an individual team's audience. #browser-support #fallbacks #audience
- [44:22](https://www.youtube.com/watch?v=AMPKmh98XLY&t=2662s) Keep baseline styles available to everyone and place Grid-specific enhancements inside a feature query (*Progressive enhancement*). Why: Supporting browsers can override fallback margins and use Grid; floats on grid items cease to affect their placement without explicit removal. #css-grid #feature-queries #fallbacks
- [45:22](https://www.youtube.com/watch?v=AMPKmh98XLY&t=2722s) Test the composition without Grid and adjust source order, decorative elements, and writing modes to preserve usability (*Progressive enhancement*). Why: The unenhanced demo remains functional but benefits from a clearer content sequence and from withholding visual treatments that depend on Grid. #fallbacks #html #accessibility
- [49:27](https://www.youtube.com/watch?v=AMPKmh98XLY&t=2967s) Sketch and number grid boundaries over a reference design before coding complicated overlaps. Why: The annotated drawing provides a reference for each element's start and end lines and reduces placement confusion. #css-grid #design-workflow #overlap
- [50:28](https://www.youtube.com/watch?v=AMPKmh98XLY&t=3028s) Resolve wrapping and placement details in working CSS rather than treating a static mockup as a complete specification. Why: Choosing whether a headline ends at one grid line or another changes its wrapping, and static design tools cannot fully demonstrate that behavior. #design-workflow #responsive #typography
- [53:35](https://www.youtube.com/watch?v=AMPKmh98XLY&t=3215s) Use minmax(100px, 400px) for image tracks when images should remain large until surrounding flexible space has contracted (*Intrinsic web design*). Why: The bounded tracks preserve larger images longer than the initial all-fr arrangement, then allow them to shrink when space becomes scarce. #intrinsic-sizing #images #css-grid
- [54:36](https://www.youtube.com/watch?v=AMPKmh98XLY&t=3276s) Learn track-sizing combinations by changing values in the Grid inspector and observing the layout across widths. Why: Interactions between intrinsic sizes, fractions, and bounds are difficult to internalize from specifications alone; experimentation exposed behaviors she had not anticipated. #devtools #experimentation #intrinsic-sizing
- [58:10](https://www.youtube.com/watch?v=AMPKmh98XLY&t=3490s) Consider keeping an image at a stable size and clipping it instead of automatically scaling it with the viewport (*Intrinsic web design*). Why: Responsive compositions can change their crop and surrounding content positions without requiring every image to grow and shrink. #images #responsive #art-direction

## Quotes

- [28:48](https://www.youtube.com/watch?v=AMPKmh98XLY&t=1728s) "use grid if you want that"
- [36:00](https://www.youtube.com/watch?v=AMPKmh98XLY&t=2160s) "the numbers are numbering the lines"
- [44:52](https://www.youtube.com/watch?v=AMPKmh98XLY&t=2692s) "it's not twice as much work"
