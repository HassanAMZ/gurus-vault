---
guru: refactoring-ui
id: 5byxwJce6zc
title: "Designing with Tailwind CSS: Making Text Content Feel Designed"
date: 20190810
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 11:57
url: https://www.youtube.com/watch?v=5byxwJce6zc
transcript: youtube-captions
tags: [typography, tailwind, components, color, visual-hierarchy, spacing, pricing, layout, content]
---

# Designing with Tailwind CSS: Making Text Content Feel Designed

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20190810 · 11:57 · [watch](https://www.youtube.com/watch?v=5byxwJce6zc)

This video shows how to make a plain card feel designed using typography, color, spacing, and content order in Tailwind CSS. It also demonstrates testing long titles and choosing between tighter wrapping and truncation to keep collections of cards visually consistent.

## Lessons

- [0:00](https://www.youtube.com/watch?v=5byxwJce6zc) Set shared typography defaults on the project’s root element rather than styling every component independently. Why: A top-level application element, body, or HTML element provides a common starting point for the text throughout the project. #typography #tailwind #components
- [0:30](https://www.youtube.com/watch?v=5byxwJce6zc&t=30s) Consider Tailwind’s antialiased utility as part of the project’s typography defaults. Why: He prefers regular antialiasing over subpixel antialiasing for its appearance on high-DPI displays. #typography #tailwind
- [1:00](https://www.youtube.com/watch?v=5byxwJce6zc&t=60s) Try gray-900 instead of pure black for the default text color. Why: The nearly black gray feels softer and less visually harsh while remaining dark. #color #typography
- [1:31](https://www.youtube.com/watch?v=5byxwJce6zc&t=91s) Establish the card title with semibold weight and text-lg, checking adjacent scale options before settling. Why: Bold feels too heavy and text-xl too large in this example; testing neighboring options makes the chosen treatment easier to judge. #visual-hierarchy #typography #tailwind
- [2:31](https://www.youtube.com/watch?v=5byxwJce6zc&t=151s) When the title is already dark enough, strengthen its hierarchy by making surrounding metadata quieter. Why: Lightening the title would weaken it; gray-600 metadata creates separation without the readability loss he sees with gray-500. #visual-hierarchy #color #typography
- [3:33](https://www.youtube.com/watch?v=5byxwJce6zc&t=213s) For short, very small metadata, try uppercase semibold text with modest letter spacing such as tracking-wide. Why: Extra weight helps small text, while added letter spacing keeps uppercase characters from feeling crowded. #typography #spacing #tailwind
- [4:35](https://www.youtube.com/watch?v=5byxwJce6zc&t=275s) Give the price more prominence by styling its billing-period suffix separately with gray-600 and text-sm. Why: The billing interval remains available, but reducing its emphasis makes the price easier to distinguish without enlarging it. #pricing #visual-hierarchy #typography
- [5:36](https://www.youtube.com/watch?v=5byxwJce6zc&t=336s) Try moving compact metadata above the title as an eyebrow rather than stacking every detail below it (*Eyebrow text treatment*). Why: Placing the strongest text between quieter information makes this card feel more balanced. #layout #visual-hierarchy #components
- [6:07](https://www.youtube.com/watch?v=5byxwJce6zc&t=367s) Separate the rating into its own group with top spacing, and give supporting review details the same muted treatment as other secondary text. Why: The rating initially feels cramped; mt-4 provides separation, while consistent gray-600 and text-sm styling clarifies which details are secondary. #spacing #components #visual-hierarchy
- [7:40](https://www.youtube.com/watch?v=5byxwJce6zc&t=460s) Use a readable accent color and moderate weight to highlight an important rating. Why: Teal-500 looks too light, teal-600 is easier to read, and semibold adds emphasis without the excessive weight of bold. #color #typography #visual-hierarchy
- [8:12](https://www.youtube.com/watch?v=5byxwJce6zc&t=492s) Test components with awkward sample data, especially titles long enough to wrap. Why: The short sample title hides spacing and height problems that become obvious with a longer property name. #components #content #layout
- [8:43](https://www.youtube.com/watch?v=5byxwJce6zc&t=523s) Keep wrapped title lines visually closer together than the title is to neighboring content. Why: When internal and external spacing look equal, the title and price can read as one continuous block; tighter leading and a small margin restore grouping. #spacing #typography #visual-hierarchy
- [9:44](https://www.youtube.com/watch?v=5byxwJce6zc&t=584s) Prefer top margins when you want spacing utilities to move the element receiving the class. Why: He finds this easier to reason about than adding bottom margin to one element to push later content away. #spacing #tailwind #layout
- [10:44](https://www.youtube.com/watch?v=5byxwJce6zc&t=644s) For a collection of cards that should stay the same height, consider truncating titles instead of allowing inconsistent wrapping. Why: A mix of single-line and multiline titles produces uneven cards; Tailwind’s truncate utility replaces overflowing text with an ellipsis. #components #layout #typography #tailwind

## Quotes

- [2:31](https://www.youtube.com/watch?v=5byxwJce6zc&t=151s) "we actually need to focus on sort of de-emphasizing some of the surrounding content"
- [8:12](https://www.youtube.com/watch?v=5byxwJce6zc&t=492s) "accounting for sort of awkward sample data"
