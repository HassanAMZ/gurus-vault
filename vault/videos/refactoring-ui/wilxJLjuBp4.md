---
guru: refactoring-ui
id: wilxJLjuBp4
title: "Componentizing a Dashboard with Tailwind CSS"
date: 20200823
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:18:12
url: https://www.youtube.com/watch?v=wilxJLjuBp4
transcript: youtube-captions
tags: [components, dashboards, layout, spacing, accessibility, semantics, composition, buttons, css, tailwind, validation, forms, html, navigation, responsive, maintainability, status-indicators]
---

# Componentizing a Dashboard with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20200823 · 1:18:12 · [watch](https://www.youtube.com/watch?v=wilxJLjuBp4)

Adam refactors a dashboard into reusable Vue components, showing how to keep Tailwind classes inside components while exposing clearer APIs for layouts, buttons, and status indicators. He compares button-variant strategies, demonstrates separate mobile navigation implementations, and experiments with letting parent layouts control component presentation rather than tying it directly to viewport size.

This is a 1:18:12 video. These are selected points only; watch it for the full teaching.

## Lessons

- [6:36](https://www.youtube.com/watch?v=wilxJLjuBp4&t=396s) Start componentizing a dashboard from the inside out: extract major content sections before extracting the surrounding layout. Why: Removing the header, project list, and activity feed makes the remaining layout structure easier to identify. #components #dashboards #layout
- [11:19](https://www.youtube.com/watch?v=wilxJLjuBp4&t=679s) Decide explicitly whether spacing belongs to the parent layout or inside the component; keep placement-related padding outside reusable content. Why: A component that owns padding required by one particular placement becomes harder to insert elsewhere. #spacing #layout #components
- [13:27](https://www.youtube.com/watch?v=wilxJLjuBp4&t=807s) Consider accepting a heading-level prop instead of hard-coding every component heading as an h2. Why: The same activity feed may need an h3 when placed inside a section that already has an h2. #accessibility #components #semantics
- [23:33](https://www.youtube.com/watch?v=wilxJLjuBp4&t=1413s) Use layout slots to insert components directly when a layout would otherwise only forward their props. Why: Passing the navbar through a header slot lets its caller supply data directly without routing it through the dashboard layout. #components #composition #layout
- [26:37](https://www.youtube.com/watch?v=wilxJLjuBp4&t=1597s) Put a button's elevation shadow and focus shadow on separate elements when both must remain visible. Why: Two box-shadow utilities on the same element overwrite each other; separate elements allow the shadows to stack. #buttons #css #accessibility
- [29:53](https://www.youtube.com/watch?v=wilxJLjuBp4&t=1793s) Do not make conflicting Tailwind utility overrides the normal public API for a component. Why: Adding a padding utility does not reliably replace an existing one, and dynamically removing conflicting classes creates extra complexity. #tailwind #components #css
- [32:05](https://www.youtube.com/watch?v=wilxJLjuBp4&t=1925s) For separate primary and secondary buttons, share the structural styles in a base component and leave color styles to the variants. Why: Otherwise, changing shared padding requires editing both buttons; color-only forwarding works when the base deliberately contains no competing color utilities. #buttons #components #tailwind
- [39:55](https://www.youtube.com/watch?v=wilxJLjuBp4&t=2395s) An alternative button API is a kind prop mapped to complete primary or secondary class sets, with validation for allowed values. Why: The lookup centralizes variant styling, and validation warns when a caller requests an undefined variant such as tertiary. #buttons #components #validation
- [44:03](https://www.youtube.com/watch?v=wilxJLjuBp4&t=2643s) Let a shared button component render as either a button or an anchor, while keeping attributes appropriate to the selected element. Why: An anchor needs href, while button-only attributes should not leak onto links; he notes TypeScript can require href when the anchor variant is selected. #buttons #semantics #components
- [50:41](https://www.youtube.com/watch?v=wilxJLjuBp4&t=3041s) Default reusable buttons to type="button" and make submit behavior an explicit choice. Why: HTML buttons otherwise default to submitting their enclosing form. #buttons #forms #html
- [53:50](https://www.youtube.com/watch?v=wilxJLjuBp4&t=3230s) Use the ARIA Authoring Practices documentation and its linked examples when implementing accessible interactive components. Why: He recommends it because it explains different component patterns and provides examples to inspect. #accessibility #components #navigation
- [56:54](https://www.youtube.com/watch?v=wilxJLjuBp4&t=3414s) Do not force desktop and mobile navigation to share one markup structure merely to specify each link once. Why: Making one structure serve substantially different presentations leads to convoluted code; separate mobile components can be swapped without CSS workarounds. #navigation #responsive #composition
- [1:05:30](https://www.youtube.com/watch?v=wilxJLjuBp4&t=3930s) Treat desktop and mobile menu contents as potentially independent decisions; share link data through props only when that is genuinely useful. Why: A link may belong in one menu but not the other, so superficially repeated markup does not always represent the same responsibility. #navigation #components #maintainability
- [1:08:05](https://www.youtube.com/watch?v=wilxJLjuBp4&t=4085s) Experiment with parent-controlled layout modes: stacked by default, horizontal at small screens, then stacked again at extra-large screens. Why: A desktop three-column layout can give the component less room than a smaller viewport does, so viewport size alone is not enough to choose its presentation. #responsive #layout #dashboards
- [1:09:07](https://www.youtube.com/watch?v=wilxJLjuBp4&t=4147s) Keep reusable components unaware of the specific page layout and neighboring components they will be used with. Why: He demonstrates two instances of the same dashboard header using different layouts simultaneously because their presentation is not hard-wired to the viewport. #components #composition #maintainability
- [1:12:11](https://www.youtube.com/watch?v=wilxJLjuBp4&t=4331s) Expose semantic states such as active and inactive instead of asking callers to assemble status-indicator color classes. Why: Keeping Tailwind styling deeper inside the component library gives higher-level code a smaller, clearer API. #components #status-indicators #tailwind
- [1:13:41](https://www.youtube.com/watch?v=wilxJLjuBp4&t=4421s) Extract repeated visual patterns when they need a shared styling source, but do not automatically extract every item rendered by a loop. Why: Shared icon-and-text or bullet-separated metadata components centralize spacing, whereas a loop already avoids duplicating a one-off item's implementation. #components #spacing #maintainability

## Quotes

- [30:23](https://www.youtube.com/watch?v=wilxJLjuBp4&t=1823s) "it's hard to override a class with another class"
- [1:09:07](https://www.youtube.com/watch?v=wilxJLjuBp4&t=4147s) "it's like how do i make them as sort of like blind to the outside world as possible"
