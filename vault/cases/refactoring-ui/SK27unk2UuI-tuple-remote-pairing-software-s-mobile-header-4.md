---
guru: refactoring-ui
video: SK27unk2UuI
date: 20181003
tags: [components, flexbox, spacing]
---

# Tuple remote-pairing software's mobile header

**Problem:** The header relies on fixed heights, absolute positioning, and scattered margins, with the logo, title, and menu icon misaligned.

**Advice (Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)):** Use content-driven height, group the logo and title, distribute the two header groups with flexbox, and centralize gutters in a padded inner wrapper. Check the logo crop and SVG display behavior for remaining alignment errors.

Source: [Pairing with Ben Orenstein on the Tuple Pairing Guide (using Tuple!)](../../videos/refactoring-ui/SK27unk2UuI.md) at [49:01](https://www.youtube.com/watch?v=SK27unk2UuI&t=2941s)
