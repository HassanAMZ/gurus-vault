---
guru: refactoring-ui
id: 21HuwjmuS7A
title: "Designing with Tailwind CSS: Setting up Tailwind and PostCSS"
date: 20190810
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 8:33
url: https://www.youtube.com/watch?v=21HuwjmuS7A
transcript: youtube-captions
tags: [tailwind, postcss, tooling, setup, css, browser-support, configuration, build, debugging, html, workflow, typography, color]
---

# Designing with Tailwind CSS: Setting up Tailwind and PostCSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20190810 · 8:33 · [watch](https://www.youtube.com/watch?v=21HuwjmuS7A)

Adam demonstrates how to set up Tailwind CSS in a plain HTML project using the PostCSS-based workflow shown in this 2019 tutorial. He installs and configures the build tools, generates a stylesheet, and applies utility classes to a heading while previewing changes locally.

## Lessons

- [1:02](https://www.youtube.com/watch?v=21HuwjmuS7A&t=62s) Check whether your existing development stack already supports PostCSS before adding a separate processing setup. Why: Several application frameworks already include PostCSS support; the standalone setup demonstrates what happens underneath. #tailwind #postcss #tooling
- [1:32](https://www.youtube.com/watch?v=21HuwjmuS7A&t=92s) For the demonstrated plain HTML setup, initialize package.json and install tailwindcss plus postcss-cli. Why: Tailwind supplies the styles, while the lightweight CLI processes the source CSS through PostCSS plugins. #tailwind #postcss #setup
- [2:04](https://www.youtube.com/watch?v=21HuwjmuS7A&t=124s) Install Autoprefixer and run it after Tailwind in the PostCSS plugin list. Why: Tailwind does not generate vendor prefixes itself, so Autoprefixer adds them to the generated CSS. #postcss #css #browser-support
- [2:04](https://www.youtube.com/watch?v=21HuwjmuS7A&t=124s) Generate tailwind.config.js with the initialization command and keep project-specific Tailwind customizations there. Why: The generated configuration file provides a central place to change Tailwind's defaults for the project. #tailwind #configuration
- [3:36](https://www.youtube.com/watch?v=21HuwjmuS7A&t=216s) In this workflow, put @tailwind base, @tailwind components, and @tailwind utilities in the source stylesheet, in that order. Why: Tailwind replaces these markers with its reset styles, component classes, and utility classes during processing. #tailwind #css #build
- [4:06](https://www.youtube.com/watch?v=21HuwjmuS7A&t=246s) Add an npm build script that passes the source stylesheet to the PostCSS CLI and writes the result into the public directory. Why: The browser needs the processed stylesheet rather than the source file containing Tailwind's directives. #postcss #build #css
- [4:36](https://www.youtube.com/watch?v=21HuwjmuS7A&t=276s) Inspect the generated stylesheet to verify that reset styles, components, and utilities were inserted. Why: The output reveals how each source directive expands, including the reset intended to reduce browser-default differences. #css #debugging #tailwind
- [6:09](https://www.youtube.com/watch?v=21HuwjmuS7A&t=369s) Link the generated CSS from your HTML and serve the public folder with a local auto-refresh server. Why: The compiled output loads like any ordinary stylesheet, and Live Server refreshes the browser when watched files change. #html #workflow #tooling
- [7:10](https://www.youtube.com/watch?v=21HuwjmuS7A&t=430s) Style a heading by combining text-4xl, font-bold, text-center, and text-blue-500 directly on the element (*Utility-first workflow*). Why: Each utility controls a specific visual property, letting you compose size, weight, alignment, and color without writing a custom selector. #tailwind #typography #color
