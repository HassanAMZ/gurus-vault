---
guru: refactoring-ui
video: dfgtKb-VpRk
date: 20181018
tags: [purchases, events, refactoring]
---

# Online programming-course platform

**Problem:** A purchase-fulfillment service creates licenses and sends confirmation emails through a separate doer object.

**Advice (Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)):** Put fulfillment on the purchase itself and remove the service. Dispatch a fulfillment event so a specifically named listener can send the email.

Source: ["Resisting Complexity" - Adam Wathan - Laracon US 2018](../../videos/refactoring-ui/dfgtKb-VpRk.md) at [15:53](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=953s)
