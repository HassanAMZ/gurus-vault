---
guru: refactoring-ui
id: y4i_CXXWLoQ
title: "Live upgrading some projects to the new Tailwind CSS v4 alpha"
date: 20240906
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:07:24
url: https://www.youtube.com/watch?v=y4i_CXXWLoQ
transcript: youtube-captions
tags: [tailwind, migration, postcss, css, configuration, forms, borders, typography, spacing, cascade-layers, source-detection, design-tokens, dark-mode, variants, selectors, devtools, css-variables, color, dependencies, css-output, shadows, rings, components, container-queries, responsive-design, component-states, opacity, specificity, compatibility, release-readiness]
---

# Live upgrading some projects to the new Tailwind CSS v4 alpha

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20240906 · 1:07:24 · [watch](https://www.youtube.com/watch?v=y4i_CXXWLoQ)

Adam demonstrates upgrading three Tailwind UI templates from Tailwind CSS v3 to the September 2024 v4 alpha, then converts one project's JavaScript configuration into CSS-based configuration. He explains migration pitfalls, theme variables, dark-mode selectors, composable variants, and new styling capabilities; several bugs and compatibility gaps shown are specific to that alpha.

This is a 1:07:24 video. These are selected points only; watch it for the full teaching.

## Lessons

- [4:23](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=263s) For the demonstrated Next.js upgrade, install the alpha versions of Tailwind and its separate PostCSS package, then replace the old PostCSS configuration. Why: The v4 alpha moves the PostCSS integration into a separate package rather than using the v3 plugin setup. #tailwind #migration #postcss
- [5:23](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=323s) Replace the old Tailwind stylesheet entry points with a Tailwind CSS import, retaining imports for project-specific styles. Why: The library import makes the template's separate base, components, and utilities entry files unnecessary. #tailwind #migration #css
- [6:31](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=391s) Explicitly reference an existing JavaScript or TypeScript Tailwind configuration with @config when upgrading. Why: The v4 alpha does not automatically discover legacy configuration files, so custom theme values and plugin settings otherwise disappear. #tailwind #migration #configuration
- [9:05](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=545s) Check custom form controls for newly visible borders after upgrading, and explicitly remove borders where the design requires it. Why: This v4 alpha preserves input borders by default, unlike the v3 reset used by the demonstrated templates. #forms #borders #migration
- [11:41](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=701s) If custom typography spacing stops winning after migration, check its cascade layer before changing margin values. Why: Moving the template's typography stylesheet into the utilities layer lets specificity resolve its competition with utility classes. #typography #spacing #cascade-layers
- [22:03](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=1323s) Consider editable, project-owned CSS for prose styling instead of elaborate JavaScript overrides. Why: Changing heading weights or colors through nested configuration is effectively writing CSS indirectly; he proposes direct CSS as a simpler alternative. #typography #css #configuration
- [29:14](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=1754s) Remove manual content-path configuration for conventional projects, and use @source when automatic detection misses a source. Why: The v4 alpha automatically detects files that may contain Tailwind classes while retaining an explicit inclusion mechanism. #tailwind #configuration #source-detection
- [30:15](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=1815s) Move simple theme extensions such as font sizes, font families, and opacity values into variables inside a CSS theme block. Why: The demonstrated template keeps its appearance after those values are removed from the JavaScript theme configuration. #design-tokens #typography #configuration
- [33:54](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=2034s) For a manual dark-mode toggle, override the dark variant with the class or attribute selector the application actually changes. Why: The default v4 alpha dark variant follows the operating-system media query, so toggling a dark class alone does not activate it. #dark-mode #variants #selectors
- [39:33](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=2373s) Inspect generated utility rules and root CSS variables in browser developer tools to understand a site's design tokens. Why: The v4 output exposes theme values as variables, making colors, spacing, radii, and other settings visible at runtime. #design-tokens #devtools #css-variables
- [41:08](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=2468s) Remove unwanted theme color families by resetting their variables, but check custom styles for references before removing an entire palette. Why: Resetting all colors breaks the demo's typography styles because they still depend on some of those theme values. #color #design-tokens #dependencies
- [45:18](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=2718s) Use reference theme imports to avoid emitting theme variables, and add inline behavior when utility values should be embedded directly. Why: The demonstration keeps class generation available while removing variable declarations, then produces literal values similar to v3 output. #css-variables #configuration #css-output
- [47:50](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=2870s) Compose inset and outer shadows independently; separate inset and outer ring utilities also allow multiple effects on one element. Why: In v3, choosing an inner shadow or inset ring replaced the corresponding outer effect rather than allowing both. #shadows #rings #components
- [50:23](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=3023s) Use the v4 alpha's built-in container-query support without installing the separate container-query plugin. Why: Container queries have been incorporated into the framework itself. #container-queries #responsive-design #tailwind
- [51:56](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=3116s) Compose state variants dynamically, including combining custom variants with group and peer behavior. Why: The v4 engine builds variant combinations generically instead of relying on the limited combinations hard-coded in v3. #variants #component-states #selectors
- [54:59](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=3299s) Apply opacity modifiers directly to colors stored as complete CSS variable values rather than splitting them into RGB channels. Why: The v4 alpha uses color-mix to combine the color with transparency, avoiding v3's channel-format workaround. #color #opacity #css-variables
- [56:29](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=3389s) Use cascade layers to keep base styles overridable by utilities, even when base selectors have higher specificity. Why: Native layer ordering takes precedence over selector specificity, allowing lower-specificity utility rules to win over base rules. #cascade-layers #specificity #css
- [59:36](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=3576s) Before adopting this September 2024 alpha, audit whether the project depends on prefixes, safelists, blocklists, or important configuration. Why: He identifies those options as remaining compatibility gaps, despite existing support for legacy configuration and plugins. #migration #compatibility #release-readiness

## Quotes

- [22:03](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=1323s) "I might as well just write the CSS."
- [54:59](https://www.youtube.com/watch?v=y4i_CXXWLoQ&t=3299s) "All the opacity stuff works no matter how a color is defined now because of color-mix."
