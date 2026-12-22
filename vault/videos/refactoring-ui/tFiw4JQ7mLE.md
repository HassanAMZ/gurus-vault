---
guru: refactoring-ui
id: tFiw4JQ7mLE
title: "Radical Headless Dropdowns with Jack McDade"
date: 20200924
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 34:40
url: https://www.youtube.com/watch?v=tFiw4JQ7mLE
transcript: youtube-captions
tags: [components, tailwind, styling, dropdowns, accessibility, navigation, interaction, layout, vue, animation, search, testing, positioning, dashboards]
---

# Radical Headless Dropdowns with Jack McDade

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20200924 · 34:40 · [watch](https://www.youtube.com/watch?v=tFiw4JQ7mLE)

This live coding session demonstrates an early Headless UI dropdown in Vue: the library handles interaction and accessibility behavior while developers control the markup and Tailwind styling. It covers keyboard navigation, state-based styling, positioning, and component boundaries, while also exposing a button-click bug in the preview release.

## Lessons

- [2:03](https://www.youtube.com/watch?v=tFiw4JQ7mLE&t=123s) Use headless components to supply interaction behavior without inheriting a predefined visual design. Why: The styled demo is only an example; the library itself leaves appearance to the developer. #components #tailwind #styling
- [4:36](https://www.youtube.com/watch?v=tFiw4JQ7mLE&t=276s) Separate the dropdown into a state container, trigger, panel, and individually navigable items. Why: These building blocks coordinate opening, closing, focus, and keyboard behavior while accepting custom styling. #components #dropdowns #accessibility
- [5:07](https://www.youtube.com/watch?v=tFiw4JQ7mLE&t=307s) Keep account details and other non-action content outside the menu's keyboard-navigable items. Why: The panel can contain ordinary content alongside actions, so a username does not need to become an arrow-key destination. #dropdowns #navigation #accessibility
- [5:37](https://www.youtube.com/watch?v=tFiw4JQ7mLE&t=337s) Style an item's active state consistently for both pointer hover and keyboard focus, and exclude disabled items. Why: The exposed active state covers both interaction methods, while a disabled item cannot become active. #interaction #accessibility #styling
- [13:58](https://www.youtube.com/watch?v=tFiw4JQ7mLE&t=838s) When a headless wrapper renders no element, add a real wrapper or explicitly choose its rendered element before applying layout classes. Why: Their positioning attempt fails because the preview's Menu component manages state without creating a DOM element by default. #layout #components #vue
- [23:18](https://www.youtube.com/watch?v=tFiw4JQ7mLE&t=1398s) Use the menu's exposed open state to conditionally change the trigger's appearance. Why: The slot provides a boolean that can drive classes directly, avoiding a separate open-state implementation. #components #interaction #tailwind
- [24:21](https://www.youtube.com/watch?v=tFiw4JQ7mLE&t=1461s) Animate the dropdown by wrapping its panel in Vue's transition component rather than rewriting its interaction logic. Why: The existing component handles keyboard interaction, and the transition wrapper can handle the visual entrance and exit. #animation #vue #dropdowns
- [24:54](https://www.youtube.com/watch?v=tFiw4JQ7mLE&t=1494s) Choose a combobox when the dropdown needs an actual search input; an action menu serves a different interaction pattern. Why: The demonstrated menu supports actions, while input-based autocomplete requires another component. #components #search #interaction
- [30:35](https://www.youtube.com/watch?v=tFiw4JQ7mLE&t=1835s) Test that menu actions execute their handlers, not just that selecting them closes the panel. Why: The preview closes after a button selection but fails to deliver the click handler, prompting a regression-test fix. #testing #components #interaction
- [31:06](https://www.youtube.com/watch?v=tFiw4JQ7mLE&t=1866s) Treat viewport-aware dropdown positioning as a separate concern from menu interaction behavior. Why: Headless UI does not handle edge detection; a positioning tool such as Popper can complement it. #positioning #dropdowns #layout
- [32:09](https://www.youtube.com/watch?v=tFiw4JQ7mLE&t=1929s) For dropdowns inside application cards, account for viewport edges and clipping by overflow-hidden ancestors. Why: The panel may need to open upward or sideways, and a portal or teleport can help it escape a clipping parent. #positioning #layout #dashboards

## Cases

- [25:56](https://www.youtube.com/watch?v=tFiw4JQ7mLE&t=1556s) **Statamic CMS control panel**: An existing dropdown lacks keyboard support and could grow to roughly 10 items, making search or keyboard navigation desirable. → Use the menu's built-in keyboard navigation and type-to-select behavior to jump to matching items. If a real search input is required, use a combobox rather than this action-menu component. #dropdowns #accessibility #search

## Quotes

- [32:39](https://www.youtube.com/watch?v=tFiw4JQ7mLE&t=1959s) "you only really have to worry about the markup"
