---
guru: refactoring-ui
id: _H38A6E8Nsg
title: "Building a Kanban Board with Tailwind CSS"
date: 20191111
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:31:20
url: https://www.youtube.com/watch?v=_H38A6E8Nsg
transcript: youtube-captions
tags: [dashboards, layout, flexbox, scrolling, overflow, spacing, design-systems, implementation, navigation, alignment, components, forms, positioning, typography, avatars, visual-hierarchy, color, states, buttons, icons, debugging, reusability, semantics, cards, svg, badges, sizing, kanban]
---

# Building a Kanban Board with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20191111 · 1:31:20 · [watch](https://www.youtube.com/watch?v=_H38A6E8Nsg)

Adam builds a desktop Kanban dashboard in Tailwind CSS, covering a sidebar, search header, overlapping avatars, view controls, cards, badges, and scrolling content. He shows how to translate a design into reusable spacing and typography choices, then debug alignment and overflow in browser developer tools. The result is a visual prototype rather than a finished responsive or drag-and-drop application.

This is a 1:31:20 video. These are selected points only; watch it for the full teaching.

## Lessons

- [2:29](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=149s) Start an independently scrolling dashboard with a viewport-height flex layout, separating the sidebar from the main content (*Tailwind CSS*). Why: The board needs to scroll without moving every other part of the interface. #dashboards #layout #flexbox #scrolling
- [5:40](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=340s) Give the flexible main pane min-width: 0 alongside flex: 1 (*Tailwind CSS*). Why: He uses this combination to prevent unexpected width behavior when content sits beside a fixed-width sidebar. #layout #flexbox #overflow
- [7:45](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=465s) Round awkward design measurements to nearby spacing tokens instead of reproducing every pixel (*Tailwind CSS*). Why: He replaces a measured 34-pixel horizontal inset with the existing 32-pixel spacing value. #spacing #design-systems #implementation
- [14:07](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=847s) Put navigation-group spacing on a wrapper, and offset link padding with an equal negative horizontal margin (*Tailwind CSS*). Why: This keeps the individual links uniform while letting their text align with the surrounding sidebar content. #navigation #spacing #alignment
- [15:09](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=909s) Accept a 37-pixel navigation row when the design is 36 pixels rather than forcing an explicit height. Why: Matching the remaining pixel would require a fixed height, which he prefers to avoid. #components #spacing #implementation
- [25:52](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=1552s) Choose spacing values that divide cleanly when adjacent sections need matching half-gaps (*Tailwind CSS*). Why: He chooses a 24-pixel inset because its 12-pixel half is available in the spacing scale he is using. #spacing #layout #design-systems
- [26:55](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=1615s) Build a search field with a relatively positioned wrapper, an absolutely positioned icon, and extra left input padding (*Tailwind CSS*). Why: The wrapper anchors the icon independently of the text while allowing it to stay vertically centered. #forms #components #positioning
- [29:42](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=1782s) Set an input's font size before fine-tuning its padding and line height (*Tailwind CSS*). Why: Changing to the intended smaller text size changes the control's total height and brings it close to the 40-pixel target. #forms #typography #spacing
- [46:03](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=2763s) Create overlapping avatars with 24-pixel images, 2-pixel white borders, and negative left margins (*Tailwind CSS*). Why: The borders separate neighboring faces, while the negative margins produce the overlapping stack. #avatars #components #spacing
- [49:55](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=2995s) Distinguish a selected view button with a white background and shadow inside a muted segmented-control container (*Tailwind CSS*). Why: The inactive button can remain transparent while the selected option reads as a raised surface. #components #visual-hierarchy #color #states
- [55:51](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=3351s) Use flex stretching to match neighboring toolbar controls' heights instead of tuning each height separately (*Tailwind CSS*). Why: The new-item button mainly needs to match the adjacent view switcher, not an isolated measurement. #flexbox #components #alignment
- [56:23](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=3383s) Try less padding on the icon side of an icon-and-text button to improve its visual balance. Why: The icon's own internal whitespace can make equal left and right padding look uneven. #buttons #icons #spacing #alignment
- [57:56](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=3476s) Apply contrasting temporary backgrounds to icon and text boxes when diagnosing apparent misalignment. Why: The colored boxes reveal whether the elements are actually centered or only look offset because of their contents. #debugging #alignment #icons #typography
- [59:02](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=3542s) Keep reusable UI markup framework-agnostic, and demonstrate state changes without imposing a full interaction library. Why: Highly specific component APIs and bundled drag-and-drop code can be difficult to customize or integrate into another stack. #components #reusability #implementation
- [1:04:45](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=3885s) Choose heading size and weight for the component rather than deriving appearance directly from the heading level (*Tailwind CSS*). Why: Two headings at the same semantic level can need very different visual treatments in the same dashboard. #typography #visual-hierarchy #semantics
- [1:10:38](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=4238s) Use a tighter line height for short, wrapping card titles when the default leading feels too loose (*Tailwind CSS*). Why: Applying snug leading brings the two-line issue title closer to the compact reference design. #typography #cards #spacing
- [1:13:47](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=4427s) Draw a 6-pixel status dot inside an 8-pixel SVG box when the spacing scale lacks a 6-pixel size (*Tailwind CSS*). Why: An 8-by-8 viewBox with a centered circle of radius 3 preserves the desired visible size without a custom sizing utility. #svg #badges #icons #sizing
- [1:21:27](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=4887s) Disable flex shrinking on fixed-width Kanban columns so extra columns overflow instead of becoming narrower (*Tailwind CSS*). Why: The board's columns need to retain their intended width as more columns are added. #kanban #flexbox #layout #overflow
- [1:23:11](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=4991s) Debug nested scrolling in developer tools by testing overflow on individual containers before updating the source. Why: He finds the correct scroll boundaries through trial and error and temporarily removes the sidebar to isolate its effect. #debugging #scrolling #overflow #dashboards
- [1:28:10](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=5290s) For this dashboard, combine a flex-column main pane, a nonshrinking header, a flexing scroll area, and a separately scrollable sidebar (*Tailwind CSS*). Why: These changes constrain the content area while allowing the board and sidebar to scroll independently. #dashboards #flexbox #scrolling #layout
- [1:29:16](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=5356s) If the last horizontally scrolling item loses its trailing padding, try making the inner row inline-flex (*Tailwind CSS*). Why: In this layout, switching the row to an inline-level flex container restores the missing space after the final column. #overflow #spacing #flexbox #debugging

## Quotes

- [59:02](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=3542s) "we want to provide something that is as like framework agnostic as possible right"
- [1:04:45](https://www.youtube.com/watch?v=_H38A6E8Nsg&t=3885s) "literally every time you make a heading you have to choose what size what weight whatever you want it"
