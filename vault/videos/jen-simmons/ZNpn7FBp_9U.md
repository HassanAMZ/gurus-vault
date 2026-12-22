---
guru: jen-simmons
id: ZNpn7FBp_9U
title: "Modern Layouts: Getting Out of Our Ruts with Jen Simmons"
date: 20150522
kind: talk
format: teaching
value: high
channel: other
duration: 1:10:49
url: https://www.youtube.com/watch?v=ZNpn7FBp_9U
transcript: youtube-captions
tags: [layout, attention, content, art-direction, navigation, css-shapes, typography, spacing, accessibility, responsive, imagery, browser-support, source-order, transforms, columns, css, readability, scrolling, viewport-units, content-systems, performance, flexbox, alignment, css-grid, grids, brand, progressive-enhancement, prototyping, collaboration, design-process, publishing, visual-hierarchy, cards, design-tools]
---

# Modern Layouts: Getting Out of Our Ruts with Jen Simmons

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20150522 · 1:10:49 · [watch](https://www.youtube.com/watch?v=ZNpn7FBp_9U)

Jen Simmons shows how to escape repetitive web layouts by using content, editorial design, and brand voice to guide composition. She demonstrates CSS Shapes, multicolumn layout, viewport units, Flexbox, and emerging Grid capabilities, emphasizing accessible source order, flexible content systems, and progressive enhancement. Browser-support claims and experimental features reflect the talk's 2015 context.

This is a 1:10:49 video. These are selected points only; watch it for the full teaching.

## Lessons

- [1:34](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=94s) Do not put important content in a sidebar merely because the template includes one. Why: She argues that years of irrelevant sidebar material have trained readers to ignore that region. #layout #attention #content
- [14:49](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=889s) Choose page composition and navigation flow to support the specific content rather than a conventional website shape. Why: Magazine examples coordinate imagery, editorial material, and advertisements, while their websites often bury the same work in generic templates. #layout #art-direction #navigation
- [17:22](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=1042s) Float an image and add shape-outside: circle() to make adjacent text follow a circular contour (*CSS Shapes*). Why: The extra declaration changes the text's wrapping boundary without manually positioning individual lines. #css-shapes #typography #layout
- [20:27](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=1227s) Use shape-outside: border-box with rounded corners, then shape-margin to control the text's clearance (*CSS Shapes*). Why: The wrapping contour updates with the corner radius, while shape-margin supplies adjustable space around it. #css-shapes #spacing #typography
- [20:57](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=1257s) Use CSS wrapping rather than a flattened text-and-image composition when readers may change font size (*CSS Shapes*). Why: Her mask-based example allows real text to reflow around artwork as its size changes. #accessibility #css-shapes #responsive
- [22:02](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=1322s) Define irregular text-wrapping boundaries with polygon points instead of restricting imagery to rectangles or circles (*CSS Shapes*). Why: A polygon can have more than four points, allowing its contour to follow a much wider range of images. #css-shapes #art-direction #imagery
- [25:06](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=1506s) Distinguish text wrapping outside a shape from text flowing inside one before choosing an implementation (*CSS Shapes*). Why: The available Shapes Level 1 feature handled outside wrapping; inside-shaped text was a separate proposed capability in 2015. #css-shapes #layout #browser-support
- [28:45](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=1725s) Keep article text in a coherent source order, then layer visual positioning on top. Why: Inserting related material between the first paragraph and the remaining article disrupted screen readers and reading tools. #accessibility #source-order #layout
- [30:16](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=1816s) Use static CSS rotation for angled or vertical headlines; transforms do not require animation. Why: Her examples rotate text by -10, -90, and 45 degrees to create compositions uncommon in standard web templates. #typography #transforms #art-direction
- [33:19](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=1999s) Set a preferred column width, such as 200 pixels, and let multicolumn layout determine how many columns fit (*CSS Multicolumn Layout*). Why: The browser automatically changes the column count as space changes, avoiding separate count-setting media queries. #responsive #columns #css
- [35:50](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=2150s) Prefer multicolumn layout for short content, and test the reading journey before applying it to long articles (*CSS Multicolumn Layout*). Why: Tall article columns force readers to scroll down one column and back up to begin the next. #columns #readability #scrolling
- [40:56](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=2456s) Use viewport units when a composition should relate to the browser window's height as well as its width (*CSS Viewport Units*). Why: Her image example uses 100vh and 50vw to occupy the full viewport height and half its width as the window changes. #responsive #viewport-units #layout
- [41:58](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=2518s) Reserve precisely tuned viewport-sized typography for predictable text, such as a fixed site name (*CSS Viewport Units*). Why: She scales her show's name with the window but avoids the same treatment for CMS-generated episode titles of unknown length. #typography #responsive #content-systems
- [42:59](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=2579s) Create an editorial cover experience with a 100vh header followed by the article in normal document flow (*CSS Viewport Units*). Why: Readers see an opening composition and then scroll directly into the content without clicking through a splash page. #art-direction #scrolling #layout
- [44:31](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=2671s) Solve layout with CSS before adding JavaScript that continually measures and repositions the page. Why: She links script-driven layout and scrolling effects to jank and unnecessary work on pages already burdened by tracking and advertising scripts. #performance #css #layout
- [47:38](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=2858s) Center a variable-sized heading in both directions with display: flex on its container and margin: auto on the heading (*Flexbox*). Why: Flexbox distributes the available space around the item even when its text wraps onto different numbers of lines. #flexbox #alignment #typography
- [48:40](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=2920s) Use Flexbox alignment properties to anchor content to a container's center or corner as its dimensions change (*Flexbox*). Why: Her examples switch align-items and justify-content between center and flex-end instead of hard-coding coordinates. #flexbox #alignment #responsive
- [53:53](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=3233s) Use native Grid to define both rows and columns and place items between explicit grid lines (*CSS Grid*). Why: This moves two-dimensional layout into the browser rather than approximating it with float-based frameworks; she presents it as experimental in 2015. #css-grid #layout #browser-support
- [55:24](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=3324s) Choose grid proportions for the intended brand tone instead of automatically using equal-width columns (*Content-out layout*). Why: She contrasts equal divisions that feel stable, ratio-based divisions that feel organic, and irregular divisions that feel unsettling. #grids #brand #art-direction
- [59:32](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=3572s) Provide a usable baseline layout, then let capable browsers apply richer CSS without demanding visual identity everywhere (*Progressive enhancement*). Why: Users generally experience their own browser, and browsers ignore unsupported CSS declarations rather than rejecting the whole page. #progressive-enhancement #browser-support #css
- [1:04:11](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=3851s) Translate print design principles into scrolling, resizable web experiences rather than copying fixed pages. Why: Printed pages have stable dimensions and page turns, while web layouts must accommodate changing viewport shapes and continuous scrolling. #art-direction #responsive #scrolling
- [1:06:18](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=3978s) Design layout systems that tolerate long and short text and multiple image aspect ratios instead of cutting content to fit. Why: Most production websites are changing content systems, not individually composed pages with permanently fixed material. #content-systems #responsive #imagery
- [1:06:48](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=4008s) Build a small working prototype and show it on a device to help colleagues understand unfamiliar layout possibilities. Why: She recommends tangible demonstrations and designer–developer pairing because simple examples can make new capabilities easier to imagine. #prototyping #collaboration #design-process

## Quotes

- [14:49](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=889s) "the layout should serve the content"
- [44:31](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=2671s) "you have to do everything with CSS"
- [1:03:10](https://www.youtube.com/watch?v=ZNpn7FBp_9U&t=3790s) "the hardest part of this is changing our thinking especially around layout"
