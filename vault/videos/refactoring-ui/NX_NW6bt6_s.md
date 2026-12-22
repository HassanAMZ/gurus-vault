---
guru: refactoring-ui
id: NX_NW6bt6_s
title: "Sizing Images and Videos with Aspect Ratios with Tailwind CSS"
date: 20210311
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 8:42
url: https://www.youtube.com/watch?v=NX_NW6bt6_s
transcript: youtube-captions
tags: [aspect-ratios, css, images, spacing, responsive-design, tailwind, plugins, breakpoints, components, video, embeds, layout]
---

# Sizing Images and Videos with Aspect Ratios with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210311 · 8:42 · [watch](https://www.youtube.com/watch?v=NX_NW6bt6_s)

This video teaches how to keep images and embedded videos proportional as their containers resize, including changing image crops at different breakpoints. It explains the percentage-padding technique behind aspect ratios, then demonstrates the Tailwind CSS aspect-ratio plugin available in 2021 for responsive images, widescreen videos, and portrait embeds.

## Lessons

- [1:33](https://www.youtube.com/watch?v=NX_NW6bt6_s&t=93s) To create a 3:2 container with the padding technique, set its height to zero and its bottom padding to approximately 66.67%. Why: Percentage padding is calculated from the container's width, so two-thirds padding produces a height equal to two-thirds of that width. #aspect-ratios #css #images
- [2:06](https://www.youtube.com/watch?v=NX_NW6bt6_s&t=126s) With bottom padding fixed at two-thirds, add one-third top padding for a square or two-thirds top padding for a 3:4 portrait container. Why: The top and bottom padding add together, producing a total height of either one or four-thirds of the width. #aspect-ratios #spacing #responsive-design
- [3:08](https://www.youtube.com/watch?v=NX_NW6bt6_s&t=188s) For the demonstrated plugin-based approach, install @tailwindcss/aspect-ratio and register it in the Tailwind configuration's plugins array. Why: The plugin encapsulates the padding technique so aspect ratios can be expressed without manually managing its implementation. #tailwind #plugins #aspect-ratios
- [4:09](https://www.youtube.com/watch?v=NX_NW6bt6_s&t=249s) Compose ratios with separate width and height utilities: aspect-w-3 aspect-h-2 creates 3:2, while aspect-w-4 aspect-h-4 creates a square. Why: The utilities specify proportions rather than fixed dimensions, making different image shapes easy to express. #tailwind #aspect-ratios #images
- [4:41](https://www.youtube.com/watch?v=NX_NW6bt6_s&t=281s) Use responsive ratio utilities to show the same team image at 3:2 on mobile, 1:1 at the small breakpoint, and 3:4 at the large breakpoint. Why: The same source images can take different crops as the layout changes, without requiring separate images for each screen size. #responsive-design #images #breakpoints
- [6:12](https://www.youtube.com/watch?v=NX_NW6bt6_s&t=372s) Apply the plugin's aspect-ratio utilities to the wrapper around an image or iframe, not to the media element itself. Why: The plugin uses the parent to establish the proportional space occupied by the child. #tailwind #components #aspect-ratios
- [6:42](https://www.youtube.com/watch?v=NX_NW6bt6_s&t=402s) For a responsive widescreen YouTube embed, wrap the iframe in a div with aspect-w-16 aspect-h-9 rather than just removing its width and height attributes. Why: Removing those attributes alone leaves the iframe at its default 300 by 150 pixels; the ratio wrapper keeps it proportional as the container resizes. #video #responsive-design #embeds
- [7:42](https://www.youtube.com/watch?v=NX_NW6bt6_s&t=462s) For vertically recorded footage, constrain the container's maximum width and switch the embed wrapper from 16:9 to 9:16. Why: The narrower container avoids an oversized video, while the inverted ratio provides a portrait embed that remains proportional during resizing. #video #aspect-ratios #layout

## Quotes

- [4:41](https://www.youtube.com/watch?v=NX_NW6bt6_s&t=281s) "it's a ratio after all"
