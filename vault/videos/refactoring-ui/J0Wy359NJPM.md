---
guru: refactoring-ui
id: J0Wy359NJPM
title: "Styling Markdown and CMS Content with Tailwind CSS"
date: 20210325
kind: video
format: teaching
value: medium
channel: @TailwindLabs
duration: 9:13
url: https://www.youtube.com/watch?v=J0Wy359NJPM
transcript: youtube-captions
tags: [typography, visual-hierarchy, landing-pages, cms-content, markdown, css, spacing, tailwind, layout, readability, responsive-design, color, branding]
---

# Styling Markdown and CMS Content with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210325 · 9:13 · [watch](https://www.youtube.com/watch?v=J0Wy359NJPM)

A Tailwind Labs tutorial on styling HTML or markdown that comes from a CMS, where you can't put utility classes on each element. It shows why hand-writing scoped CSS for every tag is tedious, then installs the official typography plugin. The single `prose` class on a wrapper gives the content spacing, hierarchy and a readable line width, and size and color modifiers adjust it further.

## Lessons

- [0:00](https://www.youtube.com/watch?v=J0Wy359NJPM) For a section heading, put a small eyebrow line above it (indigo-600, semibold, wide tracking, uppercase). Make the main heading text-3xl, extrabold, tight tracking, gray-900, and bump the size at the sm breakpoint. Why: This is the normal Tailwind workflow of styling each element directly with utilities, shown as the baseline before the CMS problem. #typography #visual-hierarchy #landing-pages
- [1:01](https://www.youtube.com/watch?v=J0Wy359NJPM&t=61s) Rich-text or markdown output from a CMS arrives as class-free HTML, so you can't style it with per-element utilities. Why: You don't control how that markup is generated. Unstyled, it has no spacing, you can't tell blockquotes, figcaptions or h2s apart, and it stretches to the full container width. #cms-content #typography #markdown
- [2:33](https://www.youtube.com/watch?v=J0Wy359NJPM&t=153s) The manual fallback is a scope class on the parent, such as .cms-content, with rules like `.cms-content p { @apply mt-6 }` and h2 rules (text-2xl, extrabold, mt-8, mb-4) inside a components layer. Why: This works, but you would have to write it for every HTML element the CMS might ever output, which is a lot of work. #css #cms-content #spacing
- [3:33](https://www.youtube.com/watch?v=J0Wy359NJPM&t=213s) Treat long-form typography as a system. Font size, spacing and line height across all elements must work together to create vertical rhythm (*vertical rhythm*). Why: Getting every element cohesive is genuinely hard, which is why handing it to a well-tuned preset beats hand-rolling it. #typography #spacing #visual-hierarchy
- [4:35](https://www.youtube.com/watch?v=J0Wy359NJPM&t=275s) Install @tailwindcss/typography with npm, require it in the plugins array of tailwind.config, then add the `prose` class to the wrapper div around the CMS content. Why: One class immediately gives the content color, spacing, styled blockquotes, code/pre blocks, image captions, headings and lists. #tailwind #typography #cms-content
- [5:36](https://www.youtube.com/watch?v=J0Wy359NJPM&t=336s) Constrain the line width of body content. `prose` applies a max width by default, and `max-w-none` removes it if you really need full width. Why: Line width matters for readability just as much as line height. #typography #layout #readability
- [6:36](https://www.youtube.com/watch?v=J0Wy359NJPM&t=396s) Use the prose size modifiers (prose-sm, prose-lg, prose-xl, prose-2xl) to scale the whole content block up or down. Why: Every element scales together, so the sizing and spacing hierarchy stays intact. #typography #tailwind
- [7:06](https://www.youtube.com/watch?v=J0Wy359NJPM&t=426s) Make the size responsive yourself, for example `prose md:prose-lg lg:prose-xl`. Why: The size modifiers are not responsive on their own and otherwise apply at every screen size. #typography #responsive-design
- [7:36](https://www.youtube.com/watch?v=J0Wy359NJPM&t=456s) Add a prose color modifier, for example prose-indigo, so links inside the content match your brand color. Why: It is a quick way to make generic CMS content feel on-brand. Indigo was the brand color in the demo. #color #branding #typography

## Quotes

- [3:33](https://www.youtube.com/watch?v=J0Wy359NJPM&t=213s) "doing good typography is actually just really hard"
- [4:04](https://www.youtube.com/watch?v=J0Wy359NJPM&t=244s) "hiring a really good designer that was going to sweat all the details"
- [5:36](https://www.youtube.com/watch?v=J0Wy359NJPM&t=336s) "just like line height line width is also really important for readability"
