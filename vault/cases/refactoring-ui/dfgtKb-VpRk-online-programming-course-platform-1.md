---
guru: refactoring-ui
video: dfgtKb-VpRk
date: 20181018
tags: [refactoring, domain-modeling, events]
---

# Online programming-course platform

**Problem:** Announcement broadcasting and purchase fulfillment use separate action-performing services that manipulate domain objects from outside.

**Advice (Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)):** Move broadcasting onto announcements and fulfillment onto purchases so each object manages its own state. Keep ancillary confirmation emails in action-named event listeners.

Source: ["Resisting Complexity" - Adam Wathan - Laracon US 2018](../../videos/refactoring-ui/dfgtKb-VpRk.md) at [8:42](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=522s)
