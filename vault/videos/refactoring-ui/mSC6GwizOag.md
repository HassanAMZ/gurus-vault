---
guru: refactoring-ui
id: mSC6GwizOag
title: "What's new in Tailwind CSS v3.0?"
date: 20211209
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 26:33
url: https://www.youtube.com/watch?v=mSC6GwizOag
transcript: youtube-captions
tags: [tailwind, configuration, performance, css, responsive, interaction, color, typography, buttons, shadows, print, accessibility, layout, video, images, scrolling, cards, navigation, landing-pages, spacing, forms, branding, components, visual-hierarchy, links, customization, prototyping]
---

# What's new in Tailwind CSS v3.0?

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20211209 · 26:33 · [watch](https://www.youtube.com/watch?v=mSC6GwizOag)

This video demonstrates Tailwind CSS v3.0’s just-in-time engine and new utilities for responsive layouts, scrolling, form controls, print styles, and visual details. It explains how to implement these features with concrete class examples, including when to use arbitrary CSS properties and why the Play CDN is only for prototyping.

## Lessons

- [0:30](https://www.youtube.com/watch?v=mSC6GwizOag&t=30s) Configure the content array to include your template files so Tailwind’s just-in-time engine can discover the classes you use. Why: The engine scans those files and generates the corresponding CSS on demand. #tailwind #configuration #performance
- [1:01](https://www.youtube.com/watch?v=mSC6GwizOag&t=61s) Use arbitrary values for exact requirements, such as a 478px width, without generating a whole scale of unused utilities. Why: Tailwind v3 generates only the classes it finds in your templates rather than producing everything and purging afterward. #tailwind #css #performance
- [1:32](https://www.youtube.com/watch?v=mSC6GwizOag&t=92s) Stack breakpoint, motion-preference, focus, and hover variants when a style should apply only under their combined conditions. Why: The engine generates CSS for that specific combination, and all variants are available by default. #tailwind #responsive #interaction
- [2:02](https://www.youtube.com/watch?v=mSC6GwizOag&t=122s) Style selected text with selection:bg-sky-500 and selection:text-white rather than accepting the browser’s default selection colors. Why: The selection variant targets the highlighted text’s background and foreground directly. #color #typography #tailwind
- [3:03](https://www.youtube.com/watch?v=mSC6GwizOag&t=183s) Use the expanded default palette of 22 colors, including five gray families, without manually enabling additional colors. Why: On-demand generation removes the stylesheet-size problem that previously required a smaller default palette. #color #tailwind #performance
- [3:33](https://www.youtube.com/watch?v=mSC6GwizOag&t=213s) For glowing buttons, combine shadow-xl with a shadow color matching the button, then reduce the color opacity to around 30%. Why: Colored shadows initially use 100% color opacity, which makes the demonstrated glow too intense. #buttons #color #shadows
- [4:35](https://www.youtube.com/watch?v=mSC6GwizOag&t=275s) On a tinted surface, try a shadow related to the background color; the example uses shadow-pink-600/20 under a white button. Why: A slightly tinted shadow appears to pick up the surrounding background and looks more natural than a neutral gray shadow. #color #shadows #buttons
- [6:08](https://www.youtube.com/watch?v=mSC6GwizOag&t=368s) Build a separate print presentation with print:hidden on navigation, footers, and action buttons, plus a white background and black text. Why: In the recipe demonstration, removing irrelevant interface elements reduces the printout from two pages to one and improves contrast. #print #accessibility #layout
- [8:50](https://www.youtube.com/watch?v=mSC6GwizOag&t=530s) Apply aspect-video directly to a video iframe to maintain a 16:9 ratio as its width changes. Why: The native aspect-ratio utility eliminates the plugin’s padding-based wrapper and single-child constraint. #responsive #video #layout
- [9:50](https://www.youtube.com/watch?v=mSC6GwizOag&t=590s) Replace a fixed image height with aspect-square or an arbitrary ratio such as aspect-[3/1] when the image should scale proportionally. Why: A fixed height keeps the image equally tall while its width changes; an aspect ratio makes height follow width. #images #responsive #layout
- [11:23](https://www.youtube.com/watch?v=mSC6GwizOag&t=683s) For a horizontally snapping card list, put snap-x on the scroll container and snap-center on each card. Why: The container’s snap direction alone is insufficient; each child also needs a defined alignment position. #scrolling #cards #interaction
- [12:55](https://www.youtube.com/watch?v=mSC6GwizOag&t=775s) Add scroll-smooth to the actual scrolling container, using the html element when the whole page scrolls. Why: This changes abrupt anchor-link jumps into smooth movement between page sections. #scrolling #navigation #landing-pages
- [13:25](https://www.youtube.com/watch?v=mSC6GwizOag&t=805s) Use scroll-mt-24 on anchor destinations when a sticky navigation bar would otherwise cover their headings. Why: Scroll margin offsets the landing position without adding ordinary margin or changing the page layout. #scrolling #navigation #spacing
- [14:56](https://www.youtube.com/watch?v=mSC6GwizOag&t=896s) Use CSS multi-column utilities for flowing article text instead of manually splitting paragraphs into grid wrappers. Why: Multi-column layout can split paragraphs and balance column lengths automatically, including when content comes from a CMS. #typography #layout #css
- [15:58](https://www.youtube.com/watch?v=mSC6GwizOag&t=958s) Use a column-width utility such as columns-xs for roughly 320px columns, then let the browser determine how many fit. Why: The same content automatically changes from two to three columns when the available container width increases. #responsive #typography #layout
- [17:02](https://www.youtube.com/watch?v=mSC6GwizOag&t=1022s) Set accent-violet-500 on a form to bring its native radio buttons and checkboxes closer to the brand color. Why: Applying the accent color at the form level updates the controls without individually restyling each one. #forms #color #branding
- [17:32](https://www.youtube.com/watch?v=mSC6GwizOag&t=1052s) Use the file: modifier to style an upload button, and stack hover:file: for its hover state. Why: An ordinary background utility colors the whole input, while file: targets the file-selector button specifically. #forms #components #interaction
- [19:39](https://www.youtube.com/watch?v=mSC6GwizOag&t=1179s) Apply open:bg-white and open:shadow-xl to a details element when only its expanded state should stand out. Why: The open variant targets the native open attribute, so collapsed FAQ items do not receive the same emphasis. #components #visual-hierarchy #interaction
- [20:13](https://www.youtube.com/watch?v=mSC6GwizOag&t=1213s) Use text-decoration color utilities to give underlined links distinct colors instead of simulating underlines with borders. Why: Native underlines skip letter descenders, which the demonstrated border alternative cannot do. #typography #links #color
- [21:13](https://www.youtube.com/watch?v=mSC6GwizOag&t=1273s) Use bracketed property:value syntax for CSS properties without built-in utilities, replacing spaces in values with underscores. Why: Arbitrary properties accept CSS declarations such as clip-path, but the class syntax cannot contain literal spaces. #tailwind #css #customization
- [22:14](https://www.youtube.com/watch?v=mSC6GwizOag&t=1334s) Use responsive or interaction variants with arbitrary properties when custom CSS values need to change across conditions. Why: Unlike inline styles, these classes can express hover, focus, and breakpoint-specific rules. #responsive #css #tailwind
- [23:44](https://www.youtube.com/watch?v=mSC6GwizOag&t=1424s) Share a CSS variable between clip-path and shape-outside, then redefine that variable at a breakpoint to update both together. Why: The image crop and surrounding text flow stay synchronized without repeating both property definitions. #css #responsive #images
- [25:45](https://www.youtube.com/watch?v=mSC6GwizOag&t=1545s) Use the Play CDN for experiments and prototypes, not production deployments. Why: The presenter explicitly warns that the CDN approach does not provide the best production performance. #prototyping #performance #tailwind

## Quotes

- [21:44](https://www.youtube.com/watch?v=mSC6GwizOag&t=1304s) "arbitrary values cannot contain spaces"
- [25:45](https://www.youtube.com/watch?v=mSC6GwizOag&t=1545s) "we do not recommend using this in production"
