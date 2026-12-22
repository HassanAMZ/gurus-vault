---
guru: refactoring-ui
id: MrWPAGDxvxA
title: "Building Workcation with Tailwind CSS (Part 4)"
date: 20190614
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:15:16
url: https://www.youtube.com/watch?v=MrWPAGDxvxA
transcript: youtube-captions
tags: [responsive-design, testing, workflow, flexbox, spacing, overflow, layout, forms, tailwind, implementation, css-grid, design-systems, dashboards, components, borders, accessibility, alignment, color, interaction, reusability, icons, vue, maintainability]
---

# Building Workcation with Tailwind CSS (Part 4)

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20190614 · 1:15:16 · [watch](https://www.youtube.com/watch?v=MrWPAGDxvxA)

Adam builds a responsive application interface in Tailwind, turning a collapsible filter panel into a full-height desktop sidebar with independently scrolling controls. He also demonstrates breakpoint-specific styling, consistent spacing and color choices, and reusable Vue components that keep layout concerns separate from component internals.

This is a 1:15:16 video. These are selected points only; watch it for the full teaching.

## Lessons

- [1:26](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=86s) Preview all target breakpoints together while editing responsive layouts. Why: Synchronized browser panes let him check whether a change fixes one layout without breaking the others. #responsive-design #testing #workflow
- [2:29](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=149s) For the horizontal scroller demonstrated here, use an inline-flex inner container and fixed-width cards to preserve trailing padding. Why: He shows that block-level flex and max-width-based cards lose the padding at the end of this particular scroller. #flexbox #spacing #overflow
- [7:37](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=457s) Put negative horizontal gutter margins on a row wrapper, with matching horizontal padding on its children. Why: Moving the negative margins away from the bordered content fixes unwanted page-level horizontal scrolling. #spacing #layout #overflow
- [9:15](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=555s) Build a wrapping filter row with half-width, half-width, and full-width fields, then switch to quarter, quarter, and half widths at the small breakpoint. Why: The fields stack naturally on narrow screens while sharing one row when more horizontal space becomes available. #forms #responsive-design #flexbox
- [11:49](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=709s) When converting form sections into desktop columns, wrap the sections separately from the submit-button row. Why: Applying flex to the whole form would pull the button into the column layout instead of leaving it beneath the fields. #forms #layout #responsive-design
- [14:27](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=867s) Explicitly reset display, widths, padding, and margins when a later breakpoint changes the layout direction. Why: Earlier responsive utilities still apply at larger sizes; switching back to stacked content requires undoing the previous row layout. #responsive-design #spacing #tailwind
- [17:37](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=1057s) Only restructure checkbox markup to match a design's column order when that reading order actually matters. Why: He accepts a different amenities order because it is not important here, while noting that meaningful ordering would justify different markup. #forms #layout #implementation
- [19:40](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=1180s) Use flexbox for straightforward fractional columns; consider CSS Grid when you need capabilities such as minmax or template areas. Why: He finds simple grids easy with flexbox and identifies more complex sizing and placement as Grid's stronger advantages. #flexbox #css-grid #layout
- [22:48](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=1368s) Choose a nearby spacing-scale value rather than copying an arbitrary mockup dimension exactly. Why: He replaces a 296-pixel sidebar target with 18rem, or 288 pixels, and extends Tailwind's spacing scale with a matching 72 token. #spacing #design-systems #tailwind
- [25:28](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=1528s) For a full-height application shell, use a column flex container, let the content row fill remaining space, and prevent the header from shrinking. Why: The sidebar can then fill the available height without additional content compressing the header. #dashboards #flexbox #layout
- [28:37](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=1717s) When a search field must move between unrelated containers, render breakpoint-specific copies rather than forcing a CSS-only relocation. Why: In this layout the mobile search belongs inside the filters, but the desktop search belongs inside the header. #responsive-design #forms #components
- [29:38](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=1778s) Revisit borders when responsive layouts hide or rearrange neighboring elements. Why: A top border that made sense below the collapsible filter header becomes an unwanted line when that header disappears on desktop. #responsive-design #borders #layout
- [32:28](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=1948s) Keep a sidebar action at the bottom by giving its form full height and using a column flex layout with space between content and action. Why: The alignment only works once the form itself occupies the available sidebar height. #forms #flexbox #dashboards
- [34:05](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=2045s) For independently scrolling sidebar controls, constrain the desktop shell to viewport height, hide parent overflow, and enable vertical auto overflow on the controls region. Why: This makes the filters scroll in short windows while the action button remains visible at the bottom. #dashboards #overflow #responsive-design
- [37:26](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=2246s) Test arrow-key scrolling after introducing nested scroll regions. Why: He discovers that the page no longer responds to up and down keys until the intended scroll region is clicked. #accessibility #testing #overflow
- [39:33](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=2373s) Use the same width token for a desktop logo block and the sidebar beneath it. Why: Matching both to the 72 spacing token aligns their edges and creates a clean junction between the dark logo area and the light header. #alignment #spacing #dashboards
- [41:41](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=2501s) Allow responsive variants for visual styling, not just column widths and spacing. Why: When the header changes from dark to light, its text and avatar border also need different colors. #responsive-design #color #tailwind
- [43:15](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=2595s) Use explicit palette colors when you need a particular gray instead of approximating it with transparent black. Why: His comparison shows that similar perceived lightness can still produce a warmer gray rather than the intended cool, blue-tinted gray. #color #design-systems #borders
- [50:20](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=3020s) Check search-field contrast in the focus state and reserve border space before focus. Why: The initial focused field becomes hard to read; a white focus background and a transparent default border allow a visible focus border without a new border changing the dimensions. #forms #interaction #color
- [53:29](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=3209s) Keep contextual width, shrink behavior, and outer margins on a wrapper rather than inside a reusable card. Why: Those rules describe where the card is placed, not the card's own appearance, so separating them makes the component easier to reuse. #components #layout #reusability
- [55:34](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=3334s) Apply breakpoint rules to a component's visibility container instead of prefixing all its internal styles. Why: The desktop-only search should look the same whenever rendered; repeating the breakpoint on every internal utility adds noise. #components #responsive-design #tailwind
- [1:05:19](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=3919s) Render a five-star rating with one repeated icon and choose its color by comparing the icon index with the rating. Why: A five-item loop produces the same display as separately authored stars while keeping the icon markup and styling in one place. #components #icons #vue
- [1:05:50](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=3950s) Extract repeated UI into components before creating custom CSS classes just to shorten utility lists. Why: Once the card and star markup live in reusable components, their utility classes are already defined in only one place. #components #tailwind #maintainability
- [1:06:52](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=4012s) Use shared component classes selectively for genuinely repeated primitives such as buttons and form controls. Why: He distinguishes these repeated patterns from one-off card details, where additional CSS abstractions provide little benefit. #components #forms #design-systems
- [1:08:24](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=4104s) Keep small helper components local when they only serve one larger component. Why: A local form-label helper centralizes repeated styling without making it a global convention or requiring a separate first-class component file. #components #reusability #vue

## Quotes

- [17:37](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=1057s) "if the order was really important we could rethink the mark-up a little bit"
- [43:15](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=2595s) "we can't really rely on transparency to solve that"
- [55:34](https://www.youtube.com/watch?v=MrWPAGDxvxA&t=3334s) "we only want it to be displayed at a certain size"
