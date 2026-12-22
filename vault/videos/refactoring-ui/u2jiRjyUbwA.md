---
guru: refactoring-ui
id: u2jiRjyUbwA
title: "Rebuilding Allbirds.com with Tailwind CSS"
date: 20201127
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:18:09
url: https://www.youtube.com/watch?v=u2jiRjyUbwA
transcript: youtube-captions
tags: [prototyping, react, components, color, tailwind, design-tokens, navigation, layout, alignment, shadows, css, visual-styling, html, buttons, backgrounds, spacing, naming, overflow, mobile, typography, fonts, visual-hierarchy, cards, positioning, z-index, accessibility, selection, borders, state, interaction]
---

# Rebuilding Allbirds.com with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20201127 · 1:18:09 · [watch](https://www.youtube.com/watch?v=u2jiRjyUbwA)

Adam live-codes a recreation of Allbirds’ mobile product-listing page using Tailwind CSS and React, covering navigation, horizontal category scrolling, promotional content, product cards, and color swatches. The practical lessons center on solving CSS alignment and overflow problems, tuning typography and shadows, and separating quick visual prototypes from production-ready components and interaction state.

This is a 1:18:09 video. These are selected points only; watch it for the full teaching.

## Lessons

- [2:33](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=153s) For fast React prototypes, keep small extracted components in the same file rather than designing every component API upfront. Why: This lets him organize repeated markup and loop over data without slowing down the exploratory rebuild. #prototyping #react #components
- [5:07](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=307s) Extend Tailwind’s palette when the reference needs missing colors; for production, build related brand shades into one coherent scale. Why: The reference’s dark and pale greens do not fit the default palette, and borrowing from separate scales is only a prototype shortcut. #color #tailwind #design-tokens
- [12:03](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=723s) Center a navigation logo between unequal icons by giving both side buttons identical dimensions, such as h-8 w-8. Why: With equal-width side controls, justify-between can center the logo even when the SVG artwork differs in size. #navigation #layout #alignment
- [14:41](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=881s) Adjust a shadow’s darkness separately from its spread by placing it on an absolute inset-0 layer and reducing that layer’s opacity. Why: The large shadow matches the reference’s spread but is too dark; a separate layer at 50% opacity preserves its shape. #shadows #css #visual-styling
- [20:21](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=1221s) Keep layout wrappers separate from the buttons or components they contain instead of combining responsibilities into one element. Why: He finds alignment and composition easier when the container provides a layout slot and the button remains its own component. #components #layout #html
- [21:51](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=1311s) Remove unexpected space beneath an inline button by making the button block-level or its parent a flex container. Why: Inline formatting reserves baseline space, making the wrapper 30 pixels tall even though the button uses h-6 w-6. #css #alignment #buttons
- [25:53](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=1553s) Check whether gray backgrounds should be tinted or neutral, and replace Tailwind’s gray scale when necessary. Why: The initial gray looks too cool compared with the reference; a neutral or untinted gray produces a closer match. #color #backgrounds #tailwind
- [26:25](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=1585s) Use unequal top and bottom padding when equal padding does not look visually centered. Why: Changing the section to pt-4 and pb-3 makes its contents appear more centered against the neighboring category strip. #spacing #alignment #layout
- [28:28](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=1708s) Name meaningful interface groups through components rather than adding descriptive CSS classes solely to label markup. Why: A component name such as CategoryList identifies the group while utility classes remain the styling interface. #components #naming #tailwind
- [28:58](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=1738s) Build a single-line, horizontally scrollable category strip with nowrap content and overflow-x-auto. Why: The category list is wider than the mobile viewport and needs to scroll rather than wrap onto additional lines. #navigation #overflow #mobile
- [30:28](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=1828s) When a needed utility is missing, add it through Tailwind’s utilities layer; he uses a WebKit scrollbar selector to hide the scrollbar. Why: The browser’s visible scrollbar disrupts the reference design, so he adds a reusable utility instead of changing each instance separately. #tailwind #css #overflow
- [33:35](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=2015s) For a horizontal scroller that loses its trailing padding, put the horizontal padding on the inner inline-block content element. Why: Padding on the outer scrolling element does not leave the expected space after the last item; moving it inward fixes the scroll endpoint. #overflow #spacing #css
- [47:47](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=2867s) Recheck text sizing after changing the font family, even if all size and weight utilities stay the same. Why: Switching to Poppins makes the recreation feel closer to the reference but also makes much of the text appear too large. #typography #fonts #visual-hierarchy
- [59:02](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=3542s) Layer shadows on an extra element when a single preset does not give a card enough visible depth. Why: The reference product card has a stronger shadow, and stacking another shadow brings the prototype closer. #cards #shadows #css
- [1:01:07](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=3667s) Use sticky positioning with top-0 for a simple persistent header, then give it an explicit stacking level when transformed content overlaps it. Why: A transformed SVG appears above the sticky header until he adds z-10 to the header. #navigation #positioning #z-index
- [1:05:19](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=3919s) Give each visual-only color-swatch button a screen-reader-only label containing the variant name. Why: The swatch communicates through color visually, so he includes its style name with sr-only text. #accessibility #buttons #components
- [1:10:53](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=4253s) Create a diagonal two-color swatch by rotating the colored interior 45 degrees inside a rounded, overflow-hidden button. Why: Rotation produces the diagonal split while the outer button clips the colors to a circular shape. #color #components #css
- [1:15:05](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=4505s) Show the selected swatch with a separate outer ring, using a two-pixel ring and a one-pixel offset. Why: The reference distinguishes selection with an outline outside the swatch rather than relying on the swatch’s existing border. #selection #components #borders
- [1:16:06](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=4566s) Drive selected styling from actual interaction state in production, not from a hard-coded first-item index. Why: The index check only reproduces the screenshot; a working selector needs to track which variant the user selected. #state #interaction #prototyping

## Quotes

- [11:01](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=661s) "Pro tip, when you use Tailwind, you want to have word wrap on in your editor."
- [28:58](https://www.youtube.com/watch?v=u2jiRjyUbwA&t=1738s) "Classes to me at this point are just like an API for styles"
