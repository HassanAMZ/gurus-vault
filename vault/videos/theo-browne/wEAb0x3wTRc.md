---
guru: theo-browne
id: wEAb0x3wTRc
title: "I don't have time to build these things, will you?"
date: 20260622
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 44:34
url: https://www.youtube.com/watch?v=wEAb0x3wTRc
transcript: youtube-captions
tags: [ai-products, developer-tools, coding-agents, typescript, agent-harnesses, model-cost, model-choice]
---

# I don't have time to build these things, will you?

[Theo Browne](../../cards/theo-browne.md) · video · 20260622 · 44:34 · [watch](https://www.youtube.com/watch?v=wEAb0x3wTRc)

Theo shares a list of product ideas he wants someone else to build: a safer npm/npx, source control with file- and change-level permissions, a synced code folder across machines, an open mobile OS that runs Android apps, a post-based Slack replacement that works with agents, and more independent AI benchmarks. His argument is that coding agents now make large infrastructure projects affordable, so developers should attempt bigger problems. The limits are mostly token budget and patience.

## Lessons

- [0:00](https://www.youtube.com/watch?v=wEAb0x3wTRc) Find project ideas by solving a problem you actually have, then follow the next problems it uncovers until something useful emerges. Why: He says this chain of problems is how he built his best things throughout his career. #ai-products #developer-tools
- [1:01](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=61s) Agents make any single ambitious project viable for one person, but not all of them at once, so you still have to choose. Why: He has far more ideas than time, even with powerful agents. #coding-agents #ai-products
- [5:07](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=307s) A package registry should allow revoking a bad release when it has fewer than about 100 installs or has been up under 5 hours. Why: A typo'd version number is permanent on npm today; even TanStack Query's latest tag is wrong and cannot be fixed. #developer-tools #typescript
- [5:39](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=339s) Let package authors pay to have an AI model audit the diff of every release for malicious or unintended changes. Why: Malicious publishing is rising, and a model vibe-check on each diff is cheap compared with the harm. #developer-tools #ai-products
- [9:43](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=583s) NPX commands inside agent skill files are a supply-chain risk, so installers should expose metadata that agents can read and flag to the user. Why: If a package referenced in a skill.md is taken over, the agent will run malicious code without knowing. #coding-agents #agent-harnesses #developer-tools
- [10:15](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=615s) A roughly 50-cent agent audit per small open-source release could give every install a risk score, but it must run on a verified third party. Why: Scores computed on the author's own machine can be faked. #developer-tools #model-cost
- [11:48](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=708s) Rebuilding core infrastructure like a package registry used to be too expensive to attempt; agents now make it cheap enough to try. Why: It needs many pieces (CDN, verification, registries, CLIs) that agents can now produce at much lower cost. #coding-agents #ai-products
- [12:19](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=739s) Startups can build security layers on top of incumbent registries; Socket uses AI to audit new releases and catches npm exploits before npm does. Why: This is evidence that a better product can sit on top of npm instead of replacing it. #developer-tools #ai-products
- [13:50](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=830s) Git puts permissions on the whole repo, not on individual files or changes; the existence of secret-manager companies is a symptom of that design gap. Why: You cannot have private files, branches or PRs, so .env handling and multi-repo splits become workarounds. #developer-tools
- [14:52](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=892s) Agents now scan every public patch for security fixes, so projects need a way to merge and ship fixes before the code is public. Why: Public Linux patches are being turned into zero-days before the fixes are announced. #coding-agents #developer-tools
- [18:55](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=1135s) Git worktrees are a poor fit for parallel agents: an agent's worktree can lock a branch like main away from your main checkout. Why: This happened to him personally with an agent worktree. #coding-agents #agent-harnesses
- [19:26](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=1166s) Agent sandboxes can run fully in memory using just-bash, a TypeScript layer that emulates bash without a real kernel or file system. Why: Cloning and moving state in memory is much easier and faster than shuffling real files. #agent-harnesses #typescript
- [20:57](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=1257s) Macs are slow at creating many small files: a cached pnpm install took 6.8s on Ubuntu, 31s on an M4 and up to 140s on an M1 Ultra. Why: He blames APFS (likely fsync), so spinning up many agent environments works better on Linux or a RAM disk. #coding-agents #developer-tools
- [23:30](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=1410s) Running agents across several machines breaks down on stale bases, missing env vars and inconsistent folders; a synced code folder that lazily pulls files would fix this. Why: Dropbox already keeps one identical structure across all his machines, while Git and submodules do not. #coding-agents #developer-tools
- [25:32](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=1532s) Before deciding you can't build something big, test it with current agents; the real limits are token budget and patience, not skill. Why: Agents and dev tools can carry you through what you don't know if you persist through the hard parts. #coding-agents #model-cost
- [37:49](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=2269s) Chat tools built around messages and threads suit agents poorly; post-centered systems with infinite nesting and bump-on-reply are a better primitive. Why: Slack threads sink even while active, whereas Facebook-style posts resurface when someone comments. #ai-products #coding-agents
- [41:51](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=2511s) Build quirky, non-lab benchmarks from tasks you care about; his skateboard-trick naming benchmark draws interest from researchers. Why: It ends up testing grammar, niche language and 3D spatial reasoning at once, which labs find informative. #model-choice #ai-products
- [42:22](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=2542s) When AI fails at a real task, save it as a reproducible test so you can rerun it on new models. Why: There are too few ways to measure model capability on real work. #model-choice
- [42:53](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=2573s) Publishing a benchmark that shows every model failing at your niche (e.g. an obscure language like Crystal) pushes labs to improve it. Why: Once labs can measure a weakness, they work hard to raise their scores. #model-choice #ai-products

## Cases

- [25:32](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=1532s) **viewer wanting a synced dev-folder tool**: Has long wanted a Dropbox-for-code tool but believes he lacks the skills to build it. → Prove to yourself first whether current models and agents can get you there; token budget and patience matter more than skill. #coding-agents #developer-tools

## Quotes

- [25:32](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=1532s) "It's your token budget and your patience."
- [43:23](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=2603s) "I want these things to exist way more than I want to build them"
- [44:24](https://www.youtube.com/watch?v=wEAb0x3wTRc&t=2664s) "Go boil the ocean."
