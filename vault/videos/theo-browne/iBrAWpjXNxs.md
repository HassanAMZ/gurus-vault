---
guru: theo-browne
id: iBrAWpjXNxs
title: "Please stop using stupid models"
date: 20260918
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 27:09
url: https://www.youtube.com/watch?v=iBrAWpjXNxs
transcript: youtube-captions
tags: [model-choice, coding-agents, model-cost, agent-harnesses, ai-products, developer-tools, usage-limits]
---

# Please stop using stupid models

[Theo Browne](../../cards/theo-browne.md) · video · 20260918 · 27:09 · [watch](https://www.youtube.com/watch?v=iBrAWpjXNxs)

Theo argues against the claim that cheaper or older high-reasoning models do the same work as frontier models. He says frontier models matter because they fail less often (a higher floor), not because they are smarter, and that this only shows up when you give agents wide, long, end-to-end tasks instead of narrow ticket-style prompts. He backs this with his own agent run-length data and a compounding failure-rate calculation, and argues that engineer time is worth more than token spend.

## Lessons

- [4:36](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=276s) Judge a model by its worst outputs, not its best. Frontier models' main gain is a higher floor and a narrower gap between best and worst (*ceiling vs floor*). Why: He says people fixate on peak demos. He was misled by a model's highs and ignored another's strengths because of its lows. #model-choice #coding-agents
- [5:36](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=336s) Raising a model's floor is worth more than raising its ceiling for day-to-day engineering (*ceiling vs floor*). Why: A model that solves novel math is useless if it misreads 'revert' or can't center an icon in a div. He has seen a frontier model fail at both. #model-choice #coding-agents
- [8:09](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=489s) Measure prompts by width (how many steps, and how far from start to finish), not difficulty. Wider prompts need models with higher floors (*prompt width*). Why: Each failure on a broader prompt makes you lower your expectations, so a low-floor model quietly shrinks how you use agents. #coding-agents #model-choice
- [8:41](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=521s) When a new frontier model ships, rerun a saved set of prompts that failed on earlier models instead of reusing your usual prompts. Why: It shows what the new model can now do, so you can widen your prompts instead of staying at your old comfort level. #model-choice #coding-agents
- [9:12](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=552s) For narrow, well-specified tickets that list the files and the exact wrong behavior, an older or cheaper model is usually fine. Why: Almost any model clears the quality bar on short, concentrated tasks, so the frontier difference doesn't show. #model-choice #model-cost
- [9:43](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=583s) Give agents the whole loop: paste a bug screenshot and ask it to fix, test, record a proof video, open the PR, and babysit review comments until resolved. Why: The valuable capability is staying on track for an hour with no intervention, not flashy demos like 3D games. #coding-agents #agent-harnesses
- [10:14](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=614s) Compare token spend to salary. If an engineer gets 3x more productive by spending roughly a salary's worth in tokens, pay it. Why: Engineer time is expensive too. He'd rather a strong engineer ship 3x more than hire two more who might slow him down. #model-cost #ai-products
- [11:47](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=707s) Stop watching agents while they work. Only step in if the first output is badly wrong, then ask what signals, tools and files led it astray. Why: Models rarely know exactly why they failed, but they can show which files and tool calls misled them. That tells you what to fix. #coding-agents #developer-tools
- [12:17](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=737s) Run long overnight autonomous jobs mainly to surface recurring failure points, then fix them before your shorter in-the-loop sessions. Why: A snag agents hit once every two hours shows up two to three times in a five-hour run, so long runs expose problems faster. #coding-agents #agent-harnesses
- [12:48](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=768s) When agents struggle, change the codebase a lot and the prompt only a little. Why: If an experienced new hire couldn't contribute by end of day, the codebase is the problem, not the agent. #coding-agents #developer-tools
- [14:19](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=859s) Stop naming files in prompts. Describe the problem and let the agent find and change the files itself. Why: Developers who still name files tend to be fine with older models. They have narrowed their prompts so much that the frontier gap never shows. #coding-agents #model-choice
- [14:50](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=890s) Push agents to finish the verification steps: run in a simulator, verify, push the build to your phone, or attach a video to the PR. Why: His team's PRs are often fully agent-written and merge quickly because the change is already shown working before a human looks. #coding-agents #agent-harnesses
- [15:50](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=950s) Track two metrics for agent work: how long it runs without your input, and how likely the result works when a human re-engages (*run length and success-at-handoff*). Why: Both depend on how often the model screws up in a given window, not on peak benchmark feats. #coding-agents #model-choice
- [16:21](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=981s) If your agent usually hits bugs within about 30 minutes, treat that as a fixable problem in your setup. Why: He has had six-hour unattended runs whose PRs merged ten minutes after filing because the model verified its own work. #coding-agents #agent-harnesses
- [17:23](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=1043s) Choose frontier models because they are less often dumb, not because they are smarter. Failure odds grow with task length (*ceiling vs floor*). Why: On wider tasks a cheaper model is more likely to hit one of its bad edges, and the frontier model hits them less. #model-choice
- [18:25](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=1105s) Spend a few days reading your agent traces and refining skills/instructions so a single prompt can land a PR. Why: A teammate spent 3-4 days on this and can now fire one prompt and get a PR landed. #coding-agents #agent-harnesses
- [18:55](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=1135s) A $200/month Claude sub plus a $200/month Codex sub is cheap headroom for a full-time dev. Why: He estimates these give roughly $8k of Claude tokens and $12k of OpenAI tokens, usually paid for by employers. #usage-limits #model-cost
- [19:26](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=1166s) Cheaper models can cost more overall because you spend more of your own time on prep before the run and cleanup after it. Why: His time is worth more than the token savings, and letting the model handle both ends gives better results. #model-cost #model-choice
- [21:32](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=1292s) Log and compare your agent run lengths over time to see real model progress. Why: His median run went from 53s to 2m20s and his p95 from under 7 to over 16 minutes. His top-5% runs went from 9 minutes in March to 22 minutes after the new models arrived. #coding-agents #model-choice
- [22:34](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=1354s) Small cuts to per-window failure rates compound into much longer reliable runs (*compounding failure rate*). Why: At a 5% failure rate per 10 minutes, success is about 30% at 4 hours. At 3% it is about 50%, so a 2-point gain becomes roughly 20 points at that length. #coding-agents #model-choice
- [24:09](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=1449s) Heavy up-front specs and loop tricks couldn't make older models reliable over many hours. Model coherence is what changed. Why: Older models were weak at compaction and at remembering what they had tried. Spec-driven 8-hour runs produced products that broke under scrutiny. #agent-harnesses #coding-agents
- [25:40](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=1540s) Experienced leads should hand agents the planning before coding and the vetting after it, not just the coding in the middle. Why: If you only test models on the coding step, older models look fine. The frontier gap appears once the agent also owns the prep and verification. #coding-agents #model-choice

## Cases

- [0:31](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=31s) **founder of an error-monitoring developer tools company**: Claims subscribers on frontier models would see no difference switching back to older high-reasoning models. → This is only true for narrow, ticket-style prompts. Prompt wider and longer end to end, and value your time over token savings, and the frontier gap becomes obvious. #model-choice #model-cost

## Quotes

- [12:48](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=768s) "You should adjust your prompts a little, but you should adjust your code base a lot."
- [17:23](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=1043s) "I don't like Fable cuz it's way smarter. I like Fable cuz it's less dumb."
- [18:55](https://www.youtube.com/watch?v=iBrAWpjXNxs&t=1135s) "sometimes the cheaper model ends up more expensive."
