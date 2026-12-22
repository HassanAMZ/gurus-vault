---
guru: refactoring-ui
id: DL_ziY383xg
title: "Designing with Tailwind CSS: Adapting the Dropdown for Mobile"
date: 20191001
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 11:39
url: https://www.youtube.com/watch?v=DL_ziY383xg
transcript: youtube-captions
tags: [navigation, mobile, components, responsive-design, tailwind, interaction, color, visual-hierarchy, borders, layout, spacing, alignment, grouping, account, typography, flexbox, testing]
---

# Designing with Tailwind CSS: Adapting the Dropdown for Mobile

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20191001 · 11:39 · [watch](https://www.youtube.com/watch?v=DL_ziY383xg)

This video adapts a desktop account dropdown into an always-visible account section inside a mobile navigation menu. It shows when separate responsive markup is more practical than reusing one component, how to refine hierarchy and spacing, and how to catch visibility bugs across breakpoints.

## Lessons

- [0:00](https://www.youtube.com/watch?v=DL_ziY383xg) Inside an expandable mobile navigation menu, show account links directly rather than hiding them behind another dropdown. Why: The navigation already hides these links by default, so a nested dropdown adds another unnecessary interaction. #navigation #mobile #components
- [1:00](https://www.youtube.com/watch?v=DL_ziY383xg&t=60s) When mobile and desktop need substantially different layouts, duplicate the content markup and switch between implementations at the breakpoint. Why: Separate markup gives each layout independent styling control without accumulating responsive utilities on every shared element. #responsive-design #tailwind #components
- [1:30](https://www.youtube.com/watch?v=DL_ziY383xg&t=90s) When converting a dropdown into a static section, remove its overlay, conditional visibility, and button behavior. Why: Permanently displayed links no longer need an opening interaction, and the avatar no longer acts as a control. #navigation #components #interaction
- [2:32](https://www.youtube.com/watch?v=DL_ziY383xg&t=152s) Use a softer text color, such as gray-400 on this dark navigation, to distinguish account links from primary navigation. Why: The account links are secondary destinations, and reduced contrast preserves that hierarchy after they become visible. #color #visual-hierarchy #navigation
- [4:02](https://www.youtube.com/watch?v=DL_ziY383xg&t=242s) Separate the account section with a low-contrast border rather than a bright divider. Why: The initial light border draws too much attention; a darker gray-800 border provides separation more subtly. #color #visual-hierarchy #borders
- [4:32](https://www.youtube.com/watch?v=DL_ziY383xg&t=272s) For an edge-to-edge divider with inset content, move horizontal padding from the outer navigation into its inner sections. Why: Padding on the shared parent prevents the divider from reaching the viewport edges. #layout #spacing #borders
- [5:35](https://www.youtube.com/watch?v=DL_ziY383xg&t=335s) Match alignment using the total nested padding: a px-2 container plus px-2 links aligns with a px-4 sibling section. Why: Visible alignment depends on the combined inset of parent and child, not just one element's padding. #spacing #alignment #tailwind
- [6:36](https://www.youtube.com/watch?v=DL_ziY383xg&t=396s) Balance spacing around a divider by accounting for link padding as well as section padding. Why: Equal section padding still looked uneven because the navigation link contributed extra space; py-5 produced a better balance in this example. #spacing #visual-hierarchy #navigation
- [7:06](https://www.youtube.com/watch?v=DL_ziY383xg&t=426s) Use tighter spacing within the account-link list than between the avatar header and the list: mt-2 versus mt-4 here. Why: The larger gap makes the avatar header and the links read as separate groups rather than one uniformly spaced stack. #spacing #grouping #visual-hierarchy
- [7:37](https://www.youtube.com/watch?v=DL_ziY383xg&t=457s) For muted secondary links, try changing the text to white on hover instead of adding a background highlight. Why: The color change identifies the hovered link while keeping its treatment subtler than the primary navigation. #interaction #color #navigation
- [8:07](https://www.youtube.com/watch?v=DL_ziY383xg&t=487s) Use available space beside the mobile avatar to show useful identity information, such as the user's name or email. Why: The mobile layout has room that the desktop layout lacks, and an isolated avatar otherwise leaves that space unused. #mobile #layout #account
- [8:37](https://www.youtube.com/watch?v=DL_ziY383xg&t=517s) Build the avatar-and-name header with flex and items-center, then use semibold text to make the name a section heading. Why: This aligns the image and text horizontally while giving the identity row more emphasis than the links beneath it. #layout #typography #tailwind
- [9:38](https://www.youtube.com/watch?v=DL_ziY383xg&t=578s) Hide the mobile-only account section with sm:hidden, and keep the desktop dropdown inside the flex container containing its navigation siblings. Why: Otherwise the duplicate section remains visible on desktop, and a dropdown outside the flex container drops onto its own line. #responsive-design #flexbox #tailwind
- [10:09](https://www.youtube.com/watch?v=DL_ziY383xg&t=609s) Test desktop navigation with the mobile menu state closed, and restore the parent navigation's display with sm:block. Why: A state-driven hidden class can hide desktop links too; moving layout utilities to an inner wrapper had removed the previous breakpoint override. #responsive-design #testing #tailwind

## Quotes

- [1:00](https://www.youtube.com/watch?v=DL_ziY383xg&t=60s) "practical to duplicate that content so you can lay it out and style it however you want"
- [11:11](https://www.youtube.com/watch?v=DL_ziY383xg&t=671s) "instead of just trying to make the drop-down work on mobile we sort of rethought the design from first principles"
