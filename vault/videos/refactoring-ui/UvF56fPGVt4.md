---
guru: refactoring-ui
id: UvF56fPGVt4
title: "02: The Utility-First Workflow – Tailwind CSS v2.0: From Zero to Production"
date: 20210216
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 11:58
url: https://www.youtube.com/watch?v=UvF56fPGVt4
transcript: youtube-captions
tags: [layout, spacing, tailwind, color, design-systems, images, typography, visual-hierarchy, html, branding, components, landing-pages, css, readability]
---

# 02: The Utility-First Workflow – Tailwind CSS v2.0: From Zero to Production

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210216 · 11:58 · [watch](https://www.youtube.com/watch?v=UvF56fPGVt4)

This video builds a splash page entirely with Tailwind utility classes, covering backgrounds, spacing, images, typography, and a button-styled link. It demonstrates how constrained design scales and small visual adjustments create hierarchy, group related content, and keep styling inside the HTML.

## Lessons

- [1:32](https://www.youtube.com/watch?v=UvF56fPGVt4&t=92s) Put shared page padding on a wrapper rather than applying it separately to each element. Why: The logo and the content that follows need the same inset from the viewport edges. #layout #spacing #tailwind
- [2:03](https://www.youtube.com/watch?v=UvF56fPGVt4&t=123s) Choose spacing and colors from a constrained scale instead of inventing arbitrary values (*Constraint-based design*). Why: Tailwind provides predefined options and increases spacing increments at larger sizes to limit the number of choices. #spacing #color #design-systems
- [3:04](https://www.youtube.com/watch?v=UvF56fPGVt4&t=184s) Control horizontal and vertical padding independently, and give an oversized logo an explicit height. Why: The example uses px-8 and py-12 for the container, then h-10 to stop the logo filling the available width. #layout #spacing #images
- [4:39](https://www.youtube.com/watch?v=UvF56fPGVt4&t=279s) Use an h1 for the page's main message, then explicitly style its size and weight. Why: The headline is the most important content, but its semantic HTML tag starts without visual styling in this setup. #typography #visual-hierarchy #html
- [6:09](https://www.youtube.com/watch?v=UvF56fPGVt4&t=369s) Wrap the emphasized part of a headline in a span so it can use the brand accent color independently. Why: The example gives the second phrase an indigo shade and adjusts it to match the logo. #typography #color #branding
- [6:42](https://www.youtube.com/watch?v=UvF56fPGVt4&t=402s) Try a very dark gray instead of pure black for prominent text when the surrounding branding is also off-black. Why: The presenter uses gray-900 to make the headline slightly softer and more consistent with the logo. #color #typography #visual-hierarchy
- [7:12](https://www.youtube.com/watch?v=UvF56fPGVt4&t=432s) Use less space between a headline and its supporting paragraph than between larger page sections. Why: Reducing the paragraph's top margin to mt-2 makes the two pieces of text feel connected. #spacing #visual-hierarchy #typography
- [8:13](https://www.youtube.com/watch?v=UvF56fPGVt4&t=493s) Use space-y-6 on a parent when all its children need equal vertical gaps; keep individual margins when gaps differ. Why: The spacing utility adds top margin to every child except the first, but the example needs a tighter headline-to-paragraph gap. #spacing #layout #tailwind
- [8:44](https://www.youtube.com/watch?v=UvF56fPGVt4&t=524s) Make supporting copy lighter than the headline without making it difficult to read. Why: The paragraph initially competes with the headline; gray-400 is too faint, while gray-600 preserves readability and hierarchy. #color #typography #visual-hierarchy
- [9:15](https://www.youtube.com/watch?v=UvF56fPGVt4&t=555s) Use an anchor styled as a button when the call to action navigates to another page. Why: The landing-page CTA is a link rather than an in-page action, so the presenter chooses an anchor instead of a button element. #components #html #landing-pages
- [9:48](https://www.youtube.com/watch?v=UvF56fPGVt4&t=588s) Give a button-styled anchor inline-block display so its padded box respects the surrounding vertical spacing. Why: The anchor's default inline display causes the demonstrated spacing problem; inline-block fixes it. #css #spacing #components
- [10:18](https://www.youtube.com/watch?v=UvF56fPGVt4&t=618s) Balance button rounding with sufficient padding, and keep its shadow lighter than the hero image's shadow. Why: With rounded-lg corners, the presenter increases padding to px-5 and py-3 and chooses shadow-lg rather than the image's shadow-xl. #components #spacing #visual-hierarchy
- [10:48](https://www.youtube.com/watch?v=UvF56fPGVt4&t=648s) Increase letter spacing on uppercase button labels, then reassess their size and weight. Why: Wider tracking improves uppercase readability; after adding semibold weight, the presenter reduces the label to text-sm because it looks too large. #typography #components #readability

## Quotes

- [10:48](https://www.youtube.com/watch?v=UvF56fPGVt4&t=648s) "whenever you use uppercase text it's also a good idea to increase the letter spacing a little bit"
- [11:48](https://www.youtube.com/watch?v=UvF56fPGVt4&t=708s) "we were able to build this whole page without ever leaving our html file"
