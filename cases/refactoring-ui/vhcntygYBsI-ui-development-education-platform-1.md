---
guru: refactoring-ui
video: vhcntygYBsI
date: 20241122
tags: [migration, configuration, tooling]
---

# UI development education platform

**Problem:** Its existing Tailwind configuration contains typography customizations and plugins that complicate automatic conversion to CSS configuration.

**Advice (Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)):** Expect the upgrade tool to retain and load the JavaScript config when those customizations remain. Test on a branch and inspect template changes; the container-query plugin is no longer needed in v4.

Source: [[videos/refactoring-ui/vhcntygYBsI|Exploring the Tailwind CSS v4.0 Beta with Sam Selikoff]] at [1:09:37](https://www.youtube.com/watch?v=vhcntygYBsI&t=4177s)
