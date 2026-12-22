---
guru: refactoring-ui
id: S6-q5BheEYU
title: "Refactoring UI: Bad About"
date: 20180410
kind: video
format: teaching
value: high
channel: @steveschoger
duration: 14:29
url: https://www.youtube.com/watch?v=S6-q5BheEYU
transcript: youtube-captions
tags: [components, design-process, layout, typography, spacing, visual-hierarchy, icons, content-design, forms, interaction, alignment, information-architecture, consistency, color, shadows, navigation, accessibility, buttons, conversion, grid, design-systems, branding, community]
---

# Refactoring UI: Bad About

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20180410 · 14:29 · [watch](https://www.youtube.com/watch?v=S6-q5BheEYU)

This video redesigns Bad About’s topic page to make community posts easier to read, scan, and navigate without substantially changing its functionality. It demonstrates practical improvements to content width, spacing, voting controls, action hierarchy, accessible button colors, navigation, grayscale consistency, and typography.

## Lessons

- [0:32](https://www.youtube.com/watch?v=S6-q5BheEYU&t=32s) Isolate one repeated content panel, refine it, then apply the changes across the page. Why: Removing surrounding UI reduces distraction while working through the details of a reusable component. #components #design-process #layout
- [1:02](https://www.youtube.com/watch?v=S6-q5BheEYU&t=62s) Give post titles two-thirds of the panel width and voting one-third; reduce title text from 20px to 18px and increase line height. Why: Long titles need more reading width, while slightly smaller text and looser line spacing make the crowded panel more comfortable. #layout #typography #spacing
- [1:33](https://www.youtube.com/watch?v=S6-q5BheEYU&t=93s) Group author, date, and action icons together, and make filled icons smaller and lighter than nearby text. Why: Scattered metadata looks disorganized, and solid icons appear visually heavier than text at comparable sizes. #components #visual-hierarchy #icons
- [2:05](https://www.youtube.com/watch?v=S6-q5BheEYU&t=125s) Consider making descriptions optional when contributors mostly repeat the title. Why: The existing posts frequently duplicate the title in the description, adding content without adding information. #content-design #forms
- [2:35](https://www.youtube.com/watch?v=S6-q5BheEYU&t=155s) Replace a prominent expand button with a subtle text link inline with the post title. Why: The title supplies the reason to continue reading, so an adjacent link keeps expansion clear without competing with the content. #components #visual-hierarchy #interaction
- [3:07](https://www.youtube.com/watch?v=S6-q5BheEYU&t=187s) Stack voting arrows vertically and increase the vote value’s size and contrast. Why: Stacking saves horizontal space, while a stronger value can be understood at a glance. #components #layout #visual-hierarchy
- [3:37](https://www.youtube.com/watch?v=S6-q5BheEYU&t=217s) Use uppercase to emphasize small repeated labels, but add letter spacing. Why: Uppercase provides emphasis without large text, while extra spacing helps compensate for less varied letter shapes. #typography #spacing #visual-hierarchy
- [3:37](https://www.youtube.com/watch?v=S6-q5BheEYU&t=217s) Left-align voting information with the post layout and align its labels to the title’s first-line baseline. Why: Centered voting information appears to float; consistent alignment gives it a clear position in the panel. #alignment #layout #components
- [4:08](https://www.youtube.com/watch?v=S6-q5BheEYU&t=248s) Move identical help information into a shared help control instead of repeating it on every row. Why: Each repeated icon contains the same explanation, so removing duplicates frees space without losing information. #components #information-architecture #spacing
- [5:09](https://www.youtube.com/watch?v=S6-q5BheEYU&t=309s) Increase reading width before assuming that generous vertical padding will make a list too tall. Why: In this redesign, fewer wrapped title lines reduce total content height despite increased padding inside each panel. #spacing #layout #typography
- [5:40](https://www.youtube.com/watch?v=S6-q5BheEYU&t=340s) Give a list’s header and load-more control the same surface treatment as its content, and reuse existing corner radii. Why: A consistent background makes the section feel like one group, while matching radii keeps component styling coherent. #components #consistency #visual-hierarchy
- [6:10](https://www.youtube.com/watch?v=S6-q5BheEYU&t=370s) Place important content on white surfaces over a gray page background, using layered shadows instead of a border. Why: Gray panels on white appeared recessed; reversing the surfaces makes the main content stand out, and layered shadows look more natural. #color #visual-hierarchy #shadows
- [6:40](https://www.youtube.com/watch?v=S6-q5BheEYU&t=400s) Expose below-the-fold sections through persistent side navigation with anchor links. Why: The additional categories were not apparent on arrival, and persistent navigation makes them discoverable while scrolling. #navigation #information-architecture #layout
- [7:10](https://www.youtube.com/watch?v=S6-q5BheEYU&t=430s) Move the page title to the upper left and the main action to the upper right when the sidebar needs room for navigation. Why: Relocating existing information clears the sidebar and replaces inconsistent alignment with a more organized page structure. #layout #alignment #navigation
- [7:41](https://www.youtube.com/watch?v=S6-q5BheEYU&t=461s) If white text fails contrast on an orange button, try a lighter orange or yellow surface with dark, warm-toned text. Why: Darkening orange enough for white text can make it look brown; a lighter surface preserves the color relationship while supporting dark text. #color #accessibility #buttons
- [8:12](https://www.youtube.com/watch?v=S6-q5BheEYU&t=492s) Choose one primary action for the page and give supporting actions, such as sign-in, a quieter secondary treatment. Why: Multiple prominent actions compete and make the page’s purpose harder to understand. #visual-hierarchy #buttons #conversion
- [9:12](https://www.youtube.com/watch?v=S6-q5BheEYU&t=552s) Use a 12-column grid for a centered layout: three columns for navigation and nine for content, with content panels split two-thirds to one-third (*12-column grid*). Why: Twelve columns divide cleanly into halves, thirds, and quarters, making nested proportions easy to organize. #layout #grid #alignment
- [9:43](https://www.youtube.com/watch?v=S6-q5BheEYU&t=583s) Show section post counts in navigation and distinguish the active section with a light background and a small color accent. Why: Counts reveal content hidden behind expansion controls, while restrained color makes the current section easy to locate. #navigation #color #visual-hierarchy
- [10:15](https://www.youtube.com/watch?v=S6-q5BheEYU&t=615s) Try gray-filled inputs on a white header to separate fields without visible borders. Why: The background contrast supplies the field boundary and produces a cleaner treatment. #forms #color #components
- [10:46](https://www.youtube.com/watch?v=S6-q5BheEYU&t=646s) Make button labels distinguish their actual actions, and change action prominence according to the page’s purpose. Why: The topic-discovery control competed with posting here, although it could reasonably be primary on the topic-browsing page. #content-design #buttons #visual-hierarchy
- [11:47](https://www.youtube.com/watch?v=S6-q5BheEYU&t=707s) Start with three text-and-icon grays: dark for primary content, lighter for secondary text, and a third for icons. Why: The existing mix of neutral and blue-tinted grays makes both the interface and its code less consistent; neutral grays also suit this warm orange palette better. #color #design-systems #consistency
- [12:18](https://www.youtube.com/watch?v=S6-q5BheEYU&t=738s) Use the logo’s typeface as a starting point, then find complementary fonts by inspecting real examples on Fonts In Use. Why: Seeing Proxima Nova paired with Freight Sans revealed a combination he would not have considered independently. #typography #branding #design-process

## Cases

- [0:00](https://www.youtube.com/watch?v=S6-q5BheEYU) **Bad About, a community for sharing product and service drawbacks**: The topic page has cramped posts, competing actions, inconsistent styling, and additional categories that are easy to miss. → Widen and reorganize the post panels, prioritize the new-post action, and add persistent section navigation. Unify surface treatments, grays, spacing, and typography while preserving the page’s core functionality. #community #layout #navigation #visual-hierarchy

## Quotes

- [8:12](https://www.youtube.com/watch?v=S6-q5BheEYU&t=492s) "I like to have just one primary action on a page"
- [9:12](https://www.youtube.com/watch?v=S6-q5BheEYU&t=552s) "for centered layouts like this I almost always work with the 12 column grid"
