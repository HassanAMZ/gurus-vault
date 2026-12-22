---
guru: refactoring-ui
id: Z42les2fCRo
title: "Mix & Background Blending Utilities – What's new in Tailwind CSS"
date: 20210510
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 9:21
url: https://www.youtube.com/watch?v=Z42les2fCRo
transcript: youtube-captions
tags: [layout, css, images, color, blend-modes, layering, gradients, tailwind, backgrounds, configuration, typography, textures, filters]
---

# Mix & Background Blending Utilities – What's new in Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210510 · 9:21 · [watch](https://www.youtube.com/watch?v=Z42les2fCRo)

This video demonstrates the mix-blend and background-blend utilities introduced in Tailwind CSS 2.1. It shows how to combine images, colors, gradients, and text, then builds a textured wall effect with blended lettering and a subtle blur.

## Lessons

- [0:33](https://www.youtube.com/watch?v=Z42les2fCRo&t=33s) Stack images inside a relatively positioned wrapper, using absolute positioning to make them overlap. Why: The later image in document order covers the earlier image before blending is applied. #layout #css #images
- [1:35](https://www.youtube.com/watch?v=Z42les2fCRo&t=95s) Compare blend modes on identical image pairs: darken favors darker areas, while lighten favors lighter areas. Why: Keeping the source images fixed makes the different visual results of each mode easy to compare. #color #images #blend-modes
- [2:06](https://www.youtube.com/watch?v=Z42les2fCRo&t=126s) Treat mix-blend utilities as blending an element with whatever is beneath it, not just another image. Why: An opaque lower image initially prevents the wrapper's background color from contributing to the result. #css #layering #blend-modes
- [2:37](https://www.youtube.com/watch?v=Z42les2fCRo&t=157s) To bring a background color into a stack's blended appearance, make the lower image transparent or give it a blend mode too. Why: Applying overlay to the lower image lets changes to the wrapper's background color affect the final composite. #color #layering #images
- [3:38](https://www.youtube.com/watch?v=Z42les2fCRo&t=218s) Blend an image over a directional gradient to create a multicolor image treatment. Why: The demonstration combines overlay on the image with a top-right gradient and different from/to color pairs. #gradients #color #images
- [5:10](https://www.youtube.com/watch?v=Z42les2fCRo&t=310s) Register a texture under the Tailwind configuration's backgroundImage extension, then apply it with bg-texture, bg-cover, and bg-center. Why: The custom utility supplies the image, while cover and center make it fill and align within the element. #tailwind #backgrounds #configuration
- [6:13](https://www.youtube.com/watch?v=Z42les2fCRo&t=373s) Use bg-blend-color-burn to tint an element's background texture with its own background color. Why: Background blending combines the background image and color within the same element; changing green to blue recolors the wall. #backgrounds #color #blend-modes
- [7:44](https://www.youtube.com/watch?v=Z42les2fCRo&t=464s) Apply mix-blend-overlay to a heading when its lettering should pick up texture from the background beneath it. Why: The heading is a separate element, so mix blending—not background blending—lets the brickwork show through the text. #typography #textures #blend-modes
- [8:45](https://www.youtube.com/watch?v=Z42les2fCRo&t=525s) Add a custom 1px blur for subtly weathered lettering when the smallest built-in blur is too strong. Why: The available 4px blur overwhelms the effect, while 1px softens the edges enough to resemble paint on the wall. #typography #filters #tailwind

## Quotes

- [2:06](https://www.youtube.com/watch?v=Z42les2fCRo&t=126s) "mixed blend modes are not limited to images only"
