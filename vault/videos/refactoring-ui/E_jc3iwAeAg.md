---
guru: refactoring-ui
id: E_jc3iwAeAg
title: "Building a Pricing Grid with Tailwind CSS"
date: 20190924
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:40:21
url: https://www.youtube.com/watch?v=E_jc3iwAeAg
transcript: youtube-captions
tags: [pricing, mobile, layout, tailwind, code-organization, spacing, components, color, icons, typography, visual-hierarchy, tables, alignment, responsive, conversion, readability, buttons, testing, maintainability, css, copywriting, accessibility, landing-pages]
---

# Building a Pricing Grid with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20190924 · 1:40:21 · [watch](https://www.youtube.com/watch?v=E_jc3iwAeAg)

Adam builds a responsive four-tier pricing comparison from Steve’s design, starting with stacked mobile cards and then creating a desktop table. The stream teaches practical Tailwind layout decisions, breakpoint testing, and why separate mobile and desktop markup can be easier to maintain than forcing one structure to handle both.

This is a 1:40:21 video. These are selected points only; watch it for the full teaching.

## Lessons

- [13:07](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=787s) On mobile, show each pricing tier as a complete stacked card rather than requiring visitors to select a plan first. Why: This exposes each plan’s price, description, purchase link, and features together, although feature labels must repeat. #pricing #mobile #layout
- [16:50](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=1010s) When ordering utility classes, put layout-affecting properties before cosmetic properties. Why: Font weight can change text width, whereas text color does not change layout; he uses that distinction as an organizing rule. #tailwind #code-organization #layout
- [18:27](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=1107s) Apply padding to sections inside a pricing card, not to the outer card, when some sections need full-width backgrounds. Why: Padding on the outer card would inset the feature section and prevent its background from reaching the card edges. #spacing #components #pricing
- [27:42](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=1662s) Replace exported SVG colors with palette utilities instead of retaining arbitrary hard-coded fills. Why: He removes the exported fill and selects a Tailwind green so the checkmark uses the existing color system. #color #icons #tailwind
- [30:53](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=1853s) Give feature-group headings a distinct treatment using a pale background, small semibold uppercase text, and wider letter spacing. Why: These styles separate category labels from the ordinary feature rows underneath. #typography #visual-hierarchy #pricing
- [40:27](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=2427s) Keep related feature groups in one table when their columns must align. Why: His two separate tables produce different column widths because each calculates its layout independently; combining them restores alignment. #tables #alignment #layout
- [41:29](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=2489s) Use non-wrapping text for short pricing values, but reconsider it when cells may contain long content. Why: Preventing wrapping fixes the payment-rate cells, but he explicitly notes that longer content may need to wrap. #tables #typography #responsive
- [42:40](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=2560s) Repeat the purchase action below a long mobile feature list. Why: He adds a second button at the bottom to reinforce the buying action after visitors review the comparison details. #pricing #conversion #mobile
- [46:29](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=2789s) Use a noticeable gap between stacked pricing plans; he increases the spacing from mt-6 to mt-8. Why: Visitors scrolling through the comparison should clearly recognize when they have reached a different plan. #spacing #pricing #mobile
- [50:54](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=3054s) Constrain stacked pricing cards before their feature labels and values become too far apart. Why: At medium widths, a full-width card forces readers to scan a long distance from each label to its corresponding value. #readability #responsive #layout
- [52:27](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=3147s) Cap mobile purchase-button width separately from card width using max-w-xs and mx-auto. Why: This keeps buttons full-width on narrow screens without letting them become excessively wide as the card expands. #buttons #responsive #spacing
- [52:57](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=3177s) Test one pixel below a breakpoint, not just at the breakpoint itself. Why: Checking 639 pixels before the 640-pixel breakpoint reveals awkward heading alignment that the preset views alone did not resolve. #responsive #testing #alignment
- [54:29](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=3269s) Keep the stacked layout until all four tiers can fit comfortably side by side. Why: He finds the medium layout still too narrow for four tiers and reserves the comparison table for large screens. #pricing #responsive #layout
- [1:03:23](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=3803s) Judge markup reuse against maintenance cost rather than treating fewer duplicated elements as the goal. Why: Separate clean layouts require updating content in two places, but clever reuse introduces fragile hiding, sizing, and alignment rules. #maintainability #responsive #components
- [1:04:56](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=3896s) For this pricing comparison, build separate mobile cards and a desktop table, then toggle their visibility at lg. Why: Independent cards cannot automatically synchronize row heights when descriptions or feature labels wrap. #tables #responsive #tailwind
- [1:17:17](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=4637s) Define desktop table-column widths with colgroup rather than attaching sizing rules to an arbitrary cell. Why: The browser initially gives plan columns unequal widths; column definitions provide a direct place to control those proportions. #tables #css #alignment
- [1:21:08](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=4868s) Review pricing-description copy at the narrowest desktop width and adjust wording when line breaks become awkward. Why: Adding a fourth tier leaves less room than the original design, making some wrapping problems a copy-fitting issue. #copywriting #typography #pricing
- [1:21:38](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=4898s) Cap the overall pricing section’s width instead of allowing the comparison to stretch indefinitely. Why: He limits the container to the largest configured screen width so the layout remains bounded on wide displays. #layout #responsive #spacing
- [1:23:36](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=5016s) Change column proportions at larger breakpoints: use equal fifths initially, then give labels one-third and each plan one-sixth. Why: The wider layout has enough room to allocate more space to feature descriptions without squeezing the four plan columns. #tables #responsive #pricing
- [1:37:31](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=5851s) Put desktop purchase buttons in their own table row to align them despite unequal description lengths. Why: A shared button row aligns the actions without requiring a full-height flex container inside each table cell, which his experiment failed to achieve. #tables #buttons #alignment
- [1:38:31](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=5911s) Test screen-reader reading order when moving purchase buttons into a separate table row. Why: He flags an unresolved risk that each button may no longer feel associated with its plan when the table is read aloud. #accessibility #tables #testing

## Quotes

- [1:02:50](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=3770s) "it's hard to resist trying to be as efficient as possible with the markup right"
- [1:04:56](https://www.youtube.com/watch?v=E_jc3iwAeAg&t=3896s) "the only sane way to build this is by basically building two completely different implementations and toggling between them"
