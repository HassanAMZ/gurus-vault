---
guru: refactoring-ui
id: oG6XPy1t1KA
title: "Adding Tailwind CSS to an Existing Project"
date: 20211004
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 17:47
url: https://www.youtube.com/watch?v=oG6XPy1t1KA
transcript: youtube-captions
tags: [tailwind, css, tooling, typography, integration, layout, spacing, components, color, consistency, specificity, responsive, css-grid, images, performance, maintenance]
---

# Adding Tailwind CSS to an Existing Project

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20211004 · 17:47 · [watch](https://www.youtube.com/watch?v=oG6XPy1t1KA)

This video shows how to add Tailwind CSS to an existing website without changing its current appearance, using a responsive team section as the example. It covers isolating utility classes from legacy CSS, matching existing colors and breakpoints, keeping generated CSS small, and documenting development commands using the Tailwind configuration and CLI workflow demonstrated in 2021.

## Lessons

- [2:03](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=123s) In the demonstrated Tailwind setup, enable just-in-time mode, scan the project's HTML files, and generate a separate stylesheet with the CLI's watch option. Why: This supports incremental adoption without introducing a larger build setup and recompiles CSS as the markup changes. #tailwind #css #tooling
- [3:38](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=218s) Set corePlugins.preflight to false when adding Tailwind to a site whose existing reset and default styles must remain intact. Why: Loading Tailwind's reset changed existing headings and typography before any new section was styled. #tailwind #css #typography
- [4:09](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=249s) Give Tailwind utilities a prefix such as tw- to avoid collisions with existing class names. Why: An existing container class triggered Tailwind's container styles; adding a prefix removed that unintended output. #tailwind #css #integration
- [4:40](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=280s) Reuse an existing section's heading, introduction, and wrapper markup before adding new component styles. Why: The borrowed structure supplies established spacing and width constraints without requiring a full understanding of the old stylesheet. #layout #spacing #components
- [5:42](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=342s) Add an existing brand color to the Tailwind theme as a named token instead of repeating a hard-coded value. Why: The example's #ff6b00 highlight already appears in the logo and hover states, so reusing it helps the new section fit the site. #color #tailwind #consistency
- [6:44](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=404s) Use important: true when the integration explicitly requires Tailwind utilities to override more-specific legacy selectors. Why: A nested selector overrode the new text-color utility; marking generated utilities important made the intended color take effect. #css #specificity #tailwind
- [7:45](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=465s) When Preflight is disabled, explicitly remove unwanted list padding and markers from new list-based components. Why: Without Tailwind's reset, existing list defaults remain and affect the coach cards. #css #spacing #components
- [8:49](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=529s) Preserve the site's existing typography while adjusting a new card's internal padding and paragraph margins. Why: Keeping font treatment consistent helps the component blend in, while local spacing utilities correct unwanted gaps. #typography #spacing #components
- [9:20](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=560s) Constrain and center a stacked card layout before expanding it for wider screens. Why: Without a maximum width, the image and card became excessively wide on desktop. #layout #responsive #spacing
- [9:51](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=591s) Use a single-column card on narrow screens, then switch to a ten-column grid with three columns for the image and seven for the text. Why: The wider layout uses available horizontal space while preserving a readable stacked arrangement on smaller screens. #css-grid #responsive #components
- [10:52](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=652s) When wrapping a grid image, move its column-span utility onto the wrapper because grid placement applies to direct children. Why: Adding a wrapper temporarily broke the layout until the three-column span was transferred to that wrapper. #css-grid #images #layout
- [11:23](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=683s) At the wider breakpoint, use a relative image wrapper and an absolutely positioned, full-height image with object-cover. Why: This makes the image fill the text-defined card height without distortion while retaining its natural aspect ratio below the breakpoint. #images #responsive #css
- [12:56](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=776s) Apply a parent-level vertical spacing utility to separate repeated cards consistently. Why: Duplicating the coach card left adjacent cards touching; space-y-8 added the missing separation. #spacing #components #tailwind
- [14:32](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=872s) Replace Tailwind's default screens with the site's existing breakpoints, adding one pixel when converting max-width thresholds to min-width thresholds. Why: Mapping the existing 736-pixel threshold to 737 pixels makes the new section change layout at the same boundary as the rest of the site. #responsive #tailwind #consistency
- [15:33](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=933s) Use a separate minified production build rather than shipping the watch-mode CSS output. Why: The example's generated CSS fell from 1.87 KB to 1.53 KB after minification. #performance #css #tooling
- [16:03](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=963s) Record the Tailwind CLI commands in package.json as development and production build scripts. Why: A generated stylesheet alone does not explain how to edit or recreate it; named scripts give future maintainers a repeatable workflow. #tooling #maintenance #tailwind

## Quotes

- [3:07](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=187s) "we don't want to change anything to the existing website"
- [15:03](https://www.youtube.com/watch?v=oG6XPy1t1KA&t=903s) "we've only generated the css that we're actually using"
