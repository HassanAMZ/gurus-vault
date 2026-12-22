---
guru: refactoring-ui
id: ert-VyDRFtY
title: "Working on Tailwind UI"
date: 20200207
kind: stream
format: other
value: medium
channel: @AdamWathan
duration: 47:41
url: https://www.youtube.com/watch?v=ert-VyDRFtY
transcript: youtube-captions
tags: [components, buttons, spacing, tailwind, forms, css-positioning, accessibility, color, focus-states, branding, layout, visual-hierarchy, alignment, css, typography, mobile, responsive, onboarding]
---

# Working on Tailwind UI

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20200207 · 47:41 · [watch](https://www.youtube.com/watch?v=ert-VyDRFtY)

Adam Wathan live-codes the login and account-creation screens for Tailwind UI from Steve Schoger's Figma designs. He converts pixel values to Tailwind utilities and solves small craft problems: focus-ring strength, logo whitespace and optical centering, a 'don't have an account' divider, input sizing on mobile, and matching button and input heights. Most of the stream is practical build detail rather than structured teaching.

## Lessons

- [2:14](https://www.youtube.com/watch?v=ert-VyDRFtY&t=134s) A 38px compact button maps to text-sm, leading-5, py-2 and px-4 with a dark gray-800 background and a gray-700 hover state. Why: He has built so many components that he recognises this padding and line-height combination as the standard small control height. #components #buttons #spacing #tailwind
- [5:54](https://www.youtube.com/watch?v=ert-VyDRFtY&t=354s) Put an input icon inside a relative wrapper, position it absolutely with left-0 and inset-y-0, and add left padding so it sits inside the field. Why: Absolute positioning lets the icon overlay the field without disturbing the layout, while padding keeps the text clear of it. #forms #components #css-positioning
- [13:24](https://www.youtube.com/watch?v=ert-VyDRFtY&t=804s) Use two strengths of blue focus ring: a very light one when the field also gets a blue border, and a stronger one (about 40% of the colour) when the ring is the only focus cue. Why: The blue border reinforces the focus state, so the ring can be subtle. Without the border, a light ring is too hard to see. #forms #accessibility #color #focus-states
- [16:12](https://www.youtube.com/watch?v=ert-VyDRFtY&t=972s) If a logo looks too small at its intended height, re-export it with a tight crop, then pick a height on the Tailwind scale (for example h-8, 32px). Why: The exported logo had extra whitespace built in, which made it render visually smaller. Matching the scale lets you use stock height utilities. #branding #spacing #tailwind
- [18:56](https://www.youtube.com/watch?v=ert-VyDRFtY&t=1136s) Check whether a designer centred an element optically rather than mathematically before 'fixing' an alignment that looks off. Why: The logo in Steve's design was not geometrically centred but was optically centred, which explained the apparent mismatch. #layout #visual-hierarchy #alignment
- [20:00](https://www.youtube.com/watch?v=ert-VyDRFtY&t=1200s) Build a centred 'or / don't have an account' divider from a full-width top border plus a span whose background matches the page background, centred with flex and justify-center and overlapping the line. Why: The background-coloured span hides the line behind the text. He prefers overlapping to a three-div approach. #forms #components #layout
- [28:44](https://www.youtube.com/watch?v=ert-VyDRFtY&t=1724s) When vertically centring a 1px line next to text, an odd container height (21px) can centre more cleanly than an even one (20px), so check rounding rather than assume. Why: Centring an odd-sized element in an odd-sized box avoids half-pixel offsets. Rounding decides whether it looks centred. #layout #alignment #css
- [29:15](https://www.youtube.com/watch?v=ert-VyDRFtY&t=1755s) Use a 16px font size in inputs on mobile; 14px is fine on desktop only. Why: On mobile, input text smaller than 16px triggers an automatic zoom when the field is focused. #forms #typography #mobile
- [30:18](https://www.youtube.com/watch?v=ert-VyDRFtY&t=1818s) Use Stripe Checkout as a reference for compact but comfortable form fields: 16px text in roughly 42–44px tall fields with overlapping borders. Why: It shows that form fields don't need to be huge to feel good. Their height is only a couple of pixels more than his. #forms #components #spacing
- [31:19](https://www.youtube.com/watch?v=ert-VyDRFtY&t=1879s) Size inputs with vertical padding instead of explicit heights. Why: Textareas can't sensibly take a fixed height, and only real padding keeps the text-to-border distance identical between inputs and textareas. #forms #spacing #components
- [34:01](https://www.youtube.com/watch?v=ert-VyDRFtY&t=2041s) Wrap standalone buttons and links in a block div rather than leaving them loose in the layout. Why: Buttons and links are inline elements, so a block wrapper makes margins and spacing behave predictably. #layout #buttons #css
- [35:10](https://www.youtube.com/watch?v=ert-VyDRFtY&t=2110s) Give borderless buttons a transparent border so they match the height of inputs and bordered secondary buttons. Why: The 1px border is added to the height either way, so filled and outlined controls line up exactly. #buttons #forms #components
- [35:42](https://www.youtube.com/watch?v=ert-VyDRFtY&t=2142s) Style a secondary button as white with a gray-300 border and gray-900 medium-weight text, and darken the border to about gray-400 on hover and focus. Why: This gives a clear but restrained interaction state for a lower-priority action under the primary button. #buttons #visual-hierarchy #color
- [37:52](https://www.youtube.com/watch?v=ert-VyDRFtY&t=2272s) Make inputs and buttons taller on mobile and step them down at the sm breakpoint, keeping inputs and buttons the same height at each size. Why: The mobile guideline is a 44px touch target, and Stripe also enlarges its buttons on mobile. #mobile #forms #buttons #responsive
- [43:04](https://www.youtube.com/watch?v=ert-VyDRFtY&t=2584s) Set a post-purchase account-creation header as a 30px semibold, tight-tracked, centred heading, with 40px (mt-10) above it and 20px (mt-5) before the subtext. Why: This is how he translated Steve's design spacing into Tailwind's scale for a simple onboarding screen. #typography #spacing #onboarding

## Quotes

- [18:56](https://www.youtube.com/watch?v=ert-VyDRFtY&t=1136s) "the logo isn't centered in Steve's designed it's optically centered though"
- [29:46](https://www.youtube.com/watch?v=ert-VyDRFtY&t=1786s) "any smaller than 16 it triggers this weird zooming behavior"
- [37:52](https://www.youtube.com/watch?v=ert-VyDRFtY&t=2272s) "on mobile they say that you want a 44 pixel touch target as your goal"
