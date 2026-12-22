---
guru: refactoring-ui
id: fx2lbOCAqrg
title: "Building a Custom Select Menu with Tailwind UI Vue"
date: 20200529
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 55:51
url: https://www.youtube.com/watch?v=fx2lbOCAqrg
transcript: youtube-captions
tags: [components, accessibility, customization, vue, state, animation, spacing, layout, scrolling, affordances, visual-feedback, keyboard, color, testing, interaction, css, focus, forms, positioning]
---

# Building a Custom Select Menu with Tailwind UI Vue

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20200529 · 55:51 · [watch](https://www.youtube.com/watch?v=fx2lbOCAqrg)

Adam builds a custom select menu in Vue using unstyled components that handle keyboard interaction and accessibility while leaving the markup and Tailwind styling customizable. He demonstrates scrolling, active and selected states, focus indicators, transitions, avatars, placeholders, and clearing a selection, explaining why production-ready dropdowns require more than attractive HTML.

## Lessons

- [5:43](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=343s) Separate complex interaction behavior from presentation so a component can handle accessibility without prescribing its markup or styling. Why: Prebuilt custom selects often become difficult to customize; unstyled primitives let consumers change the design without rebuilding the behavior. #components #accessibility #customization
- [7:46](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=466s) Keep the selected value and available options in the parent component; let the select manage its internal interaction state (*Controlled component*). Why: This makes the custom select behave like a normal form control, with data flowing down and changes communicated back through events. #components #vue #state
- [15:13](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=913s) Expose the dropdown's open state instead of forcing one visibility or transition implementation. Why: Consumers may need v-show, v-if, animations, or no animations depending on their context. #components #vue #animation
- [19:52](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=1192s) Match option padding to the trigger, add vertical padding around the list, and separate the popup from the trigger with a small gap. Why: In the demo, consistent padding and an mt-2 gap turn the raw list into a more coherent dropdown. #spacing #components #layout
- [21:23](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=1283s) Cap a long dropdown's height and leave part of the next option visible to signal that the list scrolls. Why: A partially clipped row reveals that more options exist; overflow-y-auto then makes those options reachable. #scrolling #components #affordances
- [24:08](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=1448s) Use the option's exposed selected state to conditionally display its checkmark. Why: The component already knows which option is selected, so consumers do not need to recreate that comparison themselves. #components #state #visual-feedback
- [25:10](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=1510s) Style the active option through shared mouse-and-keyboard state rather than CSS hover alone. Why: A hovered row can remain visually highlighted while keyboard navigation moves elsewhere, making Enter select an unexpected item. #keyboard #accessibility #state
- [27:49](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=1669s) Change an option's checkmark color alongside its active background and text colors. Why: The existing gray checkmark looks wrong on the blue active background; switching it to white keeps the indicator visually consistent. #color #components #visual-feedback
- [28:54](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=1734s) Check expanded, active-descendant, and selected accessibility states, then test the interaction with a screen reader. Why: He inspects the generated ARIA attributes and uses VoiceOver to verify that the label and changing options are announced. #accessibility #testing #keyboard
- [30:27](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=1827s) Make the menu open immediately and consider a short fade when it closes. Why: He observes that polished interfaces such as macOS commonly respond instantly on opening and animate dismissal more gently. #animation #components #interaction
- [31:31](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=1891s) Use a default cursor and disable text selection on options when aiming for native-select behavior. Why: This prevents accidental text highlighting and makes the custom menu behave more like a standard dropdown. #interaction #components #css
- [33:43](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=2023s) Keep the trigger's focus styling visible when either the trigger is focused or the menu is open. Why: Opening the menu transfers actual focus into the list, but the trigger and list can still be presented as one focused control. #focus #accessibility #visual-feedback
- [36:16](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=2176s) When options become objects, store the selected ID and derive the displayed object; update option keys and values to use that ID too. Why: During the refactor, stale keys and values cause duplicate-key warnings and broken behavior until they consistently use the unique identifier. #vue #state #components
- [39:59](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=2399s) Build richer options, such as avatar-and-name rows, directly in the option markup rather than adding configuration flags. Why: He adds images with ordinary HTML and flex utilities while the existing component continues handling keyboard and accessibility behavior. #components #layout #customization
- [42:00](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=2520s) If users need to clear a selection, include an explicit option whose value is null. Why: A placeholder only describes the initial empty state; a null-valued option lets users return to that state after choosing something. #forms #state #components
- [46:11](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=2771s) For viewport-aware dropdown placement, connect a positioning library to both the popup and its trigger. Why: A tool such as Popper can determine where the menu fits while leaving the select component's interaction logic independent of positioning. #positioning #components #layout
- [48:49](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=2929s) Include keyboard type-ahead so users can jump to an option by typing its label. Why: He demonstrates finding names directly from the keyboard without navigating through every preceding option. #keyboard #accessibility #forms
- [49:51](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=2991s) Do not treat a visually convincing dropdown demo as production-ready without complete keyboard and accessibility behavior. Why: The earlier demo showed component states but lacked complete ARIA handling and type-ahead, leaving substantial implementation work for customers. #components #accessibility #testing

## Quotes

- [25:10](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=1510s) "hover is like a very naive solution for this"
- [30:27](https://www.youtube.com/watch?v=fx2lbOCAqrg&t=1827s) "most things open instantly and then leave a little bit more gracefully"
