---
guru: jen-simmons
id: 0X6zrW2QW8Q
title: "Unlocking the Power of CSS Overrides – 4/7 Resilient CSS"
date: 20180228
kind: video
format: teaching
value: high
channel: @LayoutLand
duration: 8:42
url: https://www.youtube.com/watch?v=0X6zrW2QW8Q
transcript: whisper-large-v3-turbo
tags: [css, progressive-enhancement, resilient-css, flexbox, layout, hero-header, browser-support, testing, fallbacks, cascade, spacing, vertical-centering, maintainability, craftsmanship, art-direction, devtools]
---

# Unlocking the Power of CSS Overrides – 4/7 Resilient CSS

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · video · 20180228 · 8:42 · [watch](https://www.youtube.com/watch?v=0X6zrW2QW8Q)

Jen Simmons shows how to use CSS overrides to give older browsers a sensible fallback while modern browsers get a full-viewport, vertically centered article header built with Flexbox and viewport units. She writes a safe value first and the newer value right after it, and adjusts spacing so every combination of browser support still looks intentional. The result is one stylesheet that produces several good-enough experiences instead of separate layouts.

## Lessons

- [0:00](https://www.youtube.com/watch?v=0X6zrW2QW8Q) Unsupported CSS is often safe to use as-is because browsers skip what they don't understand. Add explicit fallbacks only when the degraded result isn't good enough. Why: CSS error handling quietly ignores unknown code, so the page still renders. #css #progressive-enhancement #resilient-css
- [1:31](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=91s) For a hero header that fills the screen and centers its headline both ways, set display:flex and height:100vh on the header and margin:auto on the h1. Why: Inside a flex container, margin:auto centers vertically as well as horizontally. #css #flexbox #layout #hero-header
- [2:01](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=121s) Mentally cross out each unsupported property to predict what older browsers will render. Why: Without flex and vh, the header takes its content height and the h1 centers only horizontally, with no errors, so it just looks like an older site. #css #browser-support #testing
- [3:02](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=182s) Declare a fixed fallback such as min-height:500px, then height:100vh on the next line, so non-vh browsers still get a tall header (*CSS overrides*). Why: Every browser understands pixels, and browsers that understand vh will replace the pixel value. #css #fallbacks #layout
- [3:33](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=213s) Use cascade order on purpose: when two declarations tie in priority, the later one wins, and browsers drop lines they can't parse (*CSS overrides*). Why: Supporting browsers keep the second declaration, while others ignore it and keep the first. #css #cascade #fallbacks
- [4:04](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=244s) Check Can I Use for partial-support combinations, such as browsers with viewport units but no Flexbox, and design for each mix. Why: Some browsers support one feature but not the other, which creates an intermediate state you need to plan for. #css #browser-support #flexbox
- [5:06](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=306s) To push a headline down where flex centering fails, use equal padding (about 2em) on the top and bottom rather than margin-top. Why: margin:auto overrides margin-top in every browser, and symmetric padding keeps the headline centered where flex does work. #css #spacing #vertical-centering
- [6:07](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=367s) Aim for a few tiered experiences from small tweaks to one layout, not separate stylesheets per browser. Why: Her example gives modern browsers, IE9, and IE6-8/Opera Mini three different but good results from one set of CSS. #css #progressive-enhancement #maintainability
- [6:39](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=399s) Leave fallback lines in place permanently. They don't need removing once old browsers fade out. Why: The fallbacks don't clutter the code or harm modern browsers, and nobody goes back to delete them anyway. #css #maintainability #craftsmanship
- [7:13](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=433s) Don't ship the lowest-common-denominator design to everyone. Give the full design to the 80-90% of users who can render it. Why: What matters is that everyone can read the content and get some of the art direction, not that everyone sees identical visuals. #art-direction #progressive-enhancement #layout
- [7:44](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=464s) Test fallbacks by toggling properties on and off in one browser's devtools instead of opening many devices or VMs. Why: Firefox devtools checkboxes and its crossed-out overridden rules show each scenario in a few minutes. #devtools #testing #css

## Quotes

- [2:32](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=152s) "We can use this CSS and have it work and not work at the same time."
- [6:39](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=399s) "There's no reason to keep all the modern browsers hostage"
- [8:15](https://www.youtube.com/watch?v=0X6zrW2QW8Q&t=495s) "Stay in one browser. Get it done."
