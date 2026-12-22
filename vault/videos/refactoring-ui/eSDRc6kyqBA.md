---
guru: refactoring-ui
id: eSDRc6kyqBA
title: "Building a Slide-Over Panel with Tailwind CSS"
date: 20200618
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:19:02
url: https://www.youtube.com/watch?v=eSDRc6kyqBA
transcript: youtube-captions
tags: [components, workflow, animation, accessibility, buttons, avatars, borders, forms, layout, css, spacing, html, typography, debugging, tailwind, images, focus, overflow, responsive, interaction, color, consistency, design-systems, keyboard, testing, flexbox]
---

# Building a Slide-Over Panel with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20200618 · 1:19:02 · [watch](https://www.youtube.com/watch?v=eSDRc6kyqBA)

Adam builds a responsive slide-over form from Steve’s design using Tailwind CSS and Alpine, covering layout, spacing, scrolling, transitions, and a bottom-aligned action footer. The live implementation also exposes practical accessibility and CSS pitfalls, including description associations, inline line-height issues, horizontal overflow during animation, and keyboard focus management that remains unfinished.

This is a 1:19:02 video. These are selected points only; watch it for the full teaching.

## Lessons

- [6:10](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=370s) Build the panel’s static structure before adding its opening and closing animations. Why: He deliberately separates constructing the component from making it move, while leaving uncertain scrolling behavior to be tested. #components #workflow #animation
- [8:23](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=503s) Give an icon-only close button an accessible name with aria-label. Why: The visible X icon needs a textual description of the button’s action. #accessibility #buttons #components
- [12:22](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=742s) Remove avatar outlines when changing an overlapping avatar group into a spaced row. Why: The copied component’s outlines were intended for overlapping images and are unnecessary once the avatars are separated. #avatars #components #borders
- [24:11](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=1451s) Associate radio descriptions with their inputs using aria-describedby, and consider generating IDs inside reusable components. Why: He corrects the association to target the input and explains that manually maintaining unique description IDs makes accessible markup tedious. #accessibility #forms #components
- [32:52](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=1972s) Separate the panel’s sizing and positioning wrapper from the element responsible for its visual styling. Why: He introduces another wrapper so panel placement and width can be handled independently from its shadow and background. #layout #components #css
- [37:15](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=2235s) Put shared horizontal padding on the parent container and give divided sections their own vertical padding. Why: This keeps the content aligned while allowing different sections around a divider to have different vertical spacing. #spacing #layout #forms
- [38:55](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=2335s) Give mutually exclusive privacy radio buttons the same name attribute. Why: He discovers that the copied inputs do not share a name and corrects them to form one selection group. #forms #html #components
- [40:35](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=2435s) Apply font size and line height to the nearest block-level parent rather than only to an inline child. Why: Styling only the inline element leaves its parent with the wrong height and makes the intended spacing appear too large. #typography #spacing #css
- [43:26](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=2606s) If an inline-flex link creates unexpected row height, test changing its containing layout to flex. Why: That change fixes the demonstrated height mismatch, although he does not fully resolve the underlying inline formatting interaction. #layout #typography #debugging
- [52:54](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=3174s) Animate a right-side panel between translate-x-full and translate-x-0, reversing those states when it closes. Why: The demonstrated Alpine transitions move the panel from completely offscreen to its resting position and back. #animation #tailwind #components
- [53:29](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=3209s) Include meaningful alt text for avatar images in the production component. Why: He explicitly distinguishes the stream’s temporary image markup from what he would include in a real implementation. #accessibility #avatars #images
- [57:16](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=3436s) Do not remove a button’s focus outline unless you provide another visible focus treatment. Why: The default ring may be visually awkward after a mouse click, but it still gives keyboard users a clear indication of focus. #accessibility #focus #buttons
- [1:00:07](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=3607s) Use overflow-y-auto with overflow-x-hidden on the scrolling wrapper to prevent sideways scrolling during the slide animation. Why: A translated offscreen panel was still expanding the horizontally scrollable area; hiding horizontal overflow fixes the demonstrated issue. #overflow #animation #responsive
- [1:05:04](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=3904s) Increase this panel’s maximum width from 320px to 448px at the 640px breakpoint using sm:max-w-md. Why: The supplied design keeps the narrow panel on small screens and widens it only at the larger breakpoint. #responsive #layout #tailwind
- [1:05:36](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=3936s) Reconsider animation duration when a responsive panel becomes wider. Why: He notes that the wider panel travels farther, so retaining the same duration changes its apparent movement speed. #animation #responsive #interaction
- [1:08:12](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=4092s) Use group-hover to coordinate hover colors across a link’s icon and text. Why: He gives the icon and label separate color changes while making both respond to hovering the same parent link. #interaction #color #tailwind
- [1:08:47](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=4127s) Use a consistent 150ms ease-in-out transition for the demonstrated link and button state changes. Why: He adds these transitions to match other components in the product and checks that the result feels smooth. #animation #interaction #consistency
- [1:09:54](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=4194s) Treat shipped component defaults as decisions users may keep, rather than assuming everyone will customize them. Why: He says the intended simple blueprints are frequently used unchanged and notices missing transitions as a product bug. #components #design-systems #consistency
- [1:11:32](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=4292s) Test Escape dismissal immediately after opening the panel, before the user focuses a control. Why: His local keydown handler works only after something inside receives focus, exposing an unresolved focus-management gap. #accessibility #keyboard #testing
- [1:18:00](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=4680s) Use nested flex columns and flex-1 on the content wrapper to keep the action footer at the bottom. Why: Applying the flex structure at the correct nesting level fixes the footer placement while preserving scrolling in the demonstration. #layout #flexbox #forms

## Quotes

- [25:19](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=1519s) "it'd be nice if making things accessible was easier more automatic"
- [1:09:54](https://www.youtube.com/watch?v=eSDRc6kyqBA&t=4194s) "in practice it's turned out to be like much more people just use it exactly as it is"
