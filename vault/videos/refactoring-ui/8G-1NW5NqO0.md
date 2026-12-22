---
guru: refactoring-ui
id: 8G-1NW5NqO0
title: "Orchestrating Nested Transitions in Vue.js with Headless UI and Tailwind CSS"
date: 20210520
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 9:16
url: https://www.youtube.com/watch?v=8G-1NW5NqO0
transcript: youtube-captions
tags: [headless-ui, tailwind-css, animation, vue, components, layout, flexbox]
---

# Orchestrating Nested Transitions in Vue.js with Headless UI and Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210520 · 9:16 · [watch](https://www.youtube.com/watch?v=8G-1NW5NqO0)

This video shows how to coordinate nested Vue 3 animations using Headless UI’s TransitionRoot and TransitionChild components with Tailwind CSS. It demonstrates shared visibility state, separate entrance and exit styles, and ways to avoid animation wrappers breaking a flex layout.

## Lessons

- [2:03](https://www.youtube.com/watch?v=8G-1NW5NqO0&t=123s) Supply your own transition styles when using Headless UI; the components do not provide visual styling. Why: The transition components expose properties for applying classes rather than imposing a preset appearance. #headless-ui #tailwind-css #animation
- [3:04](https://www.youtube.com/watch?v=8G-1NW5NqO0&t=184s) Define entrance and exit animations separately using enter, enter-from, enter-to, leave, leave-from, and leave-to. Why: Each direction needs classes for the whole transition plus its starting and ending states. #animation #vue #components
- [3:34](https://www.youtube.com/watch?v=8G-1NW5NqO0&t=214s) For the demonstrated card entrance, use a 300 ms ease-out transition from translate-x-4 and opacity-0 to translate-x-0 and opacity-100. Why: The card moves a short distance from the right while becoming visible instead of appearing abruptly. #animation #tailwind-css #components
- [4:39](https://www.youtube.com/watch?v=8G-1NW5NqO0&t=279s) Give the exit its own behavior: keep the 300 ms duration, switch to ease-in, and fade from full opacity to zero without sliding. Why: Entrance styles alone leave the card disappearing abruptly, and the exit does not have to mirror every entrance movement. #animation #tailwind-css #components
- [6:10](https://www.youtube.com/watch?v=8G-1NW5NqO0&t=370s) Use as="template" to avoid unwanted transition wrappers, but retain a div when it is a necessary flex child. Why: An extra wrapper around the image distorts the flex layout, while removing the existing text wrapper would also change that layout. #layout #flexbox #headless-ui
- [7:11](https://www.youtube.com/watch?v=8G-1NW5NqO0&t=431s) Let TransitionRoot control visibility with one show prop, and give nested TransitionChild components their own animation classes without additional show props. Why: Children inherit the parent’s visibility decision, allowing several elements to animate from the same state change. #vue #headless-ui #animation
- [7:42](https://www.youtube.com/watch?v=8G-1NW5NqO0&t=462s) Differentiate nested entrances: rotate the image from 90° to 0° while scaling from 50% to 100%, and increase the text’s starting offset to translate-x-12. Why: Identical classes make every element move as one block; separate transforms let the image and text animate differently within the card. #animation #tailwind-css #components

## Quotes

- [2:03](https://www.youtube.com/watch?v=8G-1NW5NqO0&t=123s) "headless ui doesn't provide any styles"
- [7:11](https://www.youtube.com/watch?v=8G-1NW5NqO0&t=431s) "they do not need the show prop"
