---
guru: jen-simmons
id: T8uxmUQZsck
title: "The Magic of Feature Queries, Part 1 – 5/7 Resilient CSS"
date: 20180301
kind: video
format: teaching
value: high
channel: @LayoutLand
duration: 9:32
url: https://www.youtube.com/watch?v=T8uxmUQZsck
transcript: youtube-captions
tags: [typography, css, browser-support, progressive-enhancement, feature-queries, css-grid, layout, cascade, spacing, accessibility, html, source-order, analytics, fallbacks, vendor-prefixes]
---

# The Magic of Feature Queries, Part 1 – 5/7 Resilient CSS

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · video · 20180301 · 9:32 · [watch](https://www.youtube.com/watch?v=T8uxmUQZsck)

This video explains how CSS feature queries let you introduce newer design features without breaking the experience in browsers that lack support. Using decorative initials and a Grid-based event schedule, Jen demonstrates conditional styling, fallback layouts, and the importance of readable HTML before CSS is applied.

## Lessons

- [1:34](https://www.youtube.com/watch?v=T8uxmUQZsck&t=94s) Use initial-letter to size a decorative initial by text lines rather than manually tuning its font size. Why: A font size that aligns a floated initial in one browser can misalign it in another; initial-letter lets the browser calculate the dimensions. #typography #css #browser-support
- [3:07](https://www.youtube.com/watch?v=T8uxmUQZsck&t=187s) Put an enhancement and its dependent styling inside the same feature query (*CSS feature queries*). Why: When initial-letter is unsupported, its color, weight, and margin still apply unless guarded, leaving a small, pale letter with an awkward gap. #progressive-enhancement #typography #browser-support
- [4:38](https://www.youtube.com/watch?v=T8uxmUQZsck&t=278s) Write feature-query conditions with both a property and a value, such as @supports (display: grid) (*CSS feature queries*). Why: Support can differ between values of the same property, so checking the property alone does not establish that the requested feature works. #css #feature-queries #browser-support
- [4:38](https://www.youtube.com/watch?v=T8uxmUQZsck&t=278s) Build a broadly supported layout first, then add the Grid version inside a support condition (*Progressive enhancement*). Why: Unsupported browsers retain the baseline layout while supporting browsers receive the enhanced design. #css-grid #layout #progressive-enhancement
- [5:08](https://www.youtube.com/watch?v=T8uxmUQZsck&t=308s) Reset fallback widths and margins inside the Grid enhancement when they no longer suit the new layout. Why: Earlier layout declarations remain in the cascade unless overridden, so the Grid version may need cleanup as well as new rules. #css-grid #cascade #spacing
- [5:39](https://www.youtube.com/watch?v=T8uxmUQZsck&t=339s) Choose a meaningful HTML reading order before designing the visual arrangement, including useful headings that may be visually hidden. Why: Screen readers and reading tools consume the document structure; the event schedule includes a descriptive heading absent from the visual design. #accessibility #html #source-order
- [6:10](https://www.youtube.com/watch?v=T8uxmUQZsck&t=370s) Do not use conventional analytics as proof that nobody reads your pages without the designed CSS. Why: Reader modes and save-for-later tools can strip styling, and the analytics tools discussed do not measure how many people use those experiences. #analytics #accessibility #html
- [7:11](https://www.youtube.com/watch?v=T8uxmUQZsck&t=431s) Keep a fallback layout simple instead of trying to reproduce the enhanced layout exactly (*Progressive enhancement*). Why: The demonstrated schedule uses only 16 lines of fallback CSS, showing that supporting older browsers need not double the layout work. #layout #fallbacks #css-grid
- [8:13](https://www.youtube.com/watch?v=T8uxmUQZsck&t=493s) Use an or condition to accept either a prefixed or an unprefixed implementation (*CSS feature queries*). Why: Testing both versions of initial-letter lets the enhancement run when the browser supports either form. #feature-queries #vendor-prefixes #browser-support
- [8:43](https://www.youtube.com/watch?v=T8uxmUQZsck&t=523s) Use an and condition when an enhancement requires two features to work together (*CSS feature queries*). Why: Combining display: grid with display: contents prevents the block from running if either required capability is missing. #feature-queries #css-grid #browser-support

## Cases

- [7:11](https://www.youtube.com/watch?v=T8uxmUQZsck&t=431s) **Jazz venue's seasonal event schedule**: The Grid-based schedule needs a usable layout in browsers without Grid support. → Provide a simple float-based baseline, then use @supports (display: grid) to remove unnecessary fallback styling and apply Grid. The demonstrated fallback takes 16 lines of CSS. #css-grid #fallbacks #progressive-enhancement

## Quotes

- [4:38](https://www.youtube.com/watch?v=T8uxmUQZsck&t=278s) "you do need both the property and the value with a colon between"
- [7:41](https://www.youtube.com/watch?v=T8uxmUQZsck&t=461s) "it's not twice as much work as one layout"
