---
guru: refactoring-ui
id: 5W6kEP65AH4
title: "Glowing Background Gradient Effects with Tailwind CSS"
date: 20210906
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 9:13
url: https://www.youtube.com/watch?v=5W6kEP65AH4
transcript: youtube-captions
tags: [visual-hierarchy, shadows, color, components, spacing, tailwind, css, gradients, interaction, animation]
---

# Glowing Background Gradient Effects with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210906 · 9:13 · [watch](https://www.youtube.com/watch?v=5W6kEP65AH4)

This video builds a glowing gradient button in Tailwind CSS using a blurred background layer rather than a box shadow. It shows how to control the glow, coordinate hover effects across elements, use different entrance and exit durations, and add a subtle custom tilting animation.

## Lessons

- [0:30](https://www.youtube.com/watch?v=5W6kEP65AH4&t=30s) Use shadow utilities to communicate elevation; use a blurred background layer when the goal is decorative emphasis without elevation. Why: Tailwind's shadow scale represents progressively raised surfaces, whereas this button needs attention without appearing higher above the background. #visual-hierarchy #shadows #color
- [2:30](https://www.youtube.com/watch?v=5W6kEP65AH4&t=150s) For two button sections separated by a vertical rule, use divide-x and add internal padding on either side of the divider. Why: A spacing utility alone does not create the separator; pr-6 and pl-6 provide breathing room around the dividing line. #components #spacing #tailwind
- [4:01](https://www.youtube.com/watch?v=5W6kEP65AH4&t=241s) Build the glow with a relative wrapper, an absolute inset-0 rounded background, and a relatively positioned button above it. Why: The wrapper makes the background match the button's dimensions, while positioning the button brings it above the decorative layer. #components #css #tailwind
- [5:02](https://www.youtube.com/watch?v=5W6kEP65AH4&t=302s) Tune the glow with blur size, a slightly negative inset, and opacity rather than changing the button itself. Why: The demo compares small and extra-large blur, expands the glow beyond the button, and reduces opacity to soften its intensity. #color #components #tailwind
- [5:32](https://www.youtube.com/watch?v=5W6kEP65AH4&t=332s) Apply a left-to-right pink-600 to purple-600 gradient to the blurred layer for a multicolored glow. Why: Because the glow is a separate background element, it can use a gradient instead of being limited to a single solid color. #color #gradients #tailwind
- [6:04](https://www.youtube.com/watch?v=5W6kEP65AH4&t=364s) Put group on the wrapper and use group-hover to brighten both the text and the glow together. Why: Hovering the overall button needs to update separate descendants: the text changes to gray-100 and the glow reaches full opacity. #interaction #components #tailwind
- [7:07](https://www.youtube.com/watch?v=5W6kEP65AH4&t=427s) Use a 200 ms hover duration and a longer default duration so the glow brightens quickly but fades out slowly. Why: The default transition duration controls leaving the element, while group-hover:duration-200 overrides it during hover. #animation #interaction #tailwind
- [8:10](https://www.youtube.com/watch?v=5W6kEP65AH4&t=490s) Extend Tailwind's keyframes and animation configuration to gently tilt the glow between 1° and −1°. Why: The exaggerated 5° preview makes the movement obvious, but the final smaller rotation keeps the decorative motion subtle. #animation #gradients #tailwind

## Quotes

- [0:30](https://www.youtube.com/watch?v=5W6kEP65AH4&t=30s) "They're a carefully crafted hierarchy of elevation levels."
- [7:40](https://www.youtube.com/watch?v=5W6kEP65AH4&t=460s) "Remember, we're not trying to create a level of elevation here."
