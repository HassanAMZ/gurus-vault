---
guru: jen-simmons
id: Orgz5cOIXIg
title: "Jen Simmons | Writing Modes | CSS Day 2017"
date: 20181030
kind: talk
format: teaching
value: high
channel: other
duration: 51:05
url: https://www.youtube.com/watch?v=Orgz5cOIXIg
transcript: youtube-captions
tags: [css, layout, display, floats, writing-modes, typography, html, semantics, internationalization, scrolling, rtl, unicode, art-direction, css-grid, responsive, intrinsic-layout, transforms, headings, fonts, devtools, debugging, logical-properties, spacing, tooling, alignment, flexbox]
---

# Jen Simmons | Writing Modes | CSS Day 2017

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20181030 · 51:05 · [watch](https://www.youtube.com/watch?v=Orgz5cOIXIg)

Jen Simmons explains how writing modes define the directions text flows and blocks stack, forming the foundation of CSS layout. She demonstrates multilingual and vertical typography, shows why writing modes work better than rotation alone for responsive layouts, and connects these ideas to logical properties, Grid, and Flexbox alignment.

## Lessons

- [3:39](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=219s) Understand display as two decisions: how an element participates in its parent and how it lays out its children. Why: Separating outer and inner display explains combinations such as block-level Flexbox and inline-level Flexbox more clearly than treating each display value as unrelated. #css #layout #display
- [5:42](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=342s) Use display: flow-root to establish a new block formatting context instead of relying on a clearfix mixin. Why: Creating that formatting context provides the float-containment behavior that clearfix workarounds were intended to achieve. #css #layout #floats
- [6:45](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=405s) Model a writing system using inline direction, block direction, and character orientation. Why: Characters flow within lines, blocks stack along another axis, and the characters themselves can face different directions. #writing-modes #typography #layout
- [9:19](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=559s) Declare language and text direction in HTML rather than using CSS direction as the primary mechanism. Why: Reading direction belongs to the content's meaning and should remain intact when styles are unavailable. #html #semantics #internationalization
- [10:20](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=620s) Set document-wide direction on the root HTML element when the entire page uses that direction. Why: The root setting informs browser-level behavior, including scrollbar placement, rather than only changing text inside a component. #html #internationalization #scrolling
- [10:51](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=651s) Do not expect an RTL direction setting to automatically mirror a layout built with physical floats. Why: Text flow changes, but float-left and float-right declarations still need separate handling; direction-aware layout systems reduce that manual work. #rtl #layout #internationalization
- [14:02](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=842s) When debugging bidirectional text, distinguish Unicode character direction from the container's base direction. Why: English letters remain left-to-right inside her RTL example, while neutral punctuation and number placement respond differently. #unicode #rtl #typography
- [18:12](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=1092s) Choose horizontal or vertical typesetting based on the language, audience, and publication context. Why: She contrasts Korean readers' preference for horizontal body text with Japanese magazines that commonly combine vertical body text and horizontal headings. #internationalization #typography #art-direction
- [20:14](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=1214s) Use horizontal-tb, vertical-lr, or vertical-rl to choose line orientation and block progression; set horizontal reading direction separately in HTML. Why: The writing-mode value controls the layout axes, while the dir attribute handles left-to-right versus right-to-left horizontal text. #writing-modes #css #typography
- [21:20](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=1280s) Override writing-mode on individual sections to combine horizontal and vertical typography within one page. Why: Her examples assign different modes to selected paragraphs, asides, and other regions rather than forcing every element into one orientation. #writing-modes #art-direction #layout
- [24:25](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=1465s) Combine Grid with writing modes to make expressive layouts that adapt to viewport size and changing text length. Why: Her experimental layout responds to available content without the fragility of absolute positioning. #css-grid #responsive #intrinsic-layout #art-direction
- [25:59](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=1559s) Use a vertical writing mode when surrounding layout must reserve space for sideways text, rather than only rotating horizontal text 90 degrees. Why: A transform changes the visual appearance without reallocating layout space, while writing-mode changes the dimensions the layout accounts for. #writing-modes #transforms #layout
- [26:29](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=1589s) Do not switch from vertical-rl to vertical-lr expecting Latin text to face the opposite way. Why: Both vertical modes run inline content from top to bottom; the difference is which way successive blocks progress. #writing-modes #typography #css
- [31:44](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=1904s) For the opposite-facing sideways heading demonstrated in the talk, combine vertical-rl, text-align: right, and a 180-degree rotation. Why: The vertical mode reserves appropriate layout space, and the rotation reverses the visual orientation without the spacing problem of rotating horizontal text 90 degrees. #writing-modes #transforms #headings
- [33:45](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=2025s) Use text-orientation to choose mixed, upright, or sideways character treatment within vertical text. Why: Mixed lets the browser interpret individual characters through Unicode, while upright and sideways force a consistent orientation. #typography #writing-modes #unicode
- [36:50](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=2210s) Choose a typeface designed for upright vertical lettering when stacking Latin characters. Why: Her stacked heading looks awkward with a conventional font; she points to a sign-painting-informed typeface designed for this arrangement. #typography #fonts #headings
- [37:53](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=2273s) Keep an art-directed heading as one semantic h1, then wrap words in spans for individual layout treatment. Why: Her demonstration preserves the heading structure while using Grid placement and vertical typography to arrange separate words. #html #semantics #css-grid #headings
- [38:55](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=2335s) Inspect Grid lines and line numbers in browser developer tools when positioning text across tracks. Why: Visible track boundaries and numbers make it easier to verify the row and column assignments in her heading example. #css-grid #devtools #debugging
- [42:27](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=2547s) Prefer logical spacing and alignment concepts such as block-start and inline-end when supporting multiple writing systems. Why: Physical top, bottom, left, and right declarations encode one orientation, whereas logical directions follow the document's writing mode. #logical-properties #spacing #internationalization
- [43:33](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=2613s) If compatibility requires a helper, translate logical layout intent into supported CSS rather than replacing logical terms with physical directions. Why: She argues that helpers exposing only left, right, top, and bottom undermine the direction-aware layout model instead of improving it. #logical-properties #css #tooling
- [45:38](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=2738s) In Grid, remember that align operates along the block axis and justify along the inline axis. Why: This writing-mode-based mnemonic explains the alignment properties without repeatedly looking up diagrams. #css-grid #alignment #writing-modes
- [46:41](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=2801s) Account for Flexbox's exception: changing flex-direction changes the axes used by justify and align without changing writing-mode. Why: Flexbox ties justification to its main axis and alignment to its cross axis; Grid keeps block/inline alignment relationships even when auto-flow changes. #flexbox #css-grid #alignment

## Quotes

- [9:19](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=559s) "it's not something that should fall off when the CSS falls off"
- [25:28](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=1528s) "this writing mode adjustment affects the layout unlike transformations which makes it super useful"
- [37:53](https://www.youtube.com/watch?v=Orgz5cOIXIg&t=2273s) "HTML semantics are super important"
