---
guru: refactoring-ui
id: SkTKN38wSEM
title: "Working on Tailwind CSS v1.0"
date: 20190201
kind: stream
format: other
value: high
channel: @AdamWathan
duration: 1:49:23
url: https://www.youtube.com/watch?v=SkTKN38wSEM
transcript: youtube-captions
tags: [tailwind, configuration, defaults, design-systems, documentation, developer-experience, plugins, architecture, testing, refactoring, css, color, maintainability, iteration, api-design, version-control, workflow, javascript, borders]
---

# Working on Tailwind CSS v1.0

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20190201 · 1:49:23 · [watch](https://www.youtube.com/watch?v=SkTKN38wSEM)

Adam works through a proposed Tailwind CSS v1.0 configuration redesign, separating theme settings from framework options and making project configuration describe overrides rather than every default. The stream also demonstrates how he uses integration tests, isolated plugin tests, and incremental refactoring to implement configuration merging and shared color-palette fallbacks.

This is a 1:49:23 video. These are selected points only; watch it for the full teaching.

## Lessons

- [3:08](https://www.youtube.com/watch?v=SkTKN38wSEM&t=188s) Start project configuration with defaults supplied by the framework, and require users to specify only their changes. Why: Conversations with users showed that many wanted to trust Tailwind's defaults rather than maintain a complete configuration themselves. #tailwind #configuration #defaults
- [3:41](https://www.youtube.com/watch?v=SkTKN38wSEM&t=221s) Group colors, fonts, and other design-system settings under a theme section, separate from framework behavior. Why: The original flat structure mixed site appearance with plugin configuration as the framework gained features. #design-systems #configuration #tailwind
- [5:11](https://www.youtube.com/watch?v=SkTKN38wSEM&t=311s) Use documentation to explain built-in utilities and project configuration to record local overrides. Why: Some utilities were never represented in configuration, so using it as a complete reference already forced users to consult two sources. #documentation #configuration #developer-experience
- [7:46](https://www.youtube.com/watch?v=SkTKN38wSEM&t=466s) Keep rarely needed controls documented without including them in every generated configuration. Why: Disabling individual core plugins serves a small minority of users and does not need to clutter the default setup. #configuration #defaults #developer-experience
- [8:16](https://www.youtube.com/watch?v=SkTKN38wSEM&t=496s) Give built-in extensions the same plugin interface as third-party extensions while loading the built-ins automatically. Why: A shared interface supports consistent internals, but making users list every built-in plugin obscures the distinction between core functionality and additions. #plugins #architecture #tailwind
- [13:57](https://www.youtube.com/watch?v=SkTKN38wSEM&t=837s) Protect large refactors with an end-to-end CSS input/output test, then add smaller tests for specific edge cases. Why: The broad sanity test checks that Tailwind still produces the expected stylesheet without depending on its internal organization. #testing #refactoring #css
- [15:31](https://www.youtube.com/watch?v=SkTKN38wSEM&t=931s) Let text, background, and border color settings inherit the shared palette unless users explicitly override them. Why: Adding one theme color should normally make it available across color utilities without repeating the same change in three places. #color #design-systems #configuration
- [16:34](https://www.youtube.com/watch?v=SkTKN38wSEM&t=994s) Write tests around observable behavior rather than mirroring every source file and internal unit. Why: Tests that closely follow implementation structure make it harder to reorganize code while retaining the same behavioral checks. #testing #architecture #refactoring
- [19:42](https://www.youtube.com/watch?v=SkTKN38wSEM&t=1182s) Merge the theme map one level deep so replacing one scale does not erase unrelated theme settings. Why: A custom screens setting should replace the default screens while preserving defaults such as colors and fonts. #configuration #design-systems #testing
- [21:48](https://www.youtube.com/watch?v=SkTKN38wSEM&t=1308s) Use small, realistic configuration examples in tests instead of arbitrary placeholder keys. Why: Real keys cost little extra effort and can make tests more useful when actual configuration behavior changes. #testing #configuration #maintainability
- [35:31](https://www.youtube.com/watch?v=SkTKN38wSEM&t=2131s) Ship a workable configuration model when a more convenient extension mechanism can be added compatibly later. Why: Replacing variant lists is less convenient than extending them, but it does not prevent introducing an extension feature afterward. #iteration #api-design #configuration
- [41:49](https://www.youtube.com/watch?v=SkTKN38wSEM&t=2509s) Review the diff before committing and separate independently meaningful changes. Why: His review catches a demonstration edit that should not ship, and separate commits make specific changes easier to locate later. #refactoring #version-control #workflow
- [56:23](https://www.youtube.com/watch?v=SkTKN38wSEM&t=3383s) Make configurable plugins export a factory that accepts options and returns the function Tailwind executes. Why: Tailwind owns the executed function's arguments; the outer function provides a separate configuration channel through its enclosing scope. #plugins #javascript #api-design
- [1:04:05](https://www.youtube.com/watch?v=SkTKN38wSEM&t=3845s) Check explicitly for missing values when applying defaults instead of treating every falsy value as absent. Why: He wants to avoid fallback logic discarding intentionally supplied values, citing empty-array behavior in PHP as a caution. #configuration #defaults #javascript
- [1:06:15](https://www.youtube.com/watch?v=SkTKN38wSEM&t=3975s) In the Tailwind version being examined, the border utility adds width while preflight supplies the default style and color. Why: Preflight resets every element to a zero-width solid border with the default color, so adding width makes that existing border visible. #borders #css #tailwind
- [1:07:51](https://www.youtube.com/watch?v=SkTKN38wSEM&t=4071s) Do not move a user-facing setting solely to match internal implementation without checking whether it remains intuitive. Why: Moving the default border color into preflight configuration would reflect the code structure but could make the setting harder for users to understand. #api-design #developer-experience #configuration
- [1:22:15](https://www.youtube.com/watch?v=SkTKN38wSEM&t=4935s) Test a utility plugin in isolation by supplying a small fake API that records its registrations. Why: Capturing calls to addUtilities lets him inspect generated styles and variants without running the complete CSS-processing pipeline. #testing #plugins #css
- [1:34:04](https://www.youtube.com/watch?v=SkTKN38wSEM&t=5644s) Test special configuration entries separately from ordinary utility values. Why: Inspection reveals that the default border-color entry is intentionally excluded from generated color classes and is consumed by preflight instead. #testing #borders #configuration

## Quotes

- [16:34](https://www.youtube.com/watch?v=SkTKN38wSEM&t=994s) "your tests are kind of mirroring the implementation"
- [35:31](https://www.youtube.com/watch?v=SkTKN38wSEM&t=2131s) "we can always add an ability to make that experience simpler later"
- [1:07:51](https://www.youtube.com/watch?v=SkTKN38wSEM&t=4071s) "we're exposing implementation details to the user"
