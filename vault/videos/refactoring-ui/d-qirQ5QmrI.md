---
guru: refactoring-ui
id: d-qirQ5QmrI
title: "Building another contact section for Tailwind UI"
date: 20200406
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 33:59
url: https://www.youtube.com/watch?v=d-qirQ5QmrI
transcript: youtube-captions
tags: [html, components, workflow, accessibility, semantics, typography, css, flexbox, icons, layout, forms, color, mobile, spacing, design-systems, css-grid, buttons, responsive, containers, backgrounds]
---

# Building another contact section for Tailwind UI

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20200406 · 33:59 · [watch](https://www.youtube.com/watch?v=d-qirQ5QmrI)

Adam builds a responsive, two-tone contact section from a Figma design using Tailwind utilities. He demonstrates accessible contact details, form sizing and spacing, responsive grids, and a background-layering trick that keeps a split layout working on very wide screens.

## Lessons

- [2:06](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=126s) Build the section's HTML structure and insert its content before applying visual styles. Why: He first places the two sections, heading, contact details, and form, then works through their styling. #html #components #workflow
- [4:46](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=286s) Use the address element for contact information associated with the document, not simply for any postal address. Why: The HTML reference he checks distinguishes document contact information from arbitrary addresses. #html #accessibility #semantics
- [5:22](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=322s) Structure contact details as a definition list, with visually hidden terms identifying the address, phone, and email. Why: He expects explicit labels to make the details clearer to screen-reader users without adding visible text. #accessibility #html #components
- [12:42](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=762s) Apply shared text size, line height, and color to the contact-details container rather than repeating them on every entry. Why: All the contact details use the same typography, so inherited styles cover the group. #typography #css #components
- [14:17](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=857s) Disable shrinking on icons placed beside text in a flex row. Why: Long text can otherwise compress the icon and change its intended size. #flexbox #icons #layout
- [16:56](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=1016s) Use a darker placeholder color in the form variant with visually hidden labels. Why: In this variant, placeholders carry the visible field-identification role, so he makes them more prominent. #forms #color #typography
- [18:03](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=1083s) Keep input text at least 16px on mobile if you want to avoid iOS zooming when a field receives focus. Why: He explains that iOS zooms inputs below 16px; their usual workaround uses 16px on mobile and 14px on desktop. #forms #mobile #typography
- [19:05](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=1145s) Match input dimensions by checking padding values in an existing component built with the same sizing rules. Why: He inspects the button examples to identify 12px vertical padding, then gives the inputs 16px horizontal padding. #forms #spacing #design-systems
- [19:40](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=1180s) Lay out the form as a one-column grid with a 24px row gap. Why: This matches the design's repeated spacing between fields with one container-level rule. #forms #css-grid #spacing
- [20:12](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=1212s) Give the submit button more horizontal padding than the text inputs while keeping their vertical sizing aligned. Why: He uses 24px horizontal padding for the button versus 16px for the inputs, with 12px vertical padding on both. #buttons #forms #spacing
- [20:42](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=1242s) Constrain the stacked layout's content to 512px instead of letting it expand across the available width. Why: The next design size keeps the content narrow, so he adds a max-width wrapper to both sections. #responsive #layout #containers
- [22:52](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=1372s) Use a consistent page-gutter progression: 16px by default, 24px at the small breakpoint, and 32px at the large breakpoint. Why: He treats this as a shared page-layout rule rather than choosing horizontal padding independently for each section. #spacing #responsive #design-systems
- [24:32](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=1472s) At the large breakpoint, switch the stacked contact section to three equal grid columns and let the form span two. Why: A three-column grid produces the design's one-third contact panel and two-thirds form panel using standard utilities. #css-grid #responsive #layout
- [26:44](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=1604s) Separate full-width background layers from the centered, max-width content container. Why: Putting the backgrounds only on constrained content panels leaves the outer viewport areas uncovered. #backgrounds #layout #containers
- [31:55](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=1915s) For this split layout, extend the gray background to 50% of the viewport and let the white form panel cover the excess. Why: A viewport-width one-third background drifts away from the constrained grid on very wide screens, while the midpoint stays stable. #backgrounds #responsive #css-grid

## Quotes

- [31:55](https://www.youtube.com/watch?v=d-qirQ5QmrI&t=1915s) "the middle is always the middle no matter how wide it gets right"
