---
guru: refactoring-ui
id: Qm80M0HPxl8
title: "Rebuilding Transistor.fm with Tailwind CSS (Part 2)"
date: 20181008
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 1:00:44
url: https://www.youtube.com/watch?v=Qm80M0HPxl8
transcript: youtube-captions
tags: [components, layout, reusability, pricing, maintainability, tailwind, interaction, accessibility, spacing, forms, css, color, state-management, vue, data-modeling, content, responsive, visual-hierarchy, typography]
---

# Rebuilding Transistor.fm with Tailwind CSS (Part 2)

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20181008 · 1:00:44 · [watch](https://www.youtube.com/watch?v=Qm80M0HPxl8)

This stream turns a static recreation of Transistor.fm’s registration page into an interactive Vue interface styled with Tailwind CSS. It teaches reusable pricing components, shared selection state, accessible controls and focus styling, then adapts the two-column layout for smaller screens.

This is a 1:00:44 video. These are selected points only; watch it for the full teaching.

## Lessons

- [1:56](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=116s) Put layout-specific widths on a wrapper rather than hard-coding them inside a reusable component. Why: The plan selector should adapt to its container; its half-page width belongs to this particular page layout. #components #layout #reusability
- [5:03](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=303s) Extract repeated pricing cards into one component with configurable content. Why: The cards share HTML structure and utility classes, so a component avoids maintaining the same presentation in several places. #components #pricing #maintainability
- [13:04](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=784s) Keep permanent utility classes separate from classes that depend on selection state. Why: Selected cards need a different background, while unselected cards need their own opacity and hover treatment. #tailwind #components #interaction
- [15:12](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=912s) Implement clickable plan cards as buttons, then explicitly restore left alignment and full width. Why: Buttons provide keyboard focus and native interaction behavior, but their default alignment and sizing change the existing card layout. #accessibility #components #pricing
- [16:48](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=1008s) Choose feature-list props or slots according to how much markup customization each plan needs. Why: An array keeps feature styling centralized; slots allow richer content such as icons but can duplicate markup across cards. #components #pricing #reusability
- [20:30](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=1230s) For a repeated list with bottom margins, offset the final margin with an equal negative margin on the wrapper. Why: This produces the same outer spacing without checking whether every rendered item is the last one. #spacing #layout #tailwind
- [22:06](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=1326s) Preserve the selected plan when the customer switches between monthly and annual billing. Why: The customer is changing the payment schedule, not choosing a different product tier; resetting the tier discards a separate decision. #pricing #interaction #forms
- [23:39](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=1419s) Apply text-color utilities directly to buttons when browser defaults prevent inheritance from a parent. Why: Replacing a span with a button caused the intended color to disappear because the button's default color overrode inheritance. #css #color #components
- [26:21](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=1581s) Make the billing toggle controlled: receive its current value from the parent rather than storing a second local copy (*Controlled components*). Why: The parent needs the billing schedule to coordinate the toggle and the prices shown on every card. #components #state-management #pricing
- [31:44](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=1904s) In this Vue implementation, pair a value prop with an input event to support v-model on a custom toggle. Why: The child reports the requested schedule, and the parent updates the authoritative value using Vue's binding convention. #vue #components #state-management
- [32:46](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=1966s) Tolerate a little duplicated markup before extracting another layer of components. Why: The two-option toggle already works clearly; another option component can wait until there is a stronger reason to refactor. #components #maintainability
- [33:48](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=2028s) Store monthly and annual prices explicitly instead of deriving every annual price from one discount formula. Why: Different tiers may offer different annual discounts, and a fixed formula would prevent setting one tier to a special price. #pricing #components #data-modeling
- [35:18](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=2118s) Change the billing-period label together with the price when switching schedules. Why: The first working toggle updated the amount but still described the annual amount as a monthly charge. #pricing #content #interaction
- [40:42](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=2442s) Replace an unattractive default focus outline with another visible focus treatment rather than leaving none. Why: Removing the outline alone makes keyboard focus invisible; an outline-style shadow provides an alternative indicator. #accessibility #interaction #tailwind
- [42:23](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=2543s) Check whether overflow clipping is cutting off the focus treatment around a grouped control. Why: Removing unnecessary overflow hiding lets the billing toggle's focus shadow display properly. #accessibility #css #components
- [44:05](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=2645s) Lift the selected plan and billing schedule to the common parent that also owns the registration form (*Controlled components*). Why: The form must submit those choices to the backend, which it cannot do if the state remains private to the plan selector. #forms #state-management #components
- [50:47](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=3047s) Stack the pricing selector and registration form at narrow widths, then restore half-width columns at a wider breakpoint. Why: The desktop side-by-side arrangement does not fit small screens; full-width sections give each area usable space. #responsive #layout #tailwind
- [53:05](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=3185s) Add a section heading above the registration form on mobile and hide it in the wider layout. Why: Once the sections stack, the added heading identifies the information-entry section as a separate part of the page. #responsive #forms #visual-hierarchy
- [54:12](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=3252s) Use bottom margin on the preceding section for mobile separation instead of retaining desktop alignment padding on the form. Why: The top padding existed to align desktop columns; margin expresses the gap between stacked sections more directly. #spacing #responsive #layout
- [56:33](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=3393s) Put bottom padding on the overall content area when the goal is breathing room at the end of the page. Why: The extra space should remain below the content regardless of which section determines the page height. #spacing #layout #forms
- [57:05](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=3425s) When converting a div into a button changes its height, inspect and explicitly set line-height. Why: The pricing cards became shorter because buttons had a different default line-height; setting leading-tight restored the intended height. #typography #css #components
- [58:09](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=3489s) Give the headline a smaller base font size and increase it at a wider breakpoint. Why: The desktop headline scale felt too large on mobile, so responsive typography made it fit the narrower layout. #typography #responsive #tailwind

## Quotes

- [15:12](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=912s) "if it's clickable it should be a button"
- [17:19](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=1039s) "you're kind of always playing this game of trade-offs"
- [37:55](https://www.youtube.com/watch?v=Qm80M0HPxl8&t=2275s) "don't need to make it overly dynamic"
