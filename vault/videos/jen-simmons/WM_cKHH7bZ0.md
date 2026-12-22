---
guru: jen-simmons
id: WM_cKHH7bZ0
title: "The Secrets of ‘Can I Use’ – 2/7 Resilient CSS"
date: 20180226
kind: video
format: teaching
value: high
channel: @LayoutLand
duration: 9:59
url: https://www.youtube.com/watch?v=WM_cKHH7bZ0
transcript: youtube-captions
tags: [css, browser-support, resilience, compatibility, research, debugging, specifications, prioritization, analytics, css-grid, audience, stakeholders, data-quality, mdn, roadmaps, browsers]
---

# The Secrets of ‘Can I Use’ – 2/7 Resilient CSS

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · video · 20180226 · 9:59 · [watch](https://www.youtube.com/watch?v=WM_cKHH7bZ0)

This video teaches how to research CSS browser support using Can I Use, MDN, and browser vendors’ status pages. It explains how to interpret support percentages, tailor them to your actual audience, and investigate individual values, implementation plans, and bugs rather than relying on a single compatibility score.

## Lessons

- [1:03](https://www.youtube.com/watch?v=WM_cKHH7bZ0&t=63s) Do not make 100% browser support a prerequisite for using a CSS feature. Why: Even border-radius had only 94.58% global support in the example, despite having existed for more than a decade. #css #browser-support #resilience
- [1:36](https://www.youtube.com/watch?v=WM_cKHH7bZ0&t=96s) Expand Can I Use with Show All before deciding which browsers need consideration. Why: The default view omits browsers such as Samsung Internet, QQ, and Baidu, as well as older browser versions. #browser-support #compatibility #research
- [2:06](https://www.youtube.com/watch?v=WM_cKHH7bZ0&t=126s) Check a feature’s Issues and Resources tabs for bugs, specifications, and implementation details. Why: The support chart alone does not explain known problems or provide the full definition of the feature. #css #debugging #specifications
- [2:36](https://www.youtube.com/watch?v=WM_cKHH7bZ0&t=156s) Use the usage-relative view to prioritize compatibility work by audience size rather than equal-sized browser boxes. Why: In the example, Opera Mini accounted for about 3% of global usage while IE8 accounted for about 0.32%. #browser-support #prioritization #analytics
- [3:36](https://www.youtube.com/watch?v=WM_cKHH7bZ0&t=216s) Use the date-relative view to investigate when a CSS feature reached different browsers. Why: The Grid timeline makes the coordinated arrival across several browsers in March 2017 visible. #css-grid #browser-support #research
- [4:36](https://www.youtube.com/watch?v=WM_cKHH7bZ0&t=276s) Select the countries your site serves instead of assuming global support percentages describe your users. Why: Browser usage varies by region, so a global figure such as 65% Grid support may not match a particular site's audience. #analytics #browser-support #audience
- [5:06](https://www.youtube.com/watch?v=WM_cKHH7bZ0&t=306s) Use the demonstrated Google Analytics integration to personalize support charts and capture them for stakeholder presentations. Why: Project-specific usage data makes the charts more relevant to decisions about that project's browser support. #analytics #browser-support #stakeholders
- [6:08](https://www.youtube.com/watch?v=WM_cKHH7bZ0&t=368s) Treat global browser-usage percentages as estimates, not a complete census of the internet. Why: Can I Use draws its usage data from StatCounter, while a site's own analytics better represents its particular visitors. #analytics #data-quality #browser-support
- [6:38](https://www.youtube.com/watch?v=WM_cKHH7bZ0&t=398s) Investigate support for the exact CSS property or value you intend to use, not just the broader feature. Why: A broadly supported feature such as writing modes can still contain newer values that browsers do not support. #css #compatibility #research
- [7:10](https://www.youtube.com/watch?v=WM_cKHH7bZ0&t=430s) Consult MDN compatibility tables when you need property-level details and specific supporting browser versions. Why: A page such as grid-template-rows provides finer-grained compatibility information than an overview of all Grid features. #mdn #css-grid #browser-support
- [7:40](https://www.youtube.com/watch?v=WM_cKHH7bZ0&t=460s) Check browser vendors’ platform-status pages to distinguish shipped features from work in progress or preview. Why: These pages expose implementation plans and release stages that may not appear in Can I Use. #browser-support #roadmaps #research
- [9:15](https://www.youtube.com/watch?v=WM_cKHH7bZ0&t=555s) Search the browser vendor’s bug tracker when compatibility summaries do not resolve a specific issue. Why: Status pages can be incomplete, while individual tickets can reveal whether a particular browser bug has been reported. #debugging #browsers #research

## Quotes

- [4:36](https://www.youtube.com/watch?v=WM_cKHH7bZ0&t=276s) "maybe your project isn't for the entire globe equally"
- [6:08](https://www.youtube.com/watch?v=WM_cKHH7bZ0&t=368s) "there is no official perfect data"
