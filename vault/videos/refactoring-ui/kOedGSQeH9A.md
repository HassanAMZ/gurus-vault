---
guru: refactoring-ui
id: kOedGSQeH9A
title: "Working on Tailwind Custom Forms"
date: 20190617
kind: stream
format: other
value: medium
channel: @AdamWathan
duration: 1:54:54
url: https://www.youtube.com/watch?v=kOedGSQeH9A
transcript: youtube-captions
tags: [forms, components, defaults, color, visual-hierarchy, interaction-states, theming, api-design, prototyping, css, testing, configuration, typography, sizing, workflow, javascript, spacing, icons, tailwind, performance, debugging, accessibility]
---

# Working on Tailwind Custom Forms

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20190617 · 1:54:54 · [watch](https://www.youtube.com/watch?v=kOedGSQeH9A)

This live-coding session explores how to make Tailwind's custom forms plugin flexible enough for a real application, including dark and light styles, element-specific settings, and combined interaction states. It demonstrates form styling decisions and configuration design, but includes substantial debugging and experimentation rather than a polished implementation.

This is a 1:54:54 video. These are selected points only; watch it for the full teaching.

## Lessons

- [0:57](https://www.youtube.com/watch?v=kOedGSQeH9A&t=57s) Start with usable, consistent form defaults so simple projects need little or no configuration. Why: The plugin provides better-looking controls than browser defaults and normalizes their appearance across browsers. #forms #components #defaults
- [2:31](https://www.youtube.com/watch?v=kOedGSQeH9A&t=151s) On dark surfaces, use lighter fills for controls that should feel raised and darker fills for controls that should feel inset. Why: The demo makes selects appear elevated while inputs, checkboxes, and radios appear recessed. #color #forms #visual-hierarchy
- [3:02](https://www.youtube.com/watch?v=kOedGSQeH9A&t=182s) Configure focus colors per control type rather than applying one shared focus background everywhere. Why: Controls with different resting backgrounds need different focus backgrounds to suit their appearance. #forms #color #interaction-states
- [3:33](https://www.youtube.com/watch?v=kOedGSQeH9A&t=213s) Allow multiple form themes within the same application instead of enforcing one site-wide style. Why: Dark filter panels can coexist with light profile or settings pages, so a single generated style set is insufficient. #theming #forms #components
- [5:34](https://www.youtube.com/watch?v=kOedGSQeH9A&t=334s) Prove a detailed configuration API against a real interface before removing options or abstracting repetition. Why: The earlier minimal API missed requirements in the first full application; working configuration would reveal genuine simplification opportunities. #api-design #prototyping #components
- [8:12](https://www.youtube.com/watch?v=kOedGSQeH9A&t=492s) Use ordinary CSS properties as the customization baseline, with convenience options only where they remove awkward work. Why: CSS properties preserve flexibility, while an icon option saves users from manually encoding SVG background images. #css #api-design #forms
- [14:56](https://www.youtube.com/watch?v=kOedGSQeH9A&t=896s) Test complicated configuration merging separately from the complete generated stylesheet (*test-driven development*). Why: The full CSS output contains many unrelated properties, making the merging behavior harder to isolate and verify. #testing #configuration #css
- [19:38](https://www.youtube.com/watch?v=kOedGSQeH9A&t=1178s) Use a 1em width and height when checkboxes should scale with their label text. Why: Relative sizing keeps the checkbox proportional to the surrounding text instead of fixing it to an unrelated pixel size. #forms #typography #sizing
- [32:38](https://www.youtube.com/watch?v=kOedGSQeH9A&t=1958s) Merge nested interaction-state settings without discarding default properties that the user did not override. Why: Replacing the entire focus object removed its default box shadow when the user changed only another focus property. #configuration #interaction-states #components
- [56:10](https://www.youtube.com/watch?v=kOedGSQeH9A&t=3370s) Switch to a browser-based experiment when tests are not helping you understand a visual styling problem. Why: Large expected-output objects were not reducing his uncertainty, so he moved to making the actual interface work visually. #prototyping #testing #workflow
- [1:02:05](https://www.youtube.com/watch?v=kOedGSQeH9A&t=3725s) When using a mutating merge utility, merge defaults and overrides into a fresh object. Why: He identifies the merge operation as mutable and adds an empty target rather than modifying the defaults directly. #configuration #javascript #components
- [1:05:16](https://www.youtube.com/watch?v=kOedGSQeH9A&t=3916s) Reserve select-control right padding for the icon width, its edge offset, and a gap before the text. Why: With a 1.5rem icon, a 0.5rem edge offset, and a 0.5rem gap, he allocates 2.5rem of right padding under the demo's font-size assumptions. #forms #spacing #icons
- [1:36:08](https://www.youtube.com/watch?v=kOedGSQeH9A&t=5768s) Support combined states such as checked-and-focused explicitly when ordinary utility classes cannot express the required styling. Why: A general focus utility overrode the checkbox's checked styling, and there was no available utility for the combined state. #tailwind #forms #interaction-states
- [1:37:46](https://www.youtube.com/watch?v=kOedGSQeH9A&t=5866s) Merge overridable defaults before generating CSS rather than emitting defaults and then duplicate override declarations. Why: Both approaches render correctly, but configuration merging removes duplicate property declarations and produces slightly smaller output. #css #configuration #performance
- [1:48:29](https://www.youtube.com/watch?v=kOedGSQeH9A&t=6509s) Check the actual cascade before adding selectors that exclude other states. Why: DevTools confirmed that the later checked rule already overrode the focus border color, making the earlier not-checked restriction unnecessary in this implementation. #css #debugging #interaction-states
- [1:50:04](https://www.youtube.com/watch?v=kOedGSQeH9A&t=6604s) Expose icon color separately from icon markup so users can recolor the default symbol without replacing it. Why: Otherwise, changing a checkbox tick's color requires finding and supplying the entire SVG. #icons #color #api-design
- [1:51:09](https://www.youtube.com/watch?v=kOedGSQeH9A&t=6669s) Test keyboard focus on checked controls as well as unchecked controls, and give both a visible focus treatment. Why: Cycling through the customized checkboxes revealed an invisible focus state; a lighter background for checked-and-focused controls made the change visible. #accessibility #forms #interaction-states

## Quotes

- [5:34](https://www.youtube.com/watch?v=kOedGSQeH9A&t=334s) "start with sort of the most verbose deep API possible make that work"
- [1:37:08](https://www.youtube.com/watch?v=kOedGSQeH9A&t=5828s) "I'd like for it to be simpler but it's not"
