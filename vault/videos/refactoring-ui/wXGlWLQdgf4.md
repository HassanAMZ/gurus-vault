---
guru: refactoring-ui
id: wXGlWLQdgf4
title: "Working on Tailwind CSS: Customizing default variant placement"
date: 20190215
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 33:18
url: https://www.youtube.com/watch?v=wXGlWLQdgf4
transcript: youtube-captions
tags: [tailwind, css, variants, components, configuration, testing, development, workflow, architecture, refactoring, arrays, javascript, compatibility, tooling, postcss, code-review]
---

# Working on Tailwind CSS: Customizing default variant placement

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20190215 · 33:18 · [watch](https://www.youtube.com/watch?v=wXGlWLQdgf4)

This live-coding session adds control over where Tailwind’s unmodified utilities appear relative to generated variants, allowing custom variants to remain overridable by ordinary utility classes. It also demonstrates writing a failing test, normalizing inputs to simplify implementation, refactoring against the PostCSS mutation model, and checking generated CSS before submitting a pull request.

## Lessons

- [2:07](https://www.youtube.com/watch?v=wXGlWLQdgf4&t=127s) Treat the variant list as an ordering instruction for generated CSS, not merely a list of enabled states. Why: Reversing hover and focus in the configuration reverses their output order. #tailwind #css #variants
- [3:43](https://www.youtube.com/watch?v=wXGlWLQdgf4&t=223s) Generate a custom children variant before ordinary utilities when individual children need to override its styling. Why: In the example, generating the children background rule last makes it defeat a child’s own background utility. #css #components #variants
- [4:47](https://www.youtube.com/watch?v=wXGlWLQdgf4&t=287s) Use an explicit default entry in the variant list to position unmodified utilities among other variants. Why: This provides ordering control without requiring users to specify default when they want the existing behavior. #tailwind #configuration #variants
- [6:23](https://www.youtube.com/watch?v=wXGlWLQdgf4&t=383s) Build a regression test by adapting a nearby ordering test and changing both its input and expected CSS. Why: The existing variant-order test supplies almost everything needed to specify the new behavior. #testing #css #development
- [6:54](https://www.youtube.com/watch?v=wXGlWLQdgf4&t=414s) Run only the new test while implementing the feature, and confirm that it fails before changing production code. Why: Filtering to one test exposes the missing default-variant implementation without unrelated test output. #testing #workflow #development
- [9:27](https://www.youtube.com/watch?v=wXGlWLQdgf4&t=567s) Represent the default utility as a variant that makes no changes, rather than maintaining separate output logic. Why: An identity variant lets ordinary utilities and modified utilities pass through the same generation pipeline. #architecture #refactoring #variants
- [10:29](https://www.youtube.com/watch?v=wXGlWLQdgf4&t=629s) Normalize the variant list once: preserve an explicit default position, or prepend default when it is absent. Why: The generator can then assume default is present instead of branching between two processing paths. #architecture #configuration #refactoring
- [16:18](https://www.youtube.com/watch?v=wXGlWLQdgf4&t=978s) Get the straightforward conditional implementation passing before trying to make it more declarative. Why: He first verifies the feature, then runs the entire test file and suite before simplifying the code. #testing #refactoring #workflow
- [18:01](https://www.youtube.com/watch?v=wXGlWLQdgf4&t=1081s) Do not prepend default and deduplicate if an existing default entry must retain its chosen position. Why: Deduplication would keep the newly prepended occurrence and discard the later occurrence the user intentionally placed. #configuration #arrays #refactoring
- [19:34](https://www.youtube.com/watch?v=wXGlWLQdgf4&t=1174s) Check compatibility against the code’s actual runtime before rejecting a native JavaScript method. Why: This code runs in Node rather than a browser, so Internet Explorer’s lack of Array.includes is irrelevant. #javascript #compatibility #tooling
- [24:18](https://www.youtube.com/watch?v=wXGlWLQdgf4&t=1458s) Implement the default variant with an empty callback when the API works by mutating a supplied container. Why: PostCSS uses the resulting container; leaving it untouched preserves the utility without reconstructing selectors or returning a value. #postcss #architecture #refactoring
- [26:26](https://www.youtube.com/watch?v=wXGlWLQdgf4&t=1586s) Inspect generated CSS as well as passing tests to verify the feature’s actual output. Why: The built file visibly places the hover background utility before the unmodified utility when configured that way. #testing #css #tooling
- [27:33](https://www.youtube.com/watch?v=wXGlWLQdgf4&t=1653s) Exclude unrelated whitespace changes from a feature pull request. Why: He notices incidental formatting changes during diff review and keeps them out of the variant-placement change. #workflow #code-review #development

## Quotes

- [16:18](https://www.youtube.com/watch?v=wXGlWLQdgf4&t=978s) "I'm just trying to get it passing first"
- [26:26](https://www.youtube.com/watch?v=wXGlWLQdgf4&t=1586s) "it's always nice to look at the actual output"
