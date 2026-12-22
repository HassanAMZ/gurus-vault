---
guru: refactoring-ui
id: ZT4WRRhacWk
title: "Refactoring UI: Transistor"
date: 20190815
kind: video
format: teaching
value: high
channel: @steveschoger
duration: 17:41
url: https://www.youtube.com/watch?v=ZT4WRRhacWk
transcript: youtube-captions
tags: [design-systems, layout, dashboards, spacing, forms, typography, color, navigation, visual-hierarchy, components, alignment, icons, interaction-design, links, buttons, accessibility, help-text, feedback, states, alerts, consistency]
---

# Refactoring UI: Transistor

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20190815 · 17:41 · [watch](https://www.youtube.com/watch?v=ZT4WRRhacWk)

Steve redesigns Transistor’s integrations page, showing how typography, spacing, alignment, color, and component hierarchy can make a SaaS interface easier to scan and use. He works within the app’s existing shared template, then develops a reusable panel design that makes primary actions clearer and destructive actions less prominent.

## Lessons

- [1:02](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=62s) Check how shared templates affect other pages before making global design changes. Why: A change that improves one integrations page could create problems elsewhere in the application. #design-systems #layout #dashboards
- [1:33](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=93s) For this interface, reduce the maximum page width from 1,127px to roughly 960–1,024px. Why: The original width creates overly long text lines, stretched form fields, and unused space. #layout #spacing #forms
- [1:33](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=93s) Raise the base font size from 14px to 16px, then increase surrounding spacing to match. Why: Larger text uses the available space better, but needs proportionate margins and padding. #typography #spacing
- [3:03](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=183s) Define a fixed palette of around 9–10 solid grays instead of mixing tinted grays with translucent black. Why: Translucent black changes appearance across backgrounds; a fixed palette provides predictable shades and enough range for light and dark interfaces. #color #design-systems
- [4:05](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=245s) Keep navigation links at the same font weight and use color to distinguish the active page. Why: Changing the active link to a heavier weight causes subtle layout shifts between pages. #navigation #typography #layout
- [4:35](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=275s) Increase introductory text to 18px to shorten its character count per line, then soften its color if it becomes too dominant. Why: This preserves alignment with full-width containers while offsetting the extra visual prominence of larger text. #typography #visual-hierarchy #color
- [5:35](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=335s) Solve the most complex repeated panel first, then transfer its design rules to simpler panels. Why: The YouTube integration contains the most layout challenges, making it a useful test of whether the component structure will generalize. #components #design-systems #layout
- [6:05](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=365s) Give panel text a shared left edge and reserve a separate column for its icon. Why: An icon interrupting text alignment makes the content harder to scan. #alignment #visual-hierarchy #components
- [6:36](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=396s) Put a small icon inside a circle to increase its visual presence without enlarging the glyph. Why: Oversized simple icons can look clumsy, while a surrounding shape also makes different section icons feel consistent. #icons #components #visual-hierarchy
- [7:07](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=427s) Remove button styling from noninteractive information and present it as a title with a subordinate label. Why: The connected-channel information looks like an action even though it is primarily identifying the channel. #components #visual-hierarchy #interaction-design
- [7:37](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=457s) Add an external-link indicator when a title navigates to another site. Why: The connected channel title is a link, but neither its original nor revised typography makes that behavior obvious. #links #icons #interaction-design
- [8:08](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=488s) Reduce a section heading’s weight when a more important content title is competing with it. Why: The channel name deserves more attention than the generic section heading, but both initially use large, bold text. #typography #visual-hierarchy
- [8:38](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=518s) Give a nonprimary destructive action a secondary or tertiary treatment rather than automatically making it red. Why: A disconnect control should remain discoverable without attracting more attention than the tasks users normally perform. #buttons #visual-hierarchy #color
- [9:10](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=550s) Separate a destructive control from a nearby navigation link while keeping their relationship visually clear. Why: Moving Disconnect away from the channel title reduces accidental activation, but the separated elements still need grouping. #spacing #interaction-design #components
- [9:40](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=580s) Use subtle background changes and spacing instead of adding borders at every section boundary. Why: Multiple borders make the panel busy; a shadow against a darker page background can also make an outer border unnecessary. #color #spacing #components
- [10:12](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=612s) Keep form fields in the same column across stacked panels, moving previews to the other side. Why: Consistent field placement creates a smoother scanning path down the page; an even 50/50 split uses this panel’s space effectively. #forms #alignment #layout
- [10:42](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=642s) Give inputs and buttons an overall height of roughly 40–48px, and remove all-caps field labels. Why: Controls need room proportional to the enlarged typography, while mixed-case labels are easier to read. #forms #typography #spacing
- [11:12](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=672s) When increasing an input border to 2px for consistency, lighten its color to compensate. Why: A thicker border otherwise looks darker and heavier than surrounding elements. #forms #color #design-systems
- [11:43](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=703s) Make Save visually stronger than image upload; use a dark neutral primary button when the brand color is unsuitable. Why: The original secondary upload button dominates, and the green Save button has insufficient white-text contrast; the brand’s yellow also carries warning associations. #buttons #visual-hierarchy #color #accessibility
- [12:15](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=735s) Place upload guidance next to the upload action rather than elsewhere in the panel. Why: Users can find the instructions at the moment they are about to choose an image. #forms #help-text #spacing
- [12:45](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=765s) Show the episode-processing message prominently after connection, then remove it once processing finishes. Why: A permanent message about an already completed operation becomes unnecessary interface clutter. #feedback #states #components
- [13:16](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=796s) Style informational alerts with a soft background and dark text, using neutral colors when the message is neither positive nor negative. Why: This matches the message’s meaning and makes accessible contrast easier to achieve than white text on a saturated background. #alerts #color #accessibility
- [13:48](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=828s) Use a dark green check on a light green background when a white success indicator is difficult to see. Why: The original completion badge has the same visibility problem as the white text on the green Save button. #states #color #accessibility
- [14:51](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=891s) Keep form-submit placement consistent throughout the app rather than assuming left or right alignment is universally best. Why: Testing at a previous employer found consistency mattered more than the side; he treats later accessibility concerns as requiring further research. #forms #consistency #accessibility

## Cases

- [0:31](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=31s) **Transistor, a podcast hosting SaaS**: Its integrations page has inconsistent alignment, oversized reading widths, competing controls, and unclear component styling within a shared application template. → Make restrained global changes to width, typography, and colors, then use the most complex integration panel to establish reusable alignment, spacing, and action hierarchy. Apply those patterns across the remaining panels without redesigning the entire app. #dashboards #components #visual-hierarchy #forms

## Quotes

- [11:12](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=672s) "semantics are secondary to hierarchy"
- [14:51](https://www.youtube.com/watch?v=ZT4WRRhacWk&t=891s) "I think it's important to always have the form submit buttons in the same position"
