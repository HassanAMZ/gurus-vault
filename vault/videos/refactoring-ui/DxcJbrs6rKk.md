---
guru: refactoring-ui
id: DxcJbrs6rKk
title: "What's New in Tailwind CSS v2.2"
date: 20210617
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 21:21
url: https://www.youtube.com/watch?v=DxcJbrs6rKk
transcript: youtube-captions
tags: [tailwind, tooling, css, prototyping, typography, color, branding, lists, components, data, markup, pseudo-elements, interaction, forms, borders, opacity, gradients, transforms, effects, css-variables]
---

# What's New in Tailwind CSS v2.2

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210617 · 21:21 · [watch](https://www.youtube.com/watch?v=DxcJbrs6rKk)

This video demonstrates Tailwind CSS v2.2’s expanded CLI and new styling features, using a recipe interface as a working example. It covers faster setup and rebuilds, pseudo-element and sibling-state variants, form styling, opacity shorthand, gradient border fixes, and arbitrary-value type hints; the demonstrated features after the CLI section require just-in-time mode.

## Lessons

- [1:08](https://www.youtube.com/watch?v=DxcJbrs6rKk&t=68s) For a minimal Tailwind v2.2 setup, enable --jit and use --purge to specify the HTML files the compiler should scan. Why: The example needs no configuration or CSS source file and generates only the used utility alongside base styles, rather than megabytes of default utilities. #tailwind #tooling #css
- [2:08](https://www.youtube.com/watch?v=DxcJbrs6rKk&t=128s) Add --watch or -w to rebuild CSS automatically as you edit markup. Why: Adding a text-size utility triggers a demonstrated 10-millisecond rebuild, and arbitrary widths are generated through the same workflow. #tailwind #tooling #prototyping
- [4:40](https://www.youtube.com/watch?v=DxcJbrs6rKk&t=280s) Use first-letter: and first-line: variants to style introductory text without adding wrapping elements. Why: The demonstration changes the first character’s size, color, and weight, then colors the entire first line through utilities on the paragraph. #typography #tailwind #css
- [5:10](https://www.youtube.com/watch?v=DxcJbrs6rKk&t=310s) Set selection background and text colors on the body to give selected text a consistent brand treatment. Why: The page-wide selection utilities replace the operating system’s default highlight colors throughout the example. #color #branding #tailwind
- [6:12](https://www.youtube.com/watch?v=DxcJbrs6rKk&t=372s) Use first-of-type: and last-of-type: to distinguish the ends of a repeated list without conditional classes in the loop. Why: The same generated list-item markup gives the first ingredient a gray background and the last a red background. #lists #components #tailwind
- [6:42](https://www.youtube.com/watch?v=DxcJbrs6rKk&t=402s) Use empty:hidden to suppress genuinely empty list items, but do not expect it to hide whitespace-only content. Why: An empty database value otherwise leaves a padded bullet; adding even one space makes the element fail the empty selector. #lists #data #css
- [7:43](https://www.youtube.com/watch?v=DxcJbrs6rKk&t=463s) Move a decorative quotation mark into a before: pseudo-element when you want to avoid a separate decorative div. Why: The existing positioning, sizing, and color utilities can be transferred to the blockquote with before: prefixes, then supplied with content. #components #markup #tailwind
- [8:45](https://www.youtube.com/watch?v=DxcJbrs6rKk&t=525s) Populate pseudo-element content through theme configuration, an arbitrary string, or attr(); use an attribute when the text contains spaces. Why: A configured content value creates a reusable utility, while literal spaces break the arbitrary-value class name shown in this v2.2 example. #pseudo-elements #tailwind #css
- [10:48](https://www.youtube.com/watch?v=DxcJbrs6rKk&t=648s) Use peer variants to style later siblings in response to a marked element’s state, and place the peer before its targets. Why: The generated selector uses the general sibling combinator, so the image-hover example cannot affect images earlier in the markup. #interaction #components #css
- [12:50](https://www.youtube.com/watch?v=DxcJbrs6rKk&t=770s) Use a peer element’s placeholder state to change an adjacent form element when a field gains content. Why: The example distinguishes an empty focused textarea from one containing text and changes a sibling’s color accordingly. #forms #interaction #tailwind
- [13:20](https://www.youtube.com/watch?v=DxcJbrs6rKk&t=800s) Set a neutral border on all sides, then override one edge with a directional color utility such as border-t-yellow-400. Why: The form retains gray borders on three sides while gaining a yellow top accent that works with its yellow focus styling. #forms #borders #color
- [13:52](https://www.youtube.com/watch?v=DxcJbrs6rKk&t=832s) Use caret color utilities to coordinate the typing cursor with a form’s accent color. Why: Applying caret-yellow-400 to both fields replaces their default black insertion cursor with the interface’s yellow accent. #forms #color #tailwind
- [14:52](https://www.youtube.com/watch?v=DxcJbrs6rKk&t=892s) Combine color and opacity in one utility with slash notation, such as /60 for 60% opacity. Why: The shorthand replaces separate color and opacity classes and works for text, backgrounds, and borders. #color #opacity #tailwind
- [16:24](https://www.youtube.com/watch?v=DxcJbrs6rKk&t=984s) If a transparent border exposes misaligned gradient colors, apply bg-origin-border so the gradient extends underneath the border. Why: The example’s gradient initially starts inside the border; changing its origin removes the edge mismatch even with a translucent border. #gradients #borders #css
- [17:24](https://www.youtube.com/watch?v=DxcJbrs6rKk&t=1044s) In v2.2 JIT mode, apply transform, filter, and backdrop-filter utilities directly without their old enabling classes. Why: Removing transform does not disable rotation, and backdrop-blur-sm works without a separate backdrop-filter class. #transforms #effects #tailwind
- [18:56](https://www.youtube.com/watch?v=DxcJbrs6rKk&t=1136s) When an arbitrary CSS variable is ambiguous, add a type hint such as text-[color:var(--surprise)] or text-[length:var(--surprise)]. Why: The compiler sees the variable’s name rather than its value, so the hint determines whether it generates a text-color or font-size declaration. #css-variables #typography #tailwind

## Quotes

- [9:15](https://www.youtube.com/watch?v=DxcJbrs6rKk&t=555s) "a class name cannot contain spaces"
