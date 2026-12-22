---
guru: refactoring-ui
id: MbUyHQRq2go
title: "Designing with Tailwind CSS: Working with SVG Icons"
date: 20190810
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 8:25
url: https://www.youtube.com/watch?v=MbUyHQRq2go
transcript: youtube-captions
tags: [svg, icons, tailwind, optimization, workflow, sizing, color, vue, components, ratings, layout, flexbox, contrast, alignment, typography, spacing]
---

# Designing with Tailwind CSS: Working with SVG Icons

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20190810 · 8:25 · [watch](https://www.youtube.com/watch?v=MbUyHQRq2go)

This video shows how to replace a text-based property rating with SVG stars styled using Tailwind CSS. It covers cleaning up exported SVGs, controlling their size and color, rendering rating states in Vue, and adjusting alignment and spacing around the icons.

## Lessons

- [0:00](https://www.youtube.com/watch?v=MbUyHQRq2go) Prefer SVG icons over icon fonts when you want to style icons directly with Tailwind utilities. Why: Inline SVG supports utility classes for dimensions and color, making it straightforward to customize within a component. #svg #icons #tailwind
- [1:03](https://www.youtube.com/watch?v=MbUyHQRq2go&t=63s) Run raw designer-exported SVGs through SVGOMG before embedding them in your HTML. Why: The example export contains unnecessary markup; optimization reduces its size by 48%. #svg #optimization #workflow
- [2:04](https://www.youtube.com/watch?v=MbUyHQRq2go&t=124s) Remove fixed SVG width and height attributes and size the icon with utilities such as h-4 w-4. Why: Inline SVG accepts a class attribute, so its dimensions can be managed through the same utilities as the surrounding interface. #svg #sizing #tailwind
- [2:37](https://www.youtube.com/watch?v=MbUyHQRq2go&t=157s) Ask designers to export custom icons with square view boxes, such as 24 by 24. Why: A square canvas avoids having to track different width and height values for each icon. #icons #sizing #workflow
- [3:07](https://www.youtube.com/watch?v=MbUyHQRq2go&t=187s) Remove hard-coded SVG fills and combine fill-current with text-color utilities to control icon color. Why: fill-current makes the SVG fill follow the current text color, allowing standard Tailwind color classes to style it. #svg #color #tailwind
- [4:38](https://www.youtube.com/watch?v=MbUyHQRq2go&t=278s) In Vue, render the five rating stars with a loop and give each star a unique key. Why: The loop produces the repeated icons, while the key satisfies Vue's requirement for uniquely identifying list items. #vue #components #ratings
- [5:09](https://www.youtube.com/watch?v=MbUyHQRq2go&t=309s) Place the repeated star icons inside a flex container to arrange them horizontally. Why: Adding flex makes the container's children render side by side instead of stacking vertically. #layout #flexbox #icons
- [5:39](https://www.youtube.com/watch?v=MbUyHQRq2go&t=339s) Color each star according to whether its one-based index is less than or equal to the rating. Why: This condition turns a numeric rating into the corresponding number of highlighted stars, with a separate color for the remainder. #ratings #color #vue
- [6:11](https://www.youtube.com/watch?v=MbUyHQRq2go&t=371s) Increase the empty-star color from gray-300 to gray-400 if the lighter shade is difficult to see. Why: In the demonstrated component, gray-300 looks too faint, while gray-400 makes the empty star more visible. #color #contrast #icons
- [6:11](https://www.youtube.com/watch?v=MbUyHQRq2go&t=371s) Use items-center on the flex container to vertically align SVG icons with adjacent text. Why: The stars initially sit too high relative to the review text; centering the flex items corrects the mismatch. #alignment #flexbox #typography
- [6:41](https://www.youtube.com/watch?v=MbUyHQRq2go&t=401s) Separate the review count from the stars with ml-2, and remove brackets that no longer help distinguish the text. Why: The text initially feels cramped; ml-4 creates too much separation, and the simplified icon-based layout no longer needs the brackets. #spacing #typography #components
- [7:12](https://www.youtube.com/watch?v=MbUyHQRq2go&t=432s) Revisit surrounding spacing after replacing text with smaller icons; compare mt-2 against the existing mt-4. Why: The rating row's reduced visual size changes the balance of the component, and the tighter margin looks better in the demonstrated design. #spacing #layout #components

## Quotes

- [2:37](https://www.youtube.com/watch?v=MbUyHQRq2go&t=157s) "if you can export everything as a square it's much easier to work with"
