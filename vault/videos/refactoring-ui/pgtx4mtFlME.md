---
guru: refactoring-ui
id: pgtx4mtFlME
title: "Prototyping Dark Mode for Tailwind CSS"
date: 20200723
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:03:51
url: https://www.youtube.com/watch?v=pgtx4mtFlME
transcript: youtube-captions
tags: [dark-mode, theming, user-preferences, tailwind, prototyping, plugins, css, selectors, debugging, borders, typography, links, visual-hierarchy, responsive, interaction-states, svg, components, react, state, animation, architecture, javascript, color, production]
---

# Prototyping Dark Mode for Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20200723 · 1:03:51 · [watch](https://www.youtube.com/watch?v=pgtx4mtFlME)

Adam prototypes dark mode for Tailwind using a custom variant, a React theme toggle, and a class on the page root. He adjusts typography, borders, and SVG colors for dark backgrounds while debugging selector generation and CSS conflicts; this is an exploratory 2020 implementation, not a finished API tutorial.

This is a 1:03:51 video. These are selected points only; watch it for the full teaching.

## Lessons

- [2:43](https://www.youtube.com/watch?v=pgtx4mtFlME&t=163s) Use a root-class theme switch when users need an explicit light/dark toggle, and optionally initialize it from their operating-system preference. Why: A media-query-only implementation follows the operating system but does not provide an independent in-app override. #dark-mode #theming #user-preferences
- [4:47](https://www.youtube.com/watch?v=pgtx4mtFlME&t=287s) Prototype a proposed Tailwind feature as a plugin before incorporating it into the framework. Why: He uses plugins to explore new features and moves them into core afterward. #tailwind #prototyping #plugins
- [8:26](https://www.youtube.com/watch?v=pgtx4mtFlME&t=506s) Parse complex CSS selectors before rewriting their classes to add a theme variant. Why: A selector AST distinguishes classes, elements, and pseudo-classes so the transformation can target the correct pieces. #css #selectors #plugins
- [15:37](https://www.youtube.com/watch?v=pgtx4mtFlME&t=937s) If development tooling hides generated CSS, temporarily disable purging and inspect a production build. Why: Inspecting the output exposes the malformed theme selector that was preventing his dark styles from applying. #debugging #css #tailwind
- [27:13](https://www.youtube.com/watch?v=pgtx4mtFlME&t=1633s) Give blockquote borders a subdued dark-theme color rather than retaining a conspicuous light-theme border. Why: He tests gray 600 for the left border to make it more subtle against the dark background. #dark-mode #borders #typography
- [28:14](https://www.youtube.com/watch?v=pgtx4mtFlME&t=1694s) Make links brighter than surrounding dark-mode body text when they need stronger emphasis. Why: He changes links to white specifically to make them stand out. #dark-mode #links #visual-hierarchy
- [28:52](https://www.youtube.com/watch?v=pgtx4mtFlME&t=1732s) Reduce divider contrast on dark backgrounds; test gray 700 or 800 instead of a bright rule. Why: The existing horizontal rule looks too aggressive in the dark version. #dark-mode #borders #visual-hierarchy
- [29:53](https://www.youtube.com/watch?v=pgtx4mtFlME&t=1793s) Order combined variants from broad context to local interaction, such as breakpoint, dark mode, then hover. Why: He treats screen size and theme as enclosing conditions, while hover and focus are interchangeable interaction states. #tailwind #responsive #interaction-states
- [34:56](https://www.youtube.com/watch?v=pgtx4mtFlME&t=2096s) Check typography size modifiers for color overrides when dark-theme styles appear not to work. Why: He discovers that the small prose modifier is overriding colors supplied by the dark-mode variant. #typography #css #debugging
- [38:42](https://www.youtube.com/watch?v=pgtx4mtFlME&t=2322s) Use currentColor in inline SVG artwork so text-color utilities can control its light and dark appearance. Why: Replacing the logo's fixed color lets him switch it with ordinary light-theme and dark-theme color classes. #svg #dark-mode #components
- [41:51](https://www.youtube.com/watch?v=pgtx4mtFlME&t=2511s) Keep shared theme state in an application-level provider or layout rather than coupling it to one toggle. Why: He calls his single-file state arrangement a shortcut and says a larger implementation should probably use context. #react #state #theming
- [54:07](https://www.youtube.com/watch?v=pgtx4mtFlME&t=3247s) If animating a whole-page theme change, apply color, background, and border transitions temporarily, then remove them. Why: Changing the theme affects many elements, so he proposes enabling page-wide transitions only during the switch. #dark-mode #animation #css
- [59:22](https://www.youtube.com/watch?v=pgtx4mtFlME&t=3562s) Keep theme persistence and preference detection in application JavaScript rather than the Tailwind styling layer. Why: Tailwind generates CSS and does not ship runtime JavaScript, so storing a user's choice is outside its scope. #tailwind #architecture #theming
- [59:53](https://www.youtube.com/watch?v=pgtx4mtFlME&t=3593s) Initialize the theme with a script near the top of the page: use a saved preference first, otherwise check matchMedia. Why: He points to an existing implementation that checks local storage before falling back to the operating-system preference. #dark-mode #user-preferences #javascript
- [1:01:25](https://www.youtube.com/watch?v=pgtx4mtFlME&t=3685s) Respect Tailwind's configured class prefix when generating custom theme selectors instead of hardcoding it. Why: His shortcut ignored user prefixes; passing the configured prefix through the helper resolves the earlier generation problem. #tailwind #plugins #selectors
- [1:02:58](https://www.youtube.com/watch?v=pgtx4mtFlME&t=3778s) Recheck theme colors after adding a plugin that modifies the palette. Why: He traces an unexpected color change to the Tailwind UI plugin changing the available colors. #color #plugins #debugging
- [1:02:58](https://www.youtube.com/watch?v=pgtx4mtFlME&t=3778s) Whitelist a dynamically applied theme marker when using the prototype's purge configuration. Why: He explicitly protects the scheme-dark class so production purging does not remove it unnecessarily. #tailwind #dark-mode #production

## Quotes

- [4:47](https://www.youtube.com/watch?v=pgtx4mtFlME&t=287s) "This is how I build like most new Tailwind features, by the way."
- [59:22](https://www.youtube.com/watch?v=pgtx4mtFlME&t=3562s) "It's better to use the selector one and uh then use JavaScript to add it."
