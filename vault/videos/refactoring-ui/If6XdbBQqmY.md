---
guru: refactoring-ui
id: If6XdbBQqmY
title: "Designing with Tailwind CSS: Making the Dropdown Interactive"
date: 20191001
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 10:26
url: https://www.youtube.com/watch?v=If6XdbBQqmY
transcript: youtube-captions
tags: [components, vue, interaction, layout, html, css, positioning, color, debugging, accessibility, keyboard, tailwind, javascript, cleanup]
---

# Designing with Tailwind CSS: Making the Dropdown Interactive

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20191001 · 10:26 · [watch](https://www.youtube.com/watch?v=If6XdbBQqmY)

This video turns a static avatar dropdown into an interactive Vue component using Tailwind CSS. It covers open/closed state, an outside-click overlay, positioning and stacking, keyboard navigation, Escape-key dismissal, and event-listener cleanup.

## Lessons

- [0:00](https://www.youtube.com/watch?v=If6XdbBQqmY) Initialize the dropdown's open state to false, conditionally render its contents, and toggle that state when the avatar button is clicked. Why: The menu starts closed and the same trigger can both open and close it. #components #vue #interaction
- [1:35](https://www.youtube.com/watch?v=If6XdbBQqmY&t=95s) Implement outside-click dismissal with a full-screen overlay behind the dropdown, rendered only while the menu is open. Why: The overlay catches clicks outside the menu without requiring more elaborate JavaScript click-detection logic. #components #interaction #layout
- [2:06](https://www.youtube.com/watch?v=If6XdbBQqmY&t=126s) Use a button for the clickable dismissal overlay, and make its handler set the open state to false rather than toggle it. Why: A button provides the intended clickable semantics, and the background action should only dismiss the menu. #html #components #interaction
- [3:06](https://www.youtube.com/watch?v=If6XdbBQqmY&t=186s) Use fixed positioning rather than absolute positioning when the overlay must cover the viewport despite a relatively positioned ancestor. Why: The absolute-positioned overlay stays constrained to the avatar's positioned container; fixed positioning makes it viewport-relative in this example. #css #positioning #layout
- [4:08](https://www.youtube.com/watch?v=If6XdbBQqmY&t=248s) Give the overlay a temporary visible background while building it; a black background at 50% opacity makes its coverage easy to inspect. Why: A visible overlay exposes the area receiving outside clicks, even if the final design uses a transparent background. #color #debugging #components
- [4:39](https://www.youtube.com/watch?v=If6XdbBQqmY&t=279s) Apply cursor-default to the dismissal overlay while keeping pointer cursors on actual controls. Why: A full-screen pointer cursor makes the background feel like a conventional button rather than a dismissal area. #interaction #css #components
- [5:10](https://www.youtube.com/watch?v=If6XdbBQqmY&t=310s) If the overlay covers the avatar trigger, add relative positioning and z-10 to the trigger to bring it above the background. Why: Adding z-index alone does not lift the statically positioned button in this example; relative positioning enables the stacking adjustment without moving it. #positioning #css #components
- [6:43](https://www.youtube.com/watch?v=If6XdbBQqmY&t=403s) Set tabindex="-1" on the overlay button so Tab moves directly between the avatar trigger and dropdown links. Why: Otherwise, keyboard navigation stops on an invisible background control that can unexpectedly dismiss the menu when Space is pressed. #accessibility #keyboard #components
- [7:14](https://www.youtube.com/watch?v=If6XdbBQqmY&t=434s) Replace four zero-offset utilities with inset-0; use inset-x-0 or inset-y-0 when only one axis needs zero offsets. Why: The inset utilities express the same positioning constraints with fewer classes. #tailwind #css #positioning
- [8:16](https://www.youtube.com/watch?v=If6XdbBQqmY&t=496s) Provide Escape-key dismissal after removing the overlay from the tab order. Why: Keyboard users still need a way to close the menu, and Escape is more conventional than focusing an invisible button. #accessibility #keyboard #interaction
- [8:46](https://www.youtube.com/watch?v=If6XdbBQqmY&t=526s) Register a document keydown listener that closes the menu when the event key is either Esc or Escape. Why: Checking both key names accommodates the browser differences described in the demonstration. #javascript #keyboard #vue
- [9:47](https://www.youtube.com/watch?v=If6XdbBQqmY&t=587s) Remove the same document keydown listener when the Vue component is destroyed. Why: Cleaning up the listener prevents it from lingering after the component is removed and avoids potential memory leaks. #javascript #vue #cleanup

## Quotes

- [2:06](https://www.youtube.com/watch?v=If6XdbBQqmY&t=126s) "we don't want it to toggle we just want it to close"
