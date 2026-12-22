---
guru: jen-simmons
id: 7msERxu7ivg
title: "Internet Explorer + CSS Grid????"
date: 20180125
kind: video
format: teaching
value: high
channel: @LayoutLand
duration: 10:58
url: https://www.youtube.com/watch?v=7msERxu7ivg
transcript: youtube-captions
tags: [browser-support, analytics, css-grid, legacy-browsers, fallbacks, autoprefixer, tooling, layout, progressive-enhancement, css, feature-queries, responsive-design, mobile]
---

# Internet Explorer + CSS Grid????

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · video · 20180125 · 10:58 · [watch](https://www.youtube.com/watch?v=7msERxu7ivg)

Jen explains how to use CSS Grid without excluding visitors whose browsers do not support it. She compares the older Internet Explorer implementation with modern Grid, then shows how to deliver a basic layout to every browser and add richer layouts through feature queries.

## Lessons

- [1:04](https://www.youtube.com/watch?v=7msERxu7ivg&t=64s) Base browser-support decisions on your own visitors, not global adoption percentages. Why: Grid had roughly 70% global support in July 2017, but an individual site's audience could have a very different browser mix. #browser-support #analytics #css-grid
- [2:08](https://www.youtube.com/watch?v=7msERxu7ivg&t=128s) Choose deliberately between supporting IE's older Grid syntax and giving IE a non-Grid fallback. Why: IE 10, IE 11, and older Edge versions implement an earlier specification activated through Microsoft-prefixed CSS. #css-grid #legacy-browsers #fallbacks
- [3:09](https://www.youtube.com/watch?v=7msERxu7ivg&t=189s) Do not expect Autoprefixer to make automatic placement or automatically changing column counts work in IE. Why: The older implementation supports explicit placement with different syntax but lacks those newer layout capabilities. #css-grid #autoprefixer #browser-support
- [4:11](https://www.youtube.com/watch?v=7msERxu7ivg&t=251s) Enable Grid prefixing selectively rather than assuming every grid on a page should receive it. Why: Different grids can need different compatibility treatment, and the updated Autoprefixer requires Grid prefixing to be enabled explicitly. #autoprefixer #css-grid #tooling
- [5:12](https://www.youtube.com/watch?v=7msERxu7ivg&t=312s) Provide a simple flow or single-column layout everywhere, then enhance it with Grid in supporting browsers (*Progressive enhancement*). Why: Visitors without Grid can still use the content without receiving the more complicated layout. #layout #fallbacks #progressive-enhancement
- [7:48](https://www.youtube.com/watch?v=7msERxu7ivg&t=468s) Write baseline CSS first, then place Grid-specific overrides inside a later @supports (display: grid) block (*Progressive enhancement*). Why: Supporting browsers apply the enhancement; browsers that cannot use it retain the baseline styling. #css #feature-queries #css-grid
- [8:49](https://www.youtube.com/watch?v=7msERxu7ivg&t=529s) Include less familiar browsers in compatibility planning, and do not equate mobile browsers with narrow screens. Why: She cites UC Browser's roughly 9% global share at the time and notes that mobile operating-system browsers also run on tablets. #browser-support #responsive-design #mobile
- [9:52](https://www.youtube.com/watch?v=7msERxu7ivg&t=592s) Make the layout usable without Grid rather than depending on a complete browser list or exact release dates (*Progressive enhancement*). Why: Some devices are missing from browser statistics, and feature rollouts vary across browsers. #browser-support #fallbacks #progressive-enhancement

## Quotes

- [4:11](https://www.youtube.com/watch?v=7msERxu7ivg&t=251s) "let the humans make the decisions"
