---
guru: jen-simmons
id: iZsvEg0uWec
title: "BlendConf 2014; JenSimmons"
date: 20190721
kind: talk
format: teaching
value: high
channel: other
duration: 43:57
url: https://www.youtube.com/watch?v=iZsvEg0uWec
transcript: youtube-captions
tags: [layout, attention, content, art-direction, advertising, css-shapes, fallbacks, typography, images, prototyping, workflow, readability, responsive-design, css-transforms, viewport-units, multi-column, navigation, flexbox, cards, browser-support, css, experimentation]
---

# BlendConf 2014; JenSimmons

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20190721 · 43:57 · [watch](https://www.youtube.com/watch?v=iZsvEg0uWec)

Jen Simmons shows how to escape repetitive web layouts by borrowing art-direction ideas from magazines and adapting them to responsive screens. Through CSS demonstrations, she covers shaped text wrapping, rotation, viewport units, multi-column text, and Flexbox, emphasizing layouts that serve the content. Browser-support claims and experimental features reflect the talk's 2014 context.

## Lessons

- [1:41](https://www.youtube.com/watch?v=iZsvEg0uWec&t=101s) Avoid placing essential content in sidebars merely because a familiar template provides one. Why: She argues that years of low-value sidebar and header content have trained readers to ignore those areas. #layout #attention #content
- [14:01](https://www.youtube.com/watch?v=iZsvEg0uWec&t=841s) Evaluate whether surrounding material adds reader value instead of treating advertising alone as the cause of clutter. Why: Fashion magazines can contain mostly advertising while remaining desirable because the ads contribute to the experience. #art-direction #content #advertising
- [14:31](https://www.youtube.com/watch?v=iZsvEg0uWec&t=871s) Choose layouts around the specific content rather than forcing every page into the same header-and-sidebar template. Why: Her magazine examples use composition to express the subject, while standardized web layouts often diminish that work. #layout #art-direction #content
- [16:05](https://www.youtube.com/watch?v=iZsvEg0uWec&t=965s) Start shaped text wrapping with a floated image and margin as a usable fallback, then add CSS Shapes (*Progressive enhancement*). Why: Browsers without the enhancement still display a readable conventional layout. #css-shapes #fallbacks #layout
- [16:36](https://www.youtube.com/watch?v=iZsvEg0uWec&t=996s) Use shape-outside to wrap text around circular or elliptical boundaries instead of an image's rectangular box. Why: Her demonstrations show text following the image silhouette, creating compositions previously associated with print. #css-shapes #typography #art-direction
- [17:08](https://www.youtube.com/watch?v=iZsvEg0uWec&t=1028s) Prepare the image's visible crop separately from its text-wrapping shape. Why: She explains that her oval images were cropped beforehand; the shape rule controls text flow, not the image crop. #css-shapes #images #layout
- [19:12](https://www.youtube.com/watch?v=iZsvEg0uWec&t=1152s) Use a visual shape editor to adjust polygon points and copy the resulting CSS instead of calculating coordinates manually. Why: Her Chrome-extension demonstration updates polygon percentages as points are dragged, eliminating repeated trips between tools. #css-shapes #prototyping #workflow
- [20:14](https://www.youtube.com/watch?v=iZsvEg0uWec&t=1214s) For complex silhouettes, use a separate mask image as the shape-outside source. Why: The browser derives the text-wrapping boundary from the mask, avoiding the need to describe every contour with polygon points. #css-shapes #images #typography
- [22:59](https://www.youtube.com/watch?v=iZsvEg0uWec&t=1379s) Check whether an experimental reading orientation works on the actual device before borrowing it from print. Why: Readers can rotate a magazine or tablet, but sideways text is much less practical on a stationary desktop screen. #readability #responsive-design #art-direction
- [23:33](https://www.youtube.com/watch?v=iZsvEg0uWec&t=1413s) Use static CSS rotation for angled elements or sideways headings; transforms do not require animation. Why: She demonstrates rotated headlines and combines rotation with shaped text wrapping to create more varied compositions. #css-transforms #typography #layout
- [26:38](https://www.youtube.com/watch?v=iZsvEg0uWec&t=1598s) For a viewport-height image, set its height to 100vh and leave its width unconstrained to preserve its proportions. Why: Her width-based example cuts off the portrait, while the viewport-height version scales with the window and retains its aspect ratio. #viewport-units #images #responsive-design
- [27:41](https://www.youtube.com/watch?v=iZsvEg0uWec&t=1661s) Do not independently force a portrait to both 100vh high and 50vw wide unless distortion is acceptable. Why: Her demonstration loses the image's original proportions because both dimensions follow the viewport independently. #images #viewport-units #responsive-design
- [28:11](https://www.youtube.com/watch?v=iZsvEg0uWec&t=1691s) Viewport-relative font sizes such as 6vw can make a display heading scale with the browser width without JavaScript. Why: The demonstrated heading grows and shrinks automatically because its font size is tied directly to the window. #typography #viewport-units #responsive-design
- [32:46](https://www.youtube.com/watch?v=iZsvEg0uWec&t=1966s) Use column-width: 200px when you want the browser to choose the number of text columns automatically. Why: Her example moves between one, two, three, and four columns as space changes, without column-count media queries. #multi-column #responsive-design #typography
- [34:16](https://www.youtube.com/watch?v=iZsvEg0uWec&t=2056s) Avoid tall newspaper-style columns for long scrolling articles; reserve multi-column layouts for shorter content or other suitable collections. Why: Readers otherwise have to scroll to the bottom of one column and return to the top to continue reading. #multi-column #readability #navigation
- [35:48](https://www.youtube.com/watch?v=iZsvEg0uWec&t=2148s) Use Flexbox to align card heights within each row even when the cards contain different amounts of text. Why: Her example keeps neighboring boxes equal in height without requiring identical copy lengths, while separate rows can have different heights. #flexbox #cards #layout
- [39:55](https://www.youtube.com/watch?v=iZsvEg0uWec&t=2395s) Treat experimental layout specifications as uncertain possibilities, not guaranteed implementation options. Why: She notes that CSS Regions might never ship after Chrome removed its experimental implementation, despite substantial interest. #browser-support #css #experimentation
- [40:59](https://www.youtube.com/watch?v=iZsvEg0uWec&t=2459s) Adapt print composition principles to scrolling pages and changing screen sizes rather than copying fixed pages literally. Why: Books and magazines have stable page boundaries, whereas web content must work across many viewport sizes. #art-direction #responsive-design #layout

## Quotes

- [40:59](https://www.youtube.com/watch?v=iZsvEg0uWec&t=2459s) "you definitely want to translate this stuff from print"
- [43:37](https://www.youtube.com/watch?v=iZsvEg0uWec&t=2617s) "figure out new ways to use this technology to really make our content shine"
