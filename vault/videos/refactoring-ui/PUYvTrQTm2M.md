---
guru: refactoring-ui
id: PUYvTrQTm2M
title: "Tailwind Talk: Rebuilding Jamon's homepage with Tailwind CSS"
date: 20201021
kind: stream
format: teaching
value: high
channel: @TailwindLabs
duration: 1:20:55
url: https://www.youtube.com/watch?v=PUYvTrQTm2M
transcript: youtube-captions
tags: [design-tokens, color, spacing, branding, css, layout, components, consistency, typography, navigation, responsive, interaction, flexbox, animation, implementation, css-grid, images, shadows, visual-design, cms, readability, performance, build-tooling, maintainability, prototyping, workflow]
---

# Tailwind Talk: Rebuilding Jamon's homepage with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20201021 · 1:20:55 · [watch](https://www.youtube.com/watch?v=PUYvTrQTm2M)

This stream rebuilds a development-agency cofounder's personal homepage from scratch using Next.js and Tailwind CSS, covering shared page containers, navigation, responsive image grids, and readable typography. It also demonstrates custom design tokens, interaction states, component reuse, and the production CSS cleanup workflow used in the 2020 version of Tailwind.

This is a 1:20:55 video. These are selected points only; watch it for the full teaching.

## Lessons

- [16:48](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=1008s) Build with a curated scale of colors, spacing, and shadows rather than choosing unrelated values for every element (*Tailwind CSS*). Why: Tailwind's configuration supplies coordinated values, including nine shades per color in the version demonstrated. #design-tokens #color #spacing
- [24:03](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=1443s) Add a brand color to the theme once so it becomes available across text, backgrounds, gradients, and responsive variants (*Tailwind CSS*). Why: The custom red entry automatically generates the corresponding utility classes instead of requiring separate CSS declarations. #design-tokens #branding #css
- [25:33](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=1533s) Put the shared width constraint and header in the application shell rather than rebuilding them on each page. Why: The inspected site uses the same approximately 950-pixel container and navigation throughout, while the image grid belongs only to the homepage. #layout #components #consistency
- [27:04](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=1624s) Center a constrained page container with automatic horizontal margins; customize the maximum width when the default scale is insufficient (*Tailwind CSS*). Why: A maximum width alone leaves the container left-aligned, and the demonstration adds a 60rem option to approximate the existing site. #layout #spacing #css
- [31:40](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=1900s) Use inline-block for a text-based logo when its vertical spacing needs to behave like a box. Why: Changing the display mode resolves the spacing behavior around the logo's text and underline. #typography #spacing #css
- [33:40](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=2020s) Let a horizontal navigation wrap at narrow widths instead of forcing every link to shrink into one row. Why: The host adds wrapping because an unconstrained flex row would compress the links excessively on smaller screens. #navigation #responsive #layout
- [39:50](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=2390s) Apply interaction styles with state-prefixed utilities, such as a brand-colored hover state (*Tailwind CSS*). Why: The same utility vocabulary works behind hover, focus, and other supported prefixes. #interaction #color #css
- [40:52](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=2452s) Use space-between when navigation items should retain their own widths while distributing leftover space between them. Why: Removing the equal-growth setting and distributing the remaining space produces a better match for the existing navigation. #navigation #layout #flexbox
- [41:52](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=2512s) Preserve small interaction details during a rebuild, including the existing 200-millisecond hover-color transition (*Tailwind CSS*). Why: The original navigation changes color gradually, and the host recreates that behavior rather than dropping it when switching to utilities. #interaction #animation #navigation
- [43:25](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=2605s) Do not rely on the order of class names in HTML to resolve conflicting CSS utilities. Why: The winner is determined by the stylesheet's cascade order, not by which class appears last in the element's class attribute. #css #implementation
- [45:30](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=2730s) Define both the grid display mode and the column count when building a three-column image layout (*Tailwind CSS*). Why: The demonstration remains vertically stacked after enabling grid until the host explicitly requests three columns. #css-grid #layout #images
- [47:01](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=2821s) Reduce grid gaps on small screens and increase them at wider breakpoints (*Tailwind CSS*). Why: A gap that looks balanced on desktop becomes disproportionately large as the image columns narrow. #css-grid #spacing #responsive
- [48:33](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=2913s) Start with a subtle image shadow rather than assuming a larger shadow improves the design. Why: The host tests an exaggerated shadow, rejects its appearance, and returns to a restrained option. #images #shadows #visual-design
- [54:16](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=3256s) Use the Typography plugin's prose wrapper for article or CMS HTML that cannot receive utility classes on every element (*Tailwind CSS Typography*). Why: The wrapper styles descendant headings, lists, code, and other raw HTML after Tailwind's reset removes their default presentation. #typography #cms #components
- [55:49](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=3349s) Give long-form text a narrower, centered reading column instead of filling the entire page container. Why: The typography defaults limit line length for readability, and the host shows that unused horizontal space improves the page. #typography #readability #spacing
- [56:20](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=3380s) Increase the prose size only at larger breakpoints when a larger editorial treatment suits desktop (*Tailwind CSS Typography*). Why: The plugin offers coordinated size variants, and breakpoint prefixes let the smaller treatment remain on narrow screens. #typography #responsive #readability
- [57:21](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=3441s) Add horizontal page padding on narrow screens so content never touches the browser edges (*Tailwind CSS*). Why: The responsive preview exposes edge-to-edge text; padding fixes it, and the demonstrated wide-screen reset works once the maximum-width container supplies outer space. #responsive #spacing #layout
- [1:00:56](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=3656s) In the demonstrated 2020 Tailwind workflow, configure production purging to scan every relevant source directory and file extension (*Tailwind CSS*). Why: The unfiltered build includes unused colors and responsive utilities; the purge configuration keeps classes found in the specified source files. #performance #css #build-tooling
- [1:06:04](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=3964s) Keep complete utility class names in source rather than constructing them from interpolated fragments (*Tailwind CSS*). Why: The demonstrated purge scanner searches for literal strings and cannot evaluate a dynamically assembled color class. #css #build-tooling #implementation
- [1:10:08](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=4208s) Prefer reusable components or template partials for repeated utility-heavy elements; reserve CSS-level composition for cases that justify it. Why: Buttons and form controls can accumulate roughly 32 classes across responsive and interaction states, but the host still favors component-level abstraction. #components #maintainability #css
- [1:11:39](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=4299s) Customize prose colors to match the brand before changing the plugin's line heights and spacing (*Tailwind CSS Typography*). Why: The host explains that the typography relationships were carefully designed and should not be casually overridden. #typography #branding #spacing
- [1:13:09](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=4389s) Avoid changing padding on hover unless the resulting movement is intentional. Why: Changing padding alters the element's geometry, causing it to shift awkwardly during interaction. #interaction #spacing #layout
- [1:16:42](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=4602s) Use an instant-preview sandbox to compare spacing and color values while learning the utility scale (*Tailwind CSS*). Why: Tailwind Play updates without saving, making it quick to cycle through values and see what each utility changes. #prototyping #spacing #workflow

## Quotes

- [55:49](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=3349s) "don't feel like you need to use the whole space"
- [1:10:08](https://www.youtube.com/watch?v=PUYvTrQTm2M&t=4208s) "i would always always always favor a template partial or component"
