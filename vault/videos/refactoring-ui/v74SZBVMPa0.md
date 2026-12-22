---
guru: refactoring-ui
id: v74SZBVMPa0
title: "Rebuilding the Instagram Stories UI with Tailwind CSS"
date: 20201120
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 11:06
url: https://www.youtube.com/watch?v=v74SZBVMPa0
transcript: youtube-captions
tags: [layout, spacing, tailwind, components, avatars, color, typography, gradients, interaction, animation, positioning, alignment, css]
---

# Rebuilding the Instagram Stories UI with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20201120 · 11:06 · [watch](https://www.youtube.com/watch?v=v74SZBVMPa0)

This video rebuilds an Instagram-style stories row in Tailwind CSS, including circular avatars, gradient rings, labels, hover effects, and an overlapping add button. It also demonstrates how to extract a long utility-class list into a component class while preserving utility overrides.

## Lessons

- [2:05](https://www.youtube.com/watch?v=v74SZBVMPa0&t=125s) Lay out repeated items horizontally with flex and use space-x-6 to separate siblings. Why: The spacing utility adds left margins to every child except the first, avoiding an unwanted leading gap. #layout #spacing #tailwind
- [2:35](https://www.youtube.com/watch?v=v74SZBVMPa0&t=155s) Give avatars matching height and width utilities, then apply rounded-full to make them circular. Why: The example uses h-24 and w-24 to produce consistently sized circles across the row. #components #avatars #tailwind
- [3:05](https://www.youtube.com/watch?v=v74SZBVMPa0&t=185s) Make the avatar link block-level, then add padding, a white background, and rounded-full to create an inset ring. Why: The block display makes the link's background and padding work as intended; the white layer separates the image from the outer colored ring. #components #spacing #color
- [3:35](https://www.youtube.com/watch?v=v74SZBVMPa0&t=215s) Stack each avatar and its label with flex-col, center them with items-center, and separate them with space-y-1. Why: A vertical flex container lets the image and text share a center line while keeping the label close to the avatar. #layout #spacing #typography
- [4:38](https://www.youtube.com/watch?v=v74SZBVMPa0&t=278s) Wrap only the avatar link in a separate element when its decorative ring must exclude the label. Why: Putting the colored background on the whole list item also surrounds the name; an isolated wrapper limits the styling to the image. #components #layout #color
- [5:10](https://www.youtube.com/watch?v=v74SZBVMPa0&t=310s) Build the story ring with a top-right gradient from yellow-400 to fuchsia-600. Why: That direction matches the reference's bottom-left-to-top-right color progression, while defining both stops avoids a transparent endpoint. #color #gradients #tailwind
- [6:10](https://www.youtube.com/watch?v=v74SZBVMPa0&t=370s) For the Tailwind version demonstrated, pair hover:-rotate-6 with transform to activate the rotation. Why: The rotation utility alone produces no visible change until the transform-enabling class is present. #interaction #animation #tailwind
- [6:40](https://www.youtube.com/watch?v=v74SZBVMPa0&t=400s) Add transition to soften the avatar's hover rotation. Why: Default transition timing and easing turn an abrupt, jittery movement into a smoother interaction. #interaction #animation #tailwind
- [7:41](https://www.youtube.com/watch?v=v74SZBVMPa0&t=461s) Set the avatar wrapper to relative and the add button to absolute with bottom-0 and right-0. Why: The positioned wrapper becomes the button's positioning reference, anchoring the control to the avatar rather than the page. #layout #components #positioning
- [8:41](https://www.youtube.com/watch?v=v74SZBVMPa0&t=521s) Style the add button with h-8, w-8, rounded-full, a blue background, white text, and a four-unit white border. Why: These choices recreate the reference's circular control, while flex, justify-center, and items-center center its contents. #components #color #spacing
- [9:13](https://www.youtube.com/watch?v=v74SZBVMPa0&t=553s) If a plus sign still looks off-center after flex centering, try font-mono before changing the layout. Why: In this example, the remaining misalignment comes from the character's font positioning rather than the flex alignment. #typography #alignment #components
- [9:13](https://www.youtube.com/watch?v=v74SZBVMPa0&t=553s) Finish the add button with hover:bg-blue-700 and right-1. Why: The darker hover color adds a visible interaction state, and the small right offset moves the button slightly left to better match the reference. #interaction #positioning #color
- [10:15](https://www.youtube.com/watch?v=v74SZBVMPa0&t=615s) If extracting utilities into a named class with @apply, put that class inside @layer components. Why: The components layer is emitted before utilities, so utility classes can still override the extracted component styles. #css #components #tailwind

## Quotes

- [4:38](https://www.youtube.com/watch?v=v74SZBVMPa0&t=278s) "we've created a wrapper around this so we can style it without being affected by the one below"
- [10:15](https://www.youtube.com/watch?v=v74SZBVMPa0&t=615s) "we'll be able to override this component with utilities if you want to"
