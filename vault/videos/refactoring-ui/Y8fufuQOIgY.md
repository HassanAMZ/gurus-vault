---
guru: refactoring-ui
id: Y8fufuQOIgY
title: "Building the Tuple Pricing Page with Tailwind CSS"
date: 20191116
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 2:05:22
url: https://www.youtube.com/watch?v=Y8fufuQOIgY
transcript: youtube-captions
tags: [color, design-tokens, tailwind, responsive-design, layout, spacing, svg, sizing, html, semantics, components, workflow, typography, css, visual-effects, pricing, flexbox, alignment, icons, mobile, buttons, usability, borders, interaction, implementation, testimonials]
---

# Building the Tuple Pricing Page with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20191116 · 2:05:22 · [watch](https://www.youtube.com/watch?v=Y8fufuQOIgY)

Adam builds a mobile-first version of Tuple’s pricing page from an existing design, translating its typography, spacing, cards, FAQ, and testimonials into Tailwind CSS. The stream teaches practical implementation techniques and visual approximation, but ends with desktop responsiveness, interactive behavior, decorative backgrounds, and some interaction states still unfinished.

This is a 2:05:22 video. These are selected points only; watch it for the full teaching.

## Lessons

- [10:27](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=627s) Choose the nearest palette shade by perceived brightness before customizing its exact color. Why: Mapping the background to gray-200 first preserves a sensible shade scale even if that token is later adjusted to match the design. #color #design-tokens #tailwind
- [11:42](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=702s) Build the mobile layout at a concrete viewport width; he uses 375px as his usual starting point. Why: Checking the actual mobile viewport exposes spacing and alignment issues while the page is being assembled. #responsive-design #layout #spacing
- [9:18](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=558s) Normalize an SVG’s frame to a utility-friendly dimension while preserving the artwork’s alignment inside it. Why: A 40px-high logo frame lets him use h-10 while retaining the intended visible logo size. #svg #sizing #tailwind
- [18:46](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=1126s) Use a description list for FAQ question-and-answer pairs. Why: He checks the HTML documentation and confirms that questions and answers are an appropriate use of dl, dt, and dd. #html #semantics #components
- [29:40](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=1780s) Establish the page’s content structure before applying detailed styling. Why: For this short page, he lays out all the sections first so the styling pass starts from a complete content skeleton. #workflow #html #layout
- [31:50](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=1910s) Translate a design’s line height into a ratio before selecting a Tailwind leading utility. Why: The heading’s 32px line height over 24px type is roughly 1.33, which he approximates with leading-snug. #typography #tailwind
- [38:20](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=2300s) Create a slanted text highlight with a separate background layer, using a slight skew and horizontal scale. Why: A roughly -0.5-degree skew and 1.05 horizontal scale approximate the artwork without transforming the foreground text. #css #typography #visual-effects
- [42:56](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=2576s) Extend the type scale when a prominent price genuinely needs a size outside the defaults. Why: The design uses an 82px price, so he adds a 5.125rem size instead of accepting the smaller existing utility. #typography #pricing #design-tokens
- [45:35](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=2735s) Translate regular design measurements directly into spacing utilities, such as 16px to p-4 and 24px to p-6. Why: The source design repeatedly uses these increments, making it straightforward to implement without arbitrary spacing values. #spacing #tailwind #design-tokens
- [57:46](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=3466s) Center the price and its billing description as a group, then use an explicit gap between them. Why: Replacing justify-between and compensating side padding with justify-center and a margin better matches the corrected price content. #pricing #flexbox #alignment
- [1:20:05](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=4805s) Use the SVG vector-effect attribute to preserve stroke thickness when resizing an icon. Why: Shrinking the FAQ icon also shrinks its stroke; preserving the stroke lets the smaller icon retain a cleaner, stronger appearance. #svg #icons #css
- [1:21:17](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=4877s) Size an interactive button’s touch target separately from the visible icon. Why: After shrinking the FAQ icon, he notes that the surrounding button should probably be larger for touch interaction. #mobile #buttons #usability
- [1:22:58](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=4978s) Apply horizontal padding inside individual sections when their borders need to extend to the viewport edges. Why: Padding on the shared outer container prevents the FAQ separators from spanning the full width, so he refactors where the padding lives. #layout #spacing #borders
- [1:39:18](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=5958s) Treat interactive components as additional implementation scope, not just visual elements in a mockup. Why: He points out that the testimonial carousel remains difficult to implement even for an experienced developer. #components #interaction #implementation
- [1:44:02](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=6242s) Set the font size on the text container when a paragraph contains a styled link. Why: Giving only the link a different font size can create unexpected line-height behavior in its parent paragraph. #typography #css #components
- [1:48:10](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=6490s) Consider sizing a testimonial carousel to its tallest testimonial rather than resizing the card on every slide. Why: He anticipates that changing card heights would look awkward, particularly where the card overlaps two background sections. #testimonials #components #layout
- [1:49:15](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=6555s) Place an overlapping card outside the colored background section and pull it upward with a negative margin. Why: Keeping the testimonial inside that section does not produce the intended background split, so he separates the containers. #layout #spacing #testimonials
- [1:50:22](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=6622s) Order utility classes with layout and size changes before purely visual styling. Why: His convention puts properties such as display, spacing, font weight, and line height ahead of color because they affect geometry. #tailwind #workflow #css
- [1:54:34](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=6874s) Wrap a short heading phrase in an inline-block span to keep its words together. Why: This prevents an unwanted lone word from wrapping onto its own line. #typography #responsive-design
- [1:57:27](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=7047s) Give both buttons flex-grow when a two-button row should fill the available width. Why: Both controls expand into the remaining space while retaining their content-based proportions. #buttons #flexbox #layout

## Quotes

- [10:27](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=627s) "200 was the closest one in terms of perceived brightness"
- [29:40](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=1780s) "I definitely get all the structure in place before doing any sort of actual styling"
- [1:50:54](https://www.youtube.com/watch?v=Y8fufuQOIgY&t=6654s) "the font weight can change the size but the font color can't"
