---
guru: jen-simmons
id: ZPtpzuRajzM
title: "FR Units in CSS Grid — 2/3 Flexibility"
date: 20180419
kind: video
format: teaching
value: high
channel: @LayoutLand
duration: 8:21
url: https://www.youtube.com/watch?v=ZPtpzuRajzM
transcript: whisper-large-v3-turbo
tags: [css-grid, fr-units, layout, spacing, css, typography, responsive, branding, frameworks, sidebars, whitespace, art-direction, visual-hierarchy]
---

# FR Units in CSS Grid — 2/3 Flexibility

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · video · 20180419 · 8:21 · [watch](https://www.youtube.com/watch?v=ZPtpzuRajzM)

Jen Simmons explains the CSS Grid fr (fraction) unit, which splits available space among tracks so the browser does the width math instead of the designer. She contrasts it with the painful percentage and calc arithmetic of float and Flexbox layouts, which pushed teams toward generic Bootstrap-style grids. She then shows how mixing fixed, content-sized and unequal fr tracks enables ratio-based, brand-specific layouts.

## Lessons

- [0:00](https://www.youtube.com/watch?v=ZPtpzuRajzM) An fr unit takes the leftover space in the grid and divides it among all tracks sized in fr, in proportion to their numbers. Why: It replaces manually assigning widths to each box with a proportional share computed by the browser. #css-grid #fr-units #layout
- [1:02](https://www.youtube.com/watch?v=ZPtpzuRajzM&t=62s) Percentage columns plus percentage gaps force you to redo the algebra every time a gap changes. For example, 3 columns with 2% gaps need 32% each, and 2.5% gaps need 31.666% each. Why: Percentage gaps are too narrow on small screens and too wide on large ones, so you keep tweaking them and recalculating. #layout #spacing #css
- [2:02](https://www.youtube.com/watch?v=ZPtpzuRajzM&t=122s) Set gaps in typography-relative units such as 2em so spacing stays constant at any viewport width, rather than scaling it with the screen. Why: With fixed gaps, percentage widths can only be resolved at runtime with calc, and the formula changes for every column count and breakpoint. #spacing #typography #responsive
- [3:04](https://www.youtube.com/watch?v=ZPtpzuRajzM&t=184s) Don't default to off-the-shelf framework layouts like Bootstrap or Foundation just to avoid column math. They ignore your content, brand and voice. Why: Teams adopted frameworks mainly because the percentage math was painful, which leaves everyone using the same 'paint by numbers' layouts. #layout #branding #frameworks
- [3:34](https://www.youtube.com/watch?v=ZPtpzuRajzM&t=214s) For equal columns with consistent spacing, declare gap: 2em and size each column 1fr. Grid works out the widths without any percentages. Why: Computers are good at math, so the browser can handle the algebra designers used to do on post-it notes. #css-grid #fr-units #spacing
- [4:06](https://www.youtube.com/watch?v=ZPtpzuRajzM&t=246s) When you add a column, give it 1fr too. Each track automatically becomes 1/4 instead of 1/3, so you often don't need breakpoints just to change column widths. Why: The browser sums all fr values (e.g. 4fr total) and gives each 1fr its share. #css-grid #responsive #fr-units
- [4:39](https://www.youtube.com/watch?v=ZPtpzuRajzM&t=279s) Mix fixed and flexible tracks, e.g. 100px 1fr 1fr. Use this for a fixed-size element like an IAB-standard ad sidebar beside fluid content. Why: Grid subtracts the fixed track first, then splits the remaining space among the fr tracks. #css-grid #layout #sidebars
- [5:11](https://www.youtube.com/watch?v=ZPtpzuRajzM&t=311s) Combine track types in one definition, e.g. 50px 2fr 1fr 1fr min-content: an empty fixed spacer column, weighted flexible columns, and a last column sized by its content. Why: A min-content column adapts per page to whatever is inside it, while the empty fixed column adds deliberate whitespace. #css-grid #whitespace #layout
- [5:42](https://www.youtube.com/watch?v=ZPtpzuRajzM&t=342s) fr values don't need to be equal or whole numbers. Something like 1fr 6fr 2.4fr 2.4fr 2fr builds a custom ratio-based grid (*ratio-based arrays*). Why: Any proportion you can express as a number becomes a layout, so there are no limits from a fixed column system. #css-grid #fr-units #layout
- [6:13](https://www.youtube.com/watch?v=ZPtpzuRajzM&t=373s) Derive a grid's proportions from a meaningful source, such as the ratio of a brand artifact like a book cover, instead of 12 equal columns (*ratio-based arrays*). Why: Mark Boulton's ratio-based grids (gridsetapp.com examples) use graphic design to express brand voice and tone, and readers still perceive an orderly grid. #layout #branding #art-direction
- [7:14](https://www.youtube.com/watch?v=ZPtpzuRajzM&t=434s) With the same column count, unequal widths make a layout feel fresh and invite people to linger, while equal widths feel predictable and get skimmed past. Why: In Nathan Ford's six-column comparison, the unequal version reads as new, and the symmetric one reads as 'you've already seen this, move on'. #layout #visual-hierarchy #art-direction

## Quotes

- [3:04](https://www.youtube.com/watch?v=ZPtpzuRajzM&t=184s) "It's almost like painting by numbers."
- [3:34](https://www.youtube.com/watch?v=ZPtpzuRajzM&t=214s) "One fraction for you, one fraction for you, one fraction for you."
- [7:14](https://www.youtube.com/watch?v=ZPtpzuRajzM&t=434s) "It feels fresher. It feels kind of new, and maybe you want to take a moment and look at it"
