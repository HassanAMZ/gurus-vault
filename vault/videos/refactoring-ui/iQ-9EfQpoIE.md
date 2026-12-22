---
guru: refactoring-ui
id: iQ-9EfQpoIE
title: "Working on Tailwind UI"
date: 20200319
kind: stream
format: teaching
value: high
channel: @AdamWathan
duration: 43:00
url: https://www.youtube.com/watch?v=iQ-9EfQpoIE
transcript: youtube-captions
tags: [prototyping, notifications, components, layout, interaction, spacing, animation, vue, timing, css, state, javascript]
---

# Working on Tailwind UI

[Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)](../../cards/refactoring-ui.md) · stream · 20200319 · 43:00 · [watch](https://www.youtube.com/watch?v=iQ-9EfQpoIE)

This exploratory coding stream builds a stacked notification interface using Vue and Tailwind UI, covering component structure, animated insertion, dismissal, and automatic removal. It shows how transition groups and conditional delays can coordinate movement, while leaving some animation glitches unresolved rather than presenting a production-ready solution.

## Lessons

- [7:52](https://www.youtube.com/watch?v=iQ-9EfQpoIE&t=472s) Prototype notification behavior with a button that adds items to an array before connecting real notification events. Why: An on-demand trigger lets you repeatedly test incoming notifications without wiring up a real application. #prototyping #notifications #components
- [10:31](https://www.youtube.com/watch?v=iQ-9EfQpoIE&t=631s) Use one fixed-position notification container with pointer events disabled, rather than duplicating the full-screen wrapper for every notification. Why: The shared container supports different screen positions without letting its full-screen overlay block interactions underneath. #layout #notifications #interaction
- [13:43](https://www.youtube.com/watch?v=iQ-9EfQpoIE&t=823s) Put shared stack width constraints on the container, then add spacing between notification items. Why: Moving the width utilities out of individual notifications makes the items stack correctly; spacing separates adjacent cards. #layout #spacing #components
- [16:52](https://www.youtube.com/watch?v=iQ-9EfQpoIE&t=1012s) Account for the incoming notification's actual height when moving existing notifications down. Why: Wrapped text makes notifications different heights, so a fixed offset multiplied by item position is insufficient. #animation #notifications #layout
- [23:40](https://www.youtube.com/watch?v=iQ-9EfQpoIE&t=1420s) Give each notification a stable ID for its Vue key, and render a reversed copy of the array when new items should appear first. Why: Stable identity and newest-first ordering let the transition group track existing items as their positions change. #vue #animation #notifications
- [29:40](https://www.youtube.com/watch?v=iQ-9EfQpoIE&t=1780s) Apply an entrance delay only when the notification stack already contains another item. Why: Existing notifications need time to move before another enters, but delaying the first notification creates an unnecessary wait. #animation #timing #notifications
- [31:14](https://www.youtube.com/watch?v=iQ-9EfQpoIE&t=1874s) Tune movement duration and entrance delay together, checking both overlap and perceived sluggishness. Why: Short delays let notifications collide visually, while longer delays make the sequence feel disconnected; the stream does not establish a flawless timing. #animation #timing #interaction
- [34:02](https://www.youtube.com/watch?v=iQ-9EfQpoIE&t=2042s) Try Vue's transition group and CSS delays before writing custom JavaScript to coordinate a moving notification list. Why: The transition group handles positional movement, and a delay achieves the basic sequencing with less custom animation logic. #vue #animation #css
- [35:04](https://www.youtube.com/watch?v=iQ-9EfQpoIE&t=2104s) Limit the rendered notification list to four items to test overflow and leaving transitions. Why: Slicing the newest-first list to four causes older notifications to leave as new ones arrive, revealing their exit behavior. #notifications #animation #components
- [37:49](https://www.youtube.com/watch?v=iQ-9EfQpoIE&t=2269s) Have the notification emit a removal event with its ID, then let the parent filter that ID out of the array. Why: The parent owns the list, and filtering removes the intended item without needing to locate its current array position. #components #vue #notifications
- [41:08](https://www.youtube.com/watch?v=iQ-9EfQpoIE&t=2468s) Do not treat a notification's creation ID as its current array index after items have been removed. Why: IDs stop matching positions once earlier notifications disappear, making index-based removal unreliable. #state #notifications #javascript

## Quotes

- [16:52](https://www.youtube.com/watch?v=iQ-9EfQpoIE&t=1012s) "the amount that we have to slide down has to be based on the height of the incoming notification"
- [34:02](https://www.youtube.com/watch?v=iQ-9EfQpoIE&t=2042s) "obviously it's easier if we don't have to think about that stuff"
