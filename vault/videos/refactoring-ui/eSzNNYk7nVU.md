---
guru: refactoring-ui
id: eSzNNYk7nVU
title: "Rebuilding iOS 15 with Tailwind CSS"
date: 20210714
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 20:18
url: https://www.youtube.com/watch?v=eSzNNYk7nVU
transcript: youtube-captions
tags: [tailwind, spacing, layout, images, css, alignment, typography, visual-hierarchy, color, readability, components, css-grid, prototyping]
---

# Rebuilding iOS 15 with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210714 · 20:18 · [watch](https://www.youtube.com/watch?v=eSzNNYk7nVU)

This video rebuilds the iOS 15 notification summary screen in Tailwind CSS using an uncustomized configuration and just-in-time arbitrary values. It demonstrates translucent panels that remain readable, compact typography and grid layouts, overlapping avatars, and stacked cards created with positioning, scaling, opacity, and shadows.

## Lessons

- [0:30](https://www.youtube.com/watch?v=eSzNNYk7nVU&t=30s) Use Tailwind arbitrary values when matching reference dimensions: the phone frame is 712px tall, 350px wide, and has 60px corner radii. Why: These measurements approximate the reference phone's proportions without requiring custom configuration. #tailwind #spacing #layout
- [1:31](https://www.youtube.com/watch?v=eSzNNYk7nVU&t=91s) Place a full-size background image absolutely inside a relative container, use object-cover, and clip it with overflow-hidden. Why: The image fills the frame while clipping preserves the parent's rounded silhouette. #layout #images #css
- [5:39](https://www.youtube.com/watch?v=eSzNNYk7nVU&t=339s) Center a vertical group of icons and text with flex-col and items-center. Why: The lock icon, time, and date need to stack vertically while sharing a horizontal center. #layout #alignment #tailwind
- [6:10](https://www.youtube.com/watch?v=eSzNNYk7nVU&t=370s) Separate size from weight when establishing type hierarchy: use a 6xl extra-light time display and a smaller lg light date. Why: The time remains prominent through scale, while the smaller date needs slightly more weight to avoid looking too thin. #typography #visual-hierarchy
- [8:13](https://www.youtube.com/watch?v=eSzNNYk7nVU&t=493s) For a translucent panel over a busy image, combine background opacity with backdrop blur rather than making the panel nearly opaque. Why: Blurring the underlying image preserves visible background colors while reducing interference with the text. #color #readability #css
- [8:43](https://www.youtube.com/watch?v=eSzNNYk7nVU&t=523s) Give a panel consistent padding, then use a justify-between flex header with related text grouped in one child. Why: Grouping the timestamp and heading lets them stay together while the notification count occupies the opposite side. #components #spacing #layout
- [9:45](https://www.youtube.com/watch?v=eSzNNYk7nVU&t=585s) Build a circular count badge with equal height and width, rounded-full, and flex centering on both axes. Why: A fixed 8-by-8 utility-sized circle and two-axis alignment keep the number centered. #components #alignment #tailwind
- [10:15](https://www.youtube.com/watch?v=eSzNNYk7nVU&t=615s) Use a two-column grid with gap-2 for paired previews, then give small bold headlines tight line-height. Why: The grid establishes equal columns, while tighter headline leading keeps multiline text compact. #css-grid #typography #spacing
- [11:18](https://www.youtube.com/watch?v=eSzNNYk7nVU&t=678s) Remove temporary fixed heights once real content is present. Why: The placeholder height used to preview the empty panel otherwise leaves unexplained extra space. #layout #spacing #prototyping
- [11:51](https://www.youtube.com/watch?v=eSzNNYk7nVU&t=711s) Use a black divider at 20% opacity for subtle separation, then bottom-align a three-column footer grid. Why: The divider separates sections without becoming dominant, and items-end aligns the text block with the neighboring avatars. #visual-hierarchy #css-grid #alignment
- [14:25](https://www.youtube.com/watch?v=eSzNNYk7nVU&t=865s) Overlap avatars with negative space-x; when reversing their stacking order with flex-row-reverse, also apply space-x-reverse. Why: Reversing flex direction changes how the spacing utility behaves, so its direction must be reversed too. #components #spacing #tailwind
- [15:56](https://www.youtube.com/watch?v=eSzNNYk7nVU&t=956s) Create stacked-card depth with bottom-origin scaling, downward offsets, fading backgrounds, and small shadows between layers. Why: The rear panels shrink to 95% and 85%, move down by bottom-2 and bottom-4 offsets, and fade to 30% and 10% background opacity. #components #visual-hierarchy #css
- [18:31](https://www.youtube.com/watch?v=eSzNNYk7nVU&t=1111s) Protect white icons over variable imagery with a dark translucent circular background and medium backdrop blur. Why: A 40%-opacity dark background alone can still let image details interfere with icon visibility; blur reduces that interference. #components #color #readability

## Quotes

- [14:55](https://www.youtube.com/watch?v=eSzNNYk7nVU&t=895s) "we can achieve this exact effect with a combination of scale transforms opacity and positioning offsets"
