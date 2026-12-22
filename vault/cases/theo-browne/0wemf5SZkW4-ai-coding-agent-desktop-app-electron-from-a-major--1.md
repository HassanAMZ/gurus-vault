---
guru: theo-browne
video: 0wemf5SZkW4
date: 20260824
tags: [verification, coding-agents, developer-tools]
---

# AI coding agent desktop app (Electron) from a major AI lab

**Problem:** Model-written update text gets truncated, and the desktop app improves much more slowly than the web version.

**Advice (Theo Browne):** The root cause is a missing verification loop. Electron needs a full graphical VM per agent thread and strong computer use, so build systems that make testing easy, as the web version already allows.

Source: [Boris Is Right Again (I Hate It)](../../videos/theo-browne/0wemf5SZkW4.md) at [16:53](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1013s)
