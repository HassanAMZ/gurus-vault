---
guru: refactoring-ui
id: xIuXxB7qG2Y
title: "Rebuilding the Vercel Dashboard with Tailwind CSS (Part 2)"
date: 20200521
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:19:38
url: https://www.youtube.com/watch?v=xIuXxB7qG2Y
transcript: youtube-captions
tags: [layout, css-grid, dashboards, accessibility, typography, semantics, components, shadows, visual-hierarchy, spacing, tailwind, alignment, workflow, architecture, react, borders, icons, animation, interaction, color]
---

# Rebuilding the Vercel Dashboard with Tailwind CSS (Part 2)

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20200521 · 1:19:38 · [watch](https://www.youtube.com/watch?v=xIuXxB7qG2Y)

Adam rebuilds Vercel’s project cards, activity feed, and account-switching dropdown with Tailwind CSS and React. Along the way, he explains dashboard heading hierarchy, spacing, optical alignment, reusable component APIs, subtle animation, and accessibility improvements; responsive behavior is left for a later stream.

This is a 1:19:38 video. These are selected points only; watch it for the full teaching.

## Lessons

- [3:30](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=210s) Translate an uneven two-column dashboard into a 12-column grid, using seven columns for projects and five for activity. Why: Measuring the roughly 1,000-pixel content area gives widths near 580 and 418 pixels, which approximate a 7:5 split. #layout #css-grid #dashboards
- [6:03](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=363s) Preserve the document outline with a visually hidden section heading, then nest individual project titles beneath it. Why: The project list still needs a meaningful heading hierarchy even when its section title is absent from the visual design. #accessibility #typography #dashboards
- [8:07](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=487s) Give visually implicit data explicit labels for screen readers, such as hidden terms in a definition list. Why: A sighted user can infer deployment information from its arrangement, but the same values read aloud may lack context. #accessibility #semantics #dashboards
- [12:15](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=735s) Represent abbreviated relative dates with a time element containing the underlying calendar date. Why: A compact age such as 204 days does not itself expose the precise date; inspecting the original reveals that missing semantic information. #semantics #components #dashboards
- [20:23](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=1223s) When one shadow cannot provide both depth and edge definition, experiment with two stacked elements sharing the same corner radius. Why: Layering shadows can add a subtle defining edge without relying entirely on a larger, heavier shadow preset. #shadows #components #visual-hierarchy
- [21:26](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=1286s) Estimate spacing with text line-height in mind, then map it to a standard spacing token. Why: The apparent gap between the button and deployment badge becomes roughly 24 pixels once line-height is accounted for. #spacing #typography #tailwind
- [24:42](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=1482s) Check alignment by eye after centering items mathematically; a status dot may need a one-pixel downward adjustment. Why: Centering against a text line box can leave the circle looking too high relative to the visible letters. #alignment #typography #components
- [25:44](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=1544s) For a compact badge, tune line-height before adding vertical padding. Why: Even a small padding increment makes the badge too tall, so he tests line-height and then a one-pixel padding adjustment. #spacing #typography #components
- [28:30](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=1710s) Build and style one representative card before extracting it into a component and repeating it. Why: A single hardcoded instance makes the initial styling straightforward; repeated instances then reveal whether list spacing works. #components #workflow #dashboards
- [33:42](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=2022s) Apply sibling-spacing utilities to the intended content group rather than a wrapper containing a screen-reader-only heading. Why: The hidden heading participates in the sibling structure and causes the spacing utility to interfere with the intended negative margin. #spacing #accessibility #tailwind
- [34:44](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=2084s) Size dashboard headings by their visual role, not their HTML heading level; a section label can match body-text size. Why: The activity heading identifies the information below it rather than competing with that information for attention. #visual-hierarchy #typography #dashboards
- [35:48](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=2148s) Keep a reusable feed-item component inside the list item rather than making the component itself depend on list markup. Why: Separating the content component from its list container allows the same component to appear elsewhere. #components #semantics #architecture
- [41:46](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=2506s) Give every feed row identical vertical padding and compensate at the surrounding layout instead of special-casing the first row. Why: Uniform py-3 padding makes rows easy to render in a loop while a surrounding spacing adjustment preserves the original alignment. #spacing #components #dashboards
- [42:48](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=2568s) Use small, file-local components to reduce the friction of extracting repeated UI. Why: A private function feels easy to revise and does not require the naming and organizational decisions of a separate exported file. #components #react #workflow
- [44:56](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=2696s) Add an explicit bottom border when a divided list also needs a closing rule. Why: Sibling divider utilities draw lines between rows but do not draw a border after the final row. #borders #tailwind #components
- [50:38](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=3038s) Move components into separate files when they become shared across pages or sufficiently complex, not merely because they were extracted. Why: Private extractions can remain easier to navigate together, while reuse and complexity create stronger reasons for separation. #components #architecture #workflow
- [57:59](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=3479s) Choose icons designed for their rendered size rather than forcing a larger outline icon into a small control. Why: The outline cog's baked-in stroke resists the attempted adjustment, while the solid version is designed for smaller sizes. #icons #components #visual-hierarchy
- [1:00:08](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=3608s) Expose named component sizes with an internal class lookup and a default instead of asking callers to override height and width classes. Why: Arbitrary class overrides make default dimensions difficult to resolve without inspecting and stripping conflicting classes. #components #tailwind #architecture
- [1:10:51](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=4251s) Keep dropdown dismissal subtle: test a short upward movement with fading, then shorten the exit duration from 150 to 100 milliseconds. Why: The slower version makes the effect easier to inspect, but the reference interaction exits faster. #animation #interaction #components
- [1:13:23](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=4403s) Reflect an open dropdown in its trigger styling with darker text and a visible border. Why: The reference uses different button colors while the menu is open, giving the trigger a persistent state indication. #interaction #color #components
- [1:16:02](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=4562s) If replacing the default focus outline, provide an obvious alternative using text, border, and background changes. Why: Combining the trigger's active and hover treatments makes keyboard focus visible while tabbing through the interface. #accessibility #interaction #color

## Quotes

- [34:44](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=2084s) "So you don't always have to make everything huge."
- [1:00:39](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=3639s) "works out a lot better if you just expose a a more domain specific API."
- [1:14:29](https://www.youtube.com/watch?v=xIuXxB7qG2Y&t=4469s) "You can't even open this with the keyboard."
