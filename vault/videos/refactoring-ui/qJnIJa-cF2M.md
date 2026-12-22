---
guru: refactoring-ui
id: qJnIJa-cF2M
title: "Building a Custom Dropdown Menu with Headless UI React and Tailwind CSS"
date: 20210415
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 14:07
url: https://www.youtube.com/watch?v=qJnIJa-cF2M
transcript: youtube-captions
tags: [components, accessibility, interaction, aria, tailwind, react, layout, icons, color, animation]
---

# Building a Custom Dropdown Menu with Headless UI React and Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210415 · 14:07 · [watch](https://www.youtube.com/watch?v=qJnIJa-cF2M)

This video rebuilds a React dropdown with Headless UI and Tailwind CSS so it supports accessible keyboard navigation without sacrificing custom styling. It demonstrates component composition, active and disabled states, type-ahead navigation, and opening and closing transitions.

## Lessons

- [0:32](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=32s) Test dropdowns with outside clicks, Escape, and arrow keys rather than judging them only by mouse clicks. Why: The initial dropdown opens correctly but lacks all three interactions because its implementation only toggles a boolean on button clicks. #components #accessibility #interaction
- [1:32](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=92s) Use the WAI-ARIA menu pattern as the requirements checklist for keyboard behavior, roles, and attributes (*WAI-ARIA menu pattern*). Why: A working accessible menu needs substantially more interaction and attribute management than conditional rendering alone provides. #accessibility #components #aria
- [2:03](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=123s) Use a headless component library when you need accessible behavior while retaining complete control of Tailwind styling. Why: Headless UI supplies keyboard support and ARIA management without imposing the visual design decisions common in styled component libraries. #components #tailwind #accessibility
- [3:35](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=215s) Set the Menu component's as prop to div when its wrapper needs positioning classes such as relative. Why: Menu renders as a React fragment by default, so it otherwise provides no wrapper element to carry those classes. #react #layout #components
- [4:06](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=246s) Replace manual dropdown state with Menu.Button and Menu.Items, then wrap each actionable link in Menu.Item. Why: These components coordinate visibility and add menu semantics, unique IDs, and focus-related attributes that plain buttons and links lack. #react #components #accessibility
- [6:38](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=398s) Style menu items from the active render-prop value instead of relying on Tailwind hover variants (*Render props*). Why: The active state changes during both pointer interaction and arrow-key navigation, so both input methods receive the same visible highlight. #interaction #accessibility #tailwind
- [7:39](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=459s) Apply active-state styling to icons as well as link text, replacing group-hover rules when necessary. Why: After the row highlight supports keyboard navigation, the icon still has the wrong color until its styling reads the same active state. #icons #color #interaction
- [8:42](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=522s) Check type-ahead navigation as part of menu testing, including item names with shared prefixes and spaces. Why: Headless UI jumps to matching names as characters are typed and treats spaces differently during an ongoing search versus after a pause. #accessibility #interaction #components
- [9:13](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=553s) Disable unavailable actions with the disabled prop on Menu.Item, not just a muted visual style. Why: The disabled item is skipped by arrow navigation and cannot become active on hover, while its appearance remains the developer's responsibility. #components #accessibility #interaction
- [10:14](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=614s) Give disabled styling precedence over active styling; the demo uses gray-300 text and gray-200 icons. Why: Checking disabled first keeps an unavailable action visually distinct instead of accidentally giving it an active or ordinary appearance. #color #icons #components
- [11:45](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=705s) For the demonstrated transition setup, add static to Menu.Items and drive Transition's show prop from Menu's open render-prop value (*Render props*). Why: Menu.Items otherwise controls its own visibility, preventing the transition wrapper from taking control; using open keeps both behaviors synchronized. #animation #react #components
- [13:15](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=795s) Add transition classes after connecting visibility state; wrapping the panel in Transition alone does not animate it. Why: The menu can open and close correctly before any animation appears because the transition component still needs its animation attributes and classes. #animation #tailwind #components

## Quotes

- [0:32](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=32s) "if you're only using your mouse it does look like it's working properly"
- [6:08](https://www.youtube.com/watch?v=qJnIJa-cF2M&t=368s) "headless ui doesn't make any assumption on how things should look"
