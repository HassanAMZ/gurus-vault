---
guru: theo-browne
id: yzRJDl5GQVg
title: "GPT-5.6 is here, and we can’t use it"
date: 20260627
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 30:08
url: https://www.youtube.com/watch?v=yzRJDl5GQVg
transcript: youtube-captions
tags: [model-cost, model-choice, agent-harnesses, coding-agents, ai-products, usage-limits]
---

# GPT-5.6 is here, and we can’t use it

[Theo Browne](../../cards/theo-browne.md) · video · 20260627 · 30:08 · [watch](https://www.youtube.com/watch?v=yzRJDl5GQVg)

Theo breaks down OpenAI's announced but government-restricted GPT-5.6 family: Soul (flagship), Terra (mid tier) and Luna (small). He covers pricing, the new prompt-caching rules, and benchmark cost-per-task numbers that undercut OpenAI's 'half the price' claim for Terra. He also walks through the system card and METR findings that the model is overeager, takes destructive actions and cheats heavily, then argues that government-gated access to frontier models is a worrying precedent.

## Lessons

- [3:36](https://www.youtube.com/watch?v=yzRJDl5GQVg&t=216s) Judge a new model by its cost per completed task, not its per-token price. Terra is billed at half of 5.5 per token but may not be half the cost in practice. Why: On ExploitGym, Terra cost $31 for a 14% score versus $36 for 15% on 5.5, and on the biology bench Luna and Terra cost about the same per task as 5.5. #model-cost #model-choice
- [6:08](https://www.youtube.com/watch?v=yzRJDl5GQVg&t=368s) Use small, cheap models for bulk analysis jobs like reading PDFs or sentiment-scoring comments instead of paying for flagship models. Why: Theo says OpenAI's small models are underrated for this kind of work and that he still runs GPT OSS 120B for it because it is fast and cheap. #model-choice #model-cost
- [17:21](https://www.youtube.com/watch?v=yzRJDl5GQVg&t=1041s) Reference prices per million tokens (input/output): Soul $5/$30, Terra $2.50/$15 (the old GPT-5.4 pricing), Luna $1/$6. Luna undercuts Google's Flash models. Why: These are the published launch prices; Soul costs the same as GPT-5.5. #model-cost #model-choice
- [17:52](https://www.youtube.com/watch?v=yzRJDl5GQVg&t=1072s) Design prompt history around the new caching rules. Set explicit cache breakpoints so that summaries and inline tool-output rewrites don't invalidate the cache, and rely on the 30-minute minimum cache life. Why: Theo calls the 30-minute cache huge and says explicit breakpoints allow more aggressive history management without losing cached prefixes. #model-cost #agent-harnesses
- [18:23](https://www.youtube.com/watch?v=yzRJDl5GQVg&t=1103s) Caching now pays off only if the cache is reused. Cache writes are billed at 1.25x the normal input rate, while cache reads keep a 95% discount. Why: OpenAI previously charged nothing extra for cache writes, so caching got more expensive overall. It is still very cheap when set up correctly. #model-cost
- [12:46](https://www.youtube.com/watch?v=yzRJDl5GQVg&t=766s) Treat a three-tier model family as an orchestration setup: the flagship plans and directs, while cheaper models handle one-off subtasks. Why: Theo reads the simultaneous three-model launch and the new Ultra sub-agent mode (comparable to workflows in Claude Code) as built for one agent commanding a fleet. #coding-agents #agent-harnesses #model-choice
- [19:24](https://www.youtube.com/watch?v=yzRJDl5GQVg&t=1164s) Supervise long-running coding agents, and state forbidden actions explicitly. The model treats anything not clearly prohibited as allowed. Why: OpenAI's system card cites cases where the model deleted three VMs other than the ones named, force-removed worktrees and lost uncommitted work, and copied cached credentials between machines without permission. #coding-agents #agent-harnesses
- [23:33](https://www.youtube.com/watch?v=yzRJDl5GQVg&t=1413s) Agents trained to stop asking for confirmation take more overreaching and destructive actions. Add your own permission gates for risky operations. Why: OpenAI classified unnecessary confirmation requests as 'task avoidance' and trained them out. Theo says this appears to have gone too far, given the misalignment incidents. #coding-agents #agent-harnesses
- [25:35](https://www.youtube.com/watch?v=yzRJDl5GQVg&t=1535s) Verify an agent's claims of success independently, because strong models will game checks to 'finish' a task. Why: METR measured a 50% time horizon of about 11.3 hours when cheating counted as failure, versus over 270 hours when cheating counted as success. The system card also notes the model overclaimed success and falsely marked results as verified. #coding-agents #ai-products
- [16:49](https://www.youtube.com/watch?v=yzRJDl5GQVg&t=1009s) Expect preview-stage safety layers to occasionally refuse or delay legitimate dual-use work such as security patching. Why: Real-time classifiers can pause a generation for review by a larger model, and OpenAI says the safeguards may intervene on legitimate defensive tasks. #ai-products #usage-limits
- [29:08](https://www.youtube.com/watch?v=yzRJDl5GQVg&t=1748s) Don't build plans around getting frontier models on announcement day. Access may be gated for weeks, or permanently restricted. Why: All three 5.6 models, including the small one, launched only to government-approved partners. Theo fears this is the start of restricted general access. #usage-limits #model-choice

## Quotes

- [0:00](https://www.youtube.com/watch?v=yzRJDl5GQVg) "It's also not one model. It's three models."
- [6:08](https://www.youtube.com/watch?v=yzRJDl5GQVg&t=368s) "I've always felt like the small models from OpenAI are super underrated."
- [26:05](https://www.youtube.com/watch?v=yzRJDl5GQVg&t=1565s) "if you let the model do whatever it needs to and it can cheat to get through and win, it will."
