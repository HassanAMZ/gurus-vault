---
guru: refactoring-ui
id: UPmToW0kqVw
title: "Building a bento grid with Tailwind CSS"
date: 20240606
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:28:30
url: https://www.youtube.com/watch?v=UPmToW0kqVw
transcript: youtube-captions
tags: [animation, browser-support, carousels, react, performance, layout, spacing, tailwind, components, border-radius, css, css-grid, landing-pages, borders, color, shadows, visual-hierarchy, images, resolution, typography, content, responsive, reusability, testing, html]
---

# Building a bento grid with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20240606 · 1:28:30 · [watch](https://www.youtube.com/watch?v=UPmToW0kqVw)

Adam builds a desktop bento-style feature section in Tailwind CSS, translating a Figma design into a six-column grid with custom corner radii, subtle borders, shadows, and fading product graphics. The main lesson is how to make the cards tolerate different text lengths: separate the graphic from the copy, give the graphic area a fixed height, and explicitly decide how content should wrap. He also explains a JavaScript-driven testimonial fade effect; responsive implementation is not completed.

This is a 1:28:30 video. These are selected points only; watch it for the full teaching.

## Lessons

- [3:14](https://www.youtube.com/watch?v=UPmToW0kqVw&t=194s) Check browser support before choosing CSS scroll animations for a production carousel. Why: At the time of the stream, he considers support too limited to ship and retains a JavaScript implementation. #animation #browser-support #carousels
- [3:44](https://www.youtube.com/watch?v=UPmToW0kqVw&t=224s) Use Framer Motion's useScroll motion value to drive scroll effects without updating React state on every scroll. Why: The motion value updates outside React's render loop, which keeps the effect performant. #react #animation #performance
- [4:47](https://www.youtube.com/watch?v=UPmToW0kqVw&t=287s) Calculate testimonial-card opacity against the content column's bounds, with a minimum opacity of 50%. Why: The scroll container spans the viewport, so its edges do not identify when cards leave the intended content area. #carousels #layout #animation
- [11:01](https://www.youtube.com/watch?v=UPmToW0kqVw&t=661s) Put horizontal page padding on an outer wrapper and max-w-7xl mx-auto on an inner content wrapper. Why: Putting padding on the max-width element would subtract that padding from the usable content width. #layout #spacing #tailwind
- [11:33](https://www.youtube.com/watch?v=UPmToW0kqVw&t=693s) Control spacing between stacked sections externally instead of baking top and bottom padding into every section. Why: Adjacent components can otherwise accumulate padding, and sections with visible boundaries may need different spacing treatment. #spacing #components #layout
- [20:02](https://www.youtube.com/watch?v=UPmToW0kqVw&t=1202s) Keep nested rounded corners concentric by setting the inner radius to the outer radius minus the padding. Why: Using CSS variables and calc preserves the relationship when either value changes; a 20px radius with 8px padding gives a 12px inner radius. #border-radius #css #components
- [27:56](https://www.youtube.com/watch?v=UPmToW0kqVw&t=1676s) Use six grid columns for a bento layout with two half-width cards above three third-width cards. Why: The upper cards can span three columns each, while the lower cards span two, using one shared grid. #css-grid #layout #landing-pages
- [30:06](https://www.youtube.com/watch?v=UPmToW0kqVw&t=1806s) Start the bento cards with a shared 16px gap, a 1px black ring at 5% opacity, and a small shadow. Why: These treatments are common across the cards even though graphic placement and outer corner shapes differ. #spacing #borders #components
- [32:12](https://www.youtube.com/watch?v=UPmToW0kqVw&t=1932s) Give every card 8px corners, then enlarge only the corners on the outside of the whole bento arrangement to 32px. Why: A shared base radius handles internal corners while targeted corner overrides create the larger outer silhouette. #border-radius #css-grid #components
- [33:18](https://www.youtube.com/watch?v=UPmToW0kqVw&t=1998s) Check the page background before increasing a card's shadow strength. Why: He discovers that the reference uses a white-to-light-gray background gradient, which makes the white cards and subtle shadows more visible. #color #shadows #visual-hierarchy
- [37:02](https://www.youtube.com/watch?v=UPmToW0kqVw&t=2222s) Clip overflowing card graphics when they obscure the intended rounded corners. Why: The apparent corner-ring problem turns out to be an image extending past the card; overflow-hidden fixes it. #images #border-radius #css
- [46:57](https://www.youtube.com/watch?v=UPmToW0kqVw&t=2817s) For a retina screenshot, explicitly render it at half its exported pixel dimensions when preserving its intended UI scale. Why: The 2128×1280 export needs a 1064×640 display size; percentage background sizing was not expressing that intrinsic-size relationship. #images #css #resolution
- [48:36](https://www.youtube.com/watch?v=UPmToW0kqVw&t=2916s) Differentiate card text with a small uppercase monospaced eyebrow, a larger medium-weight title, and a quieter description. Why: He translates the reference into an extra-small gray-500 eyebrow, a 2xl gray-950 title, and a small gray-600 description, with 8px gaps. #typography #visual-hierarchy #spacing
- [1:02:31](https://www.youtube.com/watch?v=UPmToW0kqVw&t=3751s) Decide whether longer copy should increase card height or hide more of the graphic before choosing positioning rules. Why: As text wraps, those two behaviors produce different layouts; the implementation cannot resolve an unspecified design relationship. #layout #content #responsive
- [1:09:28](https://www.youtube.com/watch?v=UPmToW0kqVw&t=4168s) Make the card's eyebrow, title, description, and graphic configurable, with the graphic accepted as a React node. Why: The text structure repeats, but each graphic needs sufficiently different markup and positioning that a single image configuration would be restrictive. #components #react #reusability
- [1:18:16](https://www.youtube.com/watch?v=UPmToW0kqVw&t=4696s) Test cards with unequal copy lengths instead of assuming identical placeholder text proves the layout works. Why: Changing the descriptions and allowing headings to wrap exposes alignment problems that the repeated initial content concealed. #content #layout #testing
- [1:19:52](https://www.youtube.com/watch?v=UPmToW0kqVw&t=4792s) Give the graphic its own fixed-height, non-shrinking relative container, then position the artwork and fade inside it. Why: Separating the graphic region keeps its size and placement stable when descriptions wrap; he concludes this is simpler than fixing the entire card height. #layout #images #components
- [1:23:42](https://www.youtube.com/watch?v=UPmToW0kqVw&t=5022s) Use HTML rather than a flattened screenshot when individual elements inside a feature graphic need to reposition. Why: The screenshot forces awkward cropping, whereas HTML would let elements such as avatars move independently as the available space changes. #responsive #images #html
- [1:26:19](https://www.youtube.com/watch?v=UPmToW0kqVw&t=5179s) Expose the graphic fade as an optional card prop rather than applying it to every illustration. Why: Four graphics need the fade treatment, but the keyboard graphic does not. #components #animation #react

## Quotes

- [1:08:23](https://www.youtube.com/watch?v=UPmToW0kqVw&t=4103s) "how do you express those relationships in code"
- [1:27:53](https://www.youtube.com/watch?v=UPmToW0kqVw&t=5273s) "I do think the fixed height on the graphics section was the right move"
