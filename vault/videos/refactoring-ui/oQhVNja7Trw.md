---
guru: refactoring-ui
id: oQhVNja7Trw
title: "Building a Landing Page with Tailwind CSS"
date: 20210118
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:57:57
url: https://www.youtube.com/watch?v=oQhVNja7Trw
transcript: youtube-captions
tags: [components, landing-pages, tailwind, responsive-design, layout, color, design-tokens, design-handoff, typography, accessibility, forms, spacing, css, navigation, visual-hierarchy, screenshots, css-grid, images, implementation, maintainability, testing, mobile, usability, collaboration]
---

# Building a Landing Page with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20210118 · 1:57:57 · [watch](https://www.youtube.com/watch?v=oQhVNja7Trw)

Adam builds a Tailwind UI landing-page design in the browser, starting with existing components and adapting the hero, signup form, feature grid, testimonial, blog cards, and footer. The stream teaches mobile-first implementation, responsive width constraints, accessible markup, gradient treatments, and overlap techniques, while showing why some design decisions need revisiting once the page is interactive.

This is a 1:57:57 video. These are selected points only; watch it for the full teaching.

## Lessons

- [5:20](https://www.youtube.com/watch?v=oQhVNja7Trw&t=320s) Start with a component that matches the layout structure, then replace its content, colors, spacing, and imagery. Why: The existing hero already supplies the badge, headline, supporting text, and mobile navigation, reducing the amount that needs rebuilding. #components #landing-pages #tailwind
- [7:22](https://www.youtube.com/watch?v=oQhVNja7Trw&t=442s) Implement the narrow mobile layout first; this build starts at a viewport width of 375 pixels (*Mobile-first responsive design*). Why: He establishes the mobile arrangement before adding larger-screen overrides, making the base styles easier to reason about. #responsive-design #layout #tailwind
- [8:56](https://www.youtube.com/watch?v=oQhVNja7Trw&t=536s) Name gradient stops with shared color tokens in the design file rather than leaving developers to identify raw hex values. Why: Without named stops, he has to search the Tailwind documentation to determine which palette colors the gradient uses. #color #design-tokens #design-handoff
- [11:35](https://www.youtube.com/watch?v=oQhVNja7Trw&t=695s) Create gradient headline text by combining background clipping, transparent text, and a directional background gradient. Why: Clipping the gradient background to the letters produces the two-color text treatment without a separate image asset. #typography #color #tailwind
- [14:42](https://www.youtube.com/watch?v=oQhVNja7Trw&t=882s) Give the email field an associated label even when the visual design only shows placeholder text; hide the label with sr-only. Why: The label remains available for accessibility without adding a visible element that changes the composition. #accessibility #forms #components
- [16:49](https://www.youtube.com/watch?v=oQhVNja7Trw&t=1009s) Check the rendered height of form controls against the design instead of assuming the initial padding is correct. Why: His first input and button render at 40 pixels rather than the intended 48 pixels, so he increases vertical padding. #forms #spacing #design-handoff
- [23:42](https://www.youtube.com/watch?v=oQhVNja7Trw&t=1422s) Subtract a child's existing padding when translating a visible gap into parent spacing. Why: For a target separation of 32 pixels and an existing 8-pixel child inset, the additional spacing should be 24 pixels. #spacing #layout #css
- [26:51](https://www.youtube.com/watch?v=oQhVNja7Trw&t=1611s) Use a link for a trial CTA that navigates somewhere rather than submitting a form. Why: He changes the copied form button into a link because the navigation popover does not contain a form. #accessibility #navigation #components
- [28:58](https://www.youtube.com/watch?v=oQhVNja7Trw&t=1738s) Choose a companion solid accent color when a brand treatment relies heavily on gradients. Why: Single-color elements still need a palette choice, and he finds that the gradient alone does not make that choice obvious. #color #design-tokens #components
- [44:22](https://www.youtube.com/watch?v=oQhVNja7Trw&t=2662s) Judge heading gaps visually as well as numerically because line height affects the apparent separation. Why: A measured gap looks wrong in the browser because the heading's line box contributes additional visual space. #typography #spacing #visual-hierarchy
- [44:53](https://www.youtube.com/watch?v=oQhVNja7Trw&t=2693s) Add a subtle one-pixel black ring at 5% opacity when a screenshot needs a cleaner edge against its background. Why: The faint outline separates the screenshot from the surrounding surface without relying only on a strong shadow. #screenshots #components #visual-hierarchy
- [57:17](https://www.youtube.com/watch?v=oQhVNja7Trw&t=3437s) When icons overlap feature cards, preserve layout space for them so grid gaps reflect the full visible component. Why: His padding and flow-root arrangement contains the negative-margin behavior and lets him return to a regular grid gap. #css-grid #spacing #components
- [1:03:16](https://www.youtube.com/watch?v=oQhVNja7Trw&t=3796s) Use an aspect-ratio container with object-cover when a responsive image should retain a predictable shape. Why: For the testimonial portrait, he chooses a 10:6 ratio instead of a fixed height so the crop scales with its width. #images #responsive-design #layout
- [1:08:35](https://www.youtube.com/watch?v=oQhVNja7Trw&t=4115s) For a fixed negative-margin overlap, first match the preceding padding to the overlap, then add the desired visible gap. Why: Matching the two values makes the elements touch, turning the remaining spacing adjustment into simple addition. #spacing #layout #css
- [1:09:38](https://www.youtube.com/watch?v=oQhVNja7Trw&t=4178s) To keep a background boundary halfway through a responsive image, position a half-height background layer inside the image wrapper. Why: Unlike a fixed negative margin, the boundary remains at the image midpoint as the image changes size; an opaque layer can, however, obstruct artwork spanning adjacent sections. #responsive-design #images #layout
- [1:19:04](https://www.youtube.com/watch?v=oQhVNja7Trw&t=4744s) Tint a photograph with a gradient by desaturating the image and adding an absolutely positioned gradient overlay with multiply blending. Why: The image service supports a solid-color blend but not the required gradient, so he composes the effect in the browser. #images #color #css
- [1:19:34](https://www.youtube.com/watch?v=oQhVNja7Trw&t=4774s) Mark a purely decorative image-overlay element aria-hidden so it does not enter the accessibility tree. Why: The extra element exists only to supply the gradient treatment, not to communicate additional content. #accessibility #images #components
- [1:20:05](https://www.youtube.com/watch?v=oQhVNja7Trw&t=4805s) Use a small inline CSS declaration when a needed effect has no existing Tailwind utility rather than treating utilities as mandatory. Why: He applies mix-blend-mode directly and considers that sufficient instead of stopping to extend the framework. #tailwind #css #implementation
- [1:25:05](https://www.youtube.com/watch?v=oQhVNja7Trw&t=5105s) Evaluate utility CSS as a maintenance approach, not merely a way to prototype faster (*Utility-first CSS*). Why: He argues that localized utility changes make it easier to find the relevant styling and change it without unintended effects elsewhere. #tailwind #css #maintainability
- [1:26:10](https://www.youtube.com/watch?v=oQhVNja7Trw&t=5170s) Inspect widths immediately below responsive breakpoints, not just the sizes shown in the design file (*Mobile-first responsive design*). Why: He checks 639 pixels before the 640-pixel breakpoint to catch layouts that become awkward near the end of a responsive range. #responsive-design #testing #layout
- [1:30:56](https://www.youtube.com/watch?v=oQhVNja7Trw&t=5456s) Keep mobile content centered within a 448-pixel maximum width instead of allowing it to stretch until the next breakpoint. Why: The constraint makes the intermediate mobile widths feel more coherent across the hero, features, testimonial, and other sections. #responsive-design #layout #landing-pages
- [1:36:19](https://www.youtube.com/watch?v=oQhVNja7Trw&t=5779s) Use a consistent page-gutter progression, such as 16 pixels by default and 24 pixels at the small breakpoint. Why: He repeatedly checks for missing small-breakpoint padding overrides because the same gutter pattern should carry across sections. #spacing #responsive-design #tailwind
- [1:42:09](https://www.youtube.com/watch?v=oQhVNja7Trw&t=6129s) Crop decorative hero artwork more aggressively when it consumes space without adding meaningful information. Why: He considers the illustration primarily ornamental, so showing only its upper portion still accomplishes its purpose. #visual-hierarchy #images #landing-pages
- [1:44:25](https://www.youtube.com/watch?v=oQhVNja7Trw&t=6265s) Check nonstandard browser zoom levels when adjacent elements with identical backgrounds show unexplained seams. Why: He identifies a thin line as a rendering artifact at zoom levels such as 75% or 76%, rather than an intentional border. #css #testing #layout
- [1:56:57](https://www.youtube.com/watch?v=oQhVNja7Trw&t=7017s) Review unresolved responsive decisions with the designer after implementing the page in the browser. Why: The live layout exposes width, cropping, and spacing decisions that the static design does not fully settle. #design-handoff #responsive-design #collaboration

## Quotes

- [47:13](https://www.youtube.com/watch?v=oQhVNja7Trw&t=2833s) "negative margins man they are a mystery"
- [1:25:05](https://www.youtube.com/watch?v=oQhVNja7Trw&t=5105s) "the main goal of tailwind is to increase maintainability"
