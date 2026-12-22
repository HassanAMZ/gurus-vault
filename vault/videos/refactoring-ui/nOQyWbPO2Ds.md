---
guru: refactoring-ui
id: nOQyWbPO2Ds
title: "What's new in Tailwind CSS v3.1?"
date: 20220609
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 33:19
url: https://www.youtube.com/watch?v=nOQyWbPO2Ds
transcript: youtube-captions
tags: [tailwind, configuration, developer-experience, css, maintainability, design-tokens, components, color, css-variables, theming, tables, dashboards, buttons, interaction-states, forms, accessibility, contrast, modals, spacing, css-selectors, browser-support]
---

# What's new in Tailwind CSS v3.1?

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20220609 · 33:19 · [watch](https://www.youtube.com/watch?v=nOQyWbPO2Ds)

Adam demonstrates Tailwind CSS v3.1 features for easier configuration, reusable color tokens, component states, accessibility, and advanced selectors. He shows practical fixes for sticky table headers and disabled buttons, plus techniques for themeable widgets and readable fallbacks when browsers lack visual effects.

## Lessons

- [1:03](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=63s) Add Tailwind's config type annotation to an existing configuration file to enable editor autocomplete for theme keys and options. Why: The editor can suggest valid configuration properties, reducing trips to the documentation; newly scaffolded v3.1 configs include the annotation automatically. #tailwind #configuration #developer-experience
- [4:06](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=246s) Split substantial custom CSS into separate imported files; Tailwind v3.1's CLI processes those imports without extra setup. Why: Third-party widget and syntax-highlighting styles can run to hundreds of lines; the CLI bundles import handling, while PostCSS integrations still need their own import plugin. #css #tailwind #maintainability
- [6:09](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=369s) Use the theme() function to reference design tokens directly when writing custom CSS for third-party components. Why: It supplies theme values without applying entire utility declarations, which Adam prefers for its directness and fewer side effects. #design-tokens #css #components
- [7:41](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=461s) Use slash-opacity syntax inside theme() references to derive transparent colors instead of hardcoding RGBA values. Why: The resulting color stays linked to its design token; v3.1 supports this in both custom CSS and configuration values such as default ring colors. #color #design-tokens #tailwind
- [10:13](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=613s) Define a CSS-variable-backed color with an RGB format string and an <alpha-value> placeholder to support Tailwind opacity modifiers. Why: This replaces the previous nested helper-function boilerplate while preserving utilities that apply different alpha values to the same color. #color #css-variables #tailwind
- [10:44](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=644s) For an easily rebrandable widget, derive accents from one brand color using opacity, such as 10% for an icon background, 60% for the icon, and 25% for a focus ring. Why: Changing a single CSS variable updates the coordinated treatments throughout the widget, making embedded components easier to customize. #theming #color #components
- [12:14](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=734s) Handpick colors for a fixed-brand site rather than relying entirely on opacity-derived shades. Why: Adam finds individually chosen colors produce better results when broad themeability is not a requirement. #color #theming #design-tokens
- [14:17](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=857s) Use border-separate together with border-spacing-0 when a sticky table header loses its bottom border during scrolling. Why: Separate borders preserve the header border, while zero spacing restores the appearance of a collapsed-border table. #tables #dashboards #css
- [16:19](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=979s) Restrict button hover styling to the enabled state instead of undoing hover colors with disabled-state overrides. Why: Disabled buttons can still match hover selectors; an enabled condition prevents misleading feedback and avoids repeating the default background color. #buttons #interaction-states #components
- [17:50](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=1070s) Mark an input as peer and use peer-optional:hidden on its required indicator so the required attribute controls the indicator's visibility. Why: Required and optional fields can share identical markup without JavaScript-based conditional rendering. #forms #components #css
- [19:23](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=1163s) Use contrast-more variants to darken form borders and placeholders when users request increased contrast, while keeping placeholders distinguishable from entered values. Why: The styling responds to the user's system preference; Adam backs off a slate-600 placeholder to slate-500 because the darker option could resemble actual input. #accessibility #forms #contrast
- [21:56](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=1316s) Style a native dialog's backdrop with Tailwind's backdrop variant, using the site's gray palette and adjusting opacity and blur. Why: The default backdrop is generic; matching its color to the interface and reducing an overly strong blur creates a more integrated modal treatment. #modals #color #components
- [25:33](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=1533s) Use a parent-level arbitrary variant such as [&>*]:p-4 to apply consistent padding to all direct children. Why: It provides one source of truth when repeated child markup would otherwise duplicate the same utility; loop-rendered markup may already avoid that duplication. #spacing #css-selectors #maintainability
- [27:40](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=1660s) Start translucent cards at 75% background opacity, then reduce them to 25% only inside a feature query confirming backdrop-filter support (*Progressive enhancement*). Why: Without blur, background detail interferes with text; a more opaque default preserves readability while capable browsers receive the translucent effect. #contrast #browser-support #accessibility
- [29:46](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=1786s) Combine feature-query variants with hover variants so fallback and enhanced card styles both retain visible hover feedback (*Progressive enhancement*). Why: A 75% default background cannot visibly change to 75% on hover; Adam uses 100% on hover for the fallback and 75% for browsers supporting blur. #interaction-states #browser-support #tailwind
- [32:17](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=1937s) Consider complex arbitrary selectors when you control only a wrapper around injected content, rather than using them indiscriminately. Why: They can reach specific descendants in markup you cannot edit, but Adam describes this power as something to use carefully. #css-selectors #components #maintainability

## Quotes

- [29:16](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=1756s) "I like styling things in the HTML."
- [32:17](https://www.youtube.com/watch?v=nOQyWbPO2Ds&t=1937s) "It's cool. It's a sharp knife. Be careful with it."
