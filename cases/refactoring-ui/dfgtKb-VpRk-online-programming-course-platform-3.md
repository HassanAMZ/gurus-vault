---
guru: refactoring-ui
video: dfgtKb-VpRk
date: 20181018
tags: [licensing, god-objects, encapsulation]
---

# Online programming-course platform

**Problem:** License redemption lives on the user, adding more behavior to an already overloaded class.

**Advice (Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)):** Move redemption onto the license and pass in the user. Update the license internally and emit a redemption event for ancillary work.

Source: [[videos/refactoring-ui/dfgtKb-VpRk|"Resisting Complexity" - Adam Wathan - Laracon US 2018]] at [21:36](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=1296s)
