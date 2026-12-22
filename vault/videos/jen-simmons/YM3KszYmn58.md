---
guru: jen-simmons
id: YM3KszYmn58
title: "Improving The Page Loading Experience To Reduce Layout Shift by Jen Simmons [ IMAGE READY ]"
date: 20201124
kind: talk
format: teaching
value: high
channel: other
duration: 19:24
url: https://www.youtube.com/watch?v=YM3KszYmn58
transcript: youtube-captions
tags: [html, images, layout-shift, responsive-design, image-pipeline, automation, aspect-ratio, browser-support, progressive-enhancement, user-experience, css, performance, lazy-loading, layout, responsive-images, srcset, art-direction, web-standards]
---

# Improving The Page Loading Experience To Reduce Layout Shift by Jen Simmons [ IMAGE READY ]

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20201124 · 19:24 · [watch](https://www.youtube.com/watch?v=YM3KszYmn58)

Jen Simmons explains how HTML image width and height attributes help browsers reserve space before images download, reducing layout shifts during page loading. She covers automated image pipelines, responsive CSS, browser compatibility, and responsive images, including an unresolved art-direction case at the time of recording.

## Lessons

- [1:01](https://www.youtube.com/watch?v=YM3KszYmn58&t=61s) Include width and height attributes on every HTML image so the browser can reserve space before it downloads. Why: Without advance sizing information, images can initially occupy no height and push surrounding content down when they arrive. #html #images #layout-shift
- [2:36](https://www.youtube.com/watch?v=YM3KszYmn58&t=156s) Use the image file's pixel dimensions for HTML width and height, not its intended responsive display size. Why: These attributes describe the content; CSS and the viewport determine its rendered size. #html #responsive-design #images
- [3:08](https://www.youtube.com/watch?v=YM3KszYmn58&t=188s) Make the image-processing pipeline output width and height alongside each generated image URL. Why: The system that crops, resizes, or compresses an uploaded image already has access to its resulting dimensions. #image-pipeline #automation #html
- [4:09](https://www.youtube.com/watch?v=YM3KszYmn58&t=249s) Write HTML image dimensions as numbers without units, such as width="470", not width="470px". Why: HTML dimension attributes use unitless numeric values rather than CSS length syntax. #html #images
- [8:12](https://www.youtube.com/watch?v=YM3KszYmn58&t=492s) Keep supplying HTML dimensions even when CSS makes images fluid. Why: Supporting browsers calculate the image's aspect ratio from those dimensions and use its rendered width to reserve the corresponding height. #responsive-design #aspect-ratio #layout-shift
- [9:13](https://www.youtube.com/watch?v=YM3KszYmn58&t=553s) Evaluate unsupported-browser behavior before delaying a browser enhancement (*Progressive enhancement*). Why: For this improvement, unsupported browsers simply retain the existing shifting behavior while supported browsers get a better loading experience. #browser-support #progressive-enhancement #user-experience
- [10:45](https://www.youtube.com/watch?v=YM3KszYmn58&t=645s) When adding HTML dimensions to fluid images, explicitly handle both dimensions in CSS, such as width: 100% and height: auto. Why: Overriding only width can leave the HTML height in effect, stretching or squashing the image as its width changes. #css #responsive-design #aspect-ratio
- [12:48](https://www.youtube.com/watch?v=YM3KszYmn58&t=768s) Use image dimensions on fast connections too, rather than treating them as a slow-network optimization. Why: The browser performs the same sizing calculations regardless of connection speed; slower downloads just make the improvement more noticeable. #performance #layout-shift #images
- [13:18](https://www.youtube.com/watch?v=YM3KszYmn58&t=798s) Treat image-space reservation and lazy loading as separate mechanisms. Why: Dimension-based reservation controls loading-time geometry, while lazy loading is a separate feature with a different purpose. #lazy-loading #images #layout-shift
- [14:49](https://www.youtube.com/watch?v=YM3KszYmn58&t=889s) Use this technique to stabilize loading, not to change the completed page layout. Why: Once the image has loaded, the final layout is the same; the improvement concerns the period before its dimensions are otherwise available. #layout #performance #user-experience
- [16:22](https://www.youtube.com/watch?v=YM3KszYmn58&t=982s) For srcset candidates sharing one aspect ratio, use the width and height of one candidate, such as the default image. Why: Dimensions of 500 by 375 and 1000 by 750 both provide the same 4:3 ratio needed for the browser's calculation. #responsive-images #srcset #aspect-ratio
- [17:55](https://www.youtube.com/watch?v=YM3KszYmn58&t=1075s) For picture sources with different aspect ratios, verify the specification before adopting the proposed per-source width and height attributes. Why: At the October 2020 recording, that solution was still being finalized; each selected source would need its own dimensions for correct space reservation. #responsive-images #art-direction #web-standards

## Quotes

- [1:01](https://www.youtube.com/watch?v=YM3KszYmn58&t=61s) "in your html you want to put width and height attributes on all of your images"
- [18:56](https://www.youtube.com/watch?v=YM3KszYmn58&t=1136s) "make sure you have both width and height defined in your css"
