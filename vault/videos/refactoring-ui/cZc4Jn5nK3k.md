---
guru: refactoring-ui
id: cZc4Jn5nK3k
title: "Translating a Custom Design System to Tailwind CSS"
date: 20211112
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 10:10
url: https://www.youtube.com/watch?v=cZc4Jn5nK3k
transcript: youtube-captions
tags: [responsive-design, breakpoints, tailwind, design-tokens, configuration, spacing, color, shadows, typography, fonts, inheritance, components, opacity]
---

# Translating a Custom Design System to Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20211112 · 10:10 · [watch](https://www.youtube.com/watch?v=cZc4Jn5nK3k)

The video shows how to translate a Figma style guide into a project-specific Tailwind CSS configuration, covering breakpoints, colors, shadows, and typography. It then applies the generated utilities to a conference website section, demonstrating how a constrained set of design tokens makes implementation more consistent and convenient.

## Lessons

- [1:33](https://www.youtube.com/watch?v=cZc4Jn5nK3k&t=93s) Treat mobile as the default layout and create tablet and desktop breakpoints at 960px and 1248px for this design. Why: The smallest size needs no responsive prefix, and the breakpoint names match the terminology in the designer's typography guide. #responsive-design #breakpoints #tailwind
- [2:03](https://www.youtube.com/watch?v=cZc4Jn5nK3k&t=123s) Put configuration values directly under theme, rather than theme.extend, when the custom scale should replace Tailwind's defaults. Why: Extending screens would retain the default breakpoints; replacing screens leaves only the two variants required by the design. #tailwind #design-tokens #configuration
- [2:33](https://www.youtube.com/watch?v=cZc4Jn5nK3k&t=153s) Check the supplied spacing values before customizing Tailwind's spacing scale. Why: This design's horizontal padding and gutters use multiples of four, so the default spacing scale already covers them. #spacing #design-tokens #tailwind
- [3:03](https://www.youtube.com/watch?v=cZc4Jn5nK3k&t=183s) Replace the default color palette with the seven specified custom colors plus white, preserving the style guide's names and hex values. Why: Those eight colors cover the entire interface, and editor suggestions then expose only project-relevant color utilities. #color #design-tokens #tailwind
- [3:34](https://www.youtube.com/watch?v=cZc4Jn5nK3k&t=214s) Encode the style guide's small and large shadows in the boxShadow configuration. Why: The two supplied shadow values become reusable utilities that match the custom design. #shadows #design-tokens #tailwind
- [4:36](https://www.youtube.com/watch?v=cZc4Jn5nK3k&t=276s) Use fontSize array entries to bundle each font size with its intended line height and letter spacing. Why: A single text-size utility then applies the coordinated typography values instead of requiring three utilities to be matched manually. #typography #design-tokens #tailwind
- [5:07](https://www.youtube.com/watch?v=cZc4Jn5nK3k&t=307s) Register local font files with @font-face rules in the base layer, then define font-family utilities for the custom fonts. Why: The font-face rules make the files available, while the utilities make the families convenient to apply in markup. #typography #fonts #tailwind
- [5:38](https://www.youtube.com/watch?v=cZc4Jn5nK3k&t=338s) Apply the dominant font family to the body and override it only where the design uses the secondary family. Why: Almost the entire example uses Inter, so inheritance avoids repeatedly specifying it while allowing Satoshi on selected elements. #typography #inheritance #tailwind
- [7:10](https://www.youtube.com/watch?v=cZc4Jn5nK3k&t=430s) Implement the section heading with text-2xl at the default size and tablet:text-4xl from the tablet breakpoint upward. Why: The custom scale maps those utilities to the specified 36px mobile heading and 56px tablet and desktop heading. #typography #responsive-design #tailwind
- [8:43](https://www.youtube.com/watch?v=cZc4Jn5nK3k&t=523s) Match the inactive tabs' borders by applying the existing neutral color at 10% opacity. Why: Inspecting the Figma border shows that it uses the same palette color with reduced opacity, not a separate color token. #color #components #opacity

## Quotes

- [3:03](https://www.youtube.com/watch?v=cZc4Jn5nK3k&t=183s) "these eight colors cover everything we need to build this entire ui"
- [4:36](https://www.youtube.com/watch?v=cZc4Jn5nK3k&t=276s) "you can name these font sizes whatever you want in the scale"
