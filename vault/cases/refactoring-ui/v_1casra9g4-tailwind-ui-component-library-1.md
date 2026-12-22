---
guru: refactoring-ui
video: v_1casra9g4
date: 20200416
tags: [components, lists, developer-experience]
---

# Tailwind UI component library

**Problem:** Copied list examples give the first row different border classes, so converting a single row into a loop can produce missing or extra borders.

**Advice (Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)):** Move separator styling to the list parent so every repeated row has identical classes. This removes a subtle first-item exception when customers adapt the snippet.

Source: [Live Stream](../../videos/refactoring-ui/v_1casra9g4.md) at [53:57](https://www.youtube.com/watch?v=v_1casra9g4&t=3237s)
