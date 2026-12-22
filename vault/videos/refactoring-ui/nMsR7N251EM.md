---
guru: refactoring-ui
id: nMsR7N251EM
title: "Building Workcation with Tailwind CSS (Part 5)"
date: 20190618
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:00:06
url: https://www.youtube.com/watch?v=nMsR7N251EM
transcript: youtube-captions
tags: [components, workflow, vue, layout, positioning, tailwind, spacing, css, hover, responsive, navigation, semantics, events, keyboard, accessibility, interaction, html, testing, alignment, debugging, layers, architecture, styling, focus, color, contrast]
---

# Building Workcation with Tailwind CSS (Part 5)

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20190618 · 1:00:06 · [watch](https://www.youtube.com/watch?v=nMsR7N251EM)

This live coding session builds a responsive account dropdown with Tailwind CSS and Vue, including hover styling, keyboard dismissal, click-away behavior, and custom focus states. It also shows how to extract the working implementation into a reusable component without baking in its visual design or mobile layout.

This is a 1:00:06 video. These are selected points only; watch it for the full teaching.

## Lessons

- [1:32](https://www.youtube.com/watch?v=nMsR7N251EM&t=92s) Build the dropdown inline first, then extract a reusable component once its behavior and API are clearer. Why: Working through a concrete implementation reveals what the abstraction actually needs to support. #components #workflow #vue
- [4:06](https://www.youtube.com/watch?v=nMsR7N251EM&t=246s) Anchor an absolutely positioned dropdown to a relative wrapper and use right-0 to align its right edge. Why: Without the intended positioning ancestor, the menu aligns against another container and appears in the wrong place. #layout #positioning #tailwind
- [5:42](https://www.youtube.com/watch?v=nMsR7N251EM&t=342s) Let the dropdown sit below its trigger naturally, then adjust the gap with margin instead of forcing top-0. Why: Absolute positioning without a top offset preserves its expected vertical starting position; margin then controls the separation. #spacing #positioning #css
- [7:49](https://www.youtube.com/watch?v=nMsR7N251EM&t=469s) Use full-width hover backgrounds on menu items while retaining a little padding above and below the whole list. Why: He finds this treatment consistently in polished interfaces such as Shopify and GitHub, and prefers it to highlights touching the rounded corners. #components #spacing #hover
- [11:00](https://www.youtube.com/watch?v=nMsR7N251EM&t=660s) Keep navigation links permanently visible on mobile while making their desktop presentation toggleable. Why: Breakpoint-prefixed visibility classes let desktop dropdown state change without hiding the mobile navigation. #responsive #navigation #tailwind
- [13:31](https://www.youtube.com/watch?v=nMsR7N251EM&t=811s) Render separate mobile and desktop avatar elements when only the desktop version is an interactive trigger. Why: A static image on mobile avoids presenting a disabled or meaningless button where no dropdown interaction exists. #responsive #semantics #components
- [17:59](https://www.youtube.com/watch?v=nMsR7N251EM&t=1079s) Remove document-level keyboard listeners when the component is destroyed. Why: The Escape handler is registered outside the component's markup, so he pairs registration with explicit lifecycle cleanup. #components #events #vue
- [22:28](https://www.youtube.com/watch?v=nMsR7N251EM&t=1348s) Handle Escape at document level rather than only on the dropdown trigger. Why: A trigger-only handler stops working once keyboard focus moves onto a menu item. #keyboard #accessibility #events
- [24:00](https://www.youtube.com/watch?v=nMsR7N251EM&t=1440s) Use an invisible full-screen click-away layer if dismissing the menu should not activate the underlying page. Why: The first click closes the dropdown and a second click activates the intended destination, reducing accidental navigation. #interaction #navigation #components
- [25:02](https://www.youtube.com/watch?v=nMsR7N251EM&t=1502s) When adding a click handler, first consider whether the element should be a button. Why: He implements the click-away target as a button rather than using a generic div for an action. #semantics #interaction #html
- [28:43](https://www.youtube.com/watch?v=nMsR7N251EM&t=1723s) Hide the click-away layer at mobile sizes when the mobile navigation does not use a dropdown. Why: Testing reveals that an invisible layer left active on mobile prevents the rest of the page from being clicked. #responsive #testing #interaction
- [37:56](https://www.youtube.com/watch?v=nMsR7N251EM&t=2276s) If a wrapper introduces a small vertical shift around a button, check inline alignment before changing spacing. Why: Changing the button to display:block removes the unexpected shift; vertical-align:middle also works in his test. #layout #alignment #css
- [40:00](https://www.youtube.com/watch?v=nMsR7N251EM&t=2400s) Expose trigger focus state through a scoped slot so the consuming markup can choose its own focus styling. Why: Tracking focus and blur inside the component separates interaction state from the visual treatment supplied by its consumer. #components #vue #accessibility
- [41:38](https://www.youtube.com/watch?v=nMsR7N251EM&t=2498s) Temporarily give an invisible overlay a visible background to check its coverage and stacking order. Why: Making the layer visible reveals that some page images sit above it and do not dismiss the menu when clicked. #debugging #layers #testing
- [42:08](https://www.youtube.com/watch?v=nMsR7N251EM&t=2528s) Place the click-away layer below the dropdown but above page content, leaving a higher tier for modals. Why: He proposes z-index 30 for the overlay and 40 for the menu, reserving 50 for modals that should remain on top. #layers #components #tailwind
- [43:11](https://www.youtube.com/watch?v=nMsR7N251EM&t=2591s) Keep breakpoint-specific rendering outside the reusable dropdown, even if that duplicates the mobile link list. Why: Separating the static mobile navigation from the desktop component removes responsive knowledge and many breakpoint classes from the component. #responsive #components #architecture
- [47:00](https://www.youtube.com/watch?v=nMsR7N251EM&t=2820s) Let a reusable dropdown own positioning without prescribing its background color or other visual styling. Why: He draws the component boundary around shared mechanics while leaving appearance to the supplied content. #components #styling #architecture
- [53:09](https://www.youtube.com/watch?v=nMsR7N251EM&t=3189s) If a component removes the native focus outline, require its consumers to provide a visible replacement. Why: His custom focus-state implementation is only safe if consumers remember to add their own focus styling; it is not accessible by default. #accessibility #focus #components
- [54:42](https://www.youtube.com/watch?v=nMsR7N251EM&t=3282s) Expose both focus and open state so the trigger can retain its visual highlight while the menu is open. Why: Styling on either condition keeps the indicator visible even after focus moves away from the trigger. #focus #interaction #components
- [55:42](https://www.youtube.com/watch?v=nMsR7N251EM&t=3342s) Check dropdown separation and focus colors against the background at every major breakpoint. Why: At the extra-large layout, the white menu blends into a white surface and the white trigger highlight loses contrast, prompting border and color adjustments. #responsive #color #contrast

## Quotes

- [25:02](https://www.youtube.com/watch?v=nMsR7N251EM&t=1502s) "if you're ever adding a click event to something that's not a button question yourself"
- [47:00](https://www.youtube.com/watch?v=nMsR7N251EM&t=2820s) "I don't want it to have any opinions about the background color"
