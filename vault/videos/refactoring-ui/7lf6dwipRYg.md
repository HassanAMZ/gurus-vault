---
guru: refactoring-ui
id: 7lf6dwipRYg
title: "Working on Tailwind UI"
date: 20200114
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:15:53
url: https://www.youtube.com/watch?v=7lf6dwipRYg
transcript: youtube-captions
tags: [layout, spacing, components, navigation, forms, tailwind, color, accessibility, css, interaction, icons, alignment, dashboards, svg, visual-hierarchy, typography, buttons, consistency, readability, css-grid, flexbox, borders]
---

# Working on Tailwind UI

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20200114 · 1:15:53 · [watch](https://www.youtube.com/watch?v=7lf6dwipRYg)

Adam builds a hiring dashboard from a Figma design, showing how to translate its header, search field, action buttons, cards, and attachment list into Tailwind utilities. The stream teaches practical spacing, alignment, typography, SVG, focus-state, and CSS Grid techniques, while distinguishing experimental Tailwind features from released ones.

This is a 1:15:53 video. These are selected points only; watch it for the full teaching.

## Lessons

- [8:53](https://www.youtube.com/watch?v=7lf6dwipRYg&t=533s) Use a fixed height for a navigation bar when its mix of content should not determine the bar's height. Why: Padding-based height depends on the tallest child, so replacing an icon or another element can unexpectedly change the header. #layout #spacing #components
- [12:40](https://www.youtube.com/watch?v=7lf6dwipRYg&t=760s) For compact navigation links, use 12px horizontal padding, 8px vertical padding, and 16px gaps in this design. Why: The links are intended to support a filled active state, so their padded boxes—not just their text—determine the spacing. #navigation #spacing #components
- [17:33](https://www.youtube.com/watch?v=7lf6dwipRYg&t=1053s) Position a search icon inside a relatively positioned wrapper, then add input padding to clear it. Why: An absolutely positioned icon wrapper spanning the input height can use flex alignment to keep the icon vertically centered. #forms #layout #tailwind
- [19:13](https://www.youtube.com/watch?v=7lf6dwipRYg&t=1153s) Give a dark search field a clearly different focused appearance, such as a white background with dark text. Why: The changed background and text provide the replacement focus styling before he removes the default outline. #forms #color #accessibility
- [20:15](https://www.youtube.com/watch?v=7lf6dwipRYg&t=1215s) Use focus-within on a search wrapper to change the icon color when its input receives focus. Why: The icon and input are separate elements, but the parent can react to a focused descendant; he flags browser-support limitations. #forms #css #interaction
- [22:17](https://www.youtube.com/watch?v=7lf6dwipRYg&t=1337s) Measure gaps between visible icon shapes rather than trusting the distance between their outer frames. Why: A gap that appears to measure 37px is closer to 32px once the empty space inside the icon frame is accounted for. #icons #spacing #alignment
- [22:50](https://www.youtube.com/watch?v=7lf6dwipRYg&t=1370s) Define repeated sibling spacing on the parent instead of adding margins to every child except the first. Why: His experimental spacing utility expresses the intended gap once and avoids manually maintaining first-child exceptions. #spacing #tailwind #components
- [26:29](https://www.youtube.com/watch?v=7lf6dwipRYg&t=1589s) Keep the centered page container separate from the flex layout used to arrange its contents. Why: He treats the container as the outer bounding box and puts alignment responsibilities on an inner wrapper. #layout #components #tailwind
- [27:02](https://www.youtube.com/watch?v=7lf6dwipRYg&t=1622s) Let a content-heavy page heading adapt to its contents rather than automatically giving it a fixed height. Why: Unlike the compact navigation bar, this section contains identity details and actions that he expects to need a more adaptive layout. #layout #dashboards #components
- [32:57](https://www.youtube.com/watch?v=7lf6dwipRYg&t=1977s) Choose stroke-based SVG icons when you want to adjust their visual weight in code. Why: Changing stroke width preserves the shape while making its lines lighter or heavier; filled paths bake that thickness into the geometry. #icons #svg #visual-hierarchy
- [35:01](https://www.youtube.com/watch?v=7lf6dwipRYg&t=2101s) When text and an icon look vertically misaligned, inspect line height as well as flex alignment. Why: He demonstrates that changing line height alters the apparent alignment even when the elements are already centered. #typography #alignment #css
- [37:51](https://www.youtube.com/watch?v=7lf6dwipRYg&t=2271s) Check an SVG's viewBox for excess empty space before compensating with layout margins. Why: The chevron's large internal canvas makes it look misaligned; tightening the viewBox improves its position beside the text. #icons #svg #alignment
- [41:33](https://www.youtube.com/watch?v=7lf6dwipRYg&t=2493s) Style related action buttons together and keep their padding consistent. Why: The two buttons share a 36px height and typography, but the design has different horizontal padding that he identifies as worth standardizing. #buttons #consistency #spacing
- [45:46](https://www.youtube.com/watch?v=7lf6dwipRYg&t=2746s) Reduce the strength of a focus shadow when it is paired with a colored border. Why: He found the original outline shadow too prominent once a blue border was added to the same focused control. #forms #color #visual-hierarchy
- [46:47](https://www.youtube.com/watch?v=7lf6dwipRYg&t=2807s) Treat 12px as his personal minimum font size, with 14px as the smallest text in this dashboard. Why: He explicitly says he does not use smaller sizes and therefore cannot offer experience-based advice for them. #typography #dashboards #readability
- [47:50](https://www.youtube.com/watch?v=7lf6dwipRYg&t=2870s) Group related actions and use different spacing within groups and between groups. Why: He distinguishes the main action buttons from the previous/next controls rather than treating every control as one evenly spaced row. #spacing #buttons #visual-hierarchy
- [54:22](https://www.youtube.com/watch?v=7lf6dwipRYg&t=3262s) Prefer CSS Grid for explicit column layouts when it avoids flexbox gutter workarounds. Why: Grid expresses the layout with less markup and avoids the negative-margin techniques he associates with flexbox grids. #css-grid #layout #dashboards
- [1:03:42](https://www.youtube.com/watch?v=7lf6dwipRYg&t=3822s) Differentiate metadata labels from values with size, weight, and color: 14px medium gray labels above 16px dark values. Why: He implements those contrasting styles in the dashboard's definition list, making the values more visually prominent. #typography #color #visual-hierarchy
- [1:12:42](https://www.youtube.com/watch?v=7lf6dwipRYg&t=4362s) Use an automatic left margin to push a trailing action to the far edge of a flex row. Why: It places the download action on the right without adding another wrapper around the icon and filename. #flexbox #layout #components
- [1:14:18](https://www.youtube.com/watch?v=7lf6dwipRYg&t=4458s) For a compact attachment list, use 16px horizontal padding, 12px vertical padding, and separators only between rows. Why: The list already has an outer border, so only subsequent rows need a top border to create internal divisions. #components #spacing #borders

## Quotes

- [46:47](https://www.youtube.com/watch?v=7lf6dwipRYg&t=2807s) "I never use font sizes smaller than 12 pixels"
- [54:22](https://www.youtube.com/watch?v=7lf6dwipRYg&t=3262s) "if you're doing legit grid layouts CSS grid is a little bit less verbose"
