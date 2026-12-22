---
guru: theo-browne
id: NBCM_ZoWZo8
title: "How To Give Claude Unlimited Usage"
date: 20261028
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 38:47
url: https://www.youtube.com/watch?v=NBCM_ZoWZo8
transcript: youtube-captions
tags: [model-choice, benchmarks, evals, coding-agents, agent-harnesses, model-cost, typescript, testing, performance, developer-tools, ai-products, usage-limits, compute-cost]
---

# How To Give Claude Unlimited Usage

[Theo Browne](../../cards/theo-browne.md) · video · 20261028 · 38:47 · [watch](https://www.youtube.com/watch?v=NBCM_ZoWZo8)

Theo walks through his deliberately extravagant 'run Claude for days or weeks' projects (a Skate game clone, TS Rust, the Lust compiler) to show how long-running agent loops work. His method: pick a tedious goal, give the agent a programmatic or agent-judged way to verify success (borrowing from how RLVR training works), give it the tools and compute it needs, then keep asking it what blocks it. He repeatedly says this is not practical advice to copy, and only makes sense on heavily subsidized subscriptions.

## Lessons

- [4:36](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=276s) Keep your evaluation set private once it is public enough to leak into training data. Public benchmarks get gamed. Why: He saw labs score perfectly on his public Skate bench questions and bomb the unseen ones, so he privatized V2. #model-choice #benchmarks #evals
- [5:38](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=338s) With a strong goal and a verifier, a long agent run needs almost no human input. Most of the prompts can just be 'continue' after restarts. Why: The Skate game thread ran 4 days on 12B+ tokens (about $5,000 at API prices) from only 25 prompts. #coding-agents #agent-harnesses #model-cost
- [7:10](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=430s) A one-line 'build me X, make no mistakes' prompt will not produce quality on hard builds. The result comes from the verification loop around the agent. Why: He says the playable Skate clone only worked because of the screenshot-judging loop, not the prompt. #coding-agents #agent-harnesses
- [8:12](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=492s) Porting or recreating an existing system is much easier to hill climb than building something new, because the original gives you a reference output (*hill climbing*). Why: Rewrites like TS Rust or a line-by-line game decomp port can be checked against the original's behavior. #coding-agents #agent-harnesses
- [11:17](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=677s) Frame agent tasks like RL training environments: 'transform input A into output B with these exact errors,' checked by code as pass or fail (*RLVR (reinforcement learning with verifiable rewards)*). Why: Models get their behavior from RL with verifiable rewards, so tasks shaped like that training play to their strengths. #coding-agents #model-choice #agent-harnesses
- [12:47](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=767s) For a port, pin the reference tool version, run it on a set of real-world projects, and tell the agent it isn't done until outputs match exactly. Also inject random errors to test error reporting. Why: This exact-match target got TS Rust working in a day and good within a few weeks. #typescript #coding-agents #testing
- [13:18](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=798s) Once correctness is locked in by tests, add a measurable performance goal, e.g. '2x faster than the official version while all tests still pass.'. Why: The first TS Rust build was slower than TS Go. The agent kept going until it hit 2x because it could check both correctness and speed. #typescript #coding-agents #performance
- [15:48](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=948s) For outputs that are hard to verify, like visuals: have the agent screenshot specific states, compare them with reference footage, and use a panel of LLM judges to give better/worse feedback. Why: This crude screenshot-judging loop was enough to drive a passable Skate clone. His more rigorous replay-based plan wasn't needed. #agent-harnesses #evals #coding-agents
- [17:19](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=1039s) Make sure the verifier's reference matches what you actually want, and watch for the agent sinking spend into low-value details. Why: The agent burned about $800 chasing skybox similarity and kept brightening the game toward Skate 3 until he reset the reference to Skate 1. #agent-harnesses #model-cost #evals
- [14:18](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=858s) Treat open-ended /goal style autonomous modes as dangerous for normal work. Use them only for deliberate burn-tokens experiments. Why: He calls /goal a foot gun that only exists to hurt you, though fun if you choose to get hurt. #coding-agents #agent-harnesses #developer-tools
- [18:51](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=1131s) Lean into tasks too tedious for humans, like rewriting a huge codebase in another language. That is where agents give outsized leverage (*Step 1: pick something you want, the more tedious the better*). Why: Engineers instinctively avoid tedium, but agents don't care. A 100k-file Rust rewrite is miserable for a human and fine for an agent. #coding-agents #ai-products
- [19:52](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=1192s) Run long loops on $200/month subscriptions, never at API prices. The dollar value only works on subsidized subs (*Step 0: get Claude subs you don't mind burning*). Why: TS Rust was about $38-40k at API prices but only $500-800 of subscription usage. He estimates the $200 plan gives about $12k of usage. #model-cost #usage-limits
- [20:52](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=1252s) Verification must run without a human: either code returning pass/fail, or at minimum another agent judging results (*Step 2: find a way to verify it*). Why: Human review becomes the bottleneck. TS Rust's loops produced 7,884 commits, which no person could review step by step. #agent-harnesses #evals #coding-agents
- [21:23](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=1283s) Give agents the environment the task actually needs, such as a machine with a GPU, GUI, and Blender for 3D work. Expect these needs to change as you add parallelism (*Step 3: set your agents up for success*). Why: A plain chat model fails these tasks simply because it lacks the tools to run and check its output. #agent-harnesses #developer-tools
- [25:27](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=1527s) With parallel agents, compute for builds and tests often becomes the real bottleneck, not tokens. Measure queue wait time. Why: Agents waited up to 12 hours for compute per run. Offloading to cloud runners (sponsor Blacksmith, about $2k spend) cut that to 1.2 hours. #agent-harnesses #developer-tools #compute-cost
- [25:58](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=1558s) Use CI platforms for defined CI jobs, not as your agents' ad hoc local dev loop. Why: He says Blacksmith (a sponsor) is optimized for repo-defined jobs and serious CI, not agents SSHing in. #developer-tools #agent-harnesses
- [29:34](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=1774s) Have one agent clone, build, and warm the repo once, snapshot that VM, and let other agents spin up copies of the snapshot instead of rebuilding from scratch. Why: Per-change gate time fell from 40-70 minutes on 4 shared slots to 353 seconds, and code landed per day nearly tripled (he uses Boat, which he also invested in). #agent-harnesses #developer-tools #compute-cost
- [31:37](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=1897s) Agent compute demand is spiky, so prefer on-demand VMs over owning fixed capacity. Why: Fixed capacity must be sized for peak usage. You either overspend at average load or leave agents blocked at peak. #compute-cost #agent-harnesses
- [32:08](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=1928s) Run a separate check-in thread that reads the main agent's history and tells you what is bottlenecking progress. Then fix what it reports (*Step 4: ask your agents what the biggest blockers are*). Why: That is how he learned agents were OOMing the machine (so the agent built a run queue) and needed more compute. #coding-agents #agent-harnesses
- [33:39](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=2019s) Treat agent work like managing people: don't review every line. Keep improving their environment and keep removing blockers in a loop (*steps 3-4 loop*). Why: Steps 3 and 4 repeat. Each round makes agents faster and increases sub burn, from 1-2 subs a week on one machine to all 7 once compute was abstracted. #coding-agents #agent-harnesses #usage-limits
- [34:39](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=2079s) Agent bottlenecks can become hill-climbable projects themselves. Slow tooling in the loop can be rebuilt with the same method. Why: Slow Rust builds led him to Lust, which cut a 17-minute Cargo build to 12 seconds for TS Rust. #developer-tools #coding-agents
- [35:11](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=2111s) When outputs can't be byte-identical, set paired measurable targets, e.g. 100x faster builds while output binaries stay within 20% of baseline performance. Why: Compiled binaries differ, so he verifies that both work and perform similarly instead of matching exactly. #developer-tools #evals #performance
- [36:13](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=2173s) Build agent-loop skills now. Token costs are falling fast, so within a year these loops will be cheap except for the compute they run on. Why: He claims intelligence is getting 4-5x cheaper per month right now. #model-cost #agent-harnesses #ai-products

## Quotes

- [12:47](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=767s) "You would be amazed at how good models are when you give them clear goals like that."
- [14:18](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=858s) "It is a foot gun that doesn't work when you point it up."
- [18:51](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=1131s) "Rewriting a 100,000-plus file code base in Rust would be miserable as a human, but an agent doesn't care."
