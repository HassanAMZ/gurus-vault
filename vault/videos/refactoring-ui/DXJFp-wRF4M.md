---
guru: refactoring-ui
id: DXJFp-wRF4M
title: "Building a Kanban Board with Tailwind CSS (Part 2)"
date: 20191112
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:03:06
url: https://www.youtube.com/watch?v=DXJFp-wRF4M
transcript: youtube-captions
tags: [dashboards, layout, scrolling, flexbox, tailwind, spacing, components, maintainability, responsive, workflow, icons, color, navigation, css, animation, testing, performance, customization, architecture, interactivity, typography, alignment, forms]
---

# Building a Kanban Board with Tailwind CSS (Part 2)

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20191112 · 1:03:06 · [watch](https://www.youtube.com/watch?v=DXJFp-wRF4M)

This stream improves a Tailwind CSS Kanban board with independently scrolling columns, responsive header controls, and an animated mobile sidebar. It demonstrates practical fixes for flexbox sizing, clipped shadows, and icon alignment, while explaining when separate responsive markup and framework-independent templates are easier to maintain.

This is a 1:03:06 video. These are selected points only; watch it for the full teaching.

## Lessons

- [2:09](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=129s) Make each Kanban column's card list scroll independently while keeping its heading visible. Why: Scrolling the entire board vertically moves unrelated columns and hides headings when only one list needs more room. #dashboards #layout #scrolling
- [10:27](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=627s) For a height-constrained column, use flex-col, flex-shrink-0 on the heading, and flex-1 min-h-0 on the scrolling region. Why: The heading must retain its height, while min-h-0 lets the list shrink below its content height so overflow scrolling can work. #flexbox #scrolling #tailwind
- [10:59](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=659s) Put padding inside the scrollable region to keep card shadows from being clipped at its edges. Why: Overflow clipping cuts off shadows; moving spacing into the scrolling content creates room for them to render. #spacing #scrolling #components
- [8:06](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=486s) In a production app, extract repeated cards and columns into components instead of maintaining copied markup. Why: Repeated HTML forces the same structural fix to be applied in many places; components centralize those changes. #components #maintainability #dashboards
- [17:20](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=1040s) Normally build Tailwind layouts from mobile upward, but adapt an existing desktop implementation backward when that is the starting point. Why: He prefers mobile-first development but avoids rebuilding the desktop board already completed in the previous stream. #responsive #workflow #tailwind
- [27:24](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=1644s) Use currentColor for SVG fills or strokes so icon color can be controlled from the surrounding button. Why: Inheriting the text color makes hover-state styling possible without separately changing the SVG's internal colors. #icons #color #components
- [39:14](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=2354s) For a sidebar shared across desktop and mobile, hide it with translation and override that translation at the desktop breakpoint. Why: Conditional removal or display:none tied only to mobile state can also hide the sidebar on desktop, where it should remain visible. #responsive #navigation #css
- [40:55](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=2455s) Check a jumpy animation in another browser before assuming the animation code is wrong. Why: The sidebar animation runs smoothly in Safari, suggesting the Chrome stutter may come from the streaming workload rather than the implementation. #animation #testing #performance
- [42:27](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=2547s) Below 640px, move secondary header content onto another row and replace compact view controls with a wider labeled toggle. Why: The mobile design rearranges avatars and controls instead of squeezing the desktop header into the available width. #responsive #layout #dashboards
- [43:57](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=2637s) Use separate mobile and desktop markup when a control's structure changes substantially, then toggle visibility at a breakpoint. Why: Forcing radically different arrangements through one element would require hard-to-read positioning and styling rules. #responsive #maintainability #components
- [50:29](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=3029s) For adaptable UI templates, let developers own the markup rather than forcing every use case through a fixed component prop API. Why: A card's date might become a URL or other metadata, and a rigid API can become awkward or too limiting to customize. #components #customization #architecture
- [51:31](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=3091s) Separate reusable interaction logic from visual templates when supporting multiple application frameworks. Why: UI-decoupled behavior can be wired into editable templates without imposing an opinionated component structure. #components #architecture #interactivity
- [53:34](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=3214s) Build a two-option mobile view switcher with equal half-width buttons and centered icon-label groups. Why: Two 50% widths provide a straightforward implementation of the evenly divided mobile design. #components #responsive #layout
- [55:47](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=3347s) If an icon and label still look misaligned with items-center, check the label's line height and try leading-none. Why: The apparent icon-centering problem in the view switcher turns out to come from the text's line height. #typography #icons #alignment
- [59:01](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=3541s) Let the search area shrink, keep adjacent controls from shrinking, and set min-w-0 on the relevant flex child. Why: The browser otherwise resists shrinking the search area enough to fit the header on narrow screens. #flexbox #responsive #forms
- [1:00:05](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=3605s) Show a fixed, full-screen backdrop behind an open mobile sidebar, and hide that backdrop on desktop. Why: Without an overlay, users can still click background controls while the sidebar is open; the demo uses black at 50% opacity. #navigation #interactivity #responsive

## Quotes

- [50:29](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=3029s) "I think it makes way more sense for people to just own the HTML"
- [52:02](https://www.youtube.com/watch?v=DXJFp-wRF4M&t=3122s) "I'm betting on just giving people snippets that they can own and edit and do whatever they want with"
