---
guru: refactoring-ui
id: TQFW3AtrDw4
title: "Designing with Tailwind CSS: Styling a Dropdown Menu"
date: 20191001
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 9:50
url: https://www.youtube.com/watch?v=TQFW3AtrDw4
transcript: youtube-captions
tags: [components, html, workflow, spacing, css, images, accessibility, focus, color, layout, consistency, hover, visual-hierarchy, sizing, elevation, tailwind, code-organization]
---

# Designing with Tailwind CSS: Styling a Dropdown Menu

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20191001 · 9:50 · [watch](https://www.youtube.com/watch?v=TQFW3AtrDw4)

This video builds and styles an avatar-triggered account dropdown with Tailwind CSS, starting with markup and refining the avatar, focus state, menu spacing, hover colors, sizing, and shadow. It explains why padding placement matters for full-width hover highlights and how small visual adjustments make a dropdown feel balanced and elevated; opening behavior and navbar integration are left for later.

## Lessons

- [0:00](https://www.youtube.com/watch?v=TQFW3AtrDw4) Start with the dropdown's structure: an avatar button followed by a container of account links, then style the pieces. Why: Getting the elements in place first lets him refine the trigger and menu separately. #components #html #workflow
- [1:02](https://www.youtube.com/watch?v=TQFW3AtrDw4&t=62s) Use display: block on an isolated avatar button to avoid unwanted line-height spacing. Why: Buttons default to inline-block, which can introduce extra pixels from the surrounding line height. #components #spacing #css
- [1:32](https://www.youtube.com/watch?v=TQFW3AtrDw4&t=92s) Make the avatar image fill its square button with h-full w-full, then use object-cover to prevent distortion. Why: A rectangular image otherwise leaves unused space or stretches; object-cover fills the box by cropping instead. #images #components #css
- [2:34](https://www.youtube.com/watch?v=TQFW3AtrDw4&t=154s) Pair rounded-full with overflow-hidden when making an image-filled button circular. Why: Rounding the button alone does not stop the image's square corners from extending outside it. #images #components #css
- [3:06](https://www.youtube.com/watch?v=TQFW3AtrDw4&t=186s) Give the avatar a persistent 2px muted border, then brighten that border to white on keyboard focus. Why: The existing border avoids a border suddenly appearing, while the brighter focus color keeps keyboard focus visible after replacing the default outline. #accessibility #focus #color #components
- [4:41](https://www.youtube.com/watch?v=TQFW3AtrDw4&t=281s) Make dropdown links block-level so they stack vertically, and match the menu's corner radius to the surrounding interface. Why: The menu needs a vertical list rather than inline links, and the existing UI already uses generously rounded corners. #layout #components #consistency
- [5:11](https://www.youtube.com/watch?v=TQFW3AtrDw4&t=311s) Put horizontal padding on each menu link rather than the menu container when hover backgrounds should reach both edges. Why: Parent padding creates side gutters that a child link's background cannot fill. #spacing #hover #components
- [5:41](https://www.youtube.com/watch?v=TQFW3AtrDw4&t=341s) Use px-4 py-2 on menu links, then add py-2 to the container to balance the top and bottom spacing. Why: Adjacent links contribute padding from both sides of each gap; extra container padding makes the outer spacing comparable. #spacing #visual-hierarchy #components
- [6:43](https://www.youtube.com/watch?v=TQFW3AtrDw4&t=403s) Coordinate hover background and text colors: use the brand's indigo background with white text instead of retaining dark text. Why: The indigo background works visually, but the default dark label looks wrong against it; changing both produces a clearer hover state. #color #hover #components
- [7:13](https://www.youtube.com/watch?v=TQFW3AtrDw4&t=433s) Give the dropdown an explicit width, testing it against its actual labels; w-48 fits this menu, but longer text may need more. Why: The unstyled menu expands to its container's full width, while a narrower trial leaves insufficient room for the content. #layout #sizing #components
- [7:43](https://www.youtube.com/watch?v=TQFW3AtrDw4&t=463s) Separate the dropdown from its avatar trigger with a small top margin, testing mt-1 and mt-2. Why: A menu pressed directly against the button looks cramped; he chooses mt-2 after comparing both gaps. #spacing #layout #components
- [8:15](https://www.youtube.com/watch?v=TQFW3AtrDw4&t=495s) Use a shadow to make the dropdown read as a floating layer, and judge its strength against the actual background. Why: Without a shadow the menu looks flat; the dark background obscures smaller shadows, so he increases to shadow-xl and checks it against a lighter background. #elevation #visual-hierarchy #color
- [8:45](https://www.youtube.com/watch?v=TQFW3AtrDw4&t=525s) Keep sizing and positioning utilities near the beginning of a class list and decorative utilities near the end. Why: He groups utilities by their role as a personal code-organization preference while adding the final shadow. #tailwind #code-organization #workflow

## Quotes

- [0:00](https://www.youtube.com/watch?v=TQFW3AtrDw4) "the best way to get started is to just work on getting the markup in place"
- [8:15](https://www.youtube.com/watch?v=TQFW3AtrDw4&t=495s) "a drop-down is usually supposed to look like it's sort of popping off the page a little bit"
