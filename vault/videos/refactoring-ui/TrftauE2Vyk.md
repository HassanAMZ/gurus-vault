---
guru: refactoring-ui
id: TrftauE2Vyk
title: "05: Composing Utilities with @apply – Tailwind CSS v2.0: From Zero to Production"
date: 20210216
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 10:01
url: https://www.youtube.com/watch?v=TrftauE2Vyk
transcript: youtube-captions
tags: [tailwind, css, components, spacing, maintainability, buttons, visual-hierarchy, interaction, readability, responsive, workflow, performance]
---

# 05: Composing Utilities with @apply – Tailwind CSS v2.0: From Zero to Production

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210216 · 10:01 · [watch](https://www.youtube.com/watch?v=TrftauE2Vyk)

This video explains how Tailwind CSS v2's @apply directive combines utilities into reusable component classes, and how @layer keeps those classes overridable. It uses primary and secondary buttons to show the trade-offs of abstraction, including hidden styling decisions, extra navigation between files, and larger generated CSS.

## Lessons

- [1:02](https://www.youtube.com/watch?v=TrftauE2Vyk&t=62s) Use @apply inside a CSS class to combine an element's utilities into one reusable class. Why: The demonstrated button retains its appearance and hover, focus, and active states after its utilities move into a .btn rule. #tailwind #css #components
- [2:34](https://www.youtube.com/watch?v=TrftauE2Vyk&t=154s) Put reusable component rules inside @layer components so individual utilities can override them. Why: A button rule placed after utilities overrides px-10 with its own padding; the components layer restores the intended cascade order. #tailwind #css #spacing #components
- [3:04](https://www.youtube.com/watch?v=TrftauE2Vyk&t=184s) Do not extract every utility-heavy element into a CSS class just to shorten the HTML. Why: Extraction moves complexity and maintenance into another file rather than necessarily eliminating them. #tailwind #maintainability #components
- [5:05](https://www.youtube.com/watch?v=TrftauE2Vyk&t=305s) Keep decorative effects optional: give the primary button a shadow and hover lift while leaving the secondary button flat. Why: The shadow looks blurry on the light-gray secondary button, and its less important action does not need attention-grabbing movement. #buttons #visual-hierarchy #interaction
- [6:05](https://www.youtube.com/watch?v=TrftauE2Vyk&t=365s) If extracting button classes, separate shared structure into a base class and put variant-specific styling in modifiers. Why: Primary and secondary buttons share padding, rounded corners, typography, and focus-ring structure, but differ in colors and emphasis. #components #buttons #css
- [8:07](https://www.youtube.com/watch?v=TrftauE2Vyk&t=487s) Treat utility classes as readable styling information, not merely markup clutter. Why: Utilities expose spacing, font size, weight, color, and breakpoint changes directly; custom component names require looking up their definitions. #tailwind #readability #responsive
- [9:08](https://www.youtube.com/watch?v=TrftauE2Vyk&t=548s) Consider the cost of leaving the HTML file before introducing a CSS abstraction. Why: Keeping styling decisions in the markup avoids the file switching that the presenter identifies as friction in a utility-first workflow. #workflow #tailwind #maintainability
- [9:08](https://www.youtube.com/watch?v=TrftauE2Vyk&t=548s) Account for generated CSS size when using @apply; fewer repeated classes in HTML do not mean less CSS. Why: Each extracted component class generates another CSS rule containing the composed styles. #css #tailwind #performance
- [9:39](https://www.youtube.com/watch?v=TrftauE2Vyk&t=579s) Limit @apply abstractions to single elements such as buttons, headings, or inputs rather than multi-element cards. Why: The presenter recommends a different abstraction approach when a component contains an image, heading, and body text. #components #tailwind #maintainability

## Quotes

- [3:04](https://www.youtube.com/watch?v=TrftauE2Vyk&t=184s) "you're now moving the complexity and maintainability somewhere else"
- [9:08](https://www.youtube.com/watch?v=TrftauE2Vyk&t=548s) "every time you abstract a css component class with apply you generate more css for your output file"
