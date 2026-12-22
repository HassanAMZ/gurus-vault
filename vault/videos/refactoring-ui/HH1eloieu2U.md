---
guru: refactoring-ui
id: HH1eloieu2U
title: "Upgrading to Tailwind CSS 2.0 – A step by step guide"
date: 20201217
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 15:06
url: https://www.youtube.com/watch?v=HH1eloieu2U
transcript: youtube-captions
tags: [migration, visual-testing, design-consistency, tailwind, dependencies, configuration, typography, utilities, forms, html, focus-states, color, css-grid, spacing, design-tokens, documentation, quality-assurance]
---

# Upgrading to Tailwind CSS 2.0 – A step by step guide

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20201217 · 15:06 · [watch](https://www.youtube.com/watch?v=HH1eloieu2U)

This video walks through upgrading a Tailwind CSS 1.9.6 landing page to version 2.0 while preserving its existing design. It covers dependency and plugin updates, configuration changes, renamed utilities, and fixes for colors, grid spacing, focus states, typography, and custom utilities.

## Lessons

- [1:03](https://www.youtube.com/watch?v=HH1eloieu2U&t=63s) Keep an unchanged copy of the site available as a visual reference before upgrading. Why: Comparing the two versions exposes changes to colors, heading sizes, spacing, hover effects, and focus states. #migration #visual-testing #design-consistency
- [1:03](https://www.youtube.com/watch?v=HH1eloieu2U&t=63s) For the demonstrated upgrade, update Tailwind, PostCSS, Autoprefixer, and the typography plugin before repairing individual UI differences. Why: The walkthrough updates these dependencies first so the remaining work addresses the new version's actual behavior. #tailwind #dependencies #migration
- [3:05](https://www.youtube.com/watch?v=HH1eloieu2U&t=185s) Put typography plugin customizations under theme.extend when they should augment the plugin rather than replace its defaults. Why: Defining the customization directly under theme overrides the plugin configuration and removes expected typography styles. #tailwind #configuration #typography
- [3:37](https://www.youtube.com/watch?v=HH1eloieu2U&t=217s) Rename lowercase default configuration keys to uppercase DEFAULT wherever they should generate utilities without a suffix. Why: Tailwind 2 treats lowercase default as an ordinary name, which can break typography customization and produce rotate-default instead of rotate. #tailwind #configuration #utilities
- [4:07](https://www.youtube.com/watch?v=HH1eloieu2U&t=247s) Replace @tailwindcss/custom-forms with @tailwindcss/forms and update the plugin registration in the configuration. Why: The demonstrated Tailwind 2 migration requires the replacement plugin to restore input styling and focus states. #tailwind #forms #migration
- [4:37](https://www.youtube.com/watch?v=HH1eloieu2U&t=277s) With the replacement forms plugin, use input type attributes rather than relying on the old form-input class. Why: The new plugin applies input defaults through the base layer using type selectors instead of generating that component class. #forms #html #tailwind
- [5:07](https://www.youtube.com/watch?v=HH1eloieu2U&t=307s) Rebuild focus treatments with ring utilities; the default ring is 3 pixels wide, and its color can be customized. Why: The example restores a lighter input focus treatment with focus:ring and focus:ring-blue-300; the removed shadow-outline utility also needs a ring replacement. #forms #focus-states #color #tailwind
- [5:40](https://www.youtube.com/watch?v=HH1eloieu2U&t=340s) Remove obsolete future and experimental configuration keys, and rename purge.options.whitelist to safelist. Why: The old feature flags are no longer needed, and purge options are passed directly to a dependency whose option name changed. #configuration #migration #tailwind
- [6:41](https://www.youtube.com/watch?v=HH1eloieu2U&t=401s) Replace col-gap-* and row-gap-* with gap-x-* and gap-y-*; use gap-6 when both directions use level 6. Why: The renamed utilities restore missing grid spacing, and a single gap utility produces the same result when both axis values match. #css-grid #spacing #utilities
- [8:44](https://www.youtube.com/watch?v=HH1eloieu2U&t=524s) Preserve the existing color palette during migration instead of assuming Tailwind 2 colors are visually equivalent. Why: The new palette has different brightness and contrast characteristics; copying the v1 palette into theme.colors restores the previous appearance. #color #migration #design-consistency
- [10:15](https://www.youtube.com/watch?v=HH1eloieu2U&t=615s) Use a direct theme definition when a custom color family must replace existing shades rather than add to them. Why: Tailwind 2 deep-merges theme.extend, so three custom purple shades otherwise coexist with the existing 100–900 scale. #color #configuration #design-tokens
- [13:20](https://www.youtube.com/watch?v=HH1eloieu2U&t=800s) If an existing 6xl heading must retain its exact size, override fontSize.6xl to 4rem. Why: Tailwind 2 adds 7xl, 8xl, and 9xl while changing 6xl from 4rem to 3.75rem, making the example headline smaller. #typography #design-tokens #migration
- [13:51](https://www.youtube.com/watch?v=HH1eloieu2U&t=831s) Audit line heights as well as font sizes; restore the old font-size definitions or add explicit leading utilities where necessary. Why: Tailwind 2 font-size utilities include default line heights, which can change layouts that did not already opt into that behavior. #typography #spacing #migration
- [14:21](https://www.youtube.com/watch?v=HH1eloieu2U&t=861s) Finish by checking the official upgrade guide against the project's actual configuration and utilities. Why: The demonstration covers one site's breakages, but other projects may require additional migration steps. #migration #documentation #quality-assurance

## Quotes

- [8:44](https://www.youtube.com/watch?v=HH1eloieu2U&t=524s) "they have different brightness and contrast characteristics"
