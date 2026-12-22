---
guru: michal-malewicz
id: Jos2v_lvu6M
title: "Think outside of the box - Animation Course part 2"
date: 20220920
kind: video
format: teaching
value: high
channel: @MalewiczHype
duration: 13:45
url: https://www.youtube.com/watch?v=Jos2v_lvu6M
transcript: youtube-captions
tags: [spacing, ui-design, corner-radius, shapes, animation, gradients, shadows, figma, prototyping, color, proportion, positioning, masking, blend-modes, blur, visual-effects, motion-design]
---

# Think outside of the box - Animation Course part 2

[Michal Malewicz](../../cards/michal-malewicz.md) · video · 20220920 · 13:45 · [watch](https://www.youtube.com/watch?v=Jos2v_lvu6M)

This tutorial shows how to build a progress-bar animation in Figma using Smart Animate, gradients, blurred shadows, and masked highlights. It demonstrates how changing several properties between two frames, including elements positioned outside the visible area, creates richer motion than simply filling a bar from left to right.

## Lessons

- [1:04](https://www.youtube.com/watch?v=Jos2v_lvu6M&t=64s) For nested rounded rectangles, subtract the inset from the outer corner radius: a 20-point radius with an 8-point inset gives a 12-point inner radius. Why: Matching the radius to the inset keeps the inner and outer curves visually aligned. #spacing #ui-design #corner-radius
- [1:35](https://www.youtube.com/watch?v=Jos2v_lvu6M&t=95s) Keep the initial progress fill wide enough to retain its pill-shaped ends. Why: Shrinking the fill too far distorts its rounded shape, as demonstrated in the editor. #ui-design #shapes #animation
- [2:39](https://www.youtube.com/watch?v=Jos2v_lvu6M&t=159s) Build a colored glow by duplicating the background rectangle, copying the fill gradient, switching it to radial, and applying a heavy layer blur underneath. Why: A separate blurred layer creates a soft, multicolored shadow that can be animated independently. #gradients #shadows #figma
- [4:43](https://www.youtube.com/watch?v=Jos2v_lvu6M&t=283s) In the completed state, reverse the shadow's gradient colors, enlarge it slightly, and position more of it below the card. Why: The color reversal adds motion beyond the growing fill, while the lower shadow placement looks more natural. #animation #gradients #shadows
- [5:13](https://www.youtube.com/watch?v=Jos2v_lvu6M&t=313s) Connect the two frames in both directions with on-click Smart Animate transitions set to 10,000 milliseconds for this slow demonstration (*Smart Animate*). Why: Clicking between the states lets you inspect the fill growth and background changes together. #figma #prototyping #animation
- [6:18](https://www.youtube.com/watch?v=Jos2v_lvu6M&t=378s) If the progress gradient feels too strong, remove intermediate color stops and choose endpoint colors closer together. Why: The demonstrated adjustment makes the gradient smoother and more subtle. #gradients #color #ui-design
- [6:50](https://www.youtube.com/watch?v=Jos2v_lvu6M&t=410s) When making the progress bar thinner, reduce the thickness of its blurred shadow too. Why: He adjusts both layers together so the shadow remains proportionate to the slimmer bar. #shadows #proportion #ui-design
- [7:54](https://www.youtube.com/watch?v=Jos2v_lvu6M&t=474s) Make the starting bar smaller and offset it inward so the transition expands in both directions. Why: Changing position as well as width produces a more interesting result than a fill that only advances rightward. #animation #positioning #ui-design
- [8:56](https://www.youtube.com/watch?v=Jos2v_lvu6M&t=536s) Create a heavily blurred white ellipse inside a bar-shaped mask, and resize the mask to match the bar in each state. Why: The mask confines the soft highlight to the bar while allowing the highlight itself to move beyond its boundaries. #masking #animation #figma
- [10:27](https://www.youtube.com/watch?v=Jos2v_lvu6M&t=627s) Set the moving highlight to Overlay blending in both frames. Why: The highlight then creates a shifting color effect over the underlying gradient rather than just covering it with white. #blend-modes #gradients #animation
- [12:09](https://www.youtube.com/watch?v=Jos2v_lvu6M&t=729s) Animate the highlight's layer blur downward between states to reveal a more defined light patch as it moves. Why: Changing blur adds another visible transformation within the same two-state transition. #animation #blur #visual-effects
- [12:41](https://www.youtube.com/watch?v=Jos2v_lvu6M&t=761s) Give moving highlights different travel distances, including positions outside the frame, to create different speeds within one transition (*Smart Animate*). Why: With the duration held constant, an element traveling farther moves faster than one covering a shorter distance. #animation #motion-design #prototyping

## Quotes

- [7:22](https://www.youtube.com/watch?v=Jos2v_lvu6M&t=442s) "you can use things like even rotation of the gradient and then blur it and see what happens"
- [11:38](https://www.youtube.com/watch?v=Jos2v_lvu6M&t=698s) "everybody else would just go left to right right to left and that's it"
