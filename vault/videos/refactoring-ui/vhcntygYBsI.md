---
guru: refactoring-ui
id: vhcntygYBsI
title: "Exploring the Tailwind CSS v4.0 Beta with Sam Selikoff"
date: 20241122
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 1:18:18
url: https://www.youtube.com/watch?v=vhcntygYBsI
transcript: youtube-captions
tags: [tailwind, configuration, vite, performance, design-tokens, css, animation, color, typography, dashboards, dark-mode, design-process, browser-support, testing, transforms, components, buttons, interaction, migration, gradients, visual-effects, accessibility, focus-states, cards, shadows, borders, visual-hierarchy, markup, forms, react, variants, states, css-grid, layout, spacing]
---

# Exploring the Tailwind CSS v4.0 Beta with Sam Selikoff

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20241122 · 1:18:18 · [watch](https://www.youtube.com/watch?v=vhcntygYBsI)

This hands-on walkthrough explores the Tailwind CSS v4 beta, including simpler installation, CSS-based configuration, wider-gamut colors, gradients, shadows, and composable state variants. It also demonstrates CSS-only entrance and exit transitions and tests the upgrade tool on an existing site, highlighting migration constraints and accessibility-related changes.

This is a 1:18:18 video. These are selected points only; watch it for the full teaching.

## Lessons

- [2:34](https://www.youtube.com/watch?v=vhcntygYBsI&t=154s) For a new Vite project, install Tailwind and its Vite plugin, register the plugin, and import Tailwind in your CSS. Why: The demo generates utilities without creating a Tailwind config file or manually listing component directories. #tailwind #configuration #vite
- [4:06](https://www.youtube.com/watch?v=vhcntygYBsI&t=246s) Let v4 detect utility usage automatically rather than maintaining content paths. Why: The Vite plugin scans components through the module graph; the PostCSS integration also provides automatic content detection. #tailwind #configuration #performance
- [5:39](https://www.youtube.com/watch?v=vhcntygYBsI&t=339s) Read theme values from CSS variables when integrating animation libraries instead of resolving a JavaScript configuration object. Why: Colors, fonts, and other theme values are exposed in CSS, making them accessible outside utility classes. #design-tokens #css #animation
- [6:40](https://www.youtube.com/watch?v=vhcntygYBsI&t=400s) Define custom brand tokens inside an @theme block to make them available through utilities. Why: The demonstration adds brand colors in CSS and then uses matching text and background classes. #design-tokens #color #configuration
- [8:11](https://www.youtube.com/watch?v=vhcntygYBsI&t=491s) Keep custom font declarations and theme font configuration together in the stylesheet. Why: The previous split between CSS font-face rules and JavaScript theme settings confused users about where fonts belonged. #typography #configuration #css
- [10:15](https://www.youtube.com/watch?v=vhcntygYBsI&t=615s) Use the v4 OKLCH palette when you want vivid accent colors beyond the limits of sRGB. Why: Some bright cyan and teal shades were already near the sRGB saturation limit; wider-gamut colors provide additional headroom. #color #design-tokens #tailwind
- [16:23](https://www.youtube.com/watch?v=vhcntygYBsI&t=983s) Evaluate palette changes in several actual interface layouts, with different gray palettes and both light and dark modes. Why: The team's palette-testing tool uses dashboards, feeds, gray-tone switches, and theme toggles to compare colors in context. #color #dashboards #dark-mode #design-process
- [17:24](https://www.youtube.com/watch?v=vhcntygYBsI&t=1044s) Check wide-gamut colors on ordinary displays as well as wide-gamut hardware. Why: Browser support for OKLCH syntax does not guarantee display support; limited monitors show an approximated RGB version. #color #browser-support #testing
- [20:01](https://www.youtube.com/watch?v=vhcntygYBsI&t=1201s) Add perspective to the parent of a rotated element for depth; omit perspective for an isometric-style projection. Why: Perspective makes the rotation look less like skewing, while an isometric projection keeps distant parts from appearing smaller. #css #transforms #components
- [22:35](https://www.youtube.com/watch?v=vhcntygYBsI&t=1355s) Do not assume v4 buttons receive a pointer cursor automatically; add one explicitly if your interface requires it. Why: The beta removes Tailwind's cursor override and returns buttons to the browser's default behavior. #buttons #interaction #migration
- [28:43](https://www.youtube.com/watch?v=vhcntygYBsI&t=1723s) Choose gradient interpolation deliberately: use the v4 default for vivid transitions, /srgb for the older appearance, or /longer for the longer hue path. Why: Different interpolation paths can pass through gray or through additional hues, producing noticeably different results from the same endpoints. #gradients #color #css
- [33:52](https://www.youtube.com/watch?v=vhcntygYBsI&t=2032s) Prefer outline for focus indicators when you need rounded corners and a visible gap around the element. Why: Modern outlines follow border radius and support an offset that reveals the background, unlike the earlier ring-based workaround. #accessibility #focus-states #components
- [35:25](https://www.youtube.com/watch?v=vhcntygYBsI&t=2125s) Use a translucent ring rather than a regular border when a card edge should blend with its shadow. Why: A ring participates in the box-shadow stack, allowing the lower edge to darken naturally where the shadow is strongest. #cards #shadows #borders #visual-hierarchy
- [36:56](https://www.youtube.com/watch?v=vhcntygYBsI&t=2216s) For dark cards, consider a light inset ring that sits over the card face. Why: The inner highlight suggests light catching a slightly curved edge instead of merely outlining the outside of the object. #dark-mode #cards #shadows
- [38:28](https://www.youtube.com/watch?v=vhcntygYBsI&t=2308s) Combine shadow, inset shadow, ring, and inset ring before adding wrapper elements solely for layered effects. Why: V4 supports all four simultaneously; converting the team's template back to v3 required extra wrappers to reproduce those layers. #shadows #components #markup
- [40:01](https://www.youtube.com/watch?v=vhcntygYBsI&t=2401s) Set color-scheme in CSS on the relevant region so native controls and scrollbars match its light or dark appearance. Why: Unlike a page-wide meta tag, the CSS property can give different sections different native browser styling. #dark-mode #forms #css
- [41:33](https://www.youtube.com/watch?v=vhcntygYBsI&t=2493s) If relying on Tailwind's light-dark() compatibility processing, declare color-scheme in CSS rather than only in a meta tag. Why: The demonstrated Lightning CSS polyfill depends on the CSS declaration and cannot derive the same behavior from the meta tag. #dark-mode #browser-support #css
- [42:36](https://www.youtube.com/watch?v=vhcntygYBsI&t=2556s) Use starting:opacity-0 with a normal opacity of 100 and a transition to fade an element in when it first appears (*Progressive enhancement*). Why: The browser supplies the initial style without JavaScript class toggling; unsupported browsers simply show the element immediately. #animation #css #browser-support
- [47:51](https://www.youtube.com/watch?v=vhcntygYBsI&t=2871s) For a fade-out that ends at display:none, transition both opacity and display, enable transition-discrete, and set the outgoing opacity to zero. Why: Discrete transitions defer the display change until the fade finishes, so hiding the element does not immediately cancel the visible transition. #animation #css #components
- [52:57](https://www.youtube.com/watch?v=vhcntygYBsI&t=3177s) Keep an exiting element in the DOM while changing its display state; do not expect this CSS technique to animate a node already removed by conditional rendering. Why: The demonstrated benefit is delaying display:none until the transition ends, not managing removal from the DOM. #animation #react #components
- [1:00:49](https://www.youtube.com/watch?v=vhcntygYBsI&t=3649s) For selector-controlled dark mode, override the dark variant with the selector your application already uses. Why: V4 defaults to the media query, but a custom variant can follow an existing class or data-theme attribute without changing variant ordering. #dark-mode #configuration #variants
- [1:01:52](https://www.youtube.com/watch?v=vhcntygYBsI&t=3712s) Use the not variant to exclude disabled or otherwise ineligible states from interactive styling. Why: Expressing the exclusion directly avoids applying hover or active styles and then adding rules to undo them. #buttons #states #variants
- [1:03:57](https://www.youtube.com/watch?v=vhcntygYBsI&t=3837s) Use has to style a parent based on a descendant, and in to style a descendant based on an ancestor. Why: The button example rotates a child icon when an ancestor is focused; in avoids a group marker but is less explicit about which ancestor qualifies. #variants #components #focus-states
- [1:13:45](https://www.youtube.com/watch?v=vhcntygYBsI&t=4425s) During migration, distinguish outline-hidden from outline-none rather than treating them as interchangeable. Why: V3's outline-none retained a transparent outline for accessibility; v4 preserves that behavior under outline-hidden and makes outline-none remove the outline. #accessibility #migration #focus-states
- [1:15:46](https://www.youtube.com/watch?v=vhcntygYBsI&t=4546s) Use numeric grid utilities directly for larger grids instead of extending the theme just to allow more columns. Why: V4 treats grid counts and positions as numbers rather than a fixed list of design tokens. #css-grid #layout #configuration

## Quotes

- [33:52](https://www.youtube.com/watch?v=vhcntygYBsI&t=2032s) "outline is a way better property to use"
- [43:37](https://www.youtube.com/watch?v=vhcntygYBsI&t=2617s) "if the browser doesn't support it then it just shows up right away"
- [1:15:46](https://www.youtube.com/watch?v=vhcntygYBsI&t=4546s) "it doesn't feel like a design token"
