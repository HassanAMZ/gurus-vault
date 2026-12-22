---
guru: refactoring-ui
id: pONeWAzDsQg
title: "Styling Forms with Tailwind CSS"
date: 20210308
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 17:25
url: https://www.youtube.com/watch?v=pONeWAzDsQg
transcript: youtube-captions
tags: [forms, spacing, borders, tailwind, focus-states, color, cross-browser, css, components, configuration, consistency, html, usability, maintainability, design-systems]
---

# Styling Forms with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210308 · 17:25 · [watch](https://www.youtube.com/watch?v=pONeWAzDsQg)

This video shows how to build consistently styled signup forms with Tailwind CSS and its official forms plugin, including text inputs, selects, and checkboxes. It explains how the plugin normalizes browser styling, how to customize controls with utilities, and how to turn repeated styles into shared defaults through the CSS base layer.

## Lessons

- [0:31](https://www.youtube.com/watch?v=pONeWAzDsQg&t=31s) Build a basic text field with w-full, border-gray-300, px-3, py-2, rounded-lg, and shadow-sm. Why: Width, borders, and padding make otherwise invisible fields recognizable, while rounding and a subtle shadow finish the control. #forms #spacing #borders #tailwind
- [1:03](https://www.youtube.com/watch?v=pONeWAzDsQg&t=63s) When removing the default focus outline, replace it with a colored border and a visible ring; use ring-1 if the standard ring feels too heavy. Why: The demonstration replaces the browser outline with an indigo border and ring, then reduces the ring thickness for a subtler result. #forms #focus-states #color
- [3:37](https://www.youtube.com/watch?v=pONeWAzDsQg&t=217s) Do not assume text-input utilities will produce matching select controls across browsers. Why: The select ignores parts of the padding, renders at a different height, and leaves its arrow in place when horizontal padding changes. #forms #cross-browser #spacing
- [4:08](https://www.youtube.com/watch?v=pONeWAzDsQg&t=248s) Use a form reset to normalize selects, checkboxes, and radios rather than manually rebuilding each browser-specific control. Why: Removing native appearance fixes select sizing but also removes its arrow, creating extra work to restore the control's visual affordance. #forms #css #components
- [5:11](https://www.youtube.com/watch?v=pONeWAzDsQg&t=311s) Install @tailwindcss/forms and register it in the Tailwind configuration's plugins array. Why: The plugin supplies light default styling that remains customizable with ordinary utility classes. #tailwind #forms #configuration
- [6:14](https://www.youtube.com/watch?v=pONeWAzDsQg&t=374s) With the demonstrated forms plugin, keep its default px-3 and py-2 padding unless the design needs different spacing. Why: Those defaults already match the manually styled inputs, and the normalized select now matches their height and positions its arrow correctly. #forms #spacing #consistency
- [6:44](https://www.youtube.com/watch?v=pONeWAzDsQg&t=404s) Treat the demonstrated forms plugin as base-layer element styling, not a collection of component classes. Why: Its source targets form elements directly and handles details such as the select's SVG background arrow. #tailwind #css #forms
- [8:16](https://www.youtube.com/watch?v=pONeWAzDsQg&t=496s) Explicitly set the type attribute on inputs when using the demonstrated plugin, including type="text". Why: Its selectors target specific input types to avoid collisions with controls such as range inputs; removing the type makes the reset stop applying. #forms #html #css
- [8:47](https://www.youtube.com/watch?v=pONeWAzDsQg&t=527s) Override both focus:border-indigo-500 and focus:ring-indigo-500 to make field focus states match an indigo brand palette. Why: The plugin's demonstrated defaults use blue-600 for both properties, so changing only one leaves an inconsistent focus treatment. #forms #color #focus-states
- [10:47](https://www.youtube.com/watch?v=pONeWAzDsQg&t=647s) Resize plugin-styled checkboxes with height and width utilities, but avoid fully rounded checkboxes. Why: Utilities such as h-5 and w-5 override the default size, while rounded-full makes a checkbox resemble a radio button. #forms #components #usability
- [11:17](https://www.youtube.com/watch?v=pONeWAzDsQg&t=677s) Set a checkbox's checked color with a text-color utility and its focus color with a focus:ring utility. Why: The plugin handles the custom checkbox rendering and checkmark, so ordinary utilities can control its appearance without rebuilding it. #forms #color #tailwind
- [13:19](https://www.youtube.com/watch?v=pONeWAzDsQg&t=799s) Promote repeated form styling into an @layer base block using the same selectors as the forms plugin. Why: The custom base rules are emitted after the plugin's rules, allowing matching selectors to override its defaults through the CSS cascade. #css #forms #maintainability
- [14:52](https://www.youtube.com/watch?v=pONeWAzDsQg&t=892s) Use @apply to move repeated utility combinations into shared form defaults, or theme() when writing individual CSS values. Why: The demonstration removes duplicate classes from three fields while preserving their appearance through base-layer rules tied to Tailwind's design values. #tailwind #css #design-systems

## Quotes

- [6:44](https://www.youtube.com/watch?v=pONeWAzDsQg&t=404s) "it doesn't add utilities it doesn't generate classes that you can apply but it styles the elements directly"
- [8:16](https://www.youtube.com/watch?v=pONeWAzDsQg&t=496s) "you always need to have a type attribute on your inputs using this plugin"
