---
guru: jen-simmons
id: nn3vYS_msc0
title: "Modern CSS, the state of the web, Safari's progress, and more! With Jen Simmons"
date: 20240119
kind: talk
format: interview
value: high
channel: other
duration: 1:35:59
url: https://www.youtube.com/watch?v=nn3vYS_msc0
transcript: youtube-captions
tags: [html, css, accessibility, learning, workflow, modern-css, safari, browser-support, debugging, bug-reports, performance, battery, developer-tools, standards, feature-flags, progressive-enhancement, cascade-layers, nesting, typography, spacing, css-units, fallbacks, testing, interoperability, developer-feedback, demos, cards, responsive-design, internationalization, vertical-rhythm, fallback-fonts, forms, mobile]
---

# Modern CSS, the state of the web, Safari's progress, and more! With Jen Simmons

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20240119 · 1:35:59 · [watch](https://www.youtube.com/watch?v=nn3vYS_msc0)

Jen Simmons explains why CSS development has accelerated, how browser teams coordinate standards and interoperability, and when developers can safely adopt new features. She teaches progressive enhancement, newer typography and spacing tools, ways to influence browser priorities, and practical Safari workflows for testing on real devices and simulators.

This is a 1:35:59 video. These are selected points only; watch it for the full teaching.

## Lessons

- [5:39](https://www.youtube.com/watch?v=nn3vYS_msc0&t=339s) Use HTML for supported functionality, CSS for presentation and supported animation, and JavaScript for behavior neither can provide. Why: Moving common functionality into the browser reduces repeated implementation work and can improve accessibility and robustness. #html #css #accessibility
- [7:42](https://www.youtube.com/watch?v=nn3vYS_msc0&t=462s) Learn that a new feature exists first; study its implementation when a project actually needs it. Why: Recognizing a relevant capability later can make learning the new approach faster than repeating an older, laborious technique. #learning #workflow #modern-css
- [11:50](https://www.youtube.com/watch?v=nn3vYS_msc0&t=710s) Check WebKit release articles for new capabilities and Safari release notes for specific bug fixes. Why: A browser bug may already be fixed even when its issue thread has not clearly communicated that change. #safari #browser-support #debugging
- [13:22](https://www.youtube.com/watch?v=nn3vYS_msc0&t=802s) File reproducible Safari implementation problems at bugs.webkit.org rather than relying on social-media complaints. Why: Reports enter the team's tracking system, and a quiet public ticket does not necessarily mean engineers are doing nothing. #safari #bug-reports #debugging
- [18:32](https://www.youtube.com/watch?v=nn3vYS_msc0&t=1112s) Include energy consumption in performance evaluation, using Safari's Web Inspector to investigate it. Why: Users need their batteries to last, so performance involves electricity use as well as page-load speed. #performance #battery #developer-tools
- [25:41](https://www.youtube.com/watch?v=nn3vYS_msc0&t=1541s) Distinguish experimental features behind flags from features enabled in stable browser releases. Why: Modern browsers can revise experimental implementations privately behind flags instead of exposing changing drafts through production prefixes. #browser-support #standards #feature-flags
- [27:12](https://www.youtube.com/watch?v=nn3vYS_msc0&t=1632s) Adopt shipped CSS features promptly when unsupported browsers can retain a working baseline (*Progressive enhancement*). Why: Features now generally undergo substantial implementation work before release, avoiding the shifting prefixed drafts that made early Flexbox adoption painful. #progressive-enhancement #browser-support #modern-css
- [29:14](https://www.youtube.com/watch?v=nn3vYS_msc0&t=1754s) Evaluate developer-only conveniences differently from optional visual enhancements when deciding whether browser support is sufficient (*Progressive enhancement*). Why: Without suitable tooling, using nesting or cascade layers too early can require maintaining duplicate CSS rather than making development easier. #cascade-layers #nesting #browser-support
- [30:46](https://www.youtube.com/watch?v=nn3vYS_msc0&t=1846s) Place a broadly supported spacing value before an enhanced declaration using a newer unit such as rlh (*Progressive enhancement*). Why: Browsers that do not understand the newer unit can keep the earlier value while supporting browsers receive the refined typography. #typography #spacing #css-units
- [31:18](https://www.youtube.com/watch?v=nn3vYS_msc0&t=1878s) Keep a usable fallback even when a feature reaches 98% support (*Progressive enhancement*). Why: The remaining 2% can represent many people on a large site, and older devices still deserve a working experience. #accessibility #browser-support #fallbacks
- [33:53](https://www.youtube.com/watch?v=nn3vYS_msc0&t=2033s) Judge cross-browser behavior against the written standard, not whichever browser implemented the feature first (*Web Platform Tests*). Why: Shared automated tests check conformance to the specification and help catch regressions over time. #standards #testing #interoperability
- [40:10](https://www.youtube.com/watch?v=nn3vYS_msc0&t=2410s) Propose recurring interoperability problems during Interop's annual fall call, including the specification, tests, and concrete failure (*Interop*). Why: Browser teams use the proposals to choose a limited set of shared priorities; actionable evidence helps a problem compete for attention. #interoperability #browser-support #developer-feedback
- [42:42](https://www.youtube.com/watch?v=nn3vYS_msc0&t=2562s) Advocate for a browser feature with a clear tutorial, working code, an attractive example, and its fallback behavior. Why: Useful demonstrations can spread through developer communities and reach people who influence browser roadmaps. #developer-feedback #demos #standards
- [47:52](https://www.youtube.com/watch?v=nn3vYS_msc0&t=2872s) For padded cards with variable content, use margin-trim where supported to remove margins at the container's edges. Why: Trimming at the container avoids extra spacing when the first or last child changes between headings, paragraphs, and other content. #spacing #cards #modern-css
- [55:03](https://www.youtube.com/watch?v=nn3vYS_msc0&t=3303s) Test unfinished CSS features in preview browsers and publish specific examples of what works or fails. Why: Real implementation experience can expose problems that are invisible in a proposed design and inform decisions before the standard is finished. #testing #standards #developer-feedback
- [59:37](https://www.youtube.com/watch?v=nn3vYS_msc0&t=3577s) Express text-column widths in ch when the design intent is a character-based measure, such as a 25ch–40ch range. Why: The unit follows the font's zero-character width, making the sizing relationship typographic rather than an arbitrary pixel measurement. #typography #css-units #responsive-design
- [1:00:07](https://www.youtube.com/watch?v=nn3vYS_msc0&t=3607s) Use ic for character-based sizing in CJK typography, and consider round() to resize columns in whole-character increments. Why: Ideographic character measurements can preserve the aligned character grid important to these typesetting systems. #typography #internationalization #css-units
- [1:02:42](https://www.youtube.com/watch?v=nn3vYS_msc0&t=3762s) Tie paragraph spacing to lh or rlh when the intended gap is one line of text. Why: Line-height units preserve the relationship between text rhythm and surrounding space as typography changes. #typography #spacing #vertical-rhythm
- [1:07:56](https://www.youtube.com/watch?v=nn3vYS_msc0&t=4076s) Use font-size-adjust with from-font to match other fonts to the primary font, choosing a metric appropriate to the language. Why: It avoids manually hunting for size ratios that can fail when web fonts fall back, and supports metrics beyond Latin x-height. #typography #fallback-fonts #internationalization
- [1:08:58](https://www.youtube.com/watch?v=nn3vYS_msc0&t=4138s) Enhance typography with font-size-adjust while retaining readable defaults and isolating older adjustment hacks with @supports when necessary (*Progressive enhancement*). Why: Unsupported browsers can still display readable text, so this polish does not require universal support before deployment. #typography #progressive-enhancement #fallbacks
- [1:18:14](https://www.youtube.com/watch?v=nn3vYS_msc0&t=4694s) For the experimental native switch described in the interview, add the switch attribute to a checkbox rather than replacing the input (*Progressive enhancement*). Why: Supporting browsers can render a switch while others retain a functional checkbox, reducing reliance on custom accessibility-sensitive implementations. #forms #accessibility #html
- [1:31:10](https://www.youtube.com/watch?v=nn3vYS_msc0&t=5470s) Run Safari Technology Preview alongside stable Safari to test upcoming features without changing your everyday browser. Why: The preview provides newer developer tools and frequent release notes; experimental capabilities can be explored through feature flags. #safari #testing #developer-tools
- [1:32:40](https://www.youtube.com/watch?v=nn3vYS_msc0&t=5560s) Pair an iPhone with a Mac by cable initially, then use Safari's Develop menu for wireless inspection of its open pages. Why: Inspecting the actual mobile browser lets you debug device-specific behavior directly rather than approximating it on desktop. #mobile #debugging #developer-tools
- [1:33:12](https://www.youtube.com/watch?v=nn3vYS_msc0&t=5592s) Use Xcode simulators for unavailable Apple devices, and do not treat desktop responsive mode as operating-system emulation. Why: Matching viewport width alone can miss differences in fonts, layout, media, and color that depend on the target operating system. #responsive-design #testing #mobile

## Quotes

- [5:39](https://www.youtube.com/watch?v=nn3vYS_msc0&t=339s) "if you can do something in HTML do it in HTML"
- [31:18](https://www.youtube.com/watch?v=nn3vYS_msc0&t=1878s) "those 2% of people matter"
- [1:27:31](https://www.youtube.com/watch?v=nn3vYS_msc0&t=5251s) "the people who use the web are really the ones that matter"
