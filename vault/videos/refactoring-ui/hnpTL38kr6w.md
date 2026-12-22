---
guru: refactoring-ui
id: hnpTL38kr6w
title: "Experimenting for my Laracon 2020 Talk"
date: 20200821
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 29:51
url: https://www.youtube.com/watch?v=hnpTL38kr6w
transcript: youtube-captions
tags: [responsive-design, components, dashboards, layout, component-api, tailwind, css, spacing, flexbox, purgecss, production, build-tooling]
---

# Experimenting for my Laracon 2020 Talk

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20200821 · 29:51 · [watch](https://www.youtube.com/watch?v=hnpTL38kr6w)

This live-coding experiment explores a Vue dashboard header whose parent chooses stacked or horizontal layouts at different Tailwind breakpoints. It separates component layout modes from viewport assumptions, but leaves production use unresolved because dynamically generated responsive classes are difficult for the 2020 PurgeCSS setup to detect.

## Lessons

- [7:30](https://www.youtube.com/watch?v=hnpTL38kr6w&t=450s) Design reusable components around their available space, not an assumption that a wider viewport means a wider component. Why: The example header spans the page on smaller screens but occupies a narrow sidebar on desktop. #responsive-design #components #dashboards
- [12:12](https://www.youtube.com/watch?v=hnpTL38kr6w&t=732s) Count distinct visual arrangements before defining component states: this header needs two modes, not three device-specific layouts. Why: Its mobile and desktop arrangements are effectively identical; only the intermediate arrangement differs. #components #layout #responsive-design
- [13:14](https://www.youtube.com/watch?v=hnpTL38kr6w&t=794s) Expose a layout prop that lets the parent request stacked by default, horizontal at sm, and stacked again at xl. Why: The parent understands the surrounding page layout, so the header need not hard-code assumptions about its placement. #component-api #responsive-design #tailwind
- [21:39](https://www.youtube.com/watch?v=hnpTL38kr6w&t=1299s) Build a shared class helper that selects a layout's utilities and adds the requested breakpoint prefix to each class. Why: The working prototype translates the parent's layout map into responsive classes without embedding breakpoint decisions in each component section. #tailwind #components #css
- [22:40](https://www.youtube.com/watch?v=hnpTL38kr6w&t=1360s) When switching flex layouts, explicitly reset the previous axis's spacing as well as changing direction. Why: The stacked mode needs horizontal spacing cleared, while the horizontal mode needs vertical spacing cleared to undo earlier utilities. #spacing #flexbox #responsive-design
- [24:14](https://www.youtube.com/watch?v=hnpTL38kr6w&t=1454s) Check CSS extraction compatibility before treating dynamically assembled Tailwind classes as production-ready. Why: The prototype renders correctly, but PurgeCSS cannot recognize the complete responsive class names assembled programmatically. #tailwind #purgecss #production
- [26:56](https://www.youtube.com/watch?v=hnpTL38kr6w&t=1616s) A possible workaround is a custom PurgeCSS extractor that reads layout utility strings and generates every breakpoint-prefixed variant. Why: Those complete class names must reach the extractor; he warns that this workaround would be tightly coupled and does not finish implementing it. #purgecss #tailwind #build-tooling

## Quotes

- [7:30](https://www.youtube.com/watch?v=hnpTL38kr6w&t=450s) "i don't want my components to be responsive relative to the viewport size"
- [29:29](https://www.youtube.com/watch?v=hnpTL38kr6w&t=1769s) "i'm not sure that it's going to be practical but it is interesting"
