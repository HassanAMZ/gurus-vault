---
guru: refactoring-ui
id: qKRq-tFixWE
title: "Building some empty states for Tailwind UI"
date: 20210708
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:07:06
url: https://www.youtube.com/watch?v=qKRq-tFixWE
transcript: youtube-captions
tags: [empty-states, onboarding, components, accessibility, typography, spacing, visual-hierarchy, layout, tailwind, color, flexbox, responsive, buttons, testing, forms, mobile, semantics, alignment, navigation, css, interaction, focus, css-grid]
---

# Building some empty states for Tailwind UI

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20210708 · 1:07:06 · [watch](https://www.youtube.com/watch?v=qKRq-tFixWE)

Adam builds three Tailwind UI empty states: suggested teammates, project templates, and a grid of recommended teammates. The stream demonstrates practical layout, spacing, responsive behavior, and accessibility techniques, including screen-reader testing and making entire rows clickable without overly verbose link labels.

This is a 1:07:06 video. These are selected points only; watch it for the full teaching.

## Lessons

- [3:03](https://www.youtube.com/watch?v=qKRq-tFixWE&t=183s) Give empty states an actionable starting point, such as suggested teammates or project templates. Why: The examples help users create their first content instead of merely reporting that nothing exists. #empty-states #onboarding #components
- [6:40](https://www.youtube.com/watch?v=qKRq-tFixWE&t=400s) Choose a reusable component's heading level according to the page where it will appear. Why: An isolated component cannot know the surrounding heading structure; he uses an h2 while assuming a larger page heading exists. #accessibility #components #typography
- [10:50](https://www.youtube.com/watch?v=qKRq-tFixWE&t=650s) Use different spacing scales within and between sections: 4–8 pixels around introductory text, then 40 pixels before recommendations. Why: The implementation keeps related introductory elements close together while separating the recommendation section. #spacing #visual-hierarchy #layout
- [15:58](https://www.youtube.com/watch?v=qKRq-tFixWE&t=958s) Normalize incidental design measurements to spacing tokens, such as changing 15-pixel row padding to 16 pixels. Why: He treats the off-scale measurement as unintentional and implements it with py-4, alongside 40-pixel avatars and 12-pixel gaps. #spacing #tailwind #components
- [17:03](https://www.youtube.com/watch?v=qKRq-tFixWE&t=1023s) Check secondary text colors against their actual backgrounds rather than choosing a pale gray by appearance alone. Why: He uses gray-500 as the lightest default gray they have found suitable for text on white and tests combinations that look questionable. #color #accessibility #typography
- [20:08](https://www.youtube.com/watch?v=qKRq-tFixWE&t=1208s) Structure recommendation rows as two flex groups: identity information on one side and a non-shrinking action on the other. Why: Nested flex containers with justify-between make the grouping explicit and keep the action positioned independently of the text. #layout #flexbox #components
- [21:17](https://www.youtube.com/watch?v=qKRq-tFixWE&t=1277s) For truncating text inside a flex row, give the text container min-w-0 and flex-1, and prevent the avatar from shrinking. Why: Truncation initially fails until the text container is allowed to shrink; the revised layout preserves alignment with long names. #flexbox #typography #responsive
- [22:51](https://www.youtube.com/watch?v=qKRq-tFixWE&t=1371s) Add the person's name as screen-reader-only text inside each repeated invitation button. Why: Otherwise keyboard users hear identical action labels; VoiceOver testing confirms that the revised buttons announce who will be invited. #accessibility #buttons #testing
- [24:53](https://www.youtube.com/watch?v=qKRq-tFixWE&t=1493s) Keep mobile input text at least 16 pixels, even if desktop inputs use 14 pixels. Why: On iOS, focusing an input with text smaller than 16 pixels triggers browser zoom. #forms #mobile #typography
- [25:24](https://www.youtube.com/watch?v=qKRq-tFixWE&t=1524s) Keep external padding out of reusable components and let the containing page supply it. Why: Bundled outer whitespace makes placement harder and can compound with spacing already supplied by the host layout. #components #spacing #layout
- [30:32](https://www.youtube.com/watch?v=qKRq-tFixWE&t=1832s) Choose links for template options that navigate and buttons for options that open an in-page interaction. Why: The same visual template selector could lead to another URL or open a modal, so the element depends on the application's behavior. #semantics #components #accessibility
- [36:17](https://www.youtube.com/watch?v=qKRq-tFixWE&t=2177s) Use self-center to center a chevron independently within an otherwise top-aligned flex row. Why: It achieves the intended alignment with fewer classes than stretching the chevron's parent and centering its contents. #flexbox #alignment #components
- [38:50](https://www.youtube.com/watch?v=qKRq-tFixWE&t=2330s) Avoid making a descriptive card's entire contents its link label when users mainly need to scan option names. Why: VoiceOver reads both the title and description when the whole card is an anchor, making keyboard navigation unnecessarily verbose. #accessibility #navigation #components
- [39:51](https://www.youtube.com/watch?v=qKRq-tFixWE&t=2391s) Make a whole row clickable by adding an absolute inset-0 span inside its title link and positioning the row relatively. Why: The overlay expands the click target while keeping the accessible link text and focus indicator on the title; he hides the empty span from screen readers. #accessibility #css #interaction
- [40:22](https://www.youtube.com/watch?v=qKRq-tFixWE&t=2422s) Consider retaining native browser focus styles when they clearly identify the focused link. Why: In this implementation, the native indicator is familiar to keyboard users and does not appear on mouse clicks. #accessibility #focus #interaction
- [41:22](https://www.youtube.com/watch?v=qKRq-tFixWE&t=2482s) Prefer a subtle chevron hover change when a full-row background would expose awkward edge spacing. Why: The background treatment puts the icon against the highlighted area's edge, while adding an inset would weaken the resting layout. #interaction #spacing #visual-hierarchy
- [59:00](https://www.youtube.com/watch?v=qKRq-tFixWE&t=3540s) Use a one-column grid with a 16-pixel gap when the same collection will become two columns at larger widths. Why: Starting with grid makes the later column change straightforward without changing the collection's layout model. #css-grid #responsive #spacing
- [1:00:39](https://www.youtube.com/watch?v=qKRq-tFixWE&t=3639s) When replacing a card-button's native outline, provide a visible replacement: a 2-pixel ring with a 2-pixel offset. Why: He implements the designed keyboard-focus treatment with an indigo-500 ring rather than removing the outline without an alternative. #accessibility #focus #buttons
- [1:01:43](https://www.youtube.com/watch?v=qKRq-tFixWE&t=3703s) Choose responsive breakpoints by checking whether the actual cards fit, not just by applying a standard breakpoint automatically. Why: He tests two columns at 640 pixels, checks the content, and then adjusts the surrounding width and form layout. #responsive #layout #testing

## Quotes

- [38:50](https://www.youtube.com/watch?v=qKRq-tFixWE&t=2330s) "I wouldn't make this whole thing a link."
- [53:07](https://www.youtube.com/watch?v=qKRq-tFixWE&t=3187s) "when you screw it up enough times, you just never ever forget."
