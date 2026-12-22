---
guru: refactoring-ui
video: vhcntygYBsI
date: 20241122
tags: [migration, configuration, tailwind, testing]
---

# Build UI, a UI development education site

**Problem:** Its existing Tailwind project has typography customizations and multiple stylesheet entry points that complicate testing the v4 migration.

**Advice (Steve Schoger and Adam Wathan (Refactoring UI, Tailwind Labs)):** Create a branch and run npx @tailwindcss/upgrade, then inspect the generated diff. Keep the JavaScript config if the typography customizations prevent automatic CSS conversion; explicitly link the config where needed, and check whether the now-unnecessary container-query plugin was removed.

Source: [Exploring the Tailwind CSS v4.0 Beta with Sam Selikoff](../../videos/refactoring-ui/vhcntygYBsI.md) at [1:09:37](https://www.youtube.com/watch?v=vhcntygYBsI&t=4177s)
