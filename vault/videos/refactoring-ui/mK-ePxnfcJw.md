---
guru: refactoring-ui
id: mK-ePxnfcJw
title: "Rebuilding Sick Fits with Tailwind CSS"
date: 20210225
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 1:13:15
url: https://www.youtube.com/watch?v=mK-ePxnfcJw
transcript: youtube-captions
tags: [components, styling, tailwind, design-tokens, color, typography, configuration, workflow, responsive, layout, navigation, spacing, alignment, flexbox, badges, interaction, animation, transforms, timing, containers, css-grid, cards, images, positioning, visual-hierarchy, custom-css, borders, shadows, line-height, pagination, reuse]
---

# Rebuilding Sick Fits with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210225 · 1:13:15 · [watch](https://www.youtube.com/watch?v=mK-ePxnfcJw)

This video rebuilds the Sick Fits course app’s product listing with Tailwind CSS, including its header, navigation, product cards and pagination. It teaches how to translate an existing design into utilities, extend Tailwind for custom values, and adapt layouts for smaller screens rather than proposing a new visual design.

This is a 1:13:15 video. These are selected points only; watch it for the full teaching.

## Lessons

- [10:17](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=617s) Break a visual element into independent properties before implementing it with utilities. Why: The logo becomes a combination of background color, white text, capitalization, font size, weight, padding and skew. #components #styling #tailwind
- [12:50](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=770s) Extend Tailwind’s theme with project-specific tokens instead of replacing its default scales. Why: Adding one branded red generates matching background, text, border and other color utilities while preserving the defaults. #design-tokens #color #tailwind
- [13:52](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=832s) Add an exact font-size token when an existing design falls between Tailwind’s defaults. Why: The reference logo needs 40px, between the available 36px and 48px sizes, so he defines a 2.5rem size. #typography #design-tokens #tailwind
- [16:28](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=988s) Generate a full Tailwind configuration as a reference, but keep the working configuration focused on explicit changes. Why: The full file exposes default breakpoints, spacing, colors and effects without requiring the project to maintain every default. #tailwind #configuration #workflow
- [18:32](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=1112s) Start the header as a centered vertical stack, then switch to a horizontal layout only when enough width is available. Why: The logo and navigation fit comfortably together at the extra-large breakpoint but need separate rows on narrower screens. #responsive #layout #navigation
- [19:35](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=1175s) Reset spacing at the breakpoint where the layout changes direction. Why: The navigation’s top margin separates stacked elements on mobile but makes the desktop row look vertically misaligned. #responsive #spacing #alignment
- [21:38](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=1298s) Make navigation resilient with smaller mobile padding and type, nonshrinking links, and wrapping. Why: Desktop-sized links collapse or overflow on narrow screens; wrapping and centered alignment keep them usable. #navigation #responsive #typography #spacing
- [24:44](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=1484s) For full-height navigation separators, stretch the links and move vertical spacing onto the logo. Why: Padding on the shared wrapper prevents the separators from reaching the header edges, while centered items do not fill its height. #flexbox #navigation #spacing
- [29:25](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=1765s) Build a count badge with equal dimensions, fully rounded corners and flex centering. Why: A square becomes a circle, and centering both axes places the count correctly beside the vertically aligned label. #components #badges #alignment
- [30:31](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=1831s) Use nearby scale values when the visual difference is negligible; reserve custom tokens for details that need exact matching. Why: He accepts a 32px badge instead of the reference’s 30px badge while showing that exact values remain configurable. #design-tokens #spacing #workflow
- [33:38](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=2018s) Trigger a decorative child’s hover effect from the whole clickable parent, not just the decoration. Why: Hovering only the thin underline creates a tiny activation area; a parent group lets the entire navigation link trigger it. #interaction #navigation #tailwind
- [34:38](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=2078s) Animate a navigation underline by scaling it horizontally from zero to full width. Why: The underline can remain positioned beneath the label while its transform controls whether it is visible. #animation #navigation #transforms
- [36:12](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=2172s) Pair a custom overshooting easing curve with enough duration for the motion to read clearly. Why: The copied curve looks jumpy at first; after testing 500ms, he settles on 400ms for the underline animation. #animation #interaction #timing
- [41:25](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=2485s) Constrain and center the main content independently of the full-width header. Why: The reference uses a 1000px content area, so the main element receives a maximum width, automatic side margins and internal padding. #layout #spacing #containers
- [45:30](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=2730s) Give listing images consistent dimensions and use object-cover to crop without distortion. Why: The source images have different heights; forcing width and height alone stretches them, while object-cover preserves their aspect ratios. #images #cards #layout
- [48:02](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=2882s) Anchor an overlapping price badge to a relatively positioned card and offset it slightly beyond the top-right edge. Why: Absolute positioning keeps the badge attached to the card, while a small negative offset and 3-degree rotation match the reference treatment. #cards #positioning #visual-hierarchy
- [53:10](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=3190s) Add a narrowly scoped custom utility when the framework lacks a required visual effect. Why: The product title needs a text shadow unavailable in the demonstrated Tailwind version, so he adds one class in the utilities layer. #tailwind #typography #custom-css
- [56:46](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=3406s) Combine a subtle card border with a shadow when the edge needs clearer separation. Why: A one-pixel gray border makes the card boundary more distinct; the lighter gray he tests is almost invisible. #cards #borders #shadows
- [58:19](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=3499s) Keep card action rows aligned by making each card a flex column and letting its description grow. Why: Descriptions have different lengths; giving the description the remaining space pushes each action row to the bottom. #cards #flexbox #alignment
- [59:24](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=3564s) Apply separators between repeated controls through the parent’s divide utility. Why: A shared horizontal divider rule separates all three action buttons without assigning individual left or right borders. #components #borders #tailwind
- [1:01:56](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=3716s) Use one product column on small screens, cap individual card width, and introduce two columns only when both cards fit. Why: Two columns become cramped too early, but an unrestricted single column makes cards excessively wide before the desktop transition. #responsive #css-grid #cards
- [1:06:08](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=3968s) Use inline-flex for a compact control group that should size to its contents. Why: The pagination wrapper initially stretches across the page with flex; inline-flex keeps its border around just the controls. #pagination #flexbox #layout
- [1:08:45](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=4125s) Simplify pagination on narrow screens by hiding secondary counts while retaining previous and next controls. Why: The full pagination row does not fit comfortably on mobile, but the page and item counts can return at the small breakpoint. #pagination #responsive #visual-hierarchy
- [1:09:47](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=4187s) Match pagination alignment to the surrounding content layout. Why: Centered pagination fits the centered single-card layout; left alignment becomes appropriate when the large breakpoint introduces two columns. #pagination #alignment #responsive
- [1:11:18](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=4278s) Extract repeated pagination into one component and consider keeping placement-specific spacing outside it. Why: The same UI appears above and below the listing, and those placements may need different surrounding margins. #components #reuse #spacing

## Quotes

- [10:17](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=617s) "we're going to try to break down what it looks like in different composable bits"
- [17:29](https://www.youtube.com/watch?v=mK-ePxnfcJw&t=1049s) "explicitly extend only what you want to change in that file"
