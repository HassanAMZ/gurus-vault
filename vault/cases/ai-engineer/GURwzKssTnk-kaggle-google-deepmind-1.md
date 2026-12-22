---
guru: ai-engineer
video: GURwzKssTnk
date: 20261209
tags: [developer-tools, migrations, infrastructure]
---

# Kaggle (Google DeepMind)

**Problem:** Developing across multiple remote VM git worktrees during a codebase migration required repeatedly instructing the agent to switch folders, restart servers, and route preview URLs.

**Advice (AI Engineer (@aiDotEngineer)):** Had the agent wrap the workflow in a minimal auditable bash script first, then promoted it into a shared repository CLI with linting so agents switch worktree previews consistently.

Source: [AFK Engineering (Part 1): From Terminal to Remote Agents — Ivan Leo, Google DeepMind](../../videos/ai-engineer/GURwzKssTnk.md) at [21:36](https://www.youtube.com/watch?v=GURwzKssTnk&t=1296s)
