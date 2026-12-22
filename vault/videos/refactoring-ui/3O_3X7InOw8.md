---
guru: refactoring-ui
id: 3O_3X7InOw8
title: "Just-In-Time: The Next Generation of Tailwind CSS"
date: 20210315
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 13:17
url: https://www.youtube.com/watch?v=3O_3X7InOw8
transcript: youtube-captions
tags: [tailwind, css, performance, developer-tools, responsive-design, interaction-states, spacing, design-systems, color, consistency]
---

# Just-In-Time: The Next Generation of Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210315 · 13:17 · [watch](https://www.youtube.com/watch?v=3O_3X7InOw8)

Adam introduces Tailwind’s experimental just-in-time compiler, which generates only the CSS used in templates instead of building every possible utility upfront. He demonstrates faster development builds, freely combined responsive and interaction variants, and arbitrary values for handling design exceptions without duplicating markup or cluttering the design-system configuration.

## Lessons

- [0:31](https://www.youtube.com/watch?v=3O_3X7InOw8&t=31s) Account for multiplicative CSS growth when adding dark mode, breakpoints, colors, and variants to a pre-generated Tailwind build. Why: Each addition creates more utility combinations; the heavily customized example produces a 12 MB development stylesheet. #tailwind #css #performance
- [2:02](https://www.youtube.com/watch?v=3O_3X7InOw8&t=122s) Evaluate development CSS performance in both the build pipeline and browser inspection tools, not just the rendered page. Why: The example takes 19 seconds to compile and renders reasonably well, but selecting elements and toggling styles in DevTools becomes sluggish. #performance #developer-tools #css
- [4:34](https://www.youtube.com/watch?v=3O_3X7InOw8&t=274s) Generate utilities on demand rather than generating a huge stylesheet and removing unused rules afterward. Why: The demonstrated JIT build produces an 11 KB stylesheet in under 600 milliseconds without first creating the 12 MB file. #tailwind #performance #css
- [6:08](https://www.youtube.com/watch?v=3O_3X7InOw8&t=368s) With JIT, combine responsive and interaction variants directly in utility classes without pre-enabling every combination. Why: Only the combinations actually used are generated, making stacked states practical without multiplying the entire stylesheet. #tailwind #responsive-design #interaction-states
- [9:12](https://www.youtube.com/watch?v=3O_3X7InOw8&t=552s) Use bracketed arbitrary values with responsive modifiers when an exceptional image position falls outside the spacing scale. Why: The example uses horizontal translations of -700px and -650px at different screen sizes, replacing two image elements and inline styles with one image. #responsive-design #spacing #tailwind
- [10:43](https://www.youtube.com/watch?v=3O_3X7InOw8&t=643s) Keep shared design tokens in the Tailwind configuration and use bracketed values for isolated exceptions such as a third-party brand color. Why: A one-off Twitter button color does not belong to the site's core design system, and bracket notation makes that exception visible in the markup. #design-systems #color #tailwind
- [11:14](https://www.youtube.com/watch?v=3O_3X7InOw8&t=674s) Treat arbitrary values as an escape hatch rather than the default way to style an entire site. Why: The feature permits unrestricted values, but Adam explicitly cautions against using them for the whole site instead of the design system. #design-systems #consistency #tailwind

## Quotes

- [10:43](https://www.youtube.com/watch?v=3O_3X7InOw8&t=643s) "the config file can really just represent our design system"
- [11:14](https://www.youtube.com/watch?v=3O_3X7InOw8&t=674s) "you should probably not build a whole site just using arbitrary values like this"
