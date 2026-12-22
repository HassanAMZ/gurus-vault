---
guru: refactoring-ui
id: HTFHoA12MJk
title: "Tailwind CSS v4.1: Text shadows, masks, and tons more"
date: 20250403
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 12:05
url: https://www.youtube.com/watch?v=HTFHoA12MJk
transcript: youtube-captions
tags: [typography, visual-hierarchy, landing-pages, buttons, components, color, css, graphics, layout, browser-support, usability, interaction, responsive-design, alignment, overflow, performance, tailwind, tooling, accessibility, progressive-enhancement, forms, validation]
---

# Tailwind CSS v4.1: Text shadows, masks, and tons more

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20250403 · 12:05 · [watch](https://www.youtube.com/watch?v=HTFHoA12MJk)

This video tours Tailwind CSS v4.1, demonstrating text shadows, gradient masks, and improved rendering in older browsers. It also introduces utilities for safer layouts, input-device-specific styling, text wrapping, source scanning, and form states.

## Lessons

- [0:30](https://www.youtube.com/watch?v=HTFHoA12MJk&t=30s) Use a restrained text shadow to separate a headline from its background; test opacity rather than assuming stronger is better. Why: He tries black shadows at 100%, 50%, and 20%, then settles around 10% because the stronger settings look excessive. #typography #visual-hierarchy #landing-pages
- [1:32](https://www.youtube.com/watch?v=HTFHoA12MJk&t=92s) Use a smaller text-shadow size for button labels when the shadow makes the lettering blurry. Why: The small shadow looks too soft on the example button, while the extra-small version gives a subtler result. #buttons #typography #components
- [2:02](https://www.youtube.com/watch?v=HTFHoA12MJk&t=122s) For dark button text, try a low-opacity white shadow instead of black; a hard 2xs shadow can create an embossed effect. Why: The black shadow muddies the dark label, while white at reduced opacity changes the effect, although he is unsure it improves the design. #color #buttons #typography
- [3:03](https://www.youtube.com/watch?v=HTFHoA12MJk&t=183s) Control a graphic's edge fade with separate mask start and end positions, such as starting at 50% and disappearing by 90%. Why: The default demonstration fades to the outer edge, while changing the endpoint makes the graphic disappear sooner; bottom and right masks can also be combined. #css #landing-pages #graphics
- [4:05](https://www.youtube.com/watch?v=HTFHoA12MJk&t=245s) For radial masks, adjust the fade extent and center position rather than relying on the default circular fade. Why: The default reaches toward the farthest corner; choosing the closest side or moving the center to the top changes where the graphic disappears. #css #graphics #layout
- [6:41](https://www.youtube.com/watch?v=HTFHoA12MJk&t=401s) Treat usability in older browsers as a separate goal from matching every modern visual effect. Why: His Safari 15.5 comparison shows missing button backgrounds and broken colors in v4.0, while v4.1 keeps the same template readable and usable. #browser-support #usability #color
- [8:12](https://www.youtube.com/watch?v=HTFHoA12MJk&t=492s) Use the built-in wrap-anywhere utility when a layout needs overflow-wrap: anywhere. Why: Version 4.1 includes this behavior directly, removing the need to define a custom utility. #typography #layout #css
- [8:43](https://www.youtube.com/watch?v=HTFHoA12MJk&t=523s) Use v4.1's colored drop-shadow support when an element needs a non-default shadow color. Why: Colored drop shadows are now available alongside the existing colored box-shadow capabilities. #color #css #components
- [8:43](https://www.youtube.com/watch?v=HTFHoA12MJk&t=523s) Use pointer-media-query variants when styles should differ between mouse and touch input. Why: The new variants let styling respond to the user's pointing device. #interaction #responsive-design #css
- [8:43](https://www.youtube.com/watch?v=HTFHoA12MJk&t=523s) Use last-baseline alignment when neighboring elements should align with the final line of multiline text. Why: The new alignment option supports the last text baseline instead of only the first. #layout #typography #alignment
- [9:14](https://www.youtube.com/watch?v=HTFHoA12MJk&t=554s) Use safe alignment for centered flex content that might exceed its container. Why: Ordinary centering can put overflow beyond the reachable left edge; safe alignment switches to the start when space runs out so content remains scrollable. #layout #overflow #usability
- [9:45](https://www.youtube.com/watch?v=HTFHoA12MJk&t=585s) Exclude folders without Tailwind classes from source scanning in large repositories. Why: Explicit exclusions can improve performance in monorepos or legacy projects containing many irrelevant files. #performance #tailwind #tooling
- [9:45](https://www.youtube.com/watch?v=HTFHoA12MJk&t=585s) Use @source inline to generate required utilities even when their class names do not appear in scanned files. Why: He presents it as the v4 replacement for v3's safelist feature. #tailwind #css #tooling
- [10:17](https://www.youtube.com/watch?v=HTFHoA12MJk&t=617s) Use brace expansion in inline sources to generate related utility ranges and variants together. Why: His example includes red background shades 50, 100 through 900 in increments of 100, and 950, plus their hover versions. #tailwind #color #tooling
- [10:48](https://www.youtube.com/watch?v=HTFHoA12MJk&t=648s) Use the details-content variant to target the content section of a details-and-summary disclosure. Why: The new variant provides a way to style that specific section of the component. #components #css #interaction
- [10:48](https://www.youtube.com/watch?v=HTFHoA12MJk&t=648s) Use the inverted-colors variant to remove shadows or apply other overrides when operating-system color inversion is active. Why: Dark shadows can become white under inversion and produce an undesirable appearance. #accessibility #color #css
- [11:19](https://www.youtube.com/watch?v=HTFHoA12MJk&t=679s) Use the noscript variant when an element needs different styling depending on whether JavaScript is enabled. Why: Tailwind now exposes the CSS capability to detect this condition without relying only on the HTML noscript element. #css #progressive-enhancement #components
- [11:19](https://www.youtube.com/watch?v=HTFHoA12MJk&t=679s) Consider user-valid and user-invalid variants when ordinary valid and invalid states do not produce the form behavior you want. Why: He describes the newer states as closer to expected behavior than the traditional validation pseudo-classes, though he does not demonstrate the difference. #forms #validation #interaction

## Quotes

- [7:42](https://www.youtube.com/watch?v=HTFHoA12MJk&t=462s) "the most important thing is that it's totally usable"
