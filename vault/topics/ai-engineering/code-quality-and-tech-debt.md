---
topic: code-quality-and-tech-debt
gurus: [ai-engineer, theo-browne]
built: 2026-12-13
---

# Code quality and tech debt

Keeping a codebase maintainable and paying down tech debt · [AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · [Theo Browne](../../cards/theo-browne.md)

## Latest

- 2026-12-24 · **Theo Browne** · If you have several subscriptions and a tool that can call them, ask different models to check that a change is sound and find ways to simplify it. ([26:07](../../videos/theo-browne/vndWIXZtD1A.md) [▶](https://www.youtube.com/watch?v=vndWIXZtD1A&t=1567s))
- 2026-11-17 · **Lauren Tan (@poteto)** · Clean up workarounds, deprecated code and anti-patterns already in the codebase, and add a lint rule to stop new occurrences. ([4:15](../../videos/lauren-tan/hlmqHG-KDtw.md) [▶](https://www.youtube.com/watch?v=hlmqHG-KDtw&t=255s))

## December 2026 update

- **AI Engineer (@aiDotEngineer)** · Gate L4 auto-merge on regret-free merge rate beating the human baseline side by side (*Regret-Free Merge Rate*). ([12:16](../../videos/ai-engineer/PEkRWqhBbl4.md) [▶](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=736s))
- **AI Engineer (@aiDotEngineer)** · Stop trying to one-shot tasks and fire a static cleanup prompt after every implementation. ([1:47](../../videos/ai-engineer/-ZQHi-OiED0.md) [▶](https://www.youtube.com/watch?v=-ZQHi-OiED0&t=107s))
- **AI Engineer (@aiDotEngineer)** · Shift shipping confidence from manual code reading to comprehensive automated testing. ([11:30](../../videos/ai-engineer/dhlpFrzDyoU.md) [▶](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=690s))
- **AI Engineer (@aiDotEngineer)** · Build software-factory safety through four defense-in-depth loops rather than relying on a single CI gate (*Four-Loop Safe Software Factory*). ([4:04](../../videos/ai-engineer/c3Zw3I_aowU.md) [▶](https://www.youtube.com/watch?v=c3Zw3I_aowU&t=244s))
- **AI Engineer (@aiDotEngineer)** · Treat AI 'slop' as uncodified taste rather than model incapability (*Codify Your Taste*). ([2:16](../../videos/ai-engineer/GURwzKssTnk.md) [▶](https://www.youtube.com/watch?v=GURwzKssTnk&t=136s))
- **AI Engineer (@aiDotEngineer)** · Delete harness complexity before new frontier models render it dead weight. ([15:08](../../videos/ai-engineer/AnUH-wLTizU.md) [▶](https://www.youtube.com/watch?v=AnUH-wLTizU&t=908s))
- **Theo Browne** · Split huge agent PRs into smaller mergeable ones, and use a rough but working result as proof for a cleaner model to reimplement. ([12:12](../../videos/theo-browne/fpjDwg-1ATA.md) [▶](https://www.youtube.com/watch?v=fpjDwg-1ATA&t=732s))
- **Theo Browne** · Treat a huge exploratory PR as proof, then have another model extract the biggest wins into small PRs. ([16:29](../../videos/theo-browne/DkNUoPbqdQ4.md) [▶](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=989s))

## In short

- **Fix the source of bad code, not just the instance.** When a bad PR appears, find the misleading docs or example code that taught the author (human or agent) the wrong pattern, and fix that. Leave no wrong examples in the repo to copy. ([13:17](../../videos/theo-browne/GtJKFhztgdM.md) [▶](https://www.youtube.com/watch?v=GtJKFhztgdM&t=797s)) ([17:23](../../videos/theo-browne/GtJKFhztgdM.md) [▶](https://www.youtube.com/watch?v=GtJKFhztgdM&t=1043s)) ([10:41](../../videos/theo-browne/xmGY276gEFY.md) [▶](https://www.youtube.com/watch?v=xmGY276gEFY&t=641s))
- **Maintain continuously and delete aggressively.** Agent-generated slop spreads faster than hand-written cruft did, so remove bad patterns as soon as you see them. Treat net-negative lines as a win. That includes bulk-deleting low-value tests and leftover legacy code after rewrites. ([37:48](../../videos/theo-browne/GtJKFhztgdM.md) [▶](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2268s)) ([38:48](../../videos/theo-browne/GtJKFhztgdM.md) [▶](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2328s)) ([24:57](../../videos/theo-browne/8WbW_n95wc4.md) [▶](https://www.youtube.com/watch?v=8WbW_n95wc4&t=1497s)) ([3:31](../../videos/theo-browne/WnBx1Vi7M6w.md) [▶](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=211s))
- **Quality is no longer enforced by staffing pain, so enforce it on purpose.** Agents will keep maintaining a bad codebase indefinitely. Point them at tech-debt cleanup and rigor, not only at features. ([11:44](../../videos/theo-browne/iN_9aH3VuzU.md) [▶](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=704s)) ([13:46](../../videos/theo-browne/iN_9aH3VuzU.md) [▶](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=826s)) ([14:46](../../videos/theo-browne/iN_9aH3VuzU.md) [▶](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=886s))
- **Prompt files are tech debt too.** agents.md, claude.md, skills and system prompts go stale like code. Unlike code, they fail quietly as degraded output, so audit them against how much the code has changed. ([0:30](../../videos/theo-browne/WnBx1Vi7M6w.md) [▶](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=30s)) ([13:43](../../videos/theo-browne/WnBx1Vi7M6w.md) [▶](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=823s)) ([19:50](../../videos/theo-browne/WnBx1Vi7M6w.md) [▶](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=1190s))
- **A healthy codebase is a throughput multiplier.** T3 Code went from 2–20 merged PRs a day to about 60 on slow days and 400+ on active days, which Theo credits to codebase health. ([43:27](../../videos/theo-browne/GtJKFhztgdM.md) [▶](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2607s))
- **Be wary of full rewrites.** A rewrite swaps known bugs for unknown ones, and passing the old test suite doesn't prove equivalent behavior. ([10:44](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=644s))

## By guru

### Theo Browne

- **2026-11-09:** Treat every bad PR as a signal that the platform can be improved. At Twitch, a platform engineer rewrote the misleading docs and code within about 30 minutes of seeing a bad PR. The goal is a codebase where the right thing is easy and the wrong thing is hard, and faster shipping follows as a side effect. ([13:17](../../videos/theo-browne/GtJKFhztgdM.md) [▶](https://www.youtube.com/watch?v=GtJKFhztgdM&t=797s)) ([17:23](../../videos/theo-browne/GtJKFhztgdM.md) [▶](https://www.youtube.com/watch?v=GtJKFhztgdM&t=1043s))
- **2026-11-09:** Act like a gardener. Remove bad patterns immediately and fix slop whether a human or an older model wrote it, because slop handicaps even stronger current models. He calls this platform work about 10x more important than before agents. He also bulk-deleted roughly half of T3 Code's 11,000 tests (about 250,000 lines) in one PR, restored only 4, and saw no regressions the deleted tests would have caught. ([30:05](../../videos/theo-browne/GtJKFhztgdM.md) [▶](https://www.youtube.com/watch?v=GtJKFhztgdM&t=1805s)) ([37:48](../../videos/theo-browne/GtJKFhztgdM.md) [▶](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2268s)) ([38:48](../../videos/theo-browne/GtJKFhztgdM.md) [▶](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2328s))
- **2026-09-29:** After a big agent-driven rewrite, explicitly tell the agent to stop and delete legacy code. During his TypeScript-to-Rust compiler rewrite, Opus didn't clean up on its own. Once told to, it deleted about 1.6M lines. ([24:57](../../videos/theo-browne/8WbW_n95wc4.md) [▶](https://www.youtube.com/watch?v=8WbW_n95wc4&t=1497s))
- **2026-06-18 to 2026-09-04:** Choose models for scope and style, not just correctness:
  - Fable lands at about 80–110% of the ideal change. Soul's baseline is about 150% and sometimes 10,000 lines where 100 matter.
  - Use Soul for investigation or narrow tasks and let Fable write the final diff.
  - By September he found Astra wrote tight enough PRs to merge somewhat confidently, unlike Soul.
  - GPT 5.5 writes working TypeScript that reads like Python, so he cleans it up with another model. ([19:48](../../videos/theo-browne/XFWpf0wLbh0.md) [▶](https://www.youtube.com/watch?v=XFWpf0wLbh0&t=1188s)) ([25:12](../../videos/theo-browne/IfkBQyWuTOE.md) [▶](https://www.youtube.com/watch?v=IfkBQyWuTOE&t=1512s)) ([40:57](../../videos/theo-browne/IfkBQyWuTOE.md) [▶](https://www.youtube.com/watch?v=IfkBQyWuTOE&t=2457s)) ([19:58](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1198s))
- **2026-07-21:** Senior engineers should encode taste as guardrails (lint rules, architecture, markdown files) so newcomers and their agents are steered correctly. He agrees with Boris that PRs rejected for wrong patterns are automation failures, but thinks Boris pushes it a bit far. He also has new hires ask at least one "dumb question" a day to surface friction in the codebase. ([10:41](../../videos/theo-browne/xmGY276gEFY.md) [▶](https://www.youtube.com/watch?v=xmGY276gEFY&t=641s)) ([11:11](../../videos/theo-browne/xmGY276gEFY.md) [▶](https://www.youtube.com/watch?v=xmGY276gEFY&t=671s))
- **2026-06-03 to 2026-06-04:** Write as little code as possible; he left Twitch having deleted more than he added. A better stack can shrink a codebase about 10x. He also warns:
  - Cheap generation removes the incentive to simplify.
  - Agents let bad codebases outlive their natural death.
  - A messy codebase leaves strong engineers three options: fix it, quit, or coast until fired.
  - So aim agents at cleanup and rigor, following Cantrill's guidance at Oxide. ([11:13](../../videos/theo-browne/iN_9aH3VuzU.md) [▶](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=673s)) ([11:44](../../videos/theo-browne/iN_9aH3VuzU.md) [▶](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=704s)) ([13:16](../../videos/theo-browne/iN_9aH3VuzU.md) [▶](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=796s)) ([13:46](../../videos/theo-browne/iN_9aH3VuzU.md) [▶](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=826s)) ([14:46](../../videos/theo-browne/iN_9aH3VuzU.md) [▶](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=886s)) ([3:31](../../videos/theo-browne/WnBx1Vi7M6w.md) [▶](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=211s))
- **2026-06-03:** Prompt debt is real:
  - Audit every markdown file and system prompt against code churn.
  - Delete stale lines like "very early WIP, sweeping changes encouraged" or "Codex first".
  - Keep agent.md to concrete project facts, without "think step by step" or "make no mistakes".
  - Recognize that dynamic per-model and per-tool prompt assembly is its own growing debt pile.
  - Expect prompt breakage to show up silently on model upgrades. ([0:30](../../videos/theo-browne/WnBx1Vi7M6w.md) [▶](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=30s)) ([6:02](../../videos/theo-browne/WnBx1Vi7M6w.md) [▶](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=362s)) ([13:43](../../videos/theo-browne/WnBx1Vi7M6w.md) [▶](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=823s)) ([14:14](../../videos/theo-browne/WnBx1Vi7M6w.md) [▶](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=854s)) ([17:47](../../videos/theo-browne/WnBx1Vi7M6w.md) [▶](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=1067s)) ([19:50](../../videos/theo-browne/WnBx1Vi7M6w.md) [▶](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=1190s))
- **2026-05-12 to 2026-06-01:**
  - Agents raised the floor: weak engineers' AI-assisted PRs are now functional line by line, if odd in design.
  - Agents still miss subtle bugs that depend on other parts of the codebase, so test them with deliberate mistakes.
  - For AI-ported Rust, count unsafe blocks per line as an audit signal. Bun has 13,044 in 681k lines versus about 73 in uv's 350k lines. ([8:37](../../videos/theo-browne/rTMRlqT8Q8c.md) [▶](https://www.youtube.com/watch?v=rTMRlqT8Q8c&t=517s)) ([9:37](../../videos/theo-browne/rTMRlqT8Q8c.md) [▶](https://www.youtube.com/watch?v=rTMRlqT8Q8c&t=577s)) ([10:44](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=644s)) ([17:55](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=1075s))

## Cases

- **Twitch docs fix:** A bad PR led a platform engineer to rewrite the misleading docs and code within 30 minutes. ([13:17](../../videos/theo-browne/GtJKFhztgdM.md) [▶](https://www.youtube.com/watch?v=GtJKFhztgdM&t=797s))
- **Twitch net deletion:** Theo left Twitch having deleted more code than he added. ([3:31](../../videos/theo-browne/WnBx1Vi7M6w.md) [▶](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=211s))
- **T3 Code test purge:** About 5,500 of 11,000 tests (around 250k lines) were deleted in one PR, 4 were restored, and no missed regressions followed. ([38:48](../../videos/theo-browne/GtJKFhztgdM.md) [▶](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2328s))
- **T3 Code throughput:** Merged PRs went from 2–20 a day to about 60 on slow weekend days and 400+ on active days, credited to codebase health. ([43:27](../../videos/theo-browne/GtJKFhztgdM.md) [▶](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2607s))
- **Compiler rewrite cleanup:** Opus left legacy code in place until explicitly told to delete it, then removed about 1.6M lines. ([24:57](../../videos/theo-browne/8WbW_n95wc4.md) [▶](https://www.youtube.com/watch?v=8WbW_n95wc4&t=1497s))
- **Firebase app rewrite:** A friend's 5–6k-line app became under 500 lines on the T3 Stack, leaving little worth testing. ([11:13](../../videos/theo-browne/iN_9aH3VuzU.md) [▶](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=673s))
- **Stale agent.md:** T3 Code's agent.md went untouched for two months through multiple rewrites and still carried lines like "early WIP, sweeping changes encouraged". ([14:14](../../videos/theo-browne/WnBx1Vi7M6w.md) [▶](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=854s)) ([19:50](../../videos/theo-browne/WnBx1Vi7M6w.md) [▶](https://www.youtube.com/watch?v=WnBx1Vi7M6w&t=1190s))
- **Bun's Rust port:** 13,044 unsafe blocks in 681k lines versus about 73 in uv's 350k, suggesting a line-by-line port that is effectively C++ in Rust syntax. ([17:55](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=1075s))
