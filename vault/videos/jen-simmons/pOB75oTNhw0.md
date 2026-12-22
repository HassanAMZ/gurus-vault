---
guru: jen-simmons
id: pOB75oTNhw0
title: "Obliterate Boxiness with CSS Shapes"
date: 20180208
kind: video
format: teaching
value: high
channel: @LayoutLand
duration: 8:37
url: https://www.youtube.com/watch?v=pOB75oTNhw0
transcript: youtube-captions
tags: [css-shapes, layout, spacing, browser-support, progressive-enhancement, typography, images, devtools, workflow, cms, automation, cors, debugging, art-direction, prototyping, collaboration]
---

# Obliterate Boxiness with CSS Shapes

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · video · 20180208 · 8:37 · [watch](https://www.youtube.com/watch?v=pOB75oTNhw0)

Jen demonstrates how CSS Shapes lets text wrap around circles, ellipses, polygons, and image masks instead of rectangular boxes. She explains the float-based setup, automatic fallback in unsupported browsers, tools for editing shapes, and ways to apply the technique to CMS content and expressive typography.

## Lessons

- [1:03](https://www.youtube.com/watch?v=pOB75oTNhw0&t=63s) Float an image, add spacing around it, and apply shape-outside: circle() to make nearby text follow a circular contour. Why: The float brings following text alongside the image; shape-outside changes its wrapping boundary from a rectangle to a circle. #css-shapes #layout #spacing
- [2:06](https://www.youtube.com/watch?v=pOB75oTNhw0&t=126s) Use CSS Shapes as a progressive enhancement while preserving a readable rectangular float layout. Why: Browsers without support keep text outside the image's ordinary box rather than overlapping it. #css-shapes #browser-support #progressive-enhancement
- [2:37](https://www.youtube.com/watch?v=pOB75oTNhw0&t=157s) Use shape-margin to add separation between text and its wrapping boundary; the example uses 30px. Why: Additional separation helps when text follows a box-based or inset shape too closely. #css-shapes #spacing #typography
- [3:10](https://www.youtube.com/watch?v=pOB75oTNhw0&t=190s) Choose an ellipse rather than a circle when an oval better fits the image, and adjust its center with percentages. Why: The ellipse example uses a centered 50% 50% position, while other percentages can shift the shape. #css-shapes #images #layout
- [3:40](https://www.youtube.com/watch?v=pOB75oTNhw0&t=220s) Approximate irregular image contours with a polygon instead of tracing every edge exactly. Why: The grape example produces an attractive text wrap with a multi-point outline that only roughly follows the fruit. #css-shapes #images #typography
- [4:10](https://www.youtube.com/watch?v=pOB75oTNhw0&t=250s) Edit polygon points visually in browser tools, then copy the generated coordinates into your CSS. Why: Direct manipulation lets you tune the text wrap without calculating polygon coordinates by hand. #css-shapes #devtools #workflow
- [5:44](https://www.youtube.com/watch?v=pOB75oTNhw0&t=344s) For CMS-driven images, consider automatically generated masks referenced through shape-outside: url() instead of handcrafting each contour. Why: A mask can control the text boundary separately from the content image and can be generated automatically for many images. #css-shapes #cms #automation
- [6:16](https://www.youtube.com/watch?v=pOB75oTNhw0&t=376s) Check CORS compatibility when an image-based shape fails to appear. Why: Image masks have security requirements that can prevent them from working even when the CSS is otherwise simple. #css-shapes #cors #debugging
- [7:17](https://www.youtube.com/watch?v=pOB75oTNhw0&t=437s) Use shapes in empty areas to sculpt text, not just to wrap text around visible images. Why: Triangular boundaries could reproduce the demonstrated magazine layout by directing text into a shape that echoes a staircase. #css-shapes #art-direction #typography
- [7:47](https://www.youtube.com/watch?v=pOB75oTNhw0&t=467s) Introduce CSS Shapes to your team with a few prototypes using content from your own website. Why: Concrete examples help designers recognize possibilities they may not know the browser supports. #prototyping #collaboration #art-direction

## Quotes

- [1:35](https://www.youtube.com/watch?v=pOB75oTNhw0&t=95s) "everything under the hood if you crack open the hood of the web browser everything's a box"
- [7:47](https://www.youtube.com/watch?v=pOB75oTNhw0&t=467s) "you don't just have to go around an image"
