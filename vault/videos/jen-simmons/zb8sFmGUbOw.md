---
guru: jen-simmons
id: zb8sFmGUbOw
title: "🤖 CSS Grid, Programming Robots, & COVID with Jen Simmons"
date: 20200516
kind: talk
format: interview
value: high
channel: other
duration: 1:06:22
url: https://www.youtube.com/watch?v=zb8sFmGUbOw
transcript: youtube-captions
tags: [layout, accessibility, css-grid, testing, css-architecture, teams, maintainability, frameworks, scope, browser-support, budgets, prioritization, css, fallbacks, progressive-enhancement, subgrid, performance, responsive-design, web-standards, prototyping, masonry, breakpoints, visual-design, typography, intrinsic-layouts, content, art-direction, semantic-html, interfaces]
---

# 🤖 CSS Grid, Programming Robots, & COVID with Jen Simmons

[Jen Simmons (Layout Land)](../../cards/jen-simmons.md) · talk · 20200516 · 1:06:22 · [watch](https://www.youtube.com/watch?v=zb8sFmGUbOw)

Jen explains how to choose CSS layout tools, organize styles around a team's actual needs, and support older browsers through resilient code and progressive enhancement. She argues for flexible, content-driven layouts rather than pixel-perfect copies of static designs, and explains why semantic HTML matters for accessibility. The interview also covers experimental CSS masonry work as of May 2020 and her experience of illness during the COVID-19 pandemic.

This is a 1:06:22 video. These are selected points only; watch it for the full teaching.

## Lessons

- [28:13](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=1693s) Use semantic, accessible HTML with the layout tools that fit the job, then verify the result across browsers, devices, and screen sizes. Why: Modern CSS offers Grid, Flexbox, multicolumn, and appropriate uses of floats without requiring one universal layout hack. #layout #accessibility #css-grid #testing
- [29:51](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=1791s) Choose a CSS organization method around team turnover, onboarding needs, and backend constraints. Why: A familiar convention can help frequent freelancers get productive quickly, while a stable team may benefit from a custom system. #css-architecture #teams #maintainability
- [31:23](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=1883s) Do not adopt a framework until you can identify the problem it solves and confirm that your project has that problem. Why: A system designed for 75 people can unnecessarily burden a seven-person team; popularity does not establish suitability. #frameworks #css-architecture #scope
- [33:28](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=2008s) Define browser support as a budget for testing and fixing bugs, not as permission for certain users to visit. Why: People using older or less familiar browsers will still reach the site regardless of the team's support policy. #browser-support #testing #budgets
- [34:58](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=2098s) Set browser-testing coverage according to the consequences of failure and the resources available. Why: Essential health information warrants much broader coverage than a small volunteer-run blog about new CSS features. #browser-support #testing #prioritization
- [35:28](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=2128s) Plan what happens when a browser lacks a feature, using support information to structure resilient CSS (*Resilient CSS*). Why: Understanding how unsupported code fails lets developers provide usable alternatives even for browsers they cannot routinely test. #css #fallbacks #browser-support
- [37:33](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=2253s) Use a newer CSS feature when its fallback remains acceptable; wait when losing that feature would break the experience (*Progressive enhancement*). Why: Her subgrid example can align content precisely in supporting browsers while leaving an acceptable, slightly misaligned layout elsewhere. #progressive-enhancement #subgrid #fallbacks
- [42:45](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=2565s) Prefer native CSS layout over JavaScript positioning when the required native capability is available. Why: CSS can produce the intended layout at first paint, whereas JavaScript layout requires additional processing rounds. #performance #layout #css
- [44:20](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=2660s) Explore Grid for layouts that combine fixed-width regions with flexible columns rather than forcing every column to scale alike. Why: Grid can retain a fixed-width advertising region while other columns change size or number with the available space. #css-grid #responsive-design #layout
- [45:22](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=2722s) Treat experimental browser implementations as prototypes for evaluation, not as promises of a final standard. Why: The May 2020 masonry implementation existed to support discussion and could still be substantially redesigned by the CSS Working Group. #web-standards #prototyping #masonry
- [47:29](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=2849s) Allow layout adjustments where the design needs them instead of requiring every component to use a fixed set of breakpoints. Why: She considers 15 breakpoints acceptable; the problem is code becoming tangled and difficult for the team to understand. #responsive-design #breakpoints #maintainability
- [50:08](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=3008s) Evaluate visual quality across environments rather than demanding identical pixels everywhere. Why: Font rendering, color, pixel density, and device dimensions vary across browsers and operating systems beyond the designer's control. #visual-design #typography #responsive-design
- [51:40](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=3100s) Design templates as rules that respond to image orientation, available space, and headline wrapping (*Intrinsic web design*). Why: One programmed template can produce many appropriate compositions without manually laying out every article. #intrinsic-layouts #css-grid #content #art-direction
- [58:48](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=3528s) Use HTML elements that communicate whether content is a heading, paragraph, button, or link instead of relying on generic containers (*Semantic HTML*). Why: Semantic markup translates human meaning into information machines can use to provide a better, more accessible experience. #semantic-html #accessibility #interfaces

## Quotes

- [31:23](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=1883s) "don't build something for 75 people when you have seven people"
- [52:10](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=3130s) "you're programming robots to do a graphic design layout for you"
- [1:02:32](https://www.youtube.com/watch?v=zb8sFmGUbOw&t=3752s) "some skills and keep going"
