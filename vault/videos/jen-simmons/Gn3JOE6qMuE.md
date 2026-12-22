---
guru: jen-simmons
id: Gn3JOE6qMuE
title: "Designing With CSS Grid by Jen Simmons (Keynote UX Burlington 2017)"
date: 20170813
kind: talk
format: teaching
value: high
channel: other
duration: 1:10:38
url: https://www.youtube.com/watch?v=Gn3JOE6qMuE
transcript: youtube-captions
tags: [layout, design-systems, branding, art-direction, css-grid, flexbox, auto-placement, proportion, intrinsic-sizing, responsive-design, alignment, spacing, visual-hierarchy, typography, asymmetry, grouping, information-density, overlap, devtools, debugging, experimentation, viewport, scrolling, design-process, prototyping, data-visualization, viewport-units, css, white-space, content, testing, vertical-layout, design-research, fr-units, minmax, components, feature-queries, progressive-enhancement, accessibility, source-order]
---

# Designing With CSS Grid by Jen Simmons (Keynote UX Burlington 2017)

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20170813 · 1:10:38 · [watch](https://www.youtube.com/watch?v=Gn3JOE6qMuE)

Jen Simmons explains how CSS Grid frees web layouts from uniform 12-column templates through explicit placement, automatic placement, intrinsic sizing, and flexible tracks. She explores overlap, the viewport, white space, verticality, flexibility, and creativity, showing how to design responsive layout rules rather than fixed pixel-perfect pages while preserving accessibility.

This is a 1:10:38 video. These are selected points only; watch it for the full teaching.

## Lessons

- [11:18](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=678s) Use starter kits for reusable foundations, but make layout choices deliberately rather than inheriting an entire template. Why: Frameworks save work and support consistency, yet default layouts make otherwise carefully branded websites look alike. #layout #design-systems #branding
- [12:50](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=770s) Develop a project-specific collection of layout patterns alongside typography, color, and component choices. Why: Teams often invest in component details but then place everything into a standard 12-column structure without comparable design consideration. #layout #design-systems #art-direction
- [14:53](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=893s) Combine Grid with Flexbox, floats, and other CSS tools according to the job instead of replacing every layout technique with Grid. Why: Older properties still have useful applications, and the expanded CSS toolkit works through combinations rather than one universal replacement. #css-grid #flexbox #layout
- [15:53](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=953s) Explicitly define only the tracks and item positions that need control, and let Grid generate the rest. Why: Grid supports a mixture of explicit definitions, implicit tracks, and automatic item placement rather than requiring an all-or-nothing approach. #css-grid #auto-placement #layout
- [17:26](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=1046s) Design with rows and unequal track sizes rather than treating every grid as equal-width columns. Why: Grid provides two-dimensional structure and makes differently sized rows and columns much easier to implement. #css-grid #layout #proportion
- [18:27](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=1107s) Mix fixed, proportional, and content-sized columns within one layout. Why: A fixed column can retain its width while other columns divide available space or adapt to the content placed inside them. #css-grid #intrinsic-sizing #responsive-design
- [20:01](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=1201s) Use alignment properties to position content within its grid area instead of making every item fill that area. Why: Grid separates the allocated space from the item's size, allowing edge alignment, bottom alignment, or centering within that space. #css-grid #alignment #spacing
- [22:35](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=1355s) Communicate importance through visual prominence rather than automatically placing the most important content at the top left (*Visual hierarchy*). Why: Size, weight, and strength can guide attention even when a less important line appears earlier on the page. #visual-hierarchy #typography #layout
- [23:38](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=1418s) Use spacing to express which elements belong together, especially when adding more white space (*Proximity*). Why: People subconsciously interpret nearby elements as a group and separated elements as different groups. #spacing #grouping #visual-hierarchy
- [24:09](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=1449s) Choose information density deliberately instead of always packing content tightly or enlarging everything. Why: Crowded layouts can overwhelm, but oversized, sparse interfaces can also leave users with too little information. #information-density #spacing #layout
- [27:40](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=1660s) Create overlap by explicitly placing items into intersecting grid areas. Why: Grid makes overlapping compositions straightforward where absolute positioning previously made space management difficult. #css-grid #overlap #art-direction
- [27:40](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=1660s) Turn on the browser's grid overlay when learning or debugging a layout. Why: Seeing the actual grid lines makes placement and track structure easier to understand than inspecting an invisible grid. #css-grid #devtools #debugging
- [29:10](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=1750s) Rebuild print compositions as responsive experiments to learn CSS and expand your layout vocabulary. Why: Translating unfamiliar arrangements into Grid exposes new possibilities even when the experiment will never become a production design. #experimentation #responsive-design #art-direction
- [31:41](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=1901s) Adapt a print composition to scrolling rather than copying its positions literally. Why: A poster is visible all at once, while a webpage reveals content over time; a logo at the poster's bottom may disappear from the initial web view. #viewport #scrolling #art-direction
- [34:46](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=2086s) Storyboard important moments throughout a scrolling page instead of reviewing only a full-page mockup or the first screen (*Storyboarding*). Why: Viewport-sized sketches can communicate what users encounter midway through a page without pretending to specify every rendered pixel. #design-process #viewport #prototyping
- [37:51](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=2271s) Use viewport-relative units when an element's dimensions should follow the available screen frame. Why: Her examples size a box to half the viewport's width and height, while 50vmin sizes a circle from half the smaller viewport dimension. #viewport-units #responsive-design #css
- [42:33](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=2553s) Use grid rows to reserve intentional white space instead of pushing every element toward the top. Why: Grid provides stable placement options that make open space less fragile in responsive layouts than earlier float-based techniques. #white-space #css-grid #layout
- [46:38](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=2798s) Test borrowed graphic-design compositions with variable content and responsive widths before treating them as reusable layouts. Why: Her print-inspired experiment develops overly long lines and collisions when content length and available space change. #responsive-design #content #testing
- [48:09](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=2889s) Study vertical and non-Western design traditions when composing long scrolling pages. Why: Other traditions offer examples of arranging text, rectangles, and open space vertically beyond familiar European modernist approaches. #vertical-layout #art-direction #design-research
- [53:18](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=3198s) Use max-content for a track sized to unwrapped text, and min-content for its narrowest size without overflowing the words. Why: These intrinsic sizes let the browser derive dimensions from the actual content instead of relying on a guessed fixed width. #intrinsic-sizing #css-grid #typography
- [56:53](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=3413s) Use fr units to divide available space instead of manually calculating percentage widths around gutters. Why: The browser performs the proportional allocation, avoiding repeated percentage and calc arithmetic as the column arrangement changes. #css-grid #fr-units #responsive-design
- [1:02:04](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=3724s) Combine flexible spacer tracks with a text track bounded between 40ch and 65ch to create staged resizing. Why: In her example, the fr tracks shrink first, preserving the text width until the remaining space forces the text track to contract. #intrinsic-sizing #typography #responsive-design
- [1:03:37](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=3817s) Specify how a layout behaves when content is missing, shorter, or longer instead of defining only ideal pixel positions. Why: Responsive design must reconcile changing content and viewport dimensions, so the deliverable is a set of flexible rules. #responsive-design #content #design-process
- [1:06:12](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=3972s) Apply Grid to individual components and nested containers rather than assuming one grid must govern the whole page. Why: Her navigation has its own grid inside a larger header grid, allowing each part to solve a different arrangement problem. #css-grid #components #layout
- [1:09:44](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=4184s) Maintain meaningful source order and verify keyboard tabbing when changing visual placement with Grid. Why: Grid's placement powers can create accessibility problems if the visual arrangement is designed without preserving coherent reading and navigation order. #accessibility #source-order #css-grid

## Quotes

- [6:10](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=370s) "our medium is not done layout is not already solved I think we've just begun"
- [47:08](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=2828s) "CSS grid is not a solution to their problems it's a solution to our problems"
- [1:04:09](https://www.youtube.com/watch?v=Gn3JOE6qMuE&t=3849s) "we're designing a model for flexibility"
