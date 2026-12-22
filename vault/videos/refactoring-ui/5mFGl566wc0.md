---
guru: refactoring-ui
id: 5mFGl566wc0
title: "Designing with Tailwind CSS: Toggling the Navbar Links on Mobile"
date: 20190919
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 8:26
url: https://www.youtube.com/watch?v=5mFGl566wc0
transcript: youtube-captions
tags: [layout, navigation, flexbox, typography, color, spacing, tailwind, interaction, components, alignment, vue, state, icons]
---

# Designing with Tailwind CSS: Toggling the Navbar Links on Mobile

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20190919 · 8:26 · [watch](https://www.youtube.com/watch?v=5mFGl566wc0)

This video builds a mobile navigation drawer using Tailwind CSS, refining link alignment, spacing, typography, and hover states. It then uses Vue state to toggle the drawer and switch between hamburger and close icons without shifting the layout; responsive desktop navigation is left for the next lesson.

## Lessons

- [1:02](https://www.youtube.com/watch?v=5mFGl566wc0&t=62s) Put the logo and menu button in an inner flex row, with the link drawer beneath it inside the header. Why: Separating the row from the outer header lets the links sit below while the background covers both sections. #layout #navigation #flexbox
- [2:04](https://www.youtube.com/watch?v=5mFGl566wc0&t=124s) Make mobile navigation links block-level, with white text and semibold weight on the dark background. Why: Block display stacks the links vertically, while contrasting text and heavier weight make them easier to read. #navigation #typography #color
- [3:04](https://www.youtube.com/watch?v=5mFGl566wc0&t=184s) Tune drawer padding by edge rather than forcing equal vertical padding; this example settles on pt-2 and pb-4. Why: Using py-3 leaves too much space above the links, while extra bottom padding gives the drawer a more comfortable finish. #spacing #navigation #tailwind
- [3:34](https://www.youtube.com/watch?v=5mFGl566wc0&t=214s) Choose the links' hover treatment before finalizing the space between them. Why: A background highlight changes how each link's bounds and surrounding spacing look. #interaction #spacing #navigation
- [4:04](https://www.youtube.com/watch?v=5mFGl566wc0&t=244s) For links on a gray-900 background, use hover:bg-gray-800 and rounded corners for a subtle highlight. Why: The adjacent gray shade provides a restrained visual cue, and the rounding only becomes visible when the background appears. #color #interaction #components
- [4:35](https://www.youtube.com/watch?v=5mFGl566wc0&t=275s) When adding px-2 to each link, reduce the drawer container from px-4 to px-2 to preserve text alignment. Why: The container and link padding add together, so 2 plus 2 keeps the text aligned with the top row's padding of 4. #spacing #alignment #tailwind
- [5:05](https://www.youtube.com/watch?v=5mFGl566wc0&t=305s) Add py-1 inside each link and, if separate hover areas look better, mt-1 between links but not before the first. Why: Internal padding gives the text breathing room; the small inter-link gap separates highlights without adding unnecessary space at the top. #spacing #interaction #navigation
- [6:07](https://www.youtube.com/watch?v=5mFGl566wc0&t=367s) Initialize a Vue isOpen boolean to false and bind the drawer to block when true or hidden when false. Why: A single state value tracks whether the menu is expanded and controls whether the link section is displayed. #vue #state #navigation
- [6:37](https://www.youtube.com/watch?v=5mFGl566wc0&t=397s) Make the menu button invert isOpen on every click. Why: The same button can then open and close the drawer without separate event-handling paths. #vue #interaction #state
- [7:07](https://www.youtube.com/watch?v=5mFGl566wc0&t=427s) Keep one SVG wrapper and conditionally swap its path between a hamburger when closed and an X when open. Why: Both icons share the viewBox, size, and color, so replacing only the path avoids visual jumping. #icons #layout #interaction

## Quotes

- [7:07](https://www.youtube.com/watch?v=5mFGl566wc0&t=427s) "you don't want things to jump around"
