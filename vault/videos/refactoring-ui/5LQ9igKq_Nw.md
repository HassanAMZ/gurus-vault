---
guru: refactoring-ui
id: 5LQ9igKq_Nw
title: "Building Workcation with Tailwind CSS (Part 3)"
date: 20190613
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:06:58
url: https://www.youtube.com/watch?v=5LQ9igKq_Nw
transcript: youtube-captions
tags: [responsive, tailwind, layout, design-implementation, spacing, forms, alignment, flexbox, content, testing, sizing, navigation, components, typography, semantics, images, aspect-ratio, css, abstraction, cards, overflow, shadows]
---

# Building Workcation with Tailwind CSS (Part 3)

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20190613 · 1:06:58 · [watch](https://www.youtube.com/watch?v=5LQ9igKq_Nw)

This live build adapts a mobile vacation-listing interface to wider screens using Tailwind's responsive utilities, covering filter layouts, navigation, component sizing, and image proportions. It also demonstrates a horizontal card scroller, including how to protect card shadows from clipping, although the final trailing-padding issue remains unresolved.

This is a 1:06:58 video. These are selected points only; watch it for the full teaching.

## Lessons

- [6:03](https://www.youtube.com/watch?v=5LQ9igKq_Nw&t=363s) Preserve the mobile layout by prefixing changes for the 640px-and-up layout with sm:. Why: Unprefixed layout changes also affect the smaller viewport, which he repeatedly checks for regressions. #responsive #tailwind #layout
- [1:54](https://www.youtube.com/watch?v=5LQ9igKq_Nw&t=114s) Treat a rushed mockup as a starting point rather than copying every alignment and spacing value exactly. Why: The intermediate designs contain inconsistent column divisions and alignment that were not fully worked through. #design-implementation #spacing #layout
- [12:22](https://www.youtube.com/watch?v=5LQ9igKq_Nw&t=742s) Use a quarter-quarter-half split for the filter row instead of reproducing arbitrary field widths. Why: The simple proportional arrangement looks balanced while giving the larger control more room. #forms #layout #spacing
- [13:55](https://www.youtube.com/watch?v=5LQ9igKq_Nw&t=835s) Give adjacent form rows matching column padding and matching negative outer margins to align their contents. Why: Equal column widths alone do not align controls when one row has internal padding and the other does not. #forms #alignment #spacing
- [15:38](https://www.youtube.com/watch?v=5LQ9igKq_Nw&t=938s) Enable flex wrapping when each filter option occupies one quarter of a row and there are more than four options. Why: Without wrapping, Flexbox tries to fit all the options onto one line instead of maintaining the intended columns. #flexbox #forms #layout
- [16:41](https://www.youtube.com/watch?v=5LQ9igKq_Nw&t=1001s) For a fixed option list, move a long label to the end and give it half a row while keeping shorter options quarter-width. Why: This prevents the long label from wrapping without abandoning the consistent grid; the workaround depends on knowing the options in advance. #forms #content #layout
- [18:16](https://www.youtube.com/watch?v=5LQ9igKq_Nw&t=1096s) Check the search-and-button row at 320px, and let the input and its wrapper fill the available width. Why: The search field only appeared to fit at the original viewport; testing a narrower screen exposed overflow. #responsive #forms #testing
- [20:20](https://www.youtube.com/watch?v=5LQ9igKq_Nw&t=1220s) Combine w-full with a max-width utility to make a search field expand until it reaches a useful size cap. Why: A maximum width does not expand the field by itself, while full width alone can make it unnecessarily wide. #sizing #forms #tailwind
- [24:03](https://www.youtube.com/watch?v=5LQ9igKq_Nw&t=1443s) For navigation that is collapsible on mobile but always visible above 640px, combine state-controlled hidden/block classes with sm:block. Why: A visibility directive alone cannot express the requirement that desktop visibility should override the mobile open state. #navigation #responsive #components
- [27:49](https://www.youtube.com/watch?v=5LQ9igKq_Nw&t=1669s) Reduce navigation text from 16px to 14px when the stacked mobile menu becomes a horizontal header. Why: The desktop design uses a more compact treatment once the links share a row with the logo. #typography #navigation #responsive
- [34:00](https://www.youtube.com/watch?v=5LQ9igKq_Nw&t=2040s) When an avatar becomes an interactive dropdown trigger only on larger screens, consider separate responsive markup for the image and button. Why: The two layouts require different semantics, and swapping element types through JavaScript viewport measurement adds complexity. #semantics #responsive #components
- [36:42](https://www.youtube.com/watch?v=5LQ9igKq_Nw&t=2202s) Put the header's outer padding on its container, then use margin to control the avatar's distance from neighboring links. Why: Container padding defines the shared boundary; padding buried inside the avatar creates duplicate spacing and misalignment. #spacing #layout #components
- [39:50](https://www.youtube.com/watch?v=5LQ9igKq_Nw&t=2390s) For the padding-based aspect-ratio technique, set percentage vertical padding from image height divided by width. Why: Percentage vertical padding is calculated from width, so a 340-by-280 image needs roughly 82% padding to preserve its proportions. #images #aspect-ratio #css
- [44:00](https://www.youtube.com/watch?v=5LQ9igKq_Nw&t=2640s) Fill the ratio-preserving image wrapper with an absolutely positioned image using inset-0, h-full, and object-cover. Why: Positioning fills the reserved area, explicit height makes the image reach its full height, and object-cover prevents stretching. #images #aspect-ratio #tailwind
- [50:50](https://www.youtube.com/watch?v=5LQ9igKq_Nw&t=3050s) Keep the utility-based aspect-ratio implementation unless repeated usage makes a dedicated abstraction worthwhile. Why: The custom ratio class does not provide enough benefit for this isolated use, although it could help if the pattern appeared frequently. #abstraction #components #tailwind
- [51:54](https://www.youtube.com/watch?v=5LQ9igKq_Nw&t=3114s) Build the horizontal card strip with a flex row, capped card widths, disabled card shrinking, and overflow-x-auto on the scrolling container. Why: The cards need to retain their intended size while overflow stays inside the strip rather than making the whole page scroll sideways. #cards #flexbox #overflow
- [53:04](https://www.youtube.com/watch?v=5LQ9igKq_Nw&t=3184s) Add bottom padding inside a horizontal scroller so its overflow boundary does not cut off card shadows. Why: The first scrolling implementation clips the shadows; increasing the padding from pb-4 to pb-8 gives them sufficient room. #shadows #spacing #overflow
- [1:04:34](https://www.youtube.com/watch?v=5LQ9igKq_Nw&t=3874s) Apply vertical spacing only to cards after the first, then reset that spacing when the cards become a horizontal row. Why: Adding margin to every card creates an unwanted top gap, while compensating with a negative parent margin introduces margin-collapse trouble. #spacing #cards #responsive

## Quotes

- [1:02:31](https://www.youtube.com/watch?v=5LQ9igKq_Nw&t=3751s) "I get frustrated when I can't figure out how to make some tiny detail correct"
