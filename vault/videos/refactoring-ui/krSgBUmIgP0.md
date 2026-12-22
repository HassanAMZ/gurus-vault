---
guru: refactoring-ui
id: krSgBUmIgP0
title: "Designing with Tailwind CSS: Composing Utilities with @apply"
date: 20190810
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 9:35
url: https://www.youtube.com/watch?v=krSgBUmIgP0
transcript: youtube-captions
tags: [tailwind, components, abstraction, css, postcss, workflow, interaction, buttons, color, responsive, maintainability, visual-hierarchy]
---

# Designing with Tailwind CSS: Composing Utilities with @apply

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20190810 · 9:35 · [watch](https://www.youtube.com/watch?v=krSgBUmIgP0)

This video shows how to extract repeated Tailwind utility combinations into reusable button classes with @apply while preserving state styles and utility overrides. It also explains how to separate shared button structure from color variants, keep context-specific styling in HTML, and avoid replacing duplicated markup with duplicated CSS.

## Lessons

- [0:00](https://www.youtube.com/watch?v=krSgBUmIgP0) Extract genuinely reusable patterns such as buttons, rather than abstracting every content width or image height. Why: Layout dimensions often depend on their context, whereas a button with roughly 15 utilities is likely to recur across the site. #tailwind #components #abstraction
- [0:30](https://www.youtube.com/watch?v=krSgBUmIgP0&t=30s) Use @apply inside a reusable component class to consolidate a repeated combination of utilities. Why: It copies the utilities' styles into one class, giving repeated elements a single place to update. #tailwind #components #css
- [1:32](https://www.youtube.com/watch?v=krSgBUmIgP0&t=92s) Add a watch script with the PostCSS CLI's --watch flag while iterating on component CSS. Why: Running npm run watch rebuilds the stylesheet automatically after changes instead of requiring repeated manual builds. #postcss #workflow #css
- [2:33](https://www.youtube.com/watch?v=krSgBUmIgP0&t=153s) For the Tailwind version demonstrated, put hover, focus, and active styles in separate selectors and apply unprefixed utilities inside them. Why: That version of @apply does not accept variant-prefixed utilities; separate selectors preserve each interaction state. #tailwind #interaction #components
- [3:05](https://www.youtube.com/watch?v=krSgBUmIgP0&t=185s) Give buttons a lighter hover background, a visible focus treatment, and a darker active background. Why: The demonstrated button uses indigo-400 on hover, an outline shadow on focus, and indigo-600 while active to distinguish its states. #buttons #color #interaction
- [3:37](https://www.youtube.com/watch?v=krSgBUmIgP0&t=217s) Use the demonstrated @screen sm directive instead of hardcoding a 640px media query. Why: Referencing the configured breakpoint by name avoids manually updating CSS wherever that breakpoint changes. #responsive #tailwind #maintainability
- [4:07](https://www.youtube.com/watch?v=krSgBUmIgP0&t=247s) Declare extracted component classes before Tailwind utilities so utilities can override component defaults. Why: With that ordering, adding px-8 overrides the button's px-5; placing the component after utilities reverses the result. #css #tailwind #components
- [5:08](https://www.youtube.com/watch?v=krSgBUmIgP0&t=308s) Leave optional responsive text sizing and emphasis shadows as utilities on individual buttons. Why: Not every button should grow its text at a larger viewport or carry a large shadow, especially a secondary action. #buttons #responsive #visual-hierarchy
- [7:10](https://www.youtube.com/watch?v=krSgBUmIgP0&t=430s) Split button styles into a shared base class and color-only variant classes instead of duplicating complete definitions (*Multi-class component pattern*). Why: Otherwise a shared padding change requires editing every variant; shared structure and focus styles belong in the base. #components #maintainability #buttons
- [9:13](https://www.youtube.com/watch?v=krSgBUmIgP0&t=553s) Use @apply selectively for frequently repeated, single-element controls such as buttons and form inputs. Why: The instructor identifies these as its strongest use case and cautions that multi-element structures need a different reuse approach. #tailwind #components #abstraction

## Quotes

- [5:38](https://www.youtube.com/watch?v=krSgBUmIgP0&t=338s) "making sure you're not accidentally trading one type of duplication for a different type of duplication"
- [9:13](https://www.youtube.com/watch?v=krSgBUmIgP0&t=553s) "but I would caution you not to get carried away"
