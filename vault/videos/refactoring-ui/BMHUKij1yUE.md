---
guru: refactoring-ui
id: BMHUKij1yUE
title: "Refactoring UI: Resolute"
date: 20180426
kind: video
format: teaching
value: high
channel: @steveschoger
duration: 16:43
url: https://www.youtube.com/watch?v=BMHUKij1yUE
transcript: youtube-captions
tags: [dashboards, usability, layout, forms, spacing, onboarding, visual-hierarchy, color, components, branding, tables, typography, affordances, status, lists, actions, consistency, accessibility, links, alerts, buttons, borders, tabs, activity-feeds, icons, navigation, state, search, performance]
---

# Refactoring UI: Resolute

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20180426 · 16:43 · [watch](https://www.youtube.com/watch?v=BMHUKij1yUE)

This video redesigns a property-tax company's internal dashboard without disrupting the layout its team already knows. It shows how constrained form widths, clearer tables, deliberate spacing, progressive disclosure, and consistent component styling can improve scanning and usability while bringing the application closer to its marketing site's visual identity.

## Lessons

- [0:00](https://www.youtube.com/watch?v=BMHUKij1yUE) When improving a tool people use daily, preserve familiar structure and start with cosmetic refinements. Why: The existing team already knows the layout, so a major rearrangement would disrupt established workflows. #dashboards #usability #layout
- [1:01](https://www.youtube.com/watch?v=BMHUKij1yUE&t=61s) Cap the central form area at 960 pixels and center it between the sidebars rather than stretching inputs across large monitors. Why: Excessively long fields are harder to manage, and field length should help communicate the expected input. #forms #layout #spacing
- [1:32](https://www.youtube.com/watch?v=BMHUKij1yUE&t=92s) Split long form sections into one-third for the section label and guidance, and two-thirds for the fields. Why: This narrows the fields while creating room for explanations that help new staff understand a large proprietary system. #forms #layout #onboarding
- [2:03](https://www.youtube.com/watch?v=BMHUKij1yUE&t=123s) Let whitespace establish section headings, then use a restrained 4-pixel top border to distinguish panels. Why: The new spacing makes the heavy title bar unnecessary, while a thin brand-colored edge preserves separation and focus. #visual-hierarchy #spacing #color
- [2:33](https://www.youtube.com/watch?v=BMHUKij1yUE&t=153s) Reuse the marketing site's input styling in the application when aligning the two experiences. Why: Matching the taller fields already used on the sign-in form makes the internal tool feel more connected to the brand. #forms #components #branding
- [3:04](https://www.youtube.com/watch?v=BMHUKij1yUE&t=184s) Separate successive field groups enough that each label clearly belongs to its own input; here, use a 24-pixel bottom margin after a 40-pixel input. Why: The original labels sit almost equally close to the fields above and below, making their associations ambiguous. #forms #spacing #visual-hierarchy
- [3:34](https://www.youtube.com/watch?v=BMHUKij1yUE&t=214s) Give notes their own table column and render the person who added them as lighter secondary text. Why: The existing columns break down around the notes, and authorship is less important than the note itself. #tables #typography #visual-hierarchy
- [4:04](https://www.youtube.com/watch?v=BMHUKij1yUE&t=244s) Avoid tag-like pills for a single item per row, and replace a removal-looking X with a checkbox when the action completes and archives the item. Why: Pills suggest grouped clickable tags, while an X implies deletion rather than the actual completion behavior. #components #affordances #tables
- [5:06](https://www.youtube.com/watch?v=BMHUKij1yUE&t=306s) When removing a colored status container, preserve urgent emphasis with bold colored text and a small matching dot. Why: Text styling alone did not retain the visual impact of the original red flag background. #status #color #visual-hierarchy
- [5:06](https://www.youtube.com/watch?v=BMHUKij1yUE&t=306s) Attach a table's expansion link with a bottom border, left alignment, and a subtle gray background; keep its text dark and bold. Why: The background makes the control feel like a subordinate table extension, while the text treatment keeps it visibly actionable. #tables #components #visual-hierarchy
- [6:06](https://www.youtube.com/watch?v=BMHUKij1yUE&t=366s) For lists that usually contain only one or two items, place the add action inline and distinguish it with strong text and a plus icon. Why: The action will not get buried in a short list, and its placement may encourage users to check for duplicates before adding. #lists #actions #usability
- [6:37](https://www.youtube.com/watch?v=BMHUKij1yUE&t=397s) Use consistent table structures and date formats across related sections. Why: Matching document, status, and history columns, along with month-day-year dates, makes the sections easier to scan together. #tables #consistency #dashboards
- [7:07](https://www.youtube.com/watch?v=BMHUKij1yUE&t=427s) Use a darker variant of the brand color for links when the original color lacks contrast on white. Why: The primary brand color is not accessible against the page's white background. #color #accessibility #links
- [7:38](https://www.youtube.com/watch?v=BMHUKij1yUE&t=458s) Make important alerts easier to read with darker text, a lighter background, more line height, and a severity icon. Why: These adjustments improve legibility and make the warning's importance recognizable at a glance. #alerts #accessibility #typography
- [8:10](https://www.youtube.com/watch?v=BMHUKij1yUE&t=490s) Tune destructive buttons to the surrounding palette without weakening their status as high-severity actions. Why: The original saturated red clashes with the site's muted colors, so a modest brightness and saturation reduction makes it fit better. #buttons #color #branding
- [8:40](https://www.youtube.com/watch?v=BMHUKij1yUE&t=520s) Use a full-width divider above a right-aligned form action when the button otherwise feels disconnected. Why: A spanning border visually connects detached content without requiring another enclosing box. #forms #layout #borders
- [9:11](https://www.youtube.com/watch?v=BMHUKij1yUE&t=551s) Prioritize reading existing notes by hiding the note composer behind an action that expands inline (*Progressive disclosure*). Why: Reviewing past updates is more important here than creating a new note, and the always-visible composer competes with that task. #dashboards #visual-hierarchy #forms
- [10:11](https://www.youtube.com/watch?v=BMHUKij1yUE&t=611s) Choose tab styling that repeats the interface's existing border treatment, then use the recovered space for larger, evenly distributed tabs. Why: A colored bottom border fits the panel styling already introduced and leaves more usable room in the sidebar. #tabs #components #consistency
- [10:42](https://www.youtube.com/watch?v=BMHUKij1yUE&t=642s) Structure activity notes around large category icons, with the author and date grouped beneath the main text. Why: Icons can distinguish note types without individual containers, while moving metadata below keeps attention on the message. #activity-feeds #icons #visual-hierarchy
- [11:12](https://www.youtube.com/watch?v=BMHUKij1yUE&t=672s) Increase navigation text size and link spacing when the sidebar is difficult to read. Why: The original navigation is small and cramped, making routine destinations harder to identify. #navigation #typography #spacing
- [11:43](https://www.youtube.com/watch?v=BMHUKij1yUE&t=703s) Match an application's icon style to the brand's illustration characteristics rather than choosing icons in isolation. Why: The website's rounded, dark-outlined illustrations call for a more compatible icon set than the existing neutral one. #icons #branding #consistency
- [12:13](https://www.youtube.com/watch?v=BMHUKij1yUE&t=733s) Lighten navigation icons when they visually overpower their labels. Why: Icons should help users recognize destinations without competing with the text that names them. #navigation #icons #visual-hierarchy
- [12:13](https://www.youtube.com/watch?v=BMHUKij1yUE&t=733s) Make the active navigation item distinct with a 4-pixel side border, white background, and brand-colored icon. Why: This clearly marks the current location while reusing the border language established by the sidebar tabs. #navigation #state #consistency
- [13:15](https://www.youtube.com/watch?v=BMHUKij1yUE&t=795s) Keep breadcrumbs aligned with the surrounding navigation and use a spanning divider to separate them from page content. Why: The breadcrumb row should read as application navigation rather than interfere with the page title. #navigation #layout #visual-hierarchy
- [13:45](https://www.youtube.com/watch?v=BMHUKij1yUE&t=825s) Reduce a large title to normal weight when size already establishes its hierarchy, and give adjacent status text a distinct badge treatment. Why: The bold title draws attention away from the content, while the similarly styled status blends into the title. #typography #status #visual-hierarchy
- [14:17](https://www.youtube.com/watch?v=BMHUKij1yUE&t=857s) Give the application's most important search workflow a contrasting brand-colored header instead of another white surface. Why: Staff commonly begin client calls by searching with the information provided, so search needs stronger visual prominence. #search #dashboards #color
- [14:17](https://www.youtube.com/watch?v=BMHUKij1yUE&t=857s) Tint inputs on a dark header and reserve white for their focused state. Why: The tinted resting state feels less harsh and leaves a clear visual change available when the field receives focus. #forms #color #state
- [15:17](https://www.youtube.com/watch?v=BMHUKij1yUE&t=917s) Use a system font stack for an internal application when efficiency matters more than matching the marketing font exactly (*System font stack*). Why: System fonts provide a polished application appearance without the download time required by the site's custom typeface. #typography #performance #dashboards

## Cases

- [0:00](https://www.youtube.com/watch?v=BMHUKij1yUE) **Resolute, a Texas property-tax service for homeowners**: Its heavily used internal property page is visually cluttered and inconsistent with the recently redesigned marketing website. → Preserve the familiar layout while constraining form widths, clarifying tables and actions, prioritizing existing notes, and emphasizing search. Align component styling with the website while using system fonts to avoid an additional font download. #dashboards #forms #visual-hierarchy #branding

## Quotes

- [1:01](https://www.youtube.com/watch?v=BMHUKij1yUE&t=61s) "it's important to use input lengths as an affordance"
- [9:11](https://www.youtube.com/watch?v=BMHUKij1yUE&t=551s) "we're gonna emphasize the already posted notes by de-emphasizing the create note input and options"
- [15:17](https://www.youtube.com/watch?v=BMHUKij1yUE&t=917s) "we want this to be efficient"
