---
guru: refactoring-ui
video: dfgtKb-VpRk
date: 20181018
tags: [testing, licensing, functions]
---

# Online programming-course platform

**Problem:** A fulfillment test cannot assert a known license code because production code generates a random 32-character value.

**Advice (Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)):** Extract code generation into a container-bound callable or invokable class. Replace it in the test with a function returning a fixed code.

Source: ["Resisting Complexity" - Adam Wathan - Laracon US 2018](../../videos/refactoring-ui/dfgtKb-VpRk.md) at [29:18](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=1758s)
