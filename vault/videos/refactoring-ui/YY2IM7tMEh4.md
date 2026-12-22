---
guru: refactoring-ui
id: YY2IM7tMEh4
title: "Building Workcation with Tailwind CSS (Part 2)"
date: 20190612
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:23:57
url: https://www.youtube.com/watch?v=YY2IM7tMEh4
transcript: youtube-captions
tags: [workflow, layout, tailwind, spacing, components, typography, visual-hierarchy, images, css, maintainability, navigation, interaction, mobile, vue, performance, animation, forms, design-tokens, design-systems, sizing, color, accessibility, responsive-design]
---

# Building Workcation with Tailwind CSS (Part 2)

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20190612 · 1:23:57 · [watch](https://www.youtube.com/watch?v=YY2IM7tMEh4)

This live coding session builds a mobile navigation menu and collapsible search filters with Tailwind CSS and Vue. It teaches how to translate a design into markup, tune spacing and typography, customize form controls, and handle interactive states before tackling larger-screen layouts.

This is a 1:23:57 video. These are selected points only; watch it for the full teaching.

## Lessons

- [2:05](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=125s) Build the HTML structure from the design first, then add utility classes to style it. Why: He identifies the navigation's two sections before styling them, separating structural decisions from visual adjustments. #workflow #layout #tailwind
- [5:52](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=352s) Put shared backgrounds on the parent, but give sections their own horizontal padding when dividers must span the full width. Why: Padding on the entire navigation would inset the divider along with the content. #spacing #layout #components
- [6:25](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=385s) Match font weight by appearance rather than copying the same numeric weight across typefaces. Why: The design's medium weight looks heavier than medium in the implementation font, so he substitutes semibold. #typography #visual-hierarchy
- [7:58](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=478s) For text that will not wrap, adjust line height as well as margins to fine-tune vertical spacing. Why: Changing line height lets him reach spacing between the results produced by adjacent margin utilities. #spacing #typography #tailwind
- [10:36](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=636s) Use fixed image dimensions with object-cover to crop an avatar without stretching it, when supported by your target browsers. Why: The square avatar initially distorts the photo; object-fit provides background-cover-style cropping directly on the image. #images #css #components
- [15:02](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=902s) Use a consistent utility ordering convention, such as putting external spacing before internal styling. Why: He puts margins first because they describe the element's relationship to its siblings rather than its internal appearance. #tailwind #maintainability #spacing
- [16:33](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=993s) Do not force equal top and bottom padding when adjoining sections lack a divider. Why: Reducing the navigation's top padding closes an oversized gap and brings the implementation closer to the intended grouping. #spacing #visual-hierarchy #navigation
- [18:07](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=1087s) When adding padded hover backgrounds to links, reduce parent padding and inter-link margins to preserve alignment. Why: Padding makes the hover treatment less cramped, but otherwise shifts the text inward and increases the gaps. #interaction #spacing #navigation
- [20:46](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=1246s) Enlarge the mobile menu button's clickable area instead of making only the small icon interactive. Why: He has found tiny menu controls difficult to tap with a thumb and expands this example's target to about 40 by 32 pixels. #mobile #interaction #navigation
- [22:48](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=1368s) Apply hover styling to the button rather than only its SVG so feedback covers the entire clickable area. Why: After enlarging the button, hovering its padding should change the icon color too. #interaction #components #css
- [25:59](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=1559s) Drive a collapsible menu with one boolean state and a button that toggles it. Why: The same open state can control both navigation visibility and the menu-versus-close icon. #vue #interaction #navigation
- [33:32](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=2012s) Prefer v-show for frequently toggled panels when keeping their hidden markup in the DOM causes no problems. Why: It changes display rather than removing and recreating nodes; he notes the performance difference is negligible for this small menu. #vue #performance #components
- [36:11](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=2171s) For an in-flow menu that pushes the page downward, consider opening it instantly instead of animating its height. Why: A height transition affects the positions of the content below and is not hardware accelerated, making smooth animation harder. #animation #performance #navigation
- [46:44](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=2804s) Use a form-styling plugin as a minimal control-level baseline, then customize it with utilities. Why: Custom controls require substantial CSS work; his plugin supplies editable input styles without prescribing label or layout styling. #forms #tailwind #components
- [51:33](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=3093s) Build a two-column field row with half-width columns and full-width selects, then add gutters using column padding and matching negative parent margins. Why: The padding separates adjacent controls, while the negative margins keep the row aligned with surrounding content. #forms #layout #spacing
- [54:05](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=3245s) Attach a collapsible section's divider to the content that disappears. Why: Putting the top border on the filter content prevents a stray divider from remaining when the panel is closed. #components #interaction #layout
- [1:01:17](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=3677s) Reference theme tokens in form configuration and use a transparent border when the border must occupy space without being visible. Why: Theme references keep radius and colors consistent, while retaining the border helps the controls line up correctly. #forms #design-tokens #tailwind
- [1:02:26](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=3746s) Scope shared styling to the control types that actually need it. Why: The design gives selects a shadow but not checkboxes, so adding a shadow to every form element would introduce unwanted styling. #forms #components #design-systems
- [1:04:32](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=3872s) Check rendered control heights and adjust line height before imposing a fixed height. Why: His select measures 42 pixels against a 40-pixel target; a different line-height token gets it to the intended size. #forms #typography #spacing
- [1:05:37](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=3937s) Use a nearby sensible sizing value when an exact mockup measurement would require an awkward custom value. Why: Instead of reproducing a 26-pixel checkbox at 1.625em, he tries 1.5em and judges the visual result acceptable. #forms #sizing #design-tokens
- [1:11:26](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=4286s) A lighter background can indicate keyboard focus on dark form controls, but test it against surrounding and selected colors. Why: The lighter treatment makes tab navigation visible, but subsequent testing shows it can override a checked control's indigo background. #forms #interaction #color #accessibility
- [1:14:01](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=4441s) In Vue or React, extract repeated controls into components rather than only extracting their utility classes. Why: Components package the repeated markup and styling together; CSS classes alone leave the markup duplication intact. #components #maintainability #vue
- [1:17:09](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=4629s) Make open-state and closed-state button styles conditional rather than always applying a style and trying to override it. Why: While styling the filter toggle, he finds that hover and shadow treatments need to depend on whether the panel is open. #interaction #tailwind #components
- [1:22:22](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=4942s) Test below the primary mobile design width and fix individual layout failures rather than assuming the whole layout needs redesigning. Why: A narrower viewport exposes one search-row issue, which he resolves with a full-width utility and right margin. #responsive-design #mobile #layout

## Quotes

- [2:05](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=125s) "I like to just kind of scaffold out the HTML first"
- [36:11](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=2171s) "height is not a hardware accelerated CSS property for transitions either"
- [1:14:31](https://www.youtube.com/watch?v=YY2IM7tMEh4&t=4471s) "you can't actually abstract away as much duplication with classes as you can with JavaScript components"
