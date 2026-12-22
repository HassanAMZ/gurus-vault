---
guru: refactoring-ui
id: MAtaT8BZEAo
title: "Theming Tailwind with CSS Variables"
date: 20210330
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 27:24
url: https://www.youtube.com/watch?v=MAtaT8BZEAo
transcript: youtube-captions
tags: [theming, components, tailwind, color, naming, design-tokens, css, configuration, readability, gradients, typography, opacity, testing, maintainability]
---

# Theming Tailwind with CSS Variables

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210330 · 27:24 · [watch](https://www.youtube.com/watch?v=MAtaT8BZEAo)

This video shows how to theme Tailwind components with semantic color utilities and scoped CSS variables, so the same markup can support multiple color schemes. It also explains how to preserve text and background opacity in the Tailwind setup demonstrated by storing RGB channels and using a reusable color function.

## Lessons

- [0:33](https://www.youtube.com/watch?v=MAtaT8BZEAo&t=33s) Build themes by changing color values behind stable utility classes, rather than duplicating components and replacing color classes. Why: Swapping blue classes for red creates separate markup variants; genuine theming lets the same HTML render differently. #theming #components #tailwind
- [1:35](https://www.youtube.com/watch?v=MAtaT8BZEAo&t=95s) Name theme colors by their role rather than a fixed hue or visual appearance. Why: Semantic names let the color scheme change without making the utility names misleading. #color #theming #naming
- [2:06](https://www.youtube.com/watch?v=MAtaT8BZEAo&t=126s) Inventory the component's color roles: base, muted and inverted text; fill; accent button; accent hover; and muted button. Why: The demonstrated call-to-action needs seven variables to cover its text, surfaces and button states. #color #components #design-tokens
- [2:36](https://www.youtube.com/watch?v=MAtaT8BZEAo&t=156s) Declare default theme variables under :root in Tailwind's base layer. Why: Root-scoped custom properties make the default values available globally. #css #theming #design-tokens
- [4:39](https://www.youtube.com/watch?v=MAtaT8BZEAo&t=279s) Map semantic variables into a shared skin namespace in Tailwind's text and background color configuration. Why: Utilities such as text-skin-base can stay unchanged while their underlying CSS variable values change between themes. #tailwind #theming #configuration
- [7:42](https://www.youtube.com/watch?v=MAtaT8BZEAo&t=462s) For text over an image, use a diagonal overlay with solid from and via stops followed by transparency, and theme those stops with the fill variable. Why: Removing the overlay makes the text harder to read; sharing the fill variable keeps the overlay aligned with each theme's background. #readability #gradients #color #components
- [12:18](https://www.youtube.com/watch?v=MAtaT8BZEAo&t=738s) Create theme classes that override the same variables, then place a class on either a shared parent or an individual component. Why: Custom-property scoping lets one wrapper theme all its descendants while individual components can receive separate themes. #css #theming #components
- [14:18](https://www.youtube.com/watch?v=MAtaT8BZEAo&t=858s) Use base and inverted text roles instead of assuming the main text will always be light and the alternate text dark. Why: The neon example reverses that relationship: its main text is dark on a light background, while inverted text is white. #color #typography #theming
- [11:48](https://www.youtube.com/watch?v=MAtaT8BZEAo&t=708s) In the demonstrated Tailwind setup, test opacity utilities after replacing built-in colors with direct CSS-variable references. Why: The initial variable mapping renders solid colors correctly but silently breaks the muted button's background transparency and hover effect. #tailwind #opacity #testing
- [15:50](https://www.youtube.com/watch?v=MAtaT8BZEAo&t=950s) Control text or background transparency through the color's alpha channel rather than applying opacity to the entire element. Why: Tailwind's separate opacity utilities work by changing a variable used inside an RGBA color; element opacity affects everything on the element. #css #opacity #color
- [18:55](https://www.youtube.com/watch?v=MAtaT8BZEAo&t=1135s) For opacity-aware custom colors in this setup, define the Tailwind color as a function that receives opacityValue. Why: The function exposes Tailwind's internal opacity value so the custom color can use it as its alpha channel. #tailwind #configuration #opacity
- [20:27](https://www.youtube.com/watch?v=MAtaT8BZEAo&t=1227s) Store comma-separated RGB channels in theme variables instead of complete hex colors when constructing RGBA values. Why: Separate red, green and blue values can be combined with the opacity supplied by Tailwind. #css #color #design-tokens
- [22:00](https://www.youtube.com/watch?v=MAtaT8BZEAo&t=1320s) Return RGBA when opacityValue is defined, and fall back to RGB when it is undefined. Why: The custom color function cannot assume an opacity value will always be supplied. #tailwind #opacity #configuration
- [23:01](https://www.youtube.com/watch?v=MAtaT8BZEAo&t=1381s) Make every theme color opacity-aware through a reusable withOpacity helper, not just the color that currently needs transparency. Why: Other colors may need opacity later, and a helper avoids repeating the same RGB/RGBA branching logic in every color definition. #theming #maintainability #opacity

## Quotes

- [0:33](https://www.youtube.com/watch?v=MAtaT8BZEAo&t=33s) "this is not technically theming though this is just two different components or blocks of markup"
- [4:08](https://www.youtube.com/watch?v=MAtaT8BZEAo&t=248s) "we've now defined seven css variables and the name of these doesn't contain any design opinions"
- [22:00](https://www.youtube.com/watch?v=MAtaT8BZEAo&t=1320s) "we shouldn't make the assumption that opacity value is defined"
