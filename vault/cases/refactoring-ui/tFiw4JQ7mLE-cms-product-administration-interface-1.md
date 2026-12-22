---
guru: refactoring-ui
video: tFiw4JQ7mLE
date: 20200924
tags: [dropdowns, keyboard, search, accessibility]
---

# CMS product administration interface

**Problem:** An existing dropdown lacks keyboard support and could grow to roughly 10 items, prompting a request for search controls.

**Advice (Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)):** Use the menu's built-in typeahead navigation: focus the trigger, open it with Space, then type an item's text to move to it. A real search input would require a combobox rather than this action-menu component.

Source: [Radical Headless Dropdowns with Jack McDade](../../videos/refactoring-ui/tFiw4JQ7mLE.md) at [25:56](https://www.youtube.com/watch?v=tFiw4JQ7mLE&t=1556s)
