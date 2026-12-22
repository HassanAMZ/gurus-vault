---
guru: jen-simmons
id: LZsEzjsOUZI
title: "Jen Simmons - Responsive Field Day 2015"
date: 20151013
kind: talk
format: teaching
value: high
channel: other
duration: 23:06
url: https://www.youtube.com/watch?v=LZsEzjsOUZI
transcript: youtube-captions
tags: [layout, art-direction, content, css-shapes, typography, progressive-enhancement, browser-support, cms, spacing, viewport-units, responsive-design, images, editorial-design, scrolling, flexbox, alignment, internationalization, visual-hierarchy, css-grid, experimentation]
---

# Jen Simmons - Responsive Field Day 2015

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20151013 · 23:06 · [watch](https://www.youtube.com/watch?v=LZsEzjsOUZI)

Jen Simmons shows how to move beyond repetitive sidebar and three-column layouts by letting content drive the design and borrowing ideas from print without copying its constraints. Using CSS Shapes, viewport units, and Flexbox, she demonstrates text wrapping, full-height covers, and flexible alignment; browser-support claims and her preview of CSS Grid reflect 2015.

## Lessons

- [6:41](https://www.youtube.com/watch?v=LZsEzjsOUZI&t=401s) Choose a layout that emphasizes what is distinctive about the content instead of dropping everything into a standard template. Why: The magazine example enlarges a coat's embroidery because that detail is the important part of the story. #layout #art-direction #content
- [8:15](https://www.youtube.com/watch?v=LZsEzjsOUZI&t=495s) Add shape-outside: circle() to a floated image to make adjacent text follow a circular boundary. Why: A normal float produces rectangular wrapping; one additional declaration changes the text's contour. #css-shapes #typography #layout
- [9:16](https://www.youtube.com/watch?v=LZsEzjsOUZI&t=556s) Use progressive enhancement when unsupported styling falls back to a readable, usable layout. Why: The demonstrated page has circular wrapping in Chrome and ordinary rectangular wrapping in Firefox without extra fallback work. #progressive-enhancement #browser-support #css-shapes
- [10:17](https://www.youtube.com/watch?v=LZsEzjsOUZI&t=617s) For CMS-driven shape wrapping, use image-based shape inputs rather than manually plotting a polygon for every upload. Why: Hand-adjusted polygon points suit individual compositions, but an image or mask can make the treatment reusable across content. #cms #css-shapes #content
- [11:18](https://www.youtube.com/watch?v=LZsEzjsOUZI&t=678s) Consider full-bleed compositions and deliberate edge alignment instead of always using equal side gutters. Why: Magazine examples show how imagery and positioning at the page edges create compositions that a centered content column cannot. #layout #art-direction #spacing
- [13:21](https://www.youtube.com/watch?v=LZsEzjsOUZI&t=801s) Use viewport units to size elements relative to the screen, but avoid forcing photographs into a distorted aspect ratio. Why: A 100vh image matches the viewport height, while adding 50vw width in the demo visibly stretches the portrait. #viewport-units #responsive-design #images
- [14:55](https://www.youtube.com/watch?v=LZsEzjsOUZI&t=895s) Use a 100vh article cover to create an opening composition with the article immediately after it in the scroll flow. Why: Matching the cover to the viewport keeps the start of the article directly below it across different viewport heights. #viewport-units #editorial-design #scrolling
- [16:58](https://www.youtube.com/watch?v=LZsEzjsOUZI&t=1018s) Center a heading horizontally and vertically by applying display: flex to its container and margin: auto to the heading. Why: In the demonstration, those two declarations keep the heading centered as the viewport changes size. #flexbox #alignment #responsive-design
- [17:30](https://www.youtube.com/watch?v=LZsEzjsOUZI&t=1050s) Use Flexbox alignment properties to move content between centered and end-aligned positions without changing the markup. Why: Changing align-items and justify-content moves the same heading from the middle to the bottom end of its container. #flexbox #alignment #layout
- [18:02](https://www.youtube.com/watch?v=LZsEzjsOUZI&t=1082s) Think in terms of layout direction and start/end alignment rather than assuming every layout runs left to right. Why: Flexbox can change direction, including for right-to-left languages, so an end position is not inherently the right edge. #flexbox #internationalization #alignment
- [19:03](https://www.youtube.com/watch?v=LZsEzjsOUZI&t=1143s) Experiment with bottom-aligning content of different heights instead of defaulting to uniform top-aligned blocks. Why: A shared bottom edge lets varying content heights produce a different visual rhythm without forcing equal-sized content. #flexbox #visual-hierarchy #layout
- [20:03](https://www.youtube.com/watch?v=LZsEzjsOUZI&t=1203s) Treat CSS Grid as an experimental technology in the context of this 2015 talk, not as a then-ready production dependency. Why: She describes Chrome support behind a flag, an older Internet Explorer implementation, and a specification still changing. #css-grid #browser-support #experimentation
- [21:33](https://www.youtube.com/watch?v=LZsEzjsOUZI&t=1293s) Translate print inspiration into layouts that tolerate scrolling, unknown screen sizes, and variable content lengths. Why: Web layouts must accommodate cases such as a two-word headline beside a sixteen-word headline rather than assuming fixed dimensions. #responsive-design #content #editorial-design

## Cases

- [8:45](https://www.youtube.com/watch?v=LZsEzjsOUZI&t=525s) **Web design podcast website**: A floated portrait ordinarily makes neighboring text wrap around a rectangular box. → On the finished site, use CSS Shapes for circular wrapping where supported and retain ordinary float wrapping as the fallback. #css-shapes #progressive-enhancement #typography

## Quotes

- [6:41](https://www.youtube.com/watch?v=LZsEzjsOUZI&t=401s) "layout should serve the content"
- [9:16](https://www.youtube.com/watch?v=LZsEzjsOUZI&t=556s) "it doesn't have to look the same in every browser"
