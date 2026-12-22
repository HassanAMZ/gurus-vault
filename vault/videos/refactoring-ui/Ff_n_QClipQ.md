---
guru: refactoring-ui
id: Ff_n_QClipQ
title: "Designing with Tailwind CSS: Responsive Design"
date: 20190810
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 15:43
url: https://www.youtube.com/watch?v=Ff_n_QClipQ
transcript: whisper-large-v3-turbo
tags: [layout, responsive, spacing, tailwind, breakpoints, images, typography, visual-hierarchy, landing-pages, css]
---

# Designing with Tailwind CSS: Responsive Design

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20190810 · 15:43 · [watch](https://www.youtube.com/watch?v=Ff_n_QClipQ)

A hands-on Tailwind screencast that takes a mobile-only splash page and makes it responsive. It uses breakpoint-prefixed utilities: everything scales up at sm, md is left unchanged, the page switches to a split layout with a full-bleed image at lg, and the content is width-constrained with a fixed line break at xl. It covers Tailwind's min-width breakpoint model and practical layout techniques such as object-fit, absolute-inset images, extra wrapper elements and responsive line breaks.

## Lessons

- [0:00](https://www.youtube.com/watch?v=Ff_n_QClipQ) The quickest responsive fix is to clamp the wrapper with max-w-md (28rem) plus mx-auto, which centers the design and works at every size. Why: It technically works everywhere, but it wastes the extra screen space on larger viewports, so treat it as a baseline rather than the end result. #layout #responsive #spacing
- [0:31](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=31s) Tailwind ships four default breakpoints: sm at 640px, md at 768px, lg at 1024px and xl at 1280px. Prefix any utility with one of them to apply it only from that size up. Why: Any existing utility class becomes conditional just by adding the screen-size prefix. #responsive #tailwind #breakpoints
- [1:38](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=98s) Breakpoints are min-width, so set a style once at the smallest breakpoint where it should start. Only re-declare it at the breakpoint where it changes. Why: A value set at sm cascades through md, lg and xl until it is overridden, so repeating it is unnecessary. #responsive #tailwind #breakpoints
- [3:10](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=190s) At the first larger breakpoint, widen the container (max-w-md to max-w-xl) and scale the whitespace up with it, for example mt-6 to mt-8 between elements. Why: Once elements get bigger, the gaps need to grow proportionally or the layout feels cramped. #spacing #layout #responsive
- [3:43](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=223s) Give a hero image an explicit height at larger sizes (sm:h-64) and make it full width. Add object-cover and object-center so it crops instead of distorting. Why: Without a height cap the image pushes the text too far down, and forcing its width alone distorts it. #images #layout #responsive
- [4:15](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=255s) Scale the whole type set together when you enlarge a layout: headline 2xl to 4xl, body to xl, button text sm to base, plus more space between lines (mt-2 to mt-4) and above the button (mt-4 to mt-6). Why: After the headline grows, the paragraph and button feel too small relative to it, and bigger text needs more separation. #typography #visual-hierarchy #spacing
- [5:18](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=318s) You don't have to change something at every breakpoint. Leave md as is if the constrained, centered layout already works. Why: Making everything bigger again at md would be too extreme, and the existing design works fine there. #responsive #layout
- [5:50](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=350s) Once there is real room (lg), switch to a more interesting split layout: content on the left and a full-bleed image filling the right half. Why: Large screens offer enough space for a drastically different layout instead of simply scaling things up. #layout #landing-pages #responsive
- [6:20](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=380s) For layouts that move an element to a very different position, duplicate it: hide the desktop copy by default with hidden lg:block, and hide the mobile copy with lg:hidden. Why: Reusing one image tag for both positions would be too complicated. #responsive #layout #tailwind
- [8:30](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=510s) When columns go to lg:w-1/2, cancel any earlier max-width with lg:max-w-full so the column isn't capped below half the screen. Why: The mobile max-width would otherwise stop the panel from reaching its intended 50% width. #layout #responsive #css
- [9:05](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=545s) To make an image match the height of the neighbouring column, make its container relative. Then set the image to absolute inset-0 h-full w-full object-cover object-center. Why: Absolute positioning stretches the image to the container, and object-cover undoes the distortion. #images #layout #css
- [10:05](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=605s) Size the side image to the content panel's height, not the full viewport height. Why: Very tall viewports make full-height designs impossible to keep working, and real marketing pages have more sections below. #landing-pages #layout #images
- [10:38](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=638s) Give the split-layout content panel generous padding on large screens, around py-24 vertically and px-12 horizontally. Why: Without it the panel feels too tight at that size. #spacing #landing-pages
- [11:12](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=672s) Type can need to shrink at a bigger breakpoint. Drop the headline from 4xl to 3xl at lg because the half-width column is narrower than the md layout. Why: Moving to one half of the viewport leaves less space than before, which caused bad text wrapping. #typography #responsive
- [11:43](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=703s) On very wide screens, keep the panel at 50% width but wrap its content in an inner div with xl:max-w-lg and xl:ml-auto. This caps the line length and right-aligns it toward the image. Why: Otherwise content keeps expanding on huge viewports and stops looking good. #layout #typography #responsive
- [12:53](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=773s) Find the exact width where the wrap changes (here about 1179px, between breakpoints). If you always want a break, add a <br> with hidden lg:inline. Why: Wrapping changes at arbitrary widths that don't line up with the breakpoints, so a conditional line break makes the wrap consistent. #typography #responsive #landing-pages
- [13:57](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=837s) Once the content is constrained at xl, you can bump the headline back up (xl:text-4xl) to use the extra room. Why: There is a bit more space at xl and the forced break keeps the wrapping predictable. #typography #visual-hierarchy
- [15:03](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=903s) Every Tailwind utility can take a breakpoint prefix, including letter spacing, background size, width/height, display and positioning. Why: This lets you build complex responsive designs without writing custom CSS. #tailwind #responsive

## Quotes

- [1:06](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=66s) "all of tailwind's default break points are min width break points"
- [13:57](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=837s) "things don't wrap beautifully here but that's just sort of the nature of the beast when it comes to mobile"
- [15:03](https://www.youtube.com/watch?v=Ff_n_QClipQ&t=903s) "anything you want to change can be changed at any breakpoint you want"
