---
guru: jen-simmons
id: 8rl8QzN_yuU
title: "☀️ Jen Simmons - An Event Apart Orlando 2018"
date: 20181009
kind: talk
format: interview
value: high
channel: other
duration: 53:01
url: https://www.youtube.com/watch?v=8rl8QzN_yuU
transcript: youtube-captions
tags: [css-grid, debugging, developer-tools, user-testing, product-design, css-shapes, typography, layout, clip-path, art-direction, workflow, design-workflow, prototyping, variable-fonts, usability, user-research, prioritization, flexbox, intrinsic-design, css, frameworks, sizing, images, responsive-design, css-units, experimentation]
---

# ☀️ Jen Simmons - An Event Apart Orlando 2018

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20181009 · 53:01 · [watch](https://www.youtube.com/watch?v=8rl8QzN_yuU)

Jen Simmons explains intrinsic web design: combining CSS Grid, Flexbox, multi-column, and normal flow to build layouts that mix fixed and flexible sizing instead of scaling everything together. She also demonstrates how visual browser tools make grids, shapes, and variable fonts easier to work with, and argues for testing unfamiliar layout ideas in real browser prototypes.

## Lessons

- [10:54](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=654s) Use a grid inspector to check grid lines and item placement instead of debugging invisible layout geometry by guesswork. Why: Without visible lines, she could not distinguish a mistaken mental model from broken container styles, item styles, or browser behavior. #css-grid #debugging #developer-tools
- [11:55](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=715s) Validate a visual developer tool with people learning the feature, not just experts who already understand it. Why: Feedback from developers learning Grid helped establish which overlays, numbers, and controls the grid inspector needed. #user-testing #developer-tools #product-design
- [16:02](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=962s) To wrap text around a nonrectangular image, float the image and apply shape-outside with a circle, ellipse, or polygon. Why: Ordinary floats wrap text around a rectangular margin box; shape-outside lets the text follow a different outline. #css-shapes #typography #layout
- [17:35](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=1055s) Use clip-path when you want to change an element's visible silhouette, rather than its surrounding text flow. Why: Clipping can crop images, text, or colored elements into shapes, whereas shape-outside controls how adjacent text wraps. #clip-path #css-shapes #art-direction
- [20:09](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=1209s) Start with basic shape CSS, drag its control points in the browser, then copy the resulting CSS into your source. Why: The visual editor lets you refine geometry directly on the actual page without calculating polygon coordinates elsewhere. #developer-tools #css-shapes #workflow
- [25:49](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=1549s) Make final font decisions on the real website with its actual content and branding, not only in a font-testing app. Why: She repeatedly chose fonts in external tools that looked different once placed into the finished site's context. #typography #design-workflow #prototyping
- [29:29](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=1769s) Expose variable-font axes through visual controls on the real page instead of requiring designers to discover codes and type numbers. Why: She expected lookup work and manual CSS editing to discourage adoption, even when designers were excited about the capabilities. #variable-fonts #developer-tools #usability
- [32:05](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=1925s) Give browser-tool teams concrete workflow feedback and specify which improvement matters most when priorities compete. Why: Browser engineers often do not build websites for a living, so they need working designers and developers to explain current needs. #user-research #developer-tools #prioritization
- [42:26](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=2546s) Build layouts by combining Grid, Flexbox, multi-column, and normal flow rather than treating Grid as the answer to every layout (*Intrinsic Web Design*). Why: She describes the new layout model as the combined capabilities of these systems and stresses understanding flow and writing modes. #layout #css-grid #flexbox #intrinsic-design
- [43:28](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=2608s) Treat rebuilding a symmetrical 12-column framework layout in Grid as a migration step, not the limit of the design (*Intrinsic Web Design*). Why: Those patterns helped manage float-based layout constraints; newer layout tools allow a wider range of graphic compositions. #css-grid #art-direction #layout
- [45:34](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=2734s) Reconsider layout-framework dependencies when native CSS can deliver the layout without repeated workaround code (*Intrinsic Web Design*). Why: She argues that layout kits were useful when authors needed to package the same painful hacks repeatedly, but native tools change that tradeoff. #css #frameworks #layout
- [46:36](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=2796s) Learn the distinction between intrinsic and extrinsic sizing before trying to reason about advanced layout behavior (*Intrinsic Web Design*). Why: An image exported at 400 by 600 pixels has its own inherent dimensions, while external CSS constraints can impose a different displayed size. #sizing #images #intrinsic-design
- [48:37](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=2917s) Mix fixed-size and fluid regions in the same layout when the content requires different sizing rules (*Intrinsic Web Design*). Why: Her example pairs fixed-size advertising constrained by industry specifications with adjacent fluid content, leaving the browser to resolve the layout. #layout #sizing #responsive-design
- [49:08](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=2948s) Use fractional grid units where appropriate instead of manually calculating every column as a percentage (*Intrinsic Web Design*). Why: The browser can perform more of the sizing arithmetic, letting the designer express layout relationships rather than calculate widths by hand. #css-grid #sizing #css-units
- [50:09](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=3009s) Design regions to resize at different rates or in stages instead of making every region grow and shrink together (*Intrinsic Web Design*). Why: Intrinsic layouts can let one element reach a sizing limit before another starts changing, or let adjacent elements change at different speeds. #responsive-design #sizing #intrinsic-design
- [51:48](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=3108s) Before rejecting a layout as impossible, build a browser prototype and test the actual constraint. Why: Old assumptions about what web layouts cannot do may no longer hold, and she says the limits of the newer tools still need exploration. #prototyping #experimentation #layout

## Quotes

- [49:08](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=2948s) "you want a browser to be smart and you want you to be creative"
- [51:12](https://www.youtube.com/watch?v=8rl8QzN_yuU&t=3072s) "I don't know make a demo"
