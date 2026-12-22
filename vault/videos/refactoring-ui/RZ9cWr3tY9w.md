---
guru: refactoring-ui
id: RZ9cWr3tY9w
title: "Controlling Stacking Contexts with Isolation Utilities – What's new in Tailwind CSS"
date: 20210603
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 8:54
url: https://www.youtube.com/watch?v=RZ9cWr3tY9w
transcript: youtube-captions
tags: [css, color, blend-modes, debugging, tailwind, components, interaction, z-index, stacking-contexts, opacity, positioning]
---

# Controlling Stacking Contexts with Isolation Utilities – What's new in Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210603 · 8:54 · [watch](https://www.youtube.com/watch?v=RZ9cWr3tY9w)

This video explains how Tailwind CSS 2.1's isolate utility controls which backgrounds participate in blend modes and keeps layered elements together in their own stacking context. It also demonstrates how to reverse isolation on hover and why explicit isolation is preferable to creating stacking contexts through unrelated styling properties.

## Lessons

- [1:02](https://www.youtube.com/watch?v=RZ9cWr3tY9w&t=62s) When a blend effect looks wrong, inspect all overlapping backgrounds behind the element, including the page background. Why: The circle blends with both the rectangle and the viewport background, rather than only the other circle. #css #color #blend-modes
- [1:34](https://www.youtube.com/watch?v=RZ9cWr3tY9w&t=94s) With the lighten blend mode, a white background can make parts of a colored element appear to disappear. Why: Lighten selects the lighter result, so white wins wherever it participates in the blend. #color #blend-modes #debugging
- [2:34](https://www.youtube.com/watch?v=RZ9cWr3tY9w&t=154s) Place isolate on the wrapper containing only the elements that should blend together; move it to an outer wrapper to include that wrapper's background. Why: Isolating the circles excludes the rectangle and page backgrounds; isolating the rectangle includes its background but still excludes the page. #tailwind #blend-modes #components
- [4:04](https://www.youtube.com/watch?v=RZ9cWr3tY9w&t=244s) Use isolate by default and hover:isolation-auto to remove isolation on hover; in the demonstrated non-JIT setup, enable the isolation hover variant first. Why: Switching isolation to auto allows the page background to participate in blending again, and JIT mode does not require the extra variant configuration. #tailwind #interaction #blend-modes
- [5:35](https://www.youtube.com/watch?v=RZ9cWr3tY9w&t=335s) Give a multi-layer component its own stacking context when its pieces must stay together above or below outside elements. Why: Without a shared stacking context, an external band's z-index places some rings in front of it and others behind it. #components #z-index #stacking-contexts
- [6:37](https://www.youtube.com/watch?v=RZ9cWr3tY9w&t=397s) Avoid changing opacity or adding a blend mode solely to create a stacking context. Why: Opacity below 100% and mix-blend-screen group the rings, but they introduce visual styling unrelated to the intended layering behavior. #css #opacity #stacking-contexts
- [7:08](https://www.youtube.com/watch?v=RZ9cWr3tY9w&t=428s) In the positioned-wrapper approach shown, combine relative with z-0; neither class alone creates the required stacking context. Why: Removing either class lets the external band split the rings across different stacking levels again. #tailwind #positioning #z-index
- [8:10](https://www.youtube.com/watch?v=RZ9cWr3tY9w&t=490s) Use isolate alone when a wrapper needs a new stacking context without an additional position or z-index setting. Why: Isolation creates the stacking context directly, instead of producing it as a side effect of another styling decision. #tailwind #components #stacking-contexts

## Quotes

- [5:35](https://www.youtube.com/watch?v=RZ9cWr3tY9w&t=335s) "we really want to keep them together as a group as a unit as a symbol"
- [7:08](https://www.youtube.com/watch?v=RZ9cWr3tY9w&t=428s) "position relative by itself is not enough"
