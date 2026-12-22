---
guru: jen-simmons
id: IoC-4GpBaiA
title: "Safari is the new Chrome - Jen Simmons of Apple"
date: 20240202
kind: talk
format: interview
value: high
channel: other
duration: 1:02:21
url: https://www.youtube.com/watch?v=IoC-4GpBaiA
transcript: youtube-captions
tags: [browser-support, testing, release-planning, modern-css, developer-resources, cross-browser, web-standards, security, bug-reporting, developer-feedback, debugging, diagnostics, color, visual-design, design-systems, gradients, developer-tools, accessibility, css-grid, intrinsic-layout, layout, masonry, navigation, forms, progressive-enhancement, responsive-design, typography, mobile-testing, performance, energy-usage]
---

# Safari is the new Chrome - Jen Simmons of Apple

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20240202 · 1:02:21 · [watch](https://www.youtube.com/watch?v=IoC-4GpBaiA)

Jen Simmons explains Safari’s development process, how developers can report problems effectively, and how to evaluate new browser features. She teaches the difference between color gamuts and color models, why gradient interpolation changes their appearance, and how proposed masonry layouts extend CSS Grid. She also demonstrates why device simulators and energy profiling matter when testing websites, while distinguishing experimental features from shipped capabilities at the time of recording.

This is a 1:02:21 video. These are selected points only; watch it for the full teaching.

## Lessons

- [6:13](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=373s) Use beta release notes to plan and test upcoming features, but do not treat a beta appearance as a shipping guarantee. Why: The iOS fullscreen API appeared in the Safari 17.2 beta but was withheld from the final release because testing revealed it needed more work. #browser-support #testing #release-planning
- [7:14](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=434s) Scan WebKit’s release articles to learn what new features do before investing in detailed implementation tutorials. Why: The articles pair feature announcements with short explanations, demos, and use cases, making unfamiliar capabilities easier to recognize later. #modern-css #developer-resources #browser-support
- [9:18](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=558s) Investigate surprising browser-support gaps rather than assuming compatibility tables are always current. Why: Simmons found cases where Safari already supported a feature but the compatibility data still reported it as unsupported. #browser-support #cross-browser #testing
- [12:24](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=744s) Check WebKit’s Standards Positions page and linked discussions to understand objections to an API. Why: Published positions explain concrete concerns, such as security objections to file-system access, rather than leaving developers to infer motives. #web-standards #security #browser-support
- [17:02](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=1022s) Make browser feedback actionable by documenting the blocked use case, required workaround, and desired capability. Why: Detailed developer reports feed engineering planning and helped Safari prioritize missing features developers needed most. #bug-reporting #developer-feedback #web-standards
- [18:33](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=1113s) Report browser bugs to bugs.webkit.org and broken-site compatibility problems to webcompat.com. Why: Different reporting channels serve browser implementation defects and websites that fail in particular browsers. #bug-reporting #cross-browser #testing
- [19:04](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=1144s) For Safari crashes or deeper Apple-platform failures, use Feedback Assistant and permit diagnostic attachments when appropriate. Why: Diagnostic files can reveal whether graphics, memory, or another subsystem caused a crash; a crash description alone may not identify the cause. #debugging #bug-reporting #diagnostics
- [20:05](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=1205s) File a useful browser bug report even if you suspect someone has already reported the same issue. Why: Duplicate reports are acceptable to the WebKit team and can signal that a problem affects many developers. #bug-reporting #developer-feedback
- [23:41](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=1421s) To specify colors outside sRGB, use modern CSS color functions rather than hex, named colors, rgb(), hsl(), or hwb(). Why: The older syntaxes can only describe sRGB colors, leaving wider-gamut displays’ more vibrant colors unused. #color #modern-css #visual-design
- [26:16](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=1576s) Separate the available range of colors from the mathematical model used to describe a color. Why: A gamut describes the representable color range, while models such as Lab and LCH express colors through different coordinates. #color #design-systems #modern-css
- [29:53](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=1793s) Choose color models deliberately for gradients, color mixing, and relative colors, not because one model supposedly contains better colors. Why: The same individual color can be expressed in multiple models, but each model calculates intermediate or derived colors differently. #color #gradients #modern-css
- [31:56](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=1916s) Compare gradient interpolation models visually in developer tools before settling on a result. Why: Her white-to-blue example takes dramatically different routes through pink, green, or blue shades depending on the interpolation model. #gradients #color #developer-tools
- [34:28](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=2068s) At the time of recording, do not rely on the experimental contrast-color function to choose production text colors automatically. Why: The proposed contrast algorithm could choose dark text on dark backgrounds or light text on light backgrounds, so shipping was deferred. #accessibility #color #web-standards
- [38:36](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=2316s) Use CSS Grid’s content-based track sizing when columns should follow their contents instead of equal width fractions. Why: Grid columns can have different widths and can derive their sizes from content, including the images inside them. #css-grid #intrinsic-layout #layout
- [39:36](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=2376s) In the experimental Grid-based masonry proposal, use grid-template-rows: masonry to pack unequal-height items without aligned rows. Why: Ordinary Grid maintains row alignment and leaves gaps around shorter items; masonry places each next item as high as possible. #css-grid #masonry #layout
- [43:14](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=2594s) When evaluating masonry, test content groups such as multi-section footers, not just image galleries. Why: Masonry could distribute groups of links without permanently assigning each group to a manually wrapped column. #masonry #navigation #layout
- [47:21](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=2841s) In the Safari Technology Preview implementation described, add the switch attribute to a checkbox to prototype a native-looking toggle. Why: Keeping type="checkbox" provides a fallback, while the switch enhancement exposes styling for the handle and track. #forms #progressive-enhancement #modern-css
- [50:57](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=3057s) Use an iOS simulator or physical device for precise layout checks rather than relying only on a resized desktop viewport. Why: Typography sizing and pixel rendering on an iPhone can differ from responsive design mode on a Mac at the same viewport width. #responsive-design #testing #typography
- [52:29](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=3149s) Enable Safari’s developer tools and pair an iPhone with a cable once to inspect its pages wirelessly afterward. Why: The initial connection establishes a trusted pairing, after which the Develop menu exposes the device for remote inspection. #developer-tools #mobile-testing #debugging
- [57:35](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=3455s) Include battery impact in website performance reviews, using Safari Web Inspector’s energy tooling to investigate expensive activity. Why: A site can load quickly yet continue running work that drains the visitor’s battery. #performance #energy-usage #developer-tools

## Quotes

- [20:05](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=1205s) "don't worry about filing a dupe like it's fine"
- [32:56](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=1976s) "none of those are right or wrong"
- [35:58](https://www.youtube.com/watch?v=IoC-4GpBaiA&t=2158s) "it will come when it's ready instead of before"
