---
guru: refactoring-ui
id: 5gdYHlYAKDY
title: "Refactoring UI: WP Pusher Checkout Page"
date: 20180321
kind: video
format: teaching
value: high
channel: @steveschoger
duration: 11:13
url: https://www.youtube.com/watch?v=5gdYHlYAKDY
transcript: youtube-captions
tags: [forms, labels, usability, spacing, visual-hierarchy, color, contrast, layout, affordances, checkout, payments, components, buttons, navigation, context, pricing, typography, icons, links, css, social-proof, imagery, testimonials, accessibility, branding, cohesion, shadows, cards, depth]
---

# Refactoring UI: WP Pusher Checkout Page

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20180321 · 11:13 · [watch](https://www.youtube.com/watch?v=5gdYHlYAKDY)

This video redesigns WP Pusher’s checkout to make the form easier to complete, the selected plan easier to review, and the purchase action more prominent. It demonstrates practical improvements to labels, spacing, pricing hierarchy, reassurance, color contrast, shadows, and typography.

## Lessons

- [0:31](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=31s) On longer forms, put labels outside inputs and reserve placeholders for example values. Why: Placeholder-only labels become confusing as users move through fields; persistent labels keep each field identifiable. #forms #labels #usability
- [1:02](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=62s) Break a checkout into labeled sections for plan selection, customer details, and payment, using generous spacing and light 2px dividers. Why: Grouping makes a cramped form easier to digest and establishes enough hierarchy to remove redundant borders. #forms #spacing #visual-hierarchy
- [2:02](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=122s) Use off-white or gray input fills on white backgrounds instead of outlining every field, and darken placeholders for readability. Why: Filled fields remain recognizable as interactive controls without the visual noise of many borders. #forms #color #contrast
- [2:33](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=153s) Size input widths to suggest the amount of content expected rather than making every field full width. Why: Field length gives users a cue about the expected number of characters before they type. #forms #layout #affordances
- [2:33](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=153s) When using Stripe Elements, consider its combined credit-card input to simplify the payment section. Why: Collecting card details in one control reduces the number of separate fields and makes the checkout visually simpler. #checkout #payments #components
- [3:08](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=188s) Keep support messaging subordinate to the purchase button by removing attention-grabbing backgrounds and using neutral text. Why: The original support alert competed with the primary action; quieter styling preserves its usefulness without distracting from purchase. #checkout #visual-hierarchy #buttons
- [3:39](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=219s) Retain site navigation on a standalone checkout when visitors may arrive directly through promotional links. Why: Visitors who bypass the marketing site otherwise lose context and have no navigation to explore the product. #checkout #navigation #context
- [4:40](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=280s) Put a plan-summary sidebar to the right of the checkout form and include a way to change plans there. Why: Customers can review their purchase while the form remains the main focus, and moving plan selection out of the form shortens it. #checkout #layout #pricing
- [5:41](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=341s) Make the numeric price dominant and visually subordinate the currency symbol and billing interval. Why: The amount should be understood at a glance without supporting price information competing for attention. #pricing #typography #visual-hierarchy
- [6:11](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=371s) Give renewal terms subtle emphasis and bold the feature quantities that distinguish one plan from another. Why: Renewal information needs visibility, while differing quantities are the key details customers use to compare plans. #pricing #typography #visual-hierarchy
- [6:11](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=371s) Replace plain bullets in plan-feature lists with simple, consistent icons such as checkmarks or arrows. Why: Generic icons make the list more visually interesting without requiring elaborate illustrations. #pricing #icons #components
- [6:42](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=402s) Make an important text link visibly interactive with bold text and an underline; a thicker bottom border can customize the treatment. Why: The plan-switching control did not clearly read as a link before receiving stronger visual cues. #links #affordances #css
- [6:42](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=402s) Reuse an existing customer testimonial on checkout, with text slightly larger than body copy and an italic treatment. Why: A testimonial can reassure buyers that they are making a sound choice at the point of purchase. #checkout #social-proof #typography
- [7:13](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=433s) Use circular testimonial portraits and desaturate photos whose colors clash with the interface. Why: Desaturation helps mismatched imagery feel more cohesive with the surrounding design. #imagery #color #testimonials
- [7:45](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=465s) Add numbers to form-section headings and increase their weight to strengthen the sequence and hierarchy. Why: Numbering creates a sense of order, while bolder headings make each section more prominent. #forms #typography #visual-hierarchy
- [7:45](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=465s) After increasing vertical spacing, reassess horizontal padding; here, make side padding larger than section top and bottom padding. Why: Adding breathing room vertically can leave unchanged side padding looking disproportionately narrow. #spacing #layout #forms
- [8:17](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=497s) Check brand colors in their actual text combinations rather than assuming sampled website colors have sufficient contrast. Why: The sampled blue failed the requirement for small white text, and the green also failed contrast checks, requiring darker colors. #accessibility #contrast #color
- [8:47](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=527s) For a cool-colored interface, tint neutral grays with the brand hue and increase saturation as the grays get darker. Why: Blue-tinted neutrals make the page feel more cohesive and shift its overall color temperature toward the brand. #color #branding #cohesion
- [9:18](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=558s) Give a checkout card depth with two shadow layers: a broad, slightly saturated shadow and a shorter, darker one. Why: The layered treatment, inspired by Stripe, creates a more natural sense of depth than the original surrounding border. #shadows #cards #depth
- [9:48](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=588s) Consider carrying the logo’s typeface into the interface, but retune font sizes and weights after switching. Why: Using the same family can align the interface with the brand, but different fonts do not produce equivalent results at identical settings. #typography #branding #visual-hierarchy

## Cases

- [0:01](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=1s) **WP Pusher, a WordPress plugin and theme deployment tool**: Its checkout had weak hierarchy, a cramped form, distracting support messaging, and insufficient plan context. → Add persistent labels and spaced sections, simplify payment entry, and make support messaging quieter. Restore navigation, move plan details and switching into a right-hand sidebar, add a testimonial, and refine pricing hierarchy, contrast, shadows, and typography. #checkout #forms #pricing #visual-hierarchy

## Quotes

- [2:33](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=153s) "You should use input length as an affordance."
- [5:41](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=341s) "We want to structure this so the value can be taken in at a glance."
- [10:19](https://www.youtube.com/watch?v=5gdYHlYAKDY&t=619s) "you may need to adjust the size and weights depending on the font you're switching to."
