---
guru: refactoring-ui
id: waoOK5s9ypc
title: "Upgrading to Tailwind CSS v3.0"
date: 20220118
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 14:44
url: https://www.youtube.com/watch?v=waoOK5s9ypc
transcript: youtube-captions
tags: [tailwind, migration, dependencies, plugins, css, performance, dark-mode, configuration, interaction, debugging, components, dynamic-classes, cms, color, refactoring, focus-states, flexbox]
---

# Upgrading to Tailwind CSS v3.0

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20220118 · 14:44 · [watch](https://www.youtube.com/watch?v=waoOK5s9ypc)

This video walks through upgrading a landing page from Tailwind CSS v2 to v3 while preserving its appearance and interactions. It explains dependency updates, on-demand CSS generation, content scanning, dynamic class handling, and migration fixes for colors, focus outlines, renamed utilities, and the base layer.

## Lessons

- [0:34](https://www.youtube.com/watch?v=waoOK5s9ypc&t=34s) Upgrade Tailwind CSS, Autoprefixer, and PostCSS together using their latest package versions. Why: The demonstrated migration starts by updating all three development dependencies rather than Tailwind alone. #tailwind #migration #dependencies
- [1:08](https://www.youtube.com/watch?v=waoOK5s9ypc&t=68s) Update any first-party Tailwind plugins, such as forms or typography, alongside the core package. Why: The existing forms plugin produces an error after the core upgrade; updating the plugin resolves it. #tailwind #plugins #migration
- [1:38](https://www.youtube.com/watch?v=waoOK5s9ypc&t=98s) Treat v3 as an on-demand CSS generator, not a system that generates everything and removes unused styles later (*Just-in-time engine*). Why: Generating only the utilities in use removes the development stylesheet-size constraints that previously limited default features. #tailwind #css #performance
- [2:08](https://www.youtube.com/watch?v=waoOK5s9ypc&t=128s) Remove an old darkMode: false setting; v3 defaults to media-based dark mode unless you choose the class strategy. Why: The false setting no longer disables dark mode, and on-demand generation eliminates the previous stylesheet-size penalty. #tailwind #dark-mode #configuration
- [2:39](https://www.youtube.com/watch?v=waoOK5s9ypc&t=159s) Remove obsolete variants configuration when upgrading to v3. Why: All variants are available by default, and the example button's active styling still works after deleting the configuration. #tailwind #configuration #interaction
- [3:40](https://www.youtube.com/watch?v=waoOK5s9ypc&t=220s) Replace purge configuration with content paths covering every template location and relevant file extension. Why: An empty content array generates no utilities; missing paths are a likely cause when individual styles disappear. #tailwind #configuration #debugging
- [6:44](https://www.youtube.com/watch?v=waoOK5s9ypc&t=404s) For component color variants, map props to complete utility strings instead of interpolating pieces of class names (*Just-in-time engine*). Why: A class can appear correctly in the rendered DOM yet have no CSS if the scanner never encounters its complete literal string. #tailwind #components #dynamic-classes
- [7:14](https://www.youtube.com/watch?v=waoOK5s9ypc&t=434s) Use a safelist for known utilities arriving from a CMS, database, or API that cannot be included in template scanning. Why: Safelisting forces those utilities to be generated even when they do not appear in scanned files. #tailwind #cms #configuration
- [7:44](https://www.youtube.com/watch?v=waoOK5s9ypc&t=464s) Use safelist patterns for bounded combinations, such as three text colors across shades 200, 500, and 800. Why: A pattern generates every matching combination without requiring each utility to be listed individually. #tailwind #color #configuration
- [9:14](https://www.youtube.com/watch?v=waoOK5s9ypc&t=554s) To preserve v2 colors through configuration, map green to emerald, purple to violet, and yellow to amber. Why: Those v2 default names referenced different palettes; v3 exposes the extended palette under its own names. #tailwind #color #migration
- [9:47](https://www.youtube.com/watch?v=waoOK5s9ypc&t=587s) Replace references to the deprecated blueGray palette with slate. Why: Slate preserves the same colors under the new v3 naming convention. #tailwind #color #migration
- [10:19](https://www.youtube.com/watch?v=waoOK5s9ypc&t=619s) Consider project-wide utility-name replacements instead of keeping compatibility aliases in the theme. Why: The demonstration replaces green with emerald and gray with slate across the markup, then removes the custom colors configuration. #tailwind #refactoring #color
- [12:21](https://www.youtube.com/watch?v=waoOK5s9ypc&t=741s) To restore the demonstrated v2 focus outline, add focus:outline-2, focus:outline-dotted, and focus:outline-offset-2 alongside focus:outline-black. Why: In v3, outline-black and outline-white set only color rather than also defining outline width, style, and offset. #tailwind #focus-states #migration
- [13:23](https://www.youtube.com/watch?v=waoOK5s9ypc&t=803s) Migrate flex-grow to grow and flex-shrink to shrink when convenient rather than blocking the upgrade on renaming. Why: The old utility names remain supported, and the presenter says there are no plans to remove them. #tailwind #flexbox #migration
- [13:53](https://www.youtube.com/watch?v=waoOK5s9ypc&t=833s) If you use your own CSS reset, disable corePlugins.preflight rather than removing Tailwind's base layer. Why: The base layer still supplies CSS variables required by features such as transforms, filters, and box shadows. #tailwind #css #configuration

## Quotes

- [3:10](https://www.youtube.com/watch?v=waoOK5s9ypc&t=190s) "we never generate unnecessary css to begin with"
- [5:12](https://www.youtube.com/watch?v=waoOK5s9ypc&t=312s) "it's naive by design to make it very predictable"
- [13:23](https://www.youtube.com/watch?v=waoOK5s9ypc&t=803s) "the old names still work"
