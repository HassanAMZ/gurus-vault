---
guru: refactoring-ui
id: qYgogv4R8zg
title: "01: Setting Up Tailwind CSS v2.0 – Tailwind CSS v2.0: From Zero to Production"
date: 20210216
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 10:02
url: https://www.youtube.com/watch?v=qYgogv4R8zg
transcript: youtube-captions
tags: [utility-classes, typography, color, setup, production, performance, postcss, css, build-tools, css-layers, responsive-design, autoprefixer, browser-support, compilation, workflow, dependencies, vite, configuration, development-server]
---

# 01: Setting Up Tailwind CSS v2.0 – Tailwind CSS v2.0: From Zero to Production

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210216 · 10:02 · [watch](https://www.youtube.com/watch?v=qYgogv4R8zg)

This video demonstrates three ways to set up Tailwind CSS v2: a CDN stylesheet, a manually compiled CSS file, and a Vite development workflow. It explains utility classes, Tailwind’s three CSS layers, and how PostCSS and Autoprefixer turn a source stylesheet into browser-ready CSS.

## Lessons

- [1:34](https://www.youtube.com/watch?v=qYgogv4R8zg&t=94s) Compose small, single-purpose classes to control an element’s size, weight, alignment, and color. Why: The heading example combines separate utilities instead of requiring a custom class for the complete appearance. #utility-classes #typography #color
- [1:34](https://www.youtube.com/watch?v=qYgogv4R8zg&t=94s) Use the demonstrated v2 CDN stylesheet for quick experiments, not a customizable production setup. Why: It does not support customization or directives such as @apply, and its uncontrolled output produces a relatively large stylesheet. #setup #production #performance
- [3:05](https://www.youtube.com/watch?v=qYgogv4R8zg&t=185s) Treat PostCSS as a transformation pipeline: source CSS enters, plugins transform it, and generated CSS comes out. Why: Tailwind directives mark where the plugin should generate CSS, while ordinary CSS can remain in the same input file. #postcss #css #build-tools
- [4:39](https://www.youtube.com/watch?v=qYgogv4R8zg&t=279s) Understand the three generated layers: base resets, components such as the responsive container, and single-purpose utilities. Why: Inspecting the output shows browser-normalizing rules first, the container component next, and the bulk of utility rules afterward. #css-layers #utility-classes #responsive-design
- [5:40](https://www.youtube.com/watch?v=qYgogv4R8zg&t=340s) Use Autoprefixer alongside Tailwind to add vendor-prefixed CSS automatically. Why: The generated width utility includes browser-prefixed declarations supplied by Autoprefixer, not Tailwind itself. #autoprefixer #browser-support #css
- [6:11](https://www.youtube.com/watch?v=qYgogv4R8zg&t=371s) When compiling CSS manually, rerun the build after every source change. Why: Changing a source rule from red to blue leaves the generated file unchanged until the transformation runs again. #compilation #workflow #css
- [6:41](https://www.youtube.com/watch?v=qYgogv4R8zg&t=401s) Choose a development tool with PostCSS support; first check whether your existing framework already provides it. Why: Several frameworks support PostCSS out of the box, while Vite can process the existing HTML entry point and provide a live-updating server. #build-tools #postcss #workflow
- [7:12](https://www.youtube.com/watch?v=qYgogv4R8zg&t=432s) For this v2 Vite setup, install Tailwind CSS, PostCSS, Autoprefixer, and Vite as development dependencies. Why: These supply the utility generator, transformation engine, prefixing plugin, and development server used in the demonstration. #dependencies #vite #setup
- [7:44](https://www.youtube.com/watch?v=qYgogv4R8zg&t=464s) Add a dev script that runs Vite, then use npx tailwindcss init -p to generate both configuration files. Why: The generated files provide a place to customize Tailwind and configure the CSS pipeline to run Tailwind before Autoprefixer. #configuration #postcss #vite
- [8:45](https://www.youtube.com/watch?v=qYgogv4R8zg&t=525s) In the Vite workflow, replace the CDN link with the source CSS entry point and start the server with npm run dev. Why: The build tool processes that source stylesheet directly and refreshes the page as HTML or CSS changes, removing the manual rebuild step. #development-server #workflow #css

## Quotes

- [5:40](https://www.youtube.com/watch?v=qYgogv4R8zg&t=340s) "utility classes do one thing and one thing well"
