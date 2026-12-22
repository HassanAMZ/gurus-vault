---
guru: jen-simmons
id: PZPPwxumEzs
title: "EnhanceConf - Jen Simmons - Progressing our layouts"
date: 20160307
kind: talk
format: teaching
value: high
channel: other
duration: 30:27
url: https://www.youtube.com/watch?v=PZPPwxumEzs
transcript: youtube-captions
tags: [browser-support, progressive-enhancement, layout, css, research, analytics, audience, fallbacks, css-shapes, images, typography, flexbox, viewport-units, headers, alignment, testing, spacing, prototyping, design-workflow, drop-caps, feature-queries, performance, feature-detection, javascript, floats, art-direction, responsive-design, css-grid, html, accessibility, polyfills]
---

# EnhanceConf - Jen Simmons - Progressing our layouts

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20160307 · 30:27 · [watch](https://www.youtube.com/watch?v=PZPPwxumEzs)

Jen explains how to adopt modern CSS without excluding people on older browsers: start with a usable baseline and layer on enhancements through CSS error handling, the cascade, and feature queries. Using examples of shaped text, full-height headers, drop caps, and photo grids, this 2016 talk shows how to design fallbacks while avoiding JavaScript-dependent layouts.

## Lessons

- [3:38](https://www.youtube.com/watch?v=PZPPwxumEzs&t=218s) Treat browser support as a choice between usable experiences, not a requirement that every browser render identically (*Progressive enhancement*). Why: A browser can omit an enhancement while still presenting functional content, so incomplete support need not prevent adoption. #browser-support #progressive-enhancement #layout
- [6:12](https://www.youtube.com/watch?v=PZPPwxumEzs&t=372s) Read Can I Use footnotes and inspect older browser versions before deciding a feature is safe. Why: The support table includes implementation details and linked research that explain partial support beyond the headline percentage. #browser-support #css #research
- [7:14](https://www.youtube.com/watch?v=PZPPwxumEzs&t=434s) Evaluate feature support against your target country or your own analytics rather than global browser averages alone. Why: Your audience's browser mix may differ substantially from the worldwide usage figures. #analytics #browser-support #audience
- [8:14](https://www.youtube.com/watch?v=PZPPwxumEzs&t=494s) Work out a CSS fallback by removing unsupported declarations and checking what remains (*CSS error handling*). Why: Browsers ignore declarations they do not understand; removing border-radius leaves a usable square-cornered box. #css #fallbacks #progressive-enhancement
- [9:14](https://www.youtube.com/watch?v=PZPPwxumEzs&t=554s) Float an image and apply shape-outside to wrap text around its contour, retaining rectangular wrapping as the fallback. Why: Shapes require a float, and browsers that ignore shape-outside still retain the image's ordinary rectangular float. #css-shapes #images #typography #fallbacks
- [11:18](https://www.youtube.com/watch?v=PZPPwxumEzs&t=678s) Build a viewport-height article header with height: 100vh, display: flex, and auto margins on the heading. Why: Viewport units size the header to the browser window, while the flex container lets auto margins center the heading vertically and horizontally. #flexbox #viewport-units #headers #alignment
- [12:18](https://www.youtube.com/watch?v=PZPPwxumEzs&t=738s) Place a fixed-height fallback before the viewport-height declaration when an unsupported browser still needs a substantial header image (*CSS cascade*). Why: With height: 500px followed by height: 100vh, supporting browsers use the later declaration and others retain the earlier one. #css #fallbacks #viewport-units #headers
- [13:19](https://www.youtube.com/watch?v=PZPPwxumEzs&t=799s) Test combinations of feature support, not just the fully enhanced design and the simplest fallback. Why: A browser supporting viewport height but not flexbox can produce a tall header with a top-aligned heading; balanced padding improves that intermediate state. #browser-support #testing #spacing #flexbox
- [14:51](https://www.youtube.com/watch?v=PZPPwxumEzs&t=891s) Prototype in the browser and toggle declarations in developer tools to explore fallback behavior. Why: Turning individual properties on and off reveals interactions without drawing every possible rendering in a static design tool. #prototyping #design-workflow #testing #css
- [15:52](https://www.youtube.com/watch?v=PZPPwxumEzs&t=952s) Use the first-letter pseudo-element with initial-letter: 4 to create a drop cap sized to four text lines. Why: The drop cap follows changes in font, line spacing, and user text size instead of depending on manually calculated dimensions. #typography #drop-caps #css
- [17:24](https://www.youtube.com/watch?v=PZPPwxumEzs&t=1044s) Put an enhancement and its dependent styling inside the same @supports block (*CSS feature queries*). Why: For the drop-cap example, applying color and margins without initial-letter creates an undesirable ordinary-sized first letter. #feature-queries #fallbacks #typography
- [17:55](https://www.youtube.com/watch?v=PZPPwxumEzs&t=1075s) Keep essential baseline styling outside @supports so browsers without feature-query support still receive it (*CSS feature queries*). Why: A browser that does not understand @supports skips the entire block, including every declaration inside it. #feature-queries #browser-support #progressive-enhancement
- [20:03](https://www.youtube.com/watch?v=PZPPwxumEzs&t=1203s) Prefer CSS-native feature handling over Modernizr when layout does not need JavaScript detection. Why: Modernizr-dependent styling waits for JavaScript to download, run, and add detection classes before the intended layout can take effect. #performance #feature-detection #javascript #css
- [22:37](https://www.youtube.com/watch?v=PZPPwxumEzs&t=1357s) Do not force every gallery image into the same aspect ratio merely to accommodate a float-based layout. Why: Unequal image heights cause float snagging, which she identifies as a technical reason galleries became dominated by uniform squares. #images #layout #floats #art-direction
- [23:39](https://www.youtube.com/watch?v=PZPPwxumEzs&t=1419s) Use wrapping flexbox rows for equal-height photos with varying widths when preserving image proportions matters. Why: Each image can retain its own width, and the layout starts a new row when the available horizontal space runs out. #flexbox #images #responsive-design
- [24:09](https://www.youtube.com/watch?v=PZPPwxumEzs&t=1449s) Choose flexbox for one-dimensional flow and Grid for layouts that coordinate rows and columns. Why: Flexbox organizes a sequence along one direction, while Grid supports two-dimensional placement and images spanning multiple cells. #flexbox #css-grid #layout
- [26:44](https://www.youtube.com/watch?v=PZPPwxumEzs&t=1604s) Keep the same HTML across fallback and enhanced layouts; change the CSS rather than restructuring content for presentation (*Progressive enhancement*). Why: A shared document structure supports accessibility while allowing older browsers to receive an existing layout and newer browsers to receive Grid. #html #accessibility #css-grid #fallbacks
- [27:14](https://www.youtube.com/watch?v=PZPPwxumEzs&t=1634s) Consider a simple single-column fallback instead of recreating the full enhanced layout in every browser (*Progressive enhancement*). Why: Responsive sites already demonstrate that a simpler layout can remain useful and can sometimes be preferable to a more complex desktop version. #responsive-design #fallbacks #layout
- [28:15](https://www.youtube.com/watch?v=PZPPwxumEzs&t=1695s) Avoid JavaScript layout polyfills when a native CSS fallback can keep the page usable. Why: Her examples show delayed scrolling, catch-up movement, and long loading even on a powerful computer with a fast connection. #performance #javascript #polyfills #layout
- [29:15](https://www.youtube.com/watch?v=PZPPwxumEzs&t=1755s) Build a basic layout without Grid, media queries, or feature queries, then layer Grid styling inside @supports (*Progressive enhancement*). Why: The baseline remains available to older browsers, while supporting browsers receive the enhanced layout without requiring a Grid polyfill. #css-grid #feature-queries #fallbacks #progressive-enhancement

## Quotes

- [8:14](https://www.youtube.com/watch?v=PZPPwxumEzs&t=494s) "css has this amazing quality to it it ignores the things it does not understand"
- [14:21](https://www.youtube.com/watch?v=PZPPwxumEzs&t=861s) "this is why i love designing in the browser"
- [23:08](https://www.youtube.com/watch?v=PZPPwxumEzs&t=1388s) "it's not because squares are better it's because float drops are annoying"
