---
guru: refactoring-ui
video: dfgtKb-VpRk
date: 20181018
tags: [checkout, controllers, domain-modeling]
---

# Online programming-course platform

**Problem:** The purchase controller handles charging, purchase creation, and fulfillment, with further complexity likely from coupons.

**Advice (Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)):** Introduce a checkout containing the product and buyer email. Complete it with a payment gateway and payment token, returning the resulting purchase.

Source: ["Resisting Complexity" - Adam Wathan - Laracon US 2018](../../videos/refactoring-ui/dfgtKb-VpRk.md) at [24:38](https://www.youtube.com/watch?v=dfgtKb-VpRk&t=1478s)
