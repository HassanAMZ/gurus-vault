---
guru: ai-engineer
video: O_zcc6Xl12g
date: 20261114
tags: [debugging, technical-debt, architecture, code-quality]
---

# Cursor (historical Electron client lessons cited by Lauren Tan)

**Problem:** Agents imported main-thread code into the renderer and proliferated imperative timers (setTimeout/requestAnimationFrame) to paper over VS Code vs. React clashes, causing GC lag and jank

**Advice (AI Engineer (@aiDotEngineer)):** Diagnosed how permissive comments let agents justify and copy hacks; applied those lessons at Grokbot via directory-boundary lint rules and banning comments in favor of root-cause lint errors.

Source: [All Code Is Slop (Except Mine) — Lauren Tan, SpaceXSI](../../videos/ai-engineer/O_zcc6Xl12g.md) at [6:08](https://www.youtube.com/watch?v=O_zcc6Xl12g&t=368s)
