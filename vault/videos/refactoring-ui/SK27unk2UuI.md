---
guru: refactoring-ui
id: SK27unk2UuI
title: "Pairing with Ben Orenstein on the Tuple Pairing Guide (using Tuple!)"
date: 20181003
kind: video
format: hot-seat
value: high
channel: @AdamWathan
duration: 1:03:20
url: https://www.youtube.com/watch?v=SK27unk2UuI
transcript: youtube-captions
tags: [typography, readability, layout, tailwind, css, prototyping, spacing, color, visual-hierarchy, content, design-tokens, constraints, sizing, design-systems, workflow, naming, performance, responsive, components, reusability, design-process, references, fonts, flexbox, navigation, maintainability, svg, alignment]
---

# Pairing with Ben Orenstein on the Tuple Pairing Guide (using Tuple!)

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20181003 · 1:03:20 · [watch](https://www.youtube.com/watch?v=SK27unk2UuI)

Adam Wathan reviews and edits Tuple's pairing-guide website, improving article readability, visual hierarchy, responsive typography, and the mobile header. The session also explains how to customize Tailwind's design scales and organize CSS so reusable components remain easy to override.

This is a 1:03:20 video. These are selected points only; watch it for the full teaching.

## Lessons

- [2:35](https://www.youtube.com/watch?v=SK27unk2UuI&t=155s) Check article line length against roughly 65–75 characters instead of judging the column width only by eye. Why: The existing column fits about 102 characters; narrowing it to around 40rem brings it to approximately 75. #typography #readability #layout
- [3:37](https://www.youtube.com/watch?v=SK27unk2UuI&t=217s) When experimenting in browser tools, override the target element rather than changing a shared utility's definition. Why: Editing a reusable Tailwind utility can unexpectedly change other elements on the page. #tailwind #css #prototyping
- [5:09](https://www.youtube.com/watch?v=SK27unk2UuI&t=309s) Center a constrained article column with horizontal auto margins when left alignment leaves excessive empty space. Why: The column stays centered as the browser changes width, without widening the text beyond a comfortable reading measure. #layout #spacing #readability
- [6:10](https://www.youtube.com/watch?v=SK27unk2UuI&t=370s) Use dark gray for body copy and a darker color for headings to strengthen hierarchy without making the body faint. Why: When headings and paragraphs share the same color, headings lose emphasis; the adjusted body text remains clearly readable. #color #visual-hierarchy #typography
- [6:40](https://www.youtube.com/watch?v=SK27unk2UuI&t=400s) Set the default text color on the Markdown content wrapper, then explicitly restore darker heading colors. Why: Changing only paragraph styles misses other text elements, such as bullet lists. #css #typography #content
- [9:50](https://www.youtube.com/watch?v=SK27unk2UuI&t=590s) Give section headings more space above than below so they clearly belong to the following content. Why: Similar spacing on both sides makes readers work harder to distinguish a new section from an emphasized sentence. #spacing #visual-hierarchy #typography
- [11:58](https://www.youtube.com/watch?v=SK27unk2UuI&t=718s) Add a design value when genuinely needed rather than treating framework defaults as an absolute restriction. Why: He customizes the scale when necessary, while noting that additions between existing values are uncommon in his own work. #tailwind #design-tokens #constraints
- [12:30](https://www.youtube.com/watch?v=SK27unk2UuI&t=750s) Make size scales more granular at the small end and allow larger gaps at the large end. Why: A fixed absolute increment produces a large proportional jump between small sizes but only minor fine-tuning between large sizes. #design-tokens #spacing #sizing
- [13:32](https://www.youtube.com/watch?v=SK27unk2UuI&t=812s) When implementing an existing custom design, adapt the Tailwind configuration to the design rather than forcing the design into defaults. Why: He distinguishes implementing a finished design from designing in the browser, where defaults serve as useful constraints. #tailwind #design-systems #workflow
- [16:05](https://www.youtube.com/watch?v=SK27unk2UuI&t=965s) Use numeric color-shade names when the palette may need additional intermediate shades. Why: Numbers leave room for a shade such as 85 between 80 and 90, whereas descriptive names eventually require awkward inventions. #color #design-tokens #naming
- [19:11](https://www.youtube.com/watch?v=SK27unk2UuI&t=1151s) Account for generated variants when expanding a utility framework's configuration. Why: In the configuration discussed, one spacing entry creates seven margin utilities and 35 classes across five screen variants. #tailwind #css #performance
- [20:49](https://www.youtube.com/watch?v=SK27unk2UuI&t=1249s) Use proportional spacing tokens so changing a value from 4 to 8 reliably doubles the spacing. Why: The demonstrated spacing scale maps each unit to a quarter rem, making relative adjustments predictable. #spacing #design-tokens #tailwind
- [23:31](https://www.youtube.com/watch?v=SK27unk2UuI&t=1411s) Define line height as a unitless multiplier when it should follow changes in font size. Why: A value such as 1.5 automatically scales with the text instead of requiring a separately updated fixed measurement. #typography #css #responsive
- [24:03](https://www.youtube.com/watch?v=SK27unk2UuI&t=1443s) Adjust heading and body sizes independently across breakpoints instead of preserving a fixed ratio. Why: Large screens accommodate stronger size contrasts, while proportionally oversized mobile headings produce awkward wrapping. #typography #responsive #visual-hierarchy
- [26:07](https://www.youtube.com/watch?v=SK27unk2UuI&t=1567s) A responsive root font size can scale rem-based text, spacing, and header dimensions together. Why: His example switches the root from 14px on small screens to 16px on larger ones, keeping rem-based dimensions proportional. #responsive #typography #css
- [28:15](https://www.youtube.com/watch?v=SK27unk2UuI&t=1695s) Order CSS as base styles, component classes, then utilities so local utility overrides remain straightforward (*Base → components → utilities*). Why: Later rules of equal specificity win, allowing a button's font size to be overridden without using important declarations. #css #components #tailwind
- [29:16](https://www.youtube.com/watch?v=SK27unk2UuI&t=1756s) Extract repeated utility combinations into component classes when a shared editing point becomes useful. Why: Buttons, cards, and inputs combine several properties, but individual instances may still need utility-level variations. #components #reusability #tailwind
- [35:01](https://www.youtube.com/watch?v=SK27unk2UuI&t=2101s) Validate a design instinct by checking how well-designed examples handle the same situation. Why: Comparing article spacing elsewhere helps him learn which of his own judgments are dependable. #design-process #references #spacing
- [37:06](https://www.youtube.com/watch?v=SK27unk2UuI&t=2226s) Try a short, fixed-width rule beneath a title when a full-width border feels too heavy. Why: The shorter accent introduces color and decoration without leaving a prominent line spanning the entire content area. #visual-hierarchy #color #layout
- [40:47](https://www.youtube.com/watch?v=SK27unk2UuI&t=2447s) Write the content before styling it, or at least prototype with realistic section lengths and paragraph patterns. Why: Web pages are largely words, and presentation decisions work better when they reflect what the page actually needs to say. #content #typography #design-process
- [43:55](https://www.youtube.com/watch?v=SK27unk2UuI&t=2635s) At very narrow widths, test font size against actual wrapping rather than assuming larger text always reads better. Why: On this page, increasing body text from 14px to 16px produces frequent breaks and lines with only about six words. #responsive #typography #readability
- [46:59](https://www.youtube.com/watch?v=SK27unk2UuI&t=2819s) When browsing Google Fonts, filter to the desired categories, sort by popularity, and require at least ten styles. Why: This narrows the options to widely used families with enough weights and styles to support a flexible typographic system. #typography #fonts #workflow
- [49:01](https://www.youtube.com/watch?v=SK27unk2UuI&t=2941s) Let header height emerge from its content and padding rather than assigning a fixed height by default. Why: Content-based sizing makes alignment easier to reason about and exposes problems such as excess whitespace inside a logo image. #layout #components #spacing
- [51:35](https://www.youtube.com/watch?v=SK27unk2UuI&t=3095s) For a header with branding on the left and a menu control on the right, group the branding and use flexbox space-between. Why: Treating the header as two groups achieves the desired distribution without absolutely positioning the menu control. #flexbox #navigation #layout
- [57:28](https://www.youtube.com/watch?v=SK27unk2UuI&t=3448s) Check an SVG's display mode when an apparently centered icon still has unexplained vertical space. Why: The inline SVG in this header is affected by line height, making its occupied space taller than the visible graphic. #svg #css #alignment

## Quotes

- [27:44](https://www.youtube.com/watch?v=SK27unk2UuI&t=1664s) "the declaration order is important in CSS"
- [40:47](https://www.youtube.com/watch?v=SK27unk2UuI&t=2447s) "most of the stuff that you're doing on the web is words"
- [40:47](https://www.youtube.com/watch?v=SK27unk2UuI&t=2447s) "it's better to write everything that you want to write"
