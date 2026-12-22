---
guru: refactoring-ui
id: wtW6LodXkls
title: "Designing with Tailwind CSS: Customizing Your Design System"
date: 20190810
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 9:55
url: https://www.youtube.com/watch?v=wtW6LodXkls
transcript: youtube-captions
tags: [tailwind, configuration, design-tokens, responsive, breakpoints, color, spacing, layout, maintenance, sizing]
---

# Designing with Tailwind CSS: Customizing Your Design System

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20190810 · 9:55 · [watch](https://www.youtube.com/watch?v=wtW6LodXkls)

This video explains how to customize Tailwind's design system through its configuration file, including breakpoints, colors, fonts, and spacing. It recommends keeping configuration changes minimal and demonstrates how to add a brand color and a larger spacing value without removing the defaults.

## Lessons

- [0:31](https://www.youtube.com/watch?v=wtW6LodXkls&t=31s) Generate a reference configuration with the init command's --full flag and a separate filename so you preserve your project's existing configuration. Why: The complete file exposes the default design tokens and utility settings, making the configuration structure easier to understand. #tailwind #configuration #design-tokens
- [1:02](https://www.youtube.com/watch?v=wtW6LodXkls&t=62s) Customize breakpoint values and names together; renaming a breakpoint from md to tablet produces tablet-prefixed responsive classes. Why: Responsive class prefixes come from configuration keys rather than a fixed set of reserved breakpoint names. #tailwind #responsive #breakpoints
- [2:05](https://www.youtube.com/watch?v=wtW6LodXkls&t=125s) Define your palette once under colors to make the same tokens available to background, text, and border utilities. Why: These three utility families reference the shared color palette, so one palette change updates all three. #color #design-tokens #tailwind
- [2:05](https://www.youtube.com/watch?v=wtW6LodXkls&t=125s) Use the shared spacing scale to coordinate padding, margins, widths, and heights rather than configuring each independently. Why: Tailwind generates these utility families from the same spacing values. #spacing #design-tokens #layout
- [4:07](https://www.youtube.com/watch?v=wtW6LodXkls&t=247s) Prefer a minimal configuration containing only your changes; use a full configuration when deliberately taking ownership of every default. Why: A full configuration obscures which values you changed and prevents you from automatically inheriting new default values in future releases. #configuration #maintenance #tailwind
- [6:41](https://www.youtube.com/watch?v=wtW6LodXkls&t=401s) Put additions under theme.extend to preserve defaults; define a theme section directly only when you intend to replace that entire section. Why: Defining only a brand color directly under theme.colors removes the default palette and can break existing references such as bg-indigo-500. #configuration #color #tailwind
- [8:43](https://www.youtube.com/watch?v=wtW6LodXkls&t=523s) To extend the demonstrated spacing scale consistently, divide the numeric key by four: add 72 as 18rem under theme.extend.spacing. Why: The existing 64 token represents 16rem, so the same relationship produces an h-72 utility with the intended larger height. #spacing #sizing #tailwind

## Quotes

- [6:41](https://www.youtube.com/watch?v=wtW6LodXkls&t=401s) "anything you put at the top level replaces anything you put in to extend merges"
