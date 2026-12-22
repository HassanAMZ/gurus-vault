---
guru: refactoring-ui
id: ymCML1d32Ck
title: "Building a testimonial carousel with Tailwind CSS"
date: 20240604
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:25:07
url: https://www.youtube.com/watch?v=ymCML1d32Ck
transcript: youtube-captions
tags: [typography, visual-hierarchy, accessibility, spacing, tailwind, design-systems, icons, components, buttons, carousels, testing, flexbox, layout, testimonials, html, borders, color, css, gradients, images, interaction]
---

# Building a testimonial carousel with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20240604 · 1:25:07 · [watch](https://www.youtube.com/watch?v=ymCML1d32Ck)

Adam builds a testimonial section from a Figma design in Tailwind CSS, covering typography, spacing, accessible controls, semantic markup, and image-backed cards. He works through gradient layering and rounded-corner rendering problems, then starts the horizontal carousel layout but leaves its interaction and visibility-detection behavior unfinished.

This is a 1:25:07 video. These are selected points only; watch it for the full teaching.

## Lessons

- [2:32](https://www.youtube.com/watch?v=ymCML1d32Ck&t=152s) Choose heading elements by content hierarchy, not by which text looks largest. Why: He makes the small section label an h2 and the larger promotional headline a paragraph because that matches their structural roles. #typography #visual-hierarchy #accessibility
- [7:43](https://www.youtube.com/watch?v=ymCML1d32Ck&t=463s) Normalize nearby spacing values to the Tailwind scale when the difference is unimportant. Why: The design uses 64px and 60px gaps around the cards; he uses 64px for both rather than introducing a custom spacing value. #spacing #tailwind #design-systems
- [9:57](https://www.youtube.com/watch?v=ymCML1d32Ck&t=597s) Hide decorative arrows from screen readers with aria-hidden, including arrows rendered as text characters. Why: Otherwise a screen reader may announce the arrow after the link label even though it adds no useful information. #accessibility #icons #components
- [12:00](https://www.youtube.com/watch?v=ymCML1d32Ck&t=720s) Give icon-only carousel buttons descriptive accessible labels, such as identifying the previous testimonial. Why: He adds an aria-label because the visible chevron alone does not supply a meaningful text label. #accessibility #buttons #carousels
- [14:37](https://www.youtube.com/watch?v=ymCML1d32Ck&t=877s) Test the interface with a screen reader rather than relying only on markup inspection. Why: He uses VoiceOver because it is readily available on his Mac, while noting that testing multiple tools would provide broader coverage. #accessibility #testing #components
- [17:17](https://www.youtube.com/watch?v=ymCML1d32Ck&t=1037s) Prefer gap for flex layouts; reserve negative space-x for intentionally overlapping items. Why: Gap is a native flexbox feature, whereas space-x was a workaround; negative spacing remains useful because gap cannot be negative. #spacing #flexbox #tailwind
- [17:47](https://www.youtube.com/watch?v=ymCML1d32Ck&t=1067s) Use space-y for ordinary vertically stacked blocks when flexbox would exist only to enable gap. Why: He avoids changing the container's layout mode merely to space block elements apart. #spacing #layout #tailwind
- [20:54](https://www.youtube.com/watch?v=ymCML1d32Ck&t=1254s) Structure a testimonial with a figure containing the blockquote and a figcaption for attribution. Why: He checks previously researched Tailwind UI markup to resolve the semantics of a visually layered testimonial card. #testimonials #html #accessibility
- [25:35](https://www.youtube.com/watch?v=ymCML1d32Ck&t=1535s) Use a 3:4 aspect ratio with a 384px width to produce a 384-by-512px testimonial card. Why: The ratio reproduces the design dimensions without requiring a missing default height utility. #components #layout #tailwind
- [35:36](https://www.youtube.com/watch?v=ymCML1d32Ck&t=2136s) Attach a divider to the element whose removal should also remove the divider. Why: He assigns the line to the caption as a top border because leaving it behind after deleting the caption would feel wrong. #components #borders #html
- [38:45](https://www.youtube.com/watch?v=ymCML1d32Ck&t=2325s) Create gradient-colored attribution text with a background gradient, background clipping to text, and transparent text color. Why: Clipping exposes the gradient only inside the letterforms rather than across the whole text container. #typography #color #css
- [53:34](https://www.youtube.com/watch?v=ymCML1d32Ck&t=3214s) For this fixed 3:4 card, replace separate square and solid backgrounds with a full-height gradient whose bottom 25% stays solid. Why: The square image occupies three quarters of the card height; this reproduces the design while avoiding the rounded-corner artifact encountered with layered backgrounds. #gradients #images #components #css
- [55:06](https://www.youtube.com/watch?v=ymCML1d32Ck&t=3306s) Reuse the full-card gradient overlay to draw the subtle inset border instead of adding another layer. Why: The overlay already covers the required area, so he adds the rounded inset ring to that same element. #borders #gradients #components
- [58:42](https://www.youtube.com/watch?v=ymCML1d32Ck&t=3522s) Hang an opening quotation mark outside the text using a positioned pseudo-element translated by its own full width. Why: A 1ch offset measures the width of the font's zero character, not the quotation mark, so it does not preserve the intended spacing. #typography #css #testimonials
- [1:02:18](https://www.youtube.com/watch?v=ymCML1d32Ck&t=3738s) Apply shrink-0 to fixed-width cards in a horizontal flex row. Why: Without it, flexbox compresses the cards to fit instead of preserving their dimensions and allowing horizontal overflow. #flexbox #carousels #layout
- [1:08:17](https://www.youtube.com/watch?v=ymCML1d32Ck&t=4097s) Decide whether the carousel supports native scrolling, buttons, dragging, or a combination before implementing its behavior. Why: He identifies these as separate interaction choices and leaves the behavior unresolved rather than treating the visual layout as a complete carousel. #carousels #interaction #components

## Quotes

- [17:17](https://www.youtube.com/watch?v=ymCML1d32Ck&t=1037s) "The only time I would use space-x now is if I needed a negative value."
- [59:16](https://www.youtube.com/watch?v=ymCML1d32Ck&t=3556s) "Doesn't matter if no one will notice the difference. We will know."
