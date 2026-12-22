---
guru: refactoring-ui
id: nJzKi6oIvBA
title: "Floating Labels with Tailwind CSS"
date: 20210709
kind: video
format: teaching
value: high
channel: @TailwindLabs
duration: 10:18
url: https://www.youtube.com/watch?v=nJzKi6oIvBA
transcript: youtube-captions
tags: [forms, accessibility, usability, html, tailwind, css, components, typography, color, positioning, animation, interaction, spacing, layout]
---

# Floating Labels with Tailwind CSS

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · video · 20210709 · 10:18 · [watch](https://www.youtube.com/watch?v=nJzKi6oIvBA)

This video builds floating-label form fields with Tailwind CSS, replacing placeholder-only prompts with real labels that remain visible after typing. It shows how to use peer variants for empty and focused states, preserve placeholder detection without visible placeholder text, and adjust animation and spacing.

## Lessons

- [0:34](https://www.youtube.com/watch?v=nJzKi6oIvBA&t=34s) Use persistent labels rather than placeholders alone so users can identify fields after entering values. Why: Placeholders disappear during typing, making completed forms harder to review, especially when there are many fields. #forms #accessibility #usability
- [1:05](https://www.youtube.com/watch?v=nJzKi6oIvBA&t=65s) Connect each label to its input by matching the label's for attribute to the input's id. Why: This gives the minimal form real, associated label elements instead of relying on placeholder text. #forms #accessibility #html
- [1:36](https://www.youtube.com/watch?v=nJzKi6oIvBA&t=96s) Use the CSS :placeholder-shown state with Tailwind peer variants to change label styling without JavaScript. Why: The placeholder's visibility provides the state needed to distinguish an empty field from one containing text. #tailwind #css #forms
- [2:37](https://www.youtube.com/watch?v=nJzKi6oIvBA&t=157s) Put the input with the peer class before its sibling label in the document. Why: The sibling selector used by peer variants cannot target a label that appears before the peer input. #tailwind #css #components
- [3:37](https://www.youtube.com/watch?v=nJzKi6oIvBA&t=217s) Define the filled-field label first: use a relative wrapper and an absolute label with left-0, -top-3.5, text-sm, and text-gray-600. Why: This establishes the raised label position; peer-placeholder-shown can then override it with top-2, text-base, and text-gray-400 for an empty field. #forms #typography #color #positioning
- [5:08](https://www.youtube.com/watch?v=nJzKi6oIvBA&t=308s) Keep a nonempty placeholder on the input, but hide its text with placeholder-transparent. Why: Visible placeholder text overlaps the label, while removing the placeholder or using an empty string breaks the demonstrated placeholder-state styling. #tailwind #forms #css
- [5:38](https://www.youtube.com/watch?v=nJzKi6oIvBA&t=338s) Add transition-all to the label to animate its position, size, and color changes. Why: The label then moves smoothly between its inline and raised appearances rather than changing abruptly. #animation #tailwind #forms
- [6:08](https://www.youtube.com/watch?v=nJzKi6oIvBA&t=368s) Raise the label as soon as an empty input receives focus, using peer-focus overrides for position, size, and color. Why: Moving the label before the user types clears the entry area while keeping the field's identity visible. #forms #interaction #usability #tailwind
- [8:09](https://www.youtube.com/watch?v=nJzKi6oIvBA&t=489s) Increase vertical spacing between fields when introducing raised labels; the example changes mt-6 to mt-10. Why: The floating label occupies space above its input, so the previous field spacing becomes too tight. #spacing #layout #forms

## Quotes

- [9:42](https://www.youtube.com/watch?v=nJzKi6oIvBA&t=582s) "better accessibility because we're using real label elements instead of relying on placeholders"
