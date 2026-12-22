---
guru: refactoring-ui
id: HZn2LtBT59w
title: "08: Optimizing for Production – Tailwind CSS v2.0: From Zero to Production"
date: 20210216
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 15:08
url: https://www.youtube.com/watch?v=HZn2LtBT59w
transcript: youtube-captions
tags: [tailwind, css, performance, production, configuration, testing, color, components]
---

# 08: Optimizing for Production – Tailwind CSS v2.0: From Zero to Production

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210216 · 15:08 · [watch](https://www.youtube.com/watch?v=HZn2LtBT59w)

This Tailwind CSS v2 tutorial shows how to shrink production CSS by removing unused utilities with PurgeCSS, taking the example from roughly 3.2 MB to 8.75 KB, or 2.2 KB gzipped. It explains how to configure template scanning, prevent missing styles caused by incomplete paths or dynamically constructed class names, and control when purging runs.

## Lessons

- [1:00](https://www.youtube.com/watch?v=HZn2LtBT59w&t=60s) Account for utility multiplication when extending a Tailwind v2 theme: three custom colors produced 684 occurrences in the generated CSS. Why: Each color generates utilities for multiple properties, breakpoints, interaction states, and combinations of those variants. #tailwind #css #performance
- [3:02](https://www.youtube.com/watch?v=HZn2LtBT59w&t=182s) Run a production build, but do not assume minification and compression alone will make an unpurged Tailwind v2 bundle small. Why: The example starts at 3.89 MB and remains about 3.2 MB after the production build, before unused utilities are removed. #tailwind #performance #production
- [4:35](https://www.youtube.com/watch?v=HZn2LtBT59w&t=275s) Configure Tailwind v2's purge paths to scan markup files, using a glob such as src/**/*.jsx rather than listing every component individually. Why: PurgeCSS uses those files to identify utilities to retain; scanning the example's JSX files reduces CSS to 8.65 KB, barely over 2 KB gzipped. #tailwind #configuration #performance
- [6:38](https://www.youtube.com/watch?v=HZn2LtBT59w&t=398s) Include the root HTML template in purge paths and visually check the production build for missing styles. Why: Scanning only the source directory removed a background utility used in index.html, making the section white and reducing contrast with its cards. #production #testing #color #configuration
- [8:40](https://www.youtube.com/watch?v=HZn2LtBT59w&t=520s) Avoid constructing utility names from fragments, such as h-${size}, when relying on PurgeCSS scanning. Why: The scanner needs complete class-name strings and does not execute JavaScript, so dimensions that worked in development disappeared in production. #components #css #production
- [11:13](https://www.youtube.com/watch?v=HZn2LtBT59w&t=673s) For dynamic component styling, store complete utility strings in an object and reference those values from the markup. Why: Values such as h-32 and w-32 remain discoverable as complete strings while still allowing the component's dimensions to change through code. #components #tailwind #configuration
- [12:14](https://www.youtube.com/watch?v=HZn2LtBT59w&t=734s) Check that NODE_ENV is set to production when expecting Tailwind v2 to purge unused CSS. Why: Purging runs only in production by default; Vite's build command sets this automatically, but another build setup may require setting it explicitly. #production #configuration #tailwind
- [13:14](https://www.youtube.com/watch?v=HZn2LtBT59w&t=794s) Use the object form of Tailwind v2's purge configuration when you need explicit control, placing scan paths under content. Why: The enabled option overrides the default environment-based behavior: false prevents purging, while true runs it even during development and can slow rebuilds. #configuration #performance #tailwind
- [14:14](https://www.youtube.com/watch?v=HZn2LtBT59w&t=854s) Pass a safelist through the PurgeCSS options when specific classes must survive despite not appearing in scanned templates. Why: Safelisted classes are retained even when the scanner cannot find their complete names in the configured content. #configuration #css #production

## Quotes

- [8:09](https://www.youtube.com/watch?v=HZn2LtBT59w&t=489s) "incredible gains for very little effort here"
- [10:11](https://www.youtube.com/watch?v=HZn2LtBT59w&t=611s) "purge css is not going to execute code and try to see what this evaluates to"
