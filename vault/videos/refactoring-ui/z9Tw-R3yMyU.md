---
guru: refactoring-ui
id: z9Tw-R3yMyU
title: "Building *another* blog section for Tailwind UI"
date: 20200324
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 25:11
url: https://www.youtube.com/watch?v=z9Tw-R3yMyU
transcript: youtube-captions
tags: [components, forms, tailwind, spacing, typography, design-systems, buttons, color, interaction, accessibility, responsive, layout, testing, links, visual-hierarchy, css-grid, alignment, css]
---

# Building *another* blog section for Tailwind UI

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20200324 · 25:11 · [watch](https://www.youtube.com/watch?v=z9Tw-R3yMyU)

Adam builds a responsive blog section with an email signup form, translating Steve’s design into Tailwind components. The stream covers consistent spacing, form sizing and interaction states, accessible focus indicators, and testing layouts around responsive breakpoints.

## Lessons

- [3:13](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=193s) Start a new signup form by adapting an existing newsletter component rather than rebuilding its markup. Why: He finds a similar form in the component library, copies it, and adjusts its wrapper and control sizes. #components #forms #tailwind
- [4:51](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=291s) Build the compact 42px controls with 16px horizontal padding, 8px vertical padding, and 24px line height. Why: He uses px-4, py-2, leading-6, and text-base to match the smaller control size in the design. #forms #spacing #typography #tailwind
- [5:27](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=327s) Round an isolated 10px gap to the existing 12px spacing token instead of introducing a custom value. Why: He treats the mockup’s 10px gap as outside the spacing scale and substitutes a supported value. #spacing #design-systems #tailwind
- [6:00](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=360s) Give a dark button distinct hover and pressed states: gray-800 normally, gray-700 on hover, and gray-900 when active. Why: The lighter hover and darker pressed colors make interaction states visibly different from the default. #buttons #color #interaction
- [7:38](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=458s) Give an email input an accessible name even when its visible prompt is only placeholder text. Why: He checks that the copied input already has an aria-label before considering the form ready. #accessibility #forms #components
- [8:10](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=490s) Begin responsive testing at 320px wide rather than assuming the desktop layout will shrink cleanly. Why: He uses an iPhone SE-sized viewport as his usual starting point and checks the section’s spacing there. #responsive #layout #testing
- [12:01](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=721s) Keep the browser’s link focus outline unless you provide an adequate replacement; an underline alone is not enough. Why: An accessibility consultant advised against his previous underline-only focus treatment, so he restores the default outline. #accessibility #links #interaction
- [13:02](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=782s) Pay particular attention to the appearance of focus states on buttons and inputs, not just links. Why: He notes that buttons and inputs can remain visibly focused during mouse use, making their focus styling more prominent. #accessibility #forms #buttons
- [13:32](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=812s) Separate article metadata, headlines, and descriptions with both typography and contrast. Why: He uses small muted dates, larger semibold dark headlines, and regular muted body text to establish distinct reading levels. #typography #visual-hierarchy #color
- [14:36](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=876s) Use a one-column grid for stacked article previews so the same structure can become a two-column layout later. Why: A 64px grid gap supplies the initial vertical spacing without adding separate margins to each article. #css-grid #spacing #responsive
- [15:07](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=907s) Test immediately below a breakpoint, such as 639px before a 640px transition. Why: The widest version of the current layout exposes awkward stretching and helps reveal where a max-width is needed. #responsive #testing #layout
- [15:40](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=940s) Evaluate a centered, narrow section against adjacent sections before committing to its alignment. Why: He questions whether a centered 512px block would look inconsistent beneath content that reaches the page edges. #layout #alignment #responsive
- [16:52](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=1012s) At 1024px, expand the section’s container and switch the article list to two columns. Why: He identifies that width as the point where the content can fit side by side instead of remaining in a narrow centered stack. #responsive #css-grid #layout
- [17:29](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=1049s) Set row and column gaps independently when the design needs different horizontal and vertical rhythms. Why: The desktop article grid calls for 20px between columns but 48px between rows, so he uses separate gap utilities. #css-grid #spacing #tailwind
- [24:09](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=1449s) Allow bordered form controls to sit 2px outside the spacing grid rather than forcing fixed heights everywhere. Why: The top and bottom borders add 2px to the content-and-padding height, while textareas need to support dynamic heights. #forms #spacing #css #design-systems

## Quotes

- [12:32](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=752s) "he recommends just leaving the browser outline there"
- [15:07](https://www.youtube.com/watch?v=z9Tw-R3yMyU&t=907s) "usually I check 639 to make sure like things don't look weird in any way"
