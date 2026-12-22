---
guru: refactoring-ui
id: Tmkr2kKUEgU
title: "Building Blurry, Animated Background Shapes with Tailwind CSS"
date: 20210607
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 9:47
url: https://www.youtube.com/watch?v=Tmkr2kKUEgU
transcript: youtube-captions
tags: [layout, positioning, tailwind, color, css, backgrounds, visual-hierarchy, animation, transforms, ui, debugging]
---

# Building Blurry, Animated Background Shapes with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210607 · 9:47 · [watch](https://www.youtube.com/watch?v=Tmkr2kKUEgU)

This video shows how to build softly blurred, overlapping background shapes with Tailwind CSS using positioning, blend modes, filters, and custom animations. It demonstrates how restrained movement and staggered animation delays add character without distracting from the interface.

## Lessons

- [1:03](https://www.youtube.com/watch?v=Tmkr2kKUEgU&t=63s) Use a relatively positioned container with absolutely positioned, fully rounded shapes to build the background independently of the UI. Why: This lets each colored shape overlap and extend beyond the container's edges without changing the content layout. #layout #positioning #tailwind
- [2:38](https://www.youtube.com/watch?v=Tmkr2kKUEgU&t=158s) Apply mix-blend-multiply to overlapping colored shapes so their intersections produce additional colors. Why: The reference design blends colors where shapes overlap rather than simply covering one shape with another. #color #css #backgrounds
- [3:08](https://www.youtube.com/watch?v=Tmkr2kKUEgU&t=188s) Start with blur-xl and reduce shape opacity if the background competes with the foreground UI. Why: The stronger blur looked excessive, and restoring the UI revealed that the colors were too intense; he first tried 50% opacity. #visual-hierarchy #color #backgrounds
- [4:09](https://www.youtube.com/watch?v=Tmkr2kKUEgU&t=249s) Define a looping blob animation with scale values of 1, 1.1, 0.9, and 1 at 0%, 33%, 66%, and 100%. Why: The intermediate values gently expand and contract the shape, while returning to the starting scale closes the loop. #animation #tailwind #css
- [5:41](https://www.youtube.com/watch?v=Tmkr2kKUEgU&t=341s) Combine scaling with translation: move through (0, 0), (30px, -50px), (-20px, 20px), and back to (0, 0). Why: Scaling alone only makes the shapes pulse; translation adds the drifting movement visible in the reference. #animation #transforms #backgrounds
- [6:12](https://www.youtube.com/watch?v=Tmkr2kKUEgU&t=372s) Use a seven-second loop and a restrained 0.9–1.1 scale range rather than the faster, larger demonstration settings. Why: Slower, smaller changes create subtle movement that adds delight without drawing too much attention away from the UI. #animation #visual-hierarchy #ui
- [7:15](https://www.youtube.com/watch?v=Tmkr2kKUEgU&t=435s) Reuse one animation across the shapes, but offset their start times instead of letting them move in sync. Why: Synchronized shapes move as one block, reducing the changing overlaps and color blends. #animation #color #backgrounds
- [7:45](https://www.youtube.com/watch?v=Tmkr2kKUEgU&t=465s) Create animation-delay utilities inside @layer utilities, then apply two-second and four-second delays to the second and third shapes. Why: Staggering the shared animation makes the shapes appear to move independently without maintaining separate keyframes. #tailwind #animation #css
- [8:48](https://www.youtube.com/watch?v=Tmkr2kKUEgU&t=528s) Temporarily remove the blur when checking animation timing, then restore it for the finished background. Why: Sharp shape boundaries make the staggered starts and relative movement easier to inspect. #animation #debugging #css

## Quotes

- [6:44](https://www.youtube.com/watch?v=Tmkr2kKUEgU&t=404s) "we want to bring a little bit of delight but not make it obnoxious and eventually distracting"
- [7:15](https://www.youtube.com/watch?v=Tmkr2kKUEgU&t=435s) "we're completely losing this blend of colors because everything moves as a block"
