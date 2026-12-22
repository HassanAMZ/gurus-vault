---
guru: refactoring-ui
id: t1NINqzg1DM
title: "Building a pricing section with Tailwind CSS"
date: 20240608
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:09:27
url: https://www.youtube.com/watch?v=t1NINqzg1DM
transcript: youtube-captions
tags: [spacing, design-implementation, tailwind, layout, backgrounds, typography, landing-pages, pricing, components, borders, color, shadows, visual-perception, alignment, visual-hierarchy, maintainability, lists, accessibility, icons, css, logos, assets, design-systems, workflow]
---

# Building a pricing section with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20240608 · 1:09:27 · [watch](https://www.youtube.com/watch?v=t1NINqzg1DM)

Adam builds a three-column pricing section from a Figma design in Tailwind CSS, covering card structure, typography, spacing, shadows, and a decorative gradient background. The most reusable techniques are aligning decorated cards to the page grid, handling feature icons when text wraps, and separating background decoration from content layout.

This is a 1:09:27 video. These are selected points only; watch it for the full teaching.

## Lessons

- [11:19](https://www.youtube.com/watch?v=t1NINqzg1DM&t=679s) Use nearby spacing-scale values instead of arbitrary values when a small difference does not affect the design. Why: He avoids correcting a four-pixel positioning difference because the reference may have been eyeballed rather than deliberately measured. #spacing #design-implementation #tailwind
- [16:31](https://www.youtube.com/watch?v=t1NINqzg1DM&t=991s) Use external margin rather than container padding when a future background could cover decoration extending outside the container. Why: He chooses margin for the heading area specifically to preserve the surrounding elements that protrude beyond its bounds. #spacing #layout #backgrounds
- [17:05](https://www.youtube.com/watch?v=t1NINqzg1DM&t=1025s) Constrain heading copy with a maximum width to reproduce the intended wrapping before adding manual line breaks. Why: A max-w-4xl constraint produces the desired wrapping even though the Figma design might contain an intentional break. #typography #layout #landing-pages
- [18:06](https://www.youtube.com/watch?v=t1NINqzg1DM&t=1086s) For cards overlapping a gradient, keep the cards in normal flow and position the gradient as a separate absolute element. Why: Pulling cards upward with negative margins also changes the bottom gap, creating compensating layout work. #layout #pricing #backgrounds
- [25:14](https://www.youtube.com/watch?v=t1NINqzg1DM&t=1514s) For an eight-pixel card wrapper, pair a 32-pixel outer radius with a 24-pixel inner radius. Why: The inner radius accounts for the wrapper thickness, keeping the nested rounded shapes consistent. #components #borders #spacing
- [27:51](https://www.youtube.com/watch?v=t1NINqzg1DM&t=1671s) Judge surface colors in context with their shadows rather than comparing color values alone. Why: He samples two pink areas with the same hex value that appear different because of the surrounding shadow. #color #shadows #visual-perception
- [31:59](https://www.youtube.com/watch?v=t1NINqzg1DM&t=1919s) Recheck copied borders and shadows against their new background instead of preserving every Figma effect. Why: Steve had copied a red outline and white inner shadow onto a white-background section where those effects were unnecessary. #components #shadows #design-implementation
- [36:39](https://www.youtube.com/watch?v=t1NINqzg1DM&t=2199s) Align the white card surface to the page gutter, allowing its decorative wrapper to extend outside the grid. Why: The reference aligns the actual card, not its eight-pixel wrapper; a negative horizontal margin compensates for that wrapper. #layout #alignment #pricing
- [39:14](https://www.youtube.com/watch?v=t1NINqzg1DM&t=2354s) Set the main price at 48 pixels and separate it from the billing details with a 16-pixel flex gap. Why: Those measurements reproduce the reference's large price alongside smaller billing information. #typography #pricing #visual-hierarchy
- [42:59](https://www.youtube.com/watch?v=t1NINqzg1DM&t=2579s) Use individual margins when equal-looking gaps may need to change independently. Why: A shared space-y utility couples all the gaps, forcing restructuring if only one section needs more space later. #spacing #components #maintainability
- [45:35](https://www.youtube.com/watch?v=t1NINqzg1DM&t=2735s) Use space-y-3 for feature-list rows when their 12-pixel spacing should change together. Why: Unlike independent card sections, these repeated list items have a shared spacing relationship. #spacing #lists #tailwind
- [55:09](https://www.youtube.com/watch?v=t1NINqzg1DM&t=3309s) Mark decorative feature-list SVGs with aria-hidden="true". Why: The adjacent text carries the feature information, and he explicitly hides the decorative icons from assistive technology. #accessibility #icons #lists
- [55:41](https://www.youtube.com/watch?v=t1NINqzg1DM&t=3341s) Prevent feature icons from shrinking and align them with the first text line, not the entire multiline item. Why: When the feature text wraps, vertically centering the icon against the whole item puts it in the wrong position. #icons #lists #alignment
- [56:12](https://www.youtube.com/watch?v=t1NINqzg1DM&t=3372s) A top offset can align an icon to the first line; convert that offset to rem so it scales with the text. Why: For a 15-pixel icon beside a 24-pixel line, he uses a 4.5-pixel offset and divides by 16 to express it in rem. #icons #typography #css
- [57:14](https://www.youtube.com/watch?v=t1NINqzg1DM&t=3434s) Alternatively, center the icon inside a wrapper whose height matches the text line-height. Why: A 24-pixel-high wrapper aligns the icon with the first line without manually calculating the 4.5-pixel offset. #icons #alignment #components
- [59:50](https://www.youtube.com/watch?v=t1NINqzg1DM&t=3590s) Export logo assets on equal-height artboards with each logo vertically centered inside its frame. Why: The source logos have different heights; standardized export frames avoid manually sizing and aligning every logo in markup. #logos #assets #alignment
- [1:03:53](https://www.youtube.com/watch?v=t1NINqzg1DM&t=3833s) Use flow-root when collapsing vertical margins prevent a negative-margin layout from behaving as intended. Why: It establishes a formatting boundary that stops margins collapsing past the container. #css #layout #spacing
- [1:05:27](https://www.youtube.com/watch?v=t1NINqzg1DM&t=3927s) Anchor a decorative background with top, bottom, left, and right offsets so it follows content growth. Why: As card content wraps and the section grows, the separately positioned gradient preserves its intended edge gaps. #backgrounds #layout #pricing
- [1:07:31](https://www.youtube.com/watch?v=t1NINqzg1DM&t=4051s) Build real interfaces with your own component system to discover where its APIs need improvement. Why: Implementing these templates exposes Tailwind friction, including shadow-color behavior and utility sorting, that he can then improve. #design-systems #components #workflow

## Quotes

- [55:41](https://www.youtube.com/watch?v=t1NINqzg1DM&t=3341s) "you want to center the icon with the first line of text."
- [1:05:27](https://www.youtube.com/watch?v=t1NINqzg1DM&t=3927s) "It's just like a graphical stamp that we've just slapped there at the bottom"
