---
guru: refactoring-ui
id: 6xgMkGMIudE
title: "Building an Inbox UI with Tailwind CSS"
date: 20191105
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 2:09:14
url: https://www.youtube.com/watch?v=6xgMkGMIudE
transcript: youtube-captions
tags: [layout, components, dashboards, images, performance, avatars, spacing, tailwind, design-systems, typography, navigation, interaction, svg, icons, css, forms, flexbox, accessibility, color, badges, alignment, workflow, visual-hierarchy, scrolling, borders, lists, overflow, testing, shadows, debugging]
---

# Building an Inbox UI with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20191105 · 2:09:14 · [watch](https://www.youtube.com/watch?v=6xgMkGMIudE)

Adam builds a desktop inbox interface from Steve’s design using Tailwind CSS, showing how to translate a mockup into layout regions, navigation, message lists, toolbars, and conversation cards. The most useful teaching covers spacing decisions, SVG styling, independent scrolling panels, focus states, long-text handling, and debugging shadows; responsive layouts are not covered.

This is a 2:09:14 video. These are selected points only; watch it for the full teaching.

## Lessons

- [8:00](https://www.youtube.com/watch?v=6xgMkGMIudE&t=480s) Divide an application screen into persistent navigation and replaceable content regions before styling individual elements. Why: He separates the header, sidebar, and main area because switching sidebar destinations could replace the entire main section. #layout #components #dashboards
- [12:38](https://www.youtube.com/watch?v=6xgMkGMIudE&t=758s) Request avatar images near their rendered size multiplied by the display pixel density, rather than downloading full-resolution originals. Why: For a 36-pixel avatar, he considers 72- and 144-pixel sources to support sharper displays without wasting bandwidth. #images #performance #avatars
- [13:08](https://www.youtube.com/watch?v=6xgMkGMIudE&t=788s) Use face-aware image cropping and adjust the crop padding for each portrait. Why: He demonstrates Unsplash face-area cropping so a small avatar shows the person's face rather than an arbitrary slice of the original image. #images #avatars #components
- [16:29](https://www.youtube.com/watch?v=6xgMkGMIudE&t=989s) Translate measured mockup distances into nearby spacing-scale values instead of reproducing every pixel literally. Why: He maps 16 pixels to a four-unit utility and treats a measured 13-pixel gap as approximately 12 pixels. #spacing #tailwind #design-systems
- [21:23](https://www.youtube.com/watch?v=6xgMkGMIudE&t=1283s) Avoid changing line height solely to force a navigation item to match an exact mockup height. Why: He compares padding and line-height combinations, but explicitly treats line-height manipulation for sizing as a hack to avoid. #typography #spacing #navigation
- [22:55](https://www.youtube.com/watch?v=6xgMkGMIudE&t=1375s) Give inactive navigation items the same corner radius as the selected item when their hover backgrounds should share its shape. Why: He applies the radius to every link, anticipating that hover states will need the same rounded treatment. #navigation #interaction #components
- [29:33](https://www.youtube.com/watch?v=6xgMkGMIudE&t=1773s) Remove hard-coded SVG dimensions and colors from design-tool exports, then control them with CSS utilities. Why: Exported attributes interfere with styling icons consistently through Tailwind, so he strips them before applying size and color classes. #svg #icons #tailwind
- [29:03](https://www.youtube.com/watch?v=6xgMkGMIudE&t=1743s) Put icon-button colors and hover colors on the button, and let the SVG inherit the current color. Why: He moves the color classes off the individual SVGs so the parent button controls their normal and hover appearance. #icons #interaction #css
- [32:36](https://www.youtube.com/watch?v=6xgMkGMIudE&t=1956s) Position a search icon inside a relative input wrapper, then reserve matching left padding in the input. Why: The absolutely positioned icon can be centered independently while the input text remains clear of it. #forms #layout #spacing
- [41:47](https://www.youtube.com/watch?v=6xgMkGMIudE&t=2507s) Use an automatic left margin to push a trailing control to the edge, while retaining explicit minimum gaps around the label. Why: He replaces a large fixed chevron margin with flexible space so the account selector still makes sense at narrower widths. #flexbox #spacing #components
- [43:23](https://www.youtube.com/watch?v=6xgMkGMIudE&t=2603s) Make input focus clearly visible by changing the background, entered-text color, and placeholder color together. Why: He turns the dark search field white on focus and adjusts its text colors, only removing the default glow after adding this alternative focus treatment. #forms #accessibility #color
- [44:27](https://www.youtube.com/watch?v=6xgMkGMIudE&t=2667s) For a full-height application shell, use a viewport-height flex column with a non-shrinking header and a growing content area. Why: This lets the body occupy the remaining screen height without compressing the header and prepares the columns for independent scrolling. #layout #flexbox #dashboards
- [53:47](https://www.youtube.com/watch?v=6xgMkGMIudE&t=3227s) Use a fixed, centered width for small count badges when their width should remain stable as the count changes. Why: He questions whether the badge should resize with its text, then replaces horizontal padding with a fixed width and centered text. #badges #components #spacing
- [54:52](https://www.youtube.com/watch?v=6xgMkGMIudE&t=3292s) Extend a selected navigation background beyond the text alignment using negative outer margins and matching inner padding. Why: He widens the highlighted row without moving its contents away from the sidebar's established alignment. #navigation #spacing #alignment
- [1:04:12](https://www.youtube.com/watch?v=6xgMkGMIudE&t=3852s) Consider normalizing exported icons to filled shapes when maintaining mixed stroke and fill styling creates unnecessary complexity. Why: He explains that all the icons can be represented with fills, whereas not every shape can be represented with strokes, making one styling convention simpler. #svg #icons #design-systems
- [1:04:42](https://www.youtube.com/watch?v=6xgMkGMIudE&t=3882s) Compare the implementation directly beside the mockup to judge whitespace, not just individual CSS values. Why: Placing the two views near each other reveals that his sidebar needs more vertical space even though its individual elements already look plausible. #spacing #workflow #visual-hierarchy
- [1:18:22](https://www.youtube.com/watch?v=6xgMkGMIudE&t=4702s) Keep a message-list toolbar outside the scrolling list and give the toolbar its own bottom border. Why: He wants the divider beneath the sort controls to remain visible when the messages scroll independently. #layout #scrolling #borders
- [1:23:29](https://www.youtube.com/watch?v=6xgMkGMIudE&t=5009s) Create hierarchy within dense list rows through weight and color before introducing more font sizes. Why: The sender, subject, timestamp, and preview use the same small text size, with semibold dark text emphasizing the sender and muted gray reducing secondary information. #typography #visual-hierarchy #lists
- [1:28:52](https://www.youtube.com/watch?v=6xgMkGMIudE&t=5332s) For a panel with a fixed toolbar and a scrolling body, make the panel a flex column, prevent toolbar shrinkage, and let the body grow with vertical overflow enabled. Why: Adding overflow alone does not work in his nested layout; allocating the remaining height to the list produces the intended independent scrolling. #flexbox #scrolling #layout
- [1:46:06](https://www.youtube.com/watch?v=6xgMkGMIudE&t=6366s) Test headings with deliberately long text and decide explicitly whether they should wrap or truncate. Why: He lengthens the conversation title to expose a layout failure that the short sample title hides, then chooses truncation. #typography #overflow #testing
- [1:47:16](https://www.youtube.com/watch?v=6xgMkGMIudE&t=6436s) When long text expands a nested flex layout, constrain the growing panel's width and protect neighboring fixed content from shrinking. Why: He resolves the overflowing title using a zero-width starting point for the flexible panel alongside non-shrinking adjacent content. #flexbox #overflow #layout
- [1:54:42](https://www.youtube.com/watch?v=6xgMkGMIudE&t=6882s) Check for transparent panel backgrounds before trying increasingly large z-index values to hide an unwanted shadow. Why: His stacking changes do not solve the visible shadow, but adding an explicit background to the neighboring panel does. #shadows #debugging #css
- [2:04:10](https://www.youtube.com/watch?v=6xgMkGMIudE&t=7450s) Style database-supplied rich content through a dedicated wrapper class rather than relying on utilities attached to every paragraph. Why: He notes that a real inbox receives message HTML from the database, so the hand-styled sample paragraphs are not a realistic production implementation. #typography #components #css

## Quotes

- [1:04:12](https://www.youtube.com/watch?v=6xgMkGMIudE&t=3852s) "you can't make everything with only strokes but you can make everything with only fills"
- [1:46:06](https://www.youtube.com/watch?v=6xgMkGMIudE&t=6366s) "one thing I always like to check is what happens if like this is really long"
