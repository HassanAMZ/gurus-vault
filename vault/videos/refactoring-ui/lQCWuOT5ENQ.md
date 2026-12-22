---
guru: refactoring-ui
id: lQCWuOT5ENQ
title: "Designing a dashboard with AI"
date: 20260409
kind: video
format: teaching
value: high
channel: @steveschoger
duration: 1:01:26
url: https://www.youtube.com/watch?v=lQCWuOT5ENQ
transcript: youtube-captions
tags: [dark-mode, color, visual-hierarchy, prototyping, dashboards, interaction, workflow, tailwind, icons, components, visual-quality, layout, borders, design-systems, alignment, spacing, navigation, date-picker, grouping, consistency, status, typography, readability, data-visualization, charts, tables, badges, saas, responsive-design]
---

# Designing a dashboard with AI

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20260409 · 1:01:26 · [watch](https://www.youtube.com/watch?v=lQCWuOT5ENQ)

Steve redesigns an AI-generated observability dashboard in Claude Code, refining its hierarchy, typography, spacing, charts, tables, navigation, and responsive behavior. He demonstrates how small, specific changes make a dashboard feel more cohesive, while showing how functional prototypes help him think through product interactions.

This is a 1:01:26 video. These are selected points only; watch it for the full teaching.

## Lessons

- [2:04](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=124s) In dark mode, use lighter grays for surfaces that should feel closer and darker grays for surfaces farther back. Why: Differences in surface brightness create depth cues and distinguish foreground panels from the background. #dark-mode #color #visual-hierarchy
- [3:04](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=184s) Make dashboard filters and toggles update realistic fake data before refining their appearance. Why: Working interactions let him inspect how the dashboard changes as users operate its controls. #prototyping #dashboards #interaction
- [3:34](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=214s) Preserve an isolated copy of the starting design before making extensive changes. Why: He wants a reliable before-and-after comparison that subsequent edits cannot accidentally alter. #workflow #prototyping
- [5:08](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=308s) Try Tailwind's neutral gray palette when the default blue-tinted grays give a dashboard an unwanted cast. Why: He prefers a less saturated foundation for this redesign and identifies cool grays as part of its generic AI-generated appearance. #color #tailwind #dark-mode
- [5:38](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=338s) Use icons designed for their displayed size; render Heroicons Micro at its intended 16 × 16 pixels. Why: He finds the original alert icons mushy and prefers not to scale icons away from the dimensions at which he drew them. #icons #components #visual-quality
- [7:41](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=461s) For a flatter dashboard, replace repeated card containers with subtle section dividers. Why: He wants to retain clear divisions while removing the boxed-in appearance he considers dated in this design. #layout #dashboards #visual-hierarchy
- [8:44](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=524s) Use 1-pixel white dividers at 10% opacity rather than opaque gray borders when backgrounds need to show through. Why: Translucent borders allow decorative backgrounds to remain visible instead of clashing with a solid border color. #color #borders #dark-mode
- [9:50](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=590s) Establish global design choices first, then refine the interface systematically from top to bottom. Why: He explicitly separates broad styling changes from a more structured pass through individual sections. #workflow #design-systems
- [14:54](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=894s) Remove a page heading when adjacent navigation already communicates the same location clearly. Why: He finds the dashboard title repetitive because it sits immediately beside the navigation. #navigation #visual-hierarchy #dashboards
- [15:24](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=924s) Combine preset time ranges with a custom date-range picker, keeping the displayed dates synchronized with the selected preset. Why: Users can switch between quick selections and precise ranges without losing visibility into the dates being shown. #date-picker #dashboards #interaction
- [18:48](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=1128s) Place preset ranges and the custom date picker inside one shared container with a small internal divider. Why: They perform the same job, so their visual grouping should communicate that relationship. #grouping #components #visual-hierarchy
- [21:53](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=1313s) Give related dashboard controls a shared style instead of designing each toggle and dropdown independently. Why: He applies the time toggle's pill shape, small text, and regular weight to the environment dropdown and status control. #components #consistency #design-systems
- [22:54](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=1374s) Put an environment's live-status indicator inside its environment dropdown instead of maintaining a separate badge. Why: The status can be communicated within the existing control, eliminating an extra interface element. #components #status #visual-hierarchy
- [24:58](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=1498s) Avoid all-caps dashboard labels when they slow reading; reserve widely tracked uppercase text for deliberate stylistic uses. Why: He finds uppercase metric labels harder to read, while allowing that uppercase monospace can work for marketing eyebrows. #typography #readability #dashboards
- [27:34](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=1654s) Remove redundant left padding from the first metric so it aligns with the rest of the page content. Why: The metric's additional inset breaks the common left edge established by surrounding sections. #alignment #spacing #dashboards
- [31:14](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=1874s) Check semantic colors together before adopting a palette variation; revert choices that make different statuses look too similar. Why: He abandons lime for positive states because it is too close to the yellow warning color. #color #status #data-visualization
- [32:15](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=1935s) Remove chart markers whose meaning is unclear, and try a 1-pixel series line for a more restrained chart. Why: He finds the unexplained dots confusing and wants the chart's visual weight to match the refined interface. #charts #visual-hierarchy #data-visualization
- [37:24](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=2244s) Integrate the chart legend into its metric toggle using small 4 × 4 pixel colored squares. Why: This moves the color key into the existing chart control instead of leaving a separate legend in the plot area. #charts #components #layout
- [40:02](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=2402s) On wide screens, give a detailed table roughly two-thirds of a row and an adjacent event feed the remaining third. Why: The table needs more horizontal space, while events can fit a narrower column by stacking timestamp and status above the description. #layout #tables #dashboards
- [45:50](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=2750s) Optically balance monospace text against sans-serif text, trying 11 pixels beside 12-pixel text when the mono looks larger. Why: He observes that monospace text can appear bigger at the same nominal size and reduces it to tighten the table. #typography #tables #visual-hierarchy
- [46:52](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=2812s) Use subtle badge backgrounds without borders, and keep badge text smaller than nearby plain text when badges feel too heavy. Why: A badge already occupies extra surface area, so large text and borders can make it attract too much attention. #badges #visual-hierarchy #typography
- [50:00](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=3000s) For a compact event overview, consider small colored severity indicators instead of verbose status badges when details are available elsewhere. Why: He wants users to spot high-severity events at a glance and open the logs for more information. #status #dashboards #visual-hierarchy
- [54:33](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=3273s) Lower the contrast of inactive navigation icons relative to their labels; keep the active icon bright. Why: Icons occupy more visual area than letters and otherwise look heavier; he uses gray-500 for inactive icons and white for the active one. #icons #navigation #visual-hierarchy
- [57:39](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=3459s) On mobile, consider replacing a wide segmented control with a dropdown so related controls can remain on one row. Why: He points to his earlier dashboard as a more compact pattern than retaining the desktop toggle layout. #responsive-design #components #spacing
- [59:09](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=3549s) On narrow screens, preserve chart height and reduce horizontal-axis labels rather than proportionally shrinking the entire chart. Why: The generated responsive version makes the chart too small; he would compress its width and simplify the dates instead. #responsive-design #charts #data-visualization

## Quotes

- [16:24](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=984s) "I'm spending less time fidgeting with the design and spending more time thinking about the product design."
- [18:48](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=1128s) "They're all working to do the same job."
- [28:37](https://www.youtube.com/watch?v=lQCWuOT5ENQ&t=1717s) "Baby steps here, one thing at a time."
