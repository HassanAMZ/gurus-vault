---
guru: refactoring-ui
id: qGEZdGMgXL4
title: "Filters & Backdrop Filters – What's new in Tailwind CSS"
date: 20210504
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 9:03
url: https://www.youtube.com/watch?v=qGEZdGMgXL4
transcript: youtube-captions
tags: [tailwind, css, images, color, hover, animation, shadows, components, transparency, overlays, blur]
---

# Filters & Backdrop Filters – What's new in Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210504 · 9:03 · [watch](https://www.youtube.com/watch?v=qGEZdGMgXL4)

This video demonstrates the filter and backdrop-filter utilities introduced in Tailwind CSS 2.1, including image adjustments, composable effects, hover resets, and shadows that follow transparent artwork. It also explains how to apply effects to content behind a transparent overlay rather than changing the underlying image.

## Lessons

- [0:31](https://www.youtube.com/watch?v=qGEZdGMgXL4&t=31s) In Tailwind CSS 2.1, add the `filter` class before applying filter utilities such as `brightness-50`. Why: The enabling class produces no visible change alone; `brightness-50` then reduces the image brightness by half. #tailwind #css #images
- [1:01](https://www.youtube.com/watch?v=qGEZdGMgXL4&t=61s) Use brightness and saturation scales to adjust images independently; the demo compares values up to 200. Why: Increasing brightness lightens the image, while increasing saturation makes its colors more intense. #images #color #tailwind
- [2:01](https://www.youtube.com/watch?v=qGEZdGMgXL4&t=121s) Combine filter utilities on one element, such as hue rotation with `saturate-200` and `contrast-150`. Why: Tailwind composes these adjustments, so adding contrast preserves the existing hue and saturation effects. #tailwind #css #color
- [2:31](https://www.youtube.com/watch?v=qGEZdGMgXL4&t=151s) To reveal an unfiltered image on hover, enable the needed hover variants outside JIT mode, then apply zero-value resets and a 300 ms transition. Why: In Tailwind CSS 2.1, filter hover variants are not enabled by default outside JIT; resetting grayscale, sepia, or inversion restores the original image. #hover #images #animation #tailwind
- [4:03](https://www.youtube.com/watch?v=qGEZdGMgXL4&t=243s) For transparent PNG logos, use `filter drop-shadow-md` instead of a box-shadow utility when the shadow should follow the artwork. Why: Box shadows follow the rectangular image box, whereas drop shadows trace the visible logo, including curves and detailed shapes. #shadows #images #components #tailwind
- [6:08](https://www.youtube.com/watch?v=qGEZdGMgXL4&t=368s) Make an overlay transparent or partially transparent before using it to display backdrop effects. Why: The underlying content must remain visible through the overlay; the demo uses 30% background opacity and then removes the background entirely. #transparency #overlays #css
- [7:08](https://www.youtube.com/watch?v=qGEZdGMgXL4&t=428s) In Tailwind CSS 2.1, add `backdrop-filter` and an effect such as `backdrop-grayscale` to an overlay to alter the view behind it. Why: Only the region viewed through the overlay changes appearance; the underlying image itself is not modified. #overlays #tailwind #css
- [7:38](https://www.youtube.com/watch?v=qGEZdGMgXL4&t=458s) Use `backdrop-blur-lg` on a transparent overlay to create a frosted-glass effect. Why: Blurring the content seen through the overlay mimics frosted glass rather than blurring the overlay element itself. #overlays #blur #tailwind

## Quotes

- [1:31](https://www.youtube.com/watch?v=qGEZdGMgXL4&t=91s) "filter utilities are composable"
