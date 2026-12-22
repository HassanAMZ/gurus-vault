---
guru: refactoring-ui
id: XUXpcbYQ_iQ
title: "Building KiteTail #1: Previewing Image Uploads with Vue.js"
date: 20170513
kind: video
format: teaching
value: high
channel: @AdamWathan
duration: 52:49
url: https://www.youtube.com/watch?v=XUXpcbYQ_iQ
transcript: youtube-captions
tags: [forms, onboarding, workflow, layout, user-experience, css, components, utilities, file-uploads, html, responsive-design, interaction, vue-js, progressive-enhancement, server-rendering, refactoring, testing, state-management, color, empty-states, loading-states, browser-api, data-types]
---

# Building KiteTail #1: Previewing Image Uploads with Vue.js

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20170513 · 52:49 · [watch](https://www.youtube.com/watch?v=XUXpcbYQ_iQ)

This live coding session builds a Vue.js image-upload preview inside a mostly server-rendered product editor. It covers custom file-picker controls, browser FileReader previews, preserving existing uploads, and preventing layout shifts while Vue initializes. It also explores making the editor resemble the finished checkout and offering a simple visual fallback when no banner image exists.

## Lessons

- [3:22](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=202s) Let users create a product with only a name, then take them directly into editing the remaining details. Why: The previous flow required all product information before creation; the revised flow separates initial creation from completing the setup. #forms #onboarding #workflow
- [5:26](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=326s) Make the product editor resemble the customer-facing checkout rather than a disconnected administrative form. Why: Matching the checkout makes editing feel more like changing the actual page customers will see. #forms #layout #user-experience
- [6:29](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=389s) Build with small CSS utilities first, then compose recurring combinations into larger components. Why: He demonstrates a vertical-positioning utility composed from separate top and bottom utilities instead of duplicating those declarations. #css #components #utilities
- [7:29](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=449s) Turn the custom upload surface into a label containing a visually hidden native file input. Why: Clicking the label activates the real file picker, allowing the entire designed surface to act as the upload control. #forms #file-uploads #html
- [10:37](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=637s) Restrict hover-only upload controls to suitable screen sizes and keep those controls visible on mobile. Why: A phone cannot reliably expose an action that appears only when the user hovers. #responsive-design #interaction #file-uploads
- [11:38](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=698s) Add Vue to the image-upload portion without converting the entire form into an asynchronous application. Why: The preview needs client-side behavior, but the existing form submission can continue working independently. #vue-js #forms #progressive-enhancement
- [13:12](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=792s) When moving server-rendered markup into a Vue component, replace embedded server-template logic with explicit props. Why: PHP template expressions and helpers do not execute inside the client-side component template. #vue-js #components #server-rendering
- [15:22](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=922s) Temporarily render the old implementation beside its component replacement to verify equivalent behavior. Why: Comparing both versions exposes differences such as an existing image appearing in one version but only a placeholder in the other. #components #refactoring #testing
- [36:00](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=2160s) Treat removing an existing image as an explicit action, not as the absence of a newly selected file. Why: An unchanged editor already has an empty file input; interpreting that as deletion would remove the saved image during unrelated edits. #forms #file-uploads #state-management
- [36:31](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=2191s) Consider a separate removal control that submits an explicit image-deletion flag. Why: A dedicated flag distinguishes intentional removal from leaving the current image untouched; he proposes an X control and a hidden field. #forms #interaction #state-management
- [37:32](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=2252s) Offer an image-free card treatment using the title and a theme-colored top border, with roughly 8 pixels as an initial experiment. Why: Users without suitable artwork can still have a styled checkout rather than being forced to retain a poor image. #color #components #empty-states
- [42:29](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=2549s) Reserve the component's space during initialization instead of fading in a previously collapsed form. Why: His fade experiment exposes the footer and shifts the page; a same-sized placeholder keeps the surrounding layout stable. #layout #loading-states #server-rendering
- [43:30](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=2610s) Package a Vue component and its pre-initialization placeholder together in a server-rendered wrapper. Why: Keeping both states together makes the space-reserving pattern reusable and lets the wrapper pass the component's props. #components #loading-states #server-rendering
- [47:07](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=2827s) Generate a local image preview with FileReader and update the preview state in its load callback. Why: The browser reads the selected file object and supplies the result without requiring a completed server upload. #vue-js #file-uploads #browser-api
- [49:10](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=2950s) Do not assume native file-input drag-and-drop behavior transfers to a custom label-based upload surface. Why: His demonstration accepts a dropped file on the native choose-file button but not on its replacement label. #file-uploads #interaction #testing
- [52:12](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=3132s) When emitting a bound Vue prop from PHP, output a valid JavaScript expression, including an explicit null when needed. Why: Vue evaluates the bound attribute as JavaScript, while directly rendering PHP null produces an empty string rather than the JavaScript null expression. #vue-js #server-rendering #data-types

## Cases

- [5:26](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=326s) **KiteTail, a product-checkout application**: The product editor was a conventional form that felt disconnected from the finished checkout. → He reworks the editor to resemble the actual checkout, so changing product details feels closer to editing the customer-facing result. #forms #layout #user-experience

## Quotes

- [11:08](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=668s) "you don't want things only working on Hover on a phone"
- [36:00](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=2160s) "I don't want hitting save here to delete the existing image just because I didn't attach a new one"
- [38:36](https://www.youtube.com/watch?v=XUXpcbYQ_iQ&t=2316s) "uploading files is hard because it's a subset of forms which are hard"
