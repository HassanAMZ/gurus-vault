---
guru: refactoring-ui
id: ZJj7uNdzPpM
title: "Refactoring UI: WSS"
date: 20180515
kind: video
format: teaching
value: high
channel: @steveschoger
duration: 14:53
url: https://www.youtube.com/watch?v=ZJj7uNdzPpM
transcript: youtube-captions
tags: [navigation, scrolling, tables, backgrounds, visual-hierarchy, color, contrast, branding, spacing, layout, deadlines, components, icons, sizing, affordances, dropdowns, shadows, tabs, comparison, readability, pricing, content-design, grouping, forms, interaction, typography, font-selection, font-weight, mobile, prioritization, accordions, prototyping, health-benefits]
---

# Refactoring UI: WSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20180515 · 14:53 · [watch](https://www.youtube.com/watch?v=ZJj7uNdzPpM)

Steve redesigns a student health-benefits page to make deadlines, navigation, and plan comparisons easier to understand. He demonstrates practical improvements to visual hierarchy, background images, icons, comparison tables, and typography, then weighs mobile layouts for dense information.

## Lessons

- [0:30](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=30s) For information-heavy pages, use normal document scrolling instead of fixed scroll stops and nested, fixed-height tables. Why: Forced scrolling and tabs that unexpectedly jump between sections make navigation jarring and create awkward internal scrollbars. #navigation #scrolling #tables
- [1:01](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=61s) Remove photography behind dense comparison content, but retain it in the header when it adds useful context or personality. Why: The campus image distracts from plan details, while its presence in the header helps identify the selected school. #backgrounds #visual-hierarchy #tables
- [1:32](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=92s) Desaturate a header photograph and apply a bold brand-color overlay with multiply blending. Why: This treatment gives foreground content stronger contrast while retaining the photograph and the school's visual identity. #color #contrast #branding
- [2:02](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=122s) After condensing a layout, remove navigation that duplicates links now visible near the top. Why: Bringing the tabs above the fold makes the separate colorful navigation redundant and leaves it competing with important header content. #navigation #spacing #visual-hierarchy
- [2:34](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=154s) Express the site's hierarchy through placement: put the company identity above the school-specific page title. Why: The company is the parent of the school selection, so reversing their visual positions makes the structure confusing. #layout #navigation #visual-hierarchy
- [3:04](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=184s) Give deadline-sensitive actions more prominence than routine navigation links. Why: Opt-in and opt-out deadlines determine when students can change coverage, making them more important than general shortcuts. #visual-hierarchy #deadlines #navigation
- [3:34](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=214s) Group header links and deadline actions into two rows on one dark panel, with smaller text-only shortcuts above a taller status row. Why: Removing shortcut icons and giving deadline labels and remaining days more space creates a clear priority order in a compact area. #components #spacing #visual-hierarchy
- [4:06](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=246s) To give a small UI icon more presence, keep its intended size and place it inside a larger circle. Why: Low-detail icons designed for in-app use do not necessarily look good when enlarged. #icons #components #sizing
- [5:08](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=308s) Add a directional arrow when a status display also acts as a navigation link. Why: The deadline panels communicate status but do not otherwise look clickable. #affordances #icons #navigation
- [5:38](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=338s) Place school-specific navigation below the global company bar rather than beside the company logo. Why: Links shown alongside the company identity appear global even when they belong to the selected school. #navigation #layout #visual-hierarchy
- [6:10](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=370s) Use direct links for common destinations and a More dropdown for the remaining sections instead of duplicating an overview link. Why: Existing shortcuts already reach the overview page's popular sections, but users still need access to the sections not shown. #navigation #dropdowns #components
- [6:40](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=400s) Contain a busy white table with an off-white page background and a subtle shadow. Why: Removing the background photograph also removes the table's visible boundary, so a quieter treatment must restore that separation. #tables #color #shadows
- [6:40](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=400s) Reserve a small color accent for the selected tab instead of giving every tab a strong color. Why: A rainbow of tabs obscures the active state and pulls attention away from the comparison; a small accent preserves playfulness. #tabs #color #visual-hierarchy
- [7:42](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=462s) Build comparisons with shared table rows rather than independently flowing columns. Why: When text wraps in only one independent column, equivalent benefits stop lining up and become harder to compare. #tables #comparison #layout
- [8:13](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=493s) Give dense comparison rows generous vertical padding; the redesign uses cells about 60 pixels high. Why: Extra breathing room makes the bordered table less cramped and easier to scan. #spacing #tables #readability
- [8:13](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=493s) Put repeated feature labels in one dedicated column instead of repeating them beside every plan's values. Why: Repeating the same labels across plans creates unnecessary text and visual clutter, a problem he also sees in pricing sections. #tables #pricing #content-design
- [8:43](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=523s) Turn comparison-section headings into shorter, gray-background rows without internal horizontal dividers. Why: This distinguishes category headings from data rows and frees the first column to hold feature labels. #tables #grouping #visual-hierarchy
- [9:16](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=556s) Let users select a plan directly within the comparison view rather than opening an overlay that repeats it. Why: The original selection path is unclear and requires users to revisit essentially the same information. #forms #comparison #interaction
- [9:46](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=586s) Choose a UI typeface that echoes the brand's personality while remaining clean and legible. Why: The rounded, playful logo suggests a similarly approachable font rather than selecting a familiar font without considering the brand. #typography #branding #readability
- [10:17](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=617s) Start a UI-font search with paragraph-suitable sans serifs, excluding unusually heavy, narrow, or wide options. Why: Filtering by practical reading characteristics reduces the search to a manageable set before judging personality. #typography #readability #font-selection
- [10:48](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=648s) Revisit font sizes and weights after changing typefaces instead of retaining the old settings unchanged. Why: Typefaces differ in apparent weight; the chosen Museo Sans looks heavier than many alternatives. #typography #sizing #font-weight
- [11:18](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=678s) On mobile, move low-priority company and social links to the footer and collapse page navigation. Why: Students primarily need plan information, and mobile lacks the desktop space that makes secondary header links tolerable. #mobile #navigation #prioritization
- [11:48](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=708s) For long mobile comparison sections, weigh an accordion against a compact section dropdown. Why: A dropdown saves space, but an accordion avoids repeatedly scrolling back to the top to change sections. #mobile #accordions #navigation
- [12:18](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=738s) When a comparison table cannot fit on mobile, prioritize efficient movement through it rather than preserving desktop-style scanning. Why: The full set of plan details cannot fit in one mobile view, so the interaction goal must change. #mobile #tables #interaction
- [12:49](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=769s) Use horizontal table scrolling when plan-switching tabs would conflict with existing tabs and stacked columns would create excessive vertical scrolling. Why: Both alternative patterns have specific drawbacks for this long, already-tabbed comparison page. #mobile #tables #scrolling
- [13:19](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=799s) Signal horizontal overflow with faded or deliberately clipped content, then prototype the interaction on a device. Why: Users need a hint that the table scrolls sideways, and the proposed layout still needs testing to judge how it feels. #mobile #affordances #prototyping

## Cases

- [0:00](https://www.youtube.com/watch?v=ZJj7uNdzPpM) **Canadian student health-benefits provider We Speak Student**: Its plan-details page combines disruptive scrolling, competing navigation and status elements, and difficult-to-compare coverage columns. → Replace forced scrolling with one continuous page, prioritize enrollment deadlines, and rebuild the comparison as an aligned table with shared labels and direct plan selection. For mobile, simplify the header and use accordion sections with horizontally scrollable tables. #health-benefits #tables #visual-hierarchy #mobile

## Quotes

- [10:48](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=648s) "fonts are not necessarily transferable"
- [11:18](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=678s) "there's no one-size-fits-all way of doing this"
- [12:18](https://www.youtube.com/watch?v=ZJj7uNdzPpM&t=738s) "tables are really tricky on mobile"
