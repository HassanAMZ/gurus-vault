---
guru: refactoring-ui
id: r_bZUoJyRTo
title: "Working on Tailwind UI"
date: 20200207
kind: stream
format: teaching
value: medium
channel: @AdamWathan
duration: 17:28
url: https://www.youtube.com/watch?v=r_bZUoJyRTo
transcript: youtube-captions
tags: [launch, authentication, billing, forms, implementation, refactoring, components, reuse, spacing, borders, focus, tailwind, layout, color, design-systems]
---

# Working on Tailwind UI

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20200207 · 17:28 · [watch](https://www.youtube.com/watch?v=r_bZUoJyRTo)

Adam builds a Tailwind UI login screen from a Figma design, adapting an existing input component, fixing overlapping focus styles, and centering a width-constrained form. He also explains why the team is adopting more neutral grays, although editor digressions and repeated streaming crashes limit the session.

## Lessons

- [1:20](https://www.youtube.com/watch?v=r_bZUoJyRTo&t=80s) Finish login, purchase processing, and receipt delivery before launch week’s final product work. Why: Getting these flows working early lets the team keep improving components without last-minute operational problems. #launch #authentication #billing
- [6:28](https://www.youtube.com/watch?v=r_bZUoJyRTo&t=388s) Keep the working form implementation nearby while rebuilding its presentation. Why: The old markup preserves useful references for CSRF protection, validation errors, and field names. #forms #implementation #refactoring
- [9:35](https://www.youtube.com/watch?v=r_bZUoJyRTo&t=575s) Start a joined login form from an existing shared-border input component, then remove unnecessary structure. Why: The existing component already resembles the design, but its fieldset, legend, half-width sizing, and extra wrappers are unnecessary for this simpler form. #components #forms #reuse
- [10:37](https://www.youtube.com/watch?v=r_bZUoJyRTo&t=637s) When simplifying grouped inputs, adjust corner rounding and remove spacing left over from the original layout. Why: A full-width bottom input needs bottom-corner rounding, while spacing intended for the more complex source component no longer fits. #forms #spacing #borders
- [11:09](https://www.youtube.com/watch?v=r_bZUoJyRTo&t=669s) If a joined input’s focus styling is obscured, check its stacking order and enable the focus variant for z-index. Why: The component already uses focus:z-10, but the project configuration does not generate that variant; enabling it restores the focus styling. #forms #focus #tailwind
- [11:42](https://www.youtube.com/watch?v=r_bZUoJyRTo&t=702s) Approximate a 420px Figma form with max-w-md, w-full, and horizontal padding, then center it with flexbox. Why: He converts 420px to 26.25rem and chooses a nearby max-width utility with padding rather than reproducing the measurement exactly. #layout #spacing #tailwind
- [13:47](https://www.youtube.com/watch?v=r_bZUoJyRTo&t=827s) Use a more neutral gray palette when the same UI system must work across many color schemes. Why: Testing different schemes showed that Tailwind’s existing, more saturated cool grays were less versatile. #color #design-systems #components

## Cases

- [9:35](https://www.youtube.com/watch?v=r_bZUoJyRTo&t=575s) **Paid UI component library**: Its functional but rough login screen needs to match a new Figma design with joined email and password fields. → Reuse the library’s shared-border input example and strip out unnecessary grouping markup and sizing. Fix the focus stacking behavior, then constrain and center the form. #authentication #components #forms #layout

## Quotes

- [6:28](https://www.youtube.com/watch?v=r_bZUoJyRTo&t=388s) "I'm only gonna keep it because it works"
- [13:47](https://www.youtube.com/watch?v=r_bZUoJyRTo&t=827s) "we decided that we're gonna make the grays going forward a little bit more neutral"
