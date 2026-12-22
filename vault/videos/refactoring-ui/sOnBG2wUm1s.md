---
guru: refactoring-ui
id: sOnBG2wUm1s
title: "How to Use Custom Fonts with Tailwind CSS"
date: 20210628
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 11:36
url: https://www.youtube.com/watch?v=sOnBG2wUm1s
transcript: youtube-captions
tags: [typography, google-fonts, css, tailwind, configuration, responsive-design, fallbacks, components, self-hosting, fonts, vite, browser-support, font-styles, performance]
---

# How to Use Custom Fonts with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210628 · 11:36 · [watch](https://www.youtube.com/watch?v=sOnBG2wUm1s)

This video shows how to add custom fonts to a Tailwind CSS project using either Google Fonts or self-hosted font files. It covers creating font utilities, preserving Tailwind’s fallback font stacks, and configuring separate font weights and styles with @font-face.

## Lessons

- [1:03](https://www.youtube.com/watch?v=sOnBG2wUm1s&t=63s) For Google Fonts, select the weights and styles you need, add the supplied link tags to the HTML head, then apply the font families. Why: The example loads Lora 700 plus DM Mono regular and italic; embedding the fonts alone does not change the page’s typography. #typography #google-fonts #css
- [2:35](https://www.youtube.com/watch?v=sOnBG2wUm1s&t=155s) Add a named font under theme.extend.fontFamily to generate a reusable utility such as font-lora. Why: A font utility can target individual elements instead of forcing the font onto the entire body or relying on custom selector rules. #tailwind #typography #configuration
- [3:36](https://www.youtube.com/watch?v=sOnBG2wUm1s&t=216s) Custom font utilities support Tailwind variants, such as lg:font-lora for changing fonts only at larger viewport sizes. Why: The demonstration switches back to the default system font below the large breakpoint without additional custom CSS. #tailwind #responsive-design #typography
- [5:37](https://www.youtube.com/watch?v=sOnBG2wUm1s&t=337s) When replacing Tailwind’s mono family, prepend the custom font to the existing fallback array rather than replacing the whole stack. Why: Setting mono to only DM Mono removes the built-in fallbacks; importing tailwindcss/defaultTheme lets you spread defaultTheme.fontFamily.mono after it. #tailwind #typography #fallbacks
- [6:41](https://www.youtube.com/watch?v=sOnBG2wUm1s&t=401s) Change the mono font stack centrally to update code elements without adding font-mono to each one. Why: Tailwind’s base layer already assigns the monospace stack to code elements, so they inherit the updated configuration. #tailwind #typography #components
- [7:43](https://www.youtube.com/watch?v=sOnBG2wUm1s&t=463s) For self-hosting, place font files in the project’s static assets directory; the Vite example uses public/fonts. Why: The font-face declarations need accessible file URLs, and Vite serves static assets from its root public directory. #self-hosting #fonts #vite
- [8:13](https://www.youtube.com/watch?v=sOnBG2wUm1s&t=493s) Define self-hosted fonts with @font-face, using a family name that matches the name referenced in your font configuration. Why: The declared family name connects the font file to the CSS or Tailwind utility that requests it. #css #typography #self-hosting
- [9:16](https://www.youtube.com/watch?v=sOnBG2wUm1s&t=556s) Specify the font file’s weight and source, and list WOFF2 followed by WOFF as comma-separated URLs with matching format declarations. Why: The browser needs to know which file supplies the requested weight; the two demonstrated formats cover major browsers in many cases. #css #fonts #browser-support
- [10:16](https://www.youtube.com/watch?v=sOnBG2wUm1s&t=616s) Create separate @font-face rules for regular and italic files, keeping the same family name and weight but setting font-style: italic on the italic rule. Why: The example maps both DM Mono files to weight 400 so normal and italic text resolve to their corresponding files. #css #typography #font-styles
- [10:46](https://www.youtube.com/watch?v=sOnBG2wUm1s&t=646s) Consider self-hosting when a font is unavailable from a third-party service or when you want to avoid an external network request. Why: Hosting the files yourself also gives you direct control over font naming and loading. #self-hosting #performance #fonts

## Quotes

- [10:46](https://www.youtube.com/watch?v=sOnBG2wUm1s&t=646s) "it gives you a lot of control in-house"
