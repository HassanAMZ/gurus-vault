---
guru: refactoring-ui
id: r6mykOig_Bs
title: "Rebuilding the Vercel Dashboard with Tailwind CSS"
date: 20200518
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:11:47
url: https://www.youtube.com/watch?v=r6mykOig_Bs
transcript: youtube-captions
tags: [layout, workflow, components, spacing, tailwind, icons, svg, visual-design, color, typography, css, navigation, interaction, borders, consistency, react, sizing, iteration, responsive, semantics, accessibility, debugging, labels, visual-hierarchy, flexbox, alignment, buttons, css-grid]
---

# Rebuilding the Vercel Dashboard with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20200518 · 1:11:47 · [watch](https://www.youtube.com/watch?v=r6mykOig_Bs)

Adam rebuilds the header and account overview of Vercel’s dashboard with Tailwind CSS, showing how to estimate dimensions, establish spacing, style navigation, and distinguish primary and secondary actions. The stream demonstrates practical layout techniques, including overlapping tab borders, equal-width action buttons, reusable avatars, and small optical alignment corrections, while acknowledging that mobile layouts and interaction details still need work.

This is a 1:11:47 video. These are selected points only; watch it for the full teaching.

## Lessons

- [2:53](https://www.youtube.com/watch?v=r6mykOig_Bs&t=173s) Scaffold the page structure before styling individual elements. Why: He first maps out the header, navigation groups, links, and controls so there is a basic structure to style. #layout #workflow #components
- [14:03](https://www.youtube.com/watch?v=r6mykOig_Bs&t=843s) Approximate reference dimensions with nearby design-system values rather than reproducing every pixel. Why: A roughly 1,000-pixel content width becomes a centered 64rem container, keeping the rebuild close to Tailwind defaults. #layout #spacing #tailwind
- [19:40](https://www.youtube.com/watch?v=r6mykOig_Bs&t=1180s) Draw a custom SVG near its intended display dimensions when its stroke thickness matters. Why: His separator stroke becomes too thin when scaled down from a large viewBox, so he redraws it around a 32-by-32 coordinate system. #icons #svg #visual-design
- [23:17](https://www.youtube.com/watch?v=r6mykOig_Bs&t=1397s) Bake stroke="currentColor" into reusable SVGs so their color can follow surrounding text styles. Why: The standard SVG attribute works without Tailwind and avoids adding a framework-specific stroke utility to every instance. #svg #components #color
- [24:22](https://www.youtube.com/watch?v=r6mykOig_Bs&t=1462s) Apply font size and line height to a block-like wrapper such as inline-flex when styling compact controls. Why: He warns that ordinary inline elements can behave unexpectedly with typography settings, while inline-flex provides a more predictable box. #typography #css #components
- [25:23](https://www.youtube.com/watch?v=r6mykOig_Bs&t=1523s) Check which parts of an account control navigate and which parts open a dropdown before building its markup. Why: The reference combines an avatar-and-name link with a separate dropdown trigger, rather than making the entire group one button. #navigation #interaction #components
- [28:25](https://www.youtube.com/watch?v=r6mykOig_Bs&t=1705s) Give a subtle dropdown trigger a transparent border at rest, then reveal its border and background on hover. Why: This reproduces the reference’s quiet default appearance while reserving border space before the hover state appears. #interaction #borders #navigation
- [31:04](https://www.youtube.com/watch?v=r6mykOig_Bs&t=1864s) Extract a small reusable component when a second instance needs the same styling. Why: The two header avatars share dimensions, rounding, and border treatment, so he replaces the repeated markup with an avatar component. #components #consistency #react
- [36:50](https://www.youtube.com/watch?v=r6mykOig_Bs&t=2210s) Use nested layout groups when neighboring controls need different spacing rhythms. Why: The feedback button and text links are about 20 pixels apart, while the surrounding menu and avatar gaps are closer to 16 pixels. #spacing #layout #navigation
- [37:52](https://www.youtube.com/watch?v=r6mykOig_Bs&t=2272s) Keep an icon at the size it was drawn for rather than shrinking it solely to match a reference. Why: He accepts a slightly larger icon because its shapes are designed to look right at that size. #icons #visual-design #sizing
- [42:36](https://www.youtube.com/watch?v=r6mykOig_Bs&t=2556s) Put vertical padding on each tab link when its active underline must sit at the bottom of the tab. Why: Padding on the parent would leave the individual link’s border directly beneath its text instead of pushing it down. #navigation #spacing #borders
- [43:38](https://www.youtube.com/watch?v=r6mykOig_Bs&t=2618s) When estimating a gap, try the larger plausible spacing value first and reduce it if it feels excessive. Why: He compares 16 and 20 pixels between tabs, starts at 20, and keeps it after checking the result visually. #spacing #iteration #visual-design
- [46:14](https://www.youtube.com/watch?v=r6mykOig_Bs&t=2774s) Use a negative one-pixel bottom margin to overlap an active tab underline with the header divider. Why: Without the overlap, the header’s bottom border remains visibly underneath the tab border. #navigation #borders #css
- [47:14](https://www.youtube.com/watch?v=r6mykOig_Bs&t=2834s) Start with the mobile layout rather than postponing responsiveness until after the desktop version (*mobile-first*). Why: He catches himself designing only for his large screen and identifies that as a trap that leaves the mobile experience unconsidered. #responsive #layout #workflow
- [49:18](https://www.youtube.com/watch?v=r6mykOig_Bs&t=2958s) Do not choose an H1 merely because a piece of text is visually large. Why: He notes that the account name is not necessarily the page title and that a dashboard heading would be the more appropriate semantic H1. #typography #semantics #accessibility
- [50:49](https://www.youtube.com/watch?v=r6mykOig_Bs&t=3049s) Verify that the intended font is actually configured before fine-tuning size and weight. Why: The heading looks wrong because the page is still using a system font; adding Inter to the Tailwind font family changes the result. #typography #tailwind #debugging
- [54:01](https://www.youtube.com/watch?v=r6mykOig_Bs&t=3241s) Try slightly wider letter spacing on small uppercase metadata labels. Why: He adds tracking-wide to the integration label because increased tracking generally looks better with uppercase text. #typography #labels #visual-hierarchy
- [57:56](https://www.youtube.com/watch?v=r6mykOig_Bs&t=3476s) Use a vertical flex layout with justify-between to align text groups with the top and bottom of an adjacent avatar, but consider a minimum gap. Why: The layout spreads the text across the avatar’s height, yet a smaller avatar could leave the groups too close together; he suggests a 16-pixel minimum. #layout #flexbox #spacing
- [59:36](https://www.youtube.com/watch?v=r6mykOig_Bs&t=3576s) Judge pill-badge padding visually because rounded ends can make small horizontal padding look insufficient. Why: His initial padding is technically applied but looks cramped, so he increases it and adjusts line height to balance the badge. #components #spacing #typography
- [1:01:43](https://www.youtube.com/watch?v=r6mykOig_Bs&t=3703s) Allow a small optical offset when mathematically centered text and badges still look misaligned. Why: He finds both bottom alignment and strict center alignment unsatisfactory, then considers a small top margin to improve the visual result. #alignment #typography #components
- [1:04:20](https://www.youtube.com/watch?v=r6mykOig_Bs&t=3860s) Separate adjacent action priorities with a muted outlined secondary action and a high-contrast filled primary action. Why: In the rebuild, inviting teammates uses gray text on white, while importing a project uses white text on black. #buttons #visual-hierarchy #color
- [1:04:52](https://www.youtube.com/watch?v=r6mykOig_Bs&t=3892s) Order utility classes from outer layout and shape toward inner typography and superficial appearance. Why: He groups layout, background, padding, text dimensions, and decorative properties according to how they affect the element’s box. #tailwind #css #workflow
- [1:09:07](https://www.youtube.com/watch?v=r6mykOig_Bs&t=4147s) Use two equal grid columns to give adjacent action links matching widths without hand-tuning each link’s padding. Why: In his content-sized action group, the wider label determines the required width and the two-column grid makes both actions equally wide. #css-grid #buttons #layout

## Quotes

- [33:13](https://www.youtube.com/watch?v=r6mykOig_Bs&t=1993s) "It's more fun if we just like are using our eyes to kind of figure out how they're doing things."
- [43:38](https://www.youtube.com/watch?v=r6mykOig_Bs&t=2618s) "I like to start big and then subtract if it looks like too much."
- [1:00:08](https://www.youtube.com/watch?v=r6mykOig_Bs&t=3608s) "I don't really care if it looks identical, you know, I just kind of want it to look pretty good."
