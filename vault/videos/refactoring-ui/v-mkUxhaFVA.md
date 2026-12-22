---
guru: refactoring-ui
id: v-mkUxhaFVA
title: "06: Extracting Reusable Components – Tailwind CSS v2.0: From Zero to Production"
date: 20210216
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 9:39
url: https://www.youtube.com/watch?v=v-mkUxhaFVA
transcript: youtube-captions
tags: [components, tailwind, maintainability, react, data, accessibility, reuse, consistency]
---

# 06: Extracting Reusable Components – Tailwind CSS v2.0: From Zero to Production

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210216 · 9:39 · [watch](https://www.youtube.com/watch?v=v-mkUxhaFVA)

This video shows how to replace six duplicated Tailwind card layouts with data-driven rendering in React, then extract a reusable card component. It explains why reusing markup removes both HTML and utility-class duplication, and when a separate component becomes useful.

## Lessons

- [3:04](https://www.youtube.com/watch?v=v-mkUxhaFVA&t=184s) Abstract repeated cards at the markup level rather than only replacing utility strings with custom CSS classes. Why: CSS classes still leave repeated HTML structures that must be kept consistent; a template partial or UI component lets you write that structure once. #components #tailwind #maintainability
- [4:07](https://www.youtube.com/watch?v=v-mkUxhaFVA&t=247s) Use an array's map method to render one card per data object instead of manually copying card markup. Why: The demonstration generates all six destination cards from a single markup block. #react #components #data
- [5:07](https://www.youtube.com/watch?v=v-mkUxhaFVA&t=307s) Give the outer element returned by a React list a unique key; use a city name only when each city is distinct. Why: React requires a unique identifier for each item rendered through iteration. #react #components
- [5:37](https://www.youtube.com/watch?v=v-mkUxhaFVA&t=337s) Replace hard-coded card content with object fields, including the image URL, image alt text, title, price, and count. Why: Looping over data initially produces identical cards until their content and attributes are connected to each object's values. #components #data #accessibility
- [6:37](https://www.youtube.com/watch?v=v-mkUxhaFVA&t=397s) Keep repeated card markup inside its existing loop if that is the only place the project needs it. Why: The loop already eliminates duplicated markup and utility strings, so a separate component is not necessary for that use alone. #components #maintainability
- [7:07](https://www.youtube.com/watch?v=v-mkUxhaFVA&t=427s) When a card is needed elsewhere, move its markup into a separate component and accept the displayed object as a prop. Why: Other pages can import the same component and choose which destination to display without copying its structure. #components #react #reuse
- [9:08](https://www.youtube.com/watch?v=v-mkUxhaFVA&t=548s) Make shared visual changes inside the reusable component so every instance updates together. Why: Adding the uppercase utility to the card's city heading changes every card wherever that component is used. #components #tailwind #consistency

## Quotes

- [9:08](https://www.youtube.com/watch?v=v-mkUxhaFVA&t=548s) "we now have one source of truth for this destination card component"
