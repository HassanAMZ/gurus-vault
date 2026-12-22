---
guru: refactoring-ui
id: 18I7bYe-e3o
title: "Tailwind Talk: \"My Second Hour with Tailwind CSS\" with Petr Tichy"
date: 20201016
kind: video
format: interview
value: high
channel: @TailwindLabs
duration: 1:00:19
url: https://www.youtube.com/watch?v=18I7bYe-e3o
transcript: youtube-captions
tags: [tailwind, prototyping, onboarding, layout, css-grid, components, responsive, backgrounds, flexbox, alignment, css, learning, spacing, design-tokens, consistency, configuration, shadows, visual-design, borders, workflow, reuse, color, migration, specificity]
---

# Tailwind Talk: "My Second Hour with Tailwind CSS" with Petr Tichy

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20201016 · 1:00:19 · [watch](https://www.youtube.com/watch?v=18I7bYe-e3o)

A guided beginner session shows how to build responsive cards in Tailwind Play, using utility classes for layout, spacing, typography, borders, and shadows. It explains how shared design values generate utilities, how to customize or replace defaults, and how to introduce Tailwind into an existing codebase. The tooling and configuration examples reflect Tailwind as it worked in 2020.

This is a 1:00:19 video. These are selected points only; watch it for the full teaching.

## Lessons

- [5:10](https://www.youtube.com/watch?v=18I7bYe-e3o&t=310s) Use Tailwind Play to test layouts and configuration before setting up a local build pipeline. Why: The browser playground provides HTML, CSS, and configuration editing without the npm and PostCSS setup that blocked the guest's first attempt. #tailwind #prototyping #onboarding
- [8:12](https://www.youtube.com/watch?v=18I7bYe-e3o&t=492s) Build a three-column card layout by applying grid and grid-cols-3 to the parent container. Why: The utilities map to CSS Grid declarations, so the parent controls the column structure without separate component CSS. #layout #css-grid #components
- [10:14](https://www.youtube.com/watch?v=18I7bYe-e3o&t=614s) Start with a single-column mobile layout, then add md:grid-cols-3 and a larger-breakpoint override for four columns (*Mobile-first responsive design*). Why: Unprefixed utilities apply at every width, while breakpoint-prefixed utilities take effect at that width and above. #responsive #layout #css-grid
- [13:51](https://www.youtube.com/watch?v=18I7bYe-e3o&t=831s) Separate the page background wrapper from the card grid when they have different layout responsibilities. Why: An outer wrapper can own viewport height and background styling without mixing those concerns into the grid definition. #layout #components #backgrounds
- [16:55](https://www.youtube.com/watch?v=18I7bYe-e3o&t=1015s) Center content on both axes with flex, justify-center, and items-center on its wrapper. Why: The two alignment utilities control the flex container's main and cross axes. #layout #flexbox #alignment
- [18:55](https://www.youtube.com/watch?v=18I7bYe-e3o&t=1135s) Learn CSS layout and positioning fundamentals before expecting Tailwind to make component construction straightforward. Why: Tailwind exposes styling primitives rather than supplying a ready-designed card or complete layout like a component framework. #css #tailwind #learning
- [20:59](https://www.youtube.com/watch?v=18I7bYe-e3o&t=1259s) Use the grid parent's gap utilities for card spacing, with separate horizontal and vertical gaps when needed. Why: Grid supports spacing between its items directly, including different values on each axis. #spacing #css-grid #layout
- [24:34](https://www.youtube.com/watch?v=18I7bYe-e3o&t=1474s) Define a restricted set of spacing values centrally instead of writing each margin and padding variation by hand (*Design tokens*). Why: Tailwind generates the directional margin and padding utilities from the configured values. #design-tokens #spacing #consistency
- [26:06](https://www.youtube.com/watch?v=18I7bYe-e3o&t=1566s) In the demonstrated configuration, put additions under theme.extend; put values directly under theme only when deliberately replacing a scale. Why: Extending preserves defaults, while replacing the spacing scale removes previously available utilities. #tailwind #configuration #design-tokens
- [34:14](https://www.youtube.com/watch?v=18I7bYe-e3o&t=2054s) Keep card shadows restrained rather than increasing their strength merely to make the effect obvious. Why: The deliberately exaggerated demo illustrates how a beginner's desire to see the shadow can produce an overpowering result. #shadows #components #visual-design
- [37:18](https://www.youtube.com/watch?v=18I7bYe-e3o&t=2238s) For different shadows across viewport ranges, define separate shadow values and switch between them with breakpoint utilities (*Mobile-first responsive design*). Why: Configuration supplies reusable values; responsive prefixes determine when each value applies through the CSS cascade. #responsive #shadows #design-tokens
- [44:32](https://www.youtube.com/watch?v=18I7bYe-e3o&t=2672s) Use space-y utilities on a parent when its children need equal vertical spacing, instead of adding a margin to every child. Why: The utility handles spacing between siblings without adding an unwanted leading gap, and keeps layout responsibility with the parent. #spacing #layout #components
- [46:34](https://www.youtube.com/watch?v=18I7bYe-e3o&t=2794s) Style a card's top divider by specifying its edge and width separately from its color. Why: The border-top utility establishes the targeted edge and thickness; the color utility supplies its appearance. #borders #components #css
- [48:40](https://www.youtube.com/watch?v=18I7bYe-e3o&t=2920s) Use existing utilities to reduce both stylesheet switching and the need to invent component class names (*Utility-first CSS*). Why: Styling stays alongside the markup, avoiding repeated decisions about names for wrappers, containers, and similar elements. #workflow #css #components
- [50:43](https://www.youtube.com/watch?v=18I7bYe-e3o&t=3043s) Prefer reusable template components containing utilities; if extracting CSS components, place them before the utility layer. Why: Templates reuse the markup directly, while the earlier CSS layer allows utilities to override individual component styles. #components #reuse #css
- [51:45](https://www.youtube.com/watch?v=18I7bYe-e3o&t=3105s) Add a brand color once to the shared palette instead of separately defining background, border, text, and gradient classes (*Design tokens*). Why: The demonstration generates utilities for all those uses from one color entry. #color #design-tokens #tailwind
- [58:27](https://www.youtube.com/watch?v=18I7bYe-e3o&t=3507s) Introduce Tailwind incrementally into legacy CSS, using a prefix for naming collisions and an important setting only when stronger overrides are needed. Why: Prefixes avoid clashes with existing helpers, while important utilities can overcome competing stylesheet declarations without a complete rewrite. #migration #css #specificity

## Quotes

- [33:14](https://www.youtube.com/watch?v=18I7bYe-e3o&t=1994s) "i work at tailwind labs and i've been using tailwind forever"
- [45:02](https://www.youtube.com/watch?v=18I7bYe-e3o&t=2702s) "the layout concern is for the parent element"
