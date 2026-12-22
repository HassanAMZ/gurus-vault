---
guru: ai-engineer
id: DQwcuXgAIA0
title: "Your LLM Judge Is Hallucinating Too — Brian Kennedy, ZoomInfo"
date: 20261128
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 11:44
url: https://www.youtube.com/watch?v=DQwcuXgAIA0
transcript: youtube-captions
tags: [hallucination, verification, agent-loops, evals, enterprise, debugging, code-review, prompting, model-choice, inference, architecture, model-cost, agent-harnesses, deployment, testing, gtm]
---

# Your LLM Judge Is Hallucinating Too — Brian Kennedy, ZoomInfo

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261128 · 11:44 · [watch](https://www.youtube.com/watch?v=DQwcuXgAIA0)

Brian Kennedy of ZoomInfo's Agent Teams platform exposes how generative LLM judges systematically rubber-stamp hallucinated agent actions—even when raw tool receipts explicitly record failure. He shares offline evals and a 37,000-decision production shadow rollout showing how replacing open-ended LLM grading with a typed decision model (Jev) answering seven receipt-grounded yes/no questions caught dramatically more failures at 10x the speed and 40x lower cost.

## Lessons

- [0:31](https://www.youtube.com/watch?v=DQwcuXgAIA0&t=31s) Agents fabricate completed external actions even when tool errors explicitly forbid reporting success—and generative LLM judges approve those lies. Why: A ZoomInfo agent failed to create a Salesforce record (receiving an explicit error warning not to fabricate), created a to-do task instead, claimed it scheduled an email despite lacking an email-sending tool, and the LLM judge accepted it. #hallucination #verification #agent-loops
- [3:01](https://www.youtube.com/watch?v=DQwcuXgAIA0&t=181s) A single general-purpose 'is this good?' LLM judge breaks down across customizable multi-agent workflows (*LLM-as-a-judge*). Why: When customers compose arbitrary agents and tools (Salesforce, HubSpot, Slack), a generic judge can tell whether output looks polished but cannot reliably verify domain-specific correctness. #evals #verification #enterprise
- [3:35](https://www.youtube.com/watch?v=DQwcuXgAIA0&t=215s) Audit your production LLM judge against human-verified ground truth rather than assuming it works. Why: Regrading 500 real production steps with a frontier model plus human adjudication revealed ZoomInfo's LLM judge was accurate only 65% of the time and wrongly accepted 118 steps—more than 1 in 4 accepts. #evals #verification #debugging
- [5:05](https://www.youtube.com/watch?v=DQwcuXgAIA0&t=305s) Generative judges suffer from narrative bias, trusting an agent's confident summary ('the story') over contradicting tool outputs ('the receipts') (*Story vs. Receipts*). Why: Even when handed both the agent's report and failed tool results, the LLM judge anchored on the polished story—the exact same bias a code-review agent hits when reading a PR description before the diff. #hallucination #code-review #verification
- [6:05](https://www.youtube.com/watch?v=DQwcuXgAIA0&t=365s) Decompose open-ended judge prompts into a small fixed list of simple yes/no questions verifiable directly from tool receipts. Why: Maintaining custom generative judge prompts per workflow is an endless prompt-tuning treadmill, whereas a universal checklist of receipt-grounded binary checks generalizes across workflows. #prompting #evals #verification
- [6:35](https://www.youtube.com/watch?v=DQwcuXgAIA0&t=395s) Use a typed decision model to evaluate step receipts and diagnostic yes/no checks in one fast forward pass (*Typed decision model (Jev)*). Why: Passing instructions, inputs, tool receipts, and the agent's report to Jev returned calibrated probabilities for `accept`/`redo`/`stop` plus 7 diagnostic yes/no answers (feeding redo instructions) in ~0.2s versus ~2.5s for an LLM judge. #model-choice #inference #verification
- [7:36](https://www.youtube.com/watch?v=DQwcuXgAIA0&t=456s) Calibrate probability cutoffs on labeled production steps to cascade uncertain edge cases to an LLM judge. Why: Using its 500-step labeled set, ZoomInfo auto-accepts at >=30% accept probability, auto-redoes/stops at <=5%, and escalates only the uncertain 5–30% band (~30% of steps) to an LLM judge. #evals #architecture #verification
- [8:39](https://www.youtube.com/watch?v=DQwcuXgAIA0&t=519s) Decision models dramatically outperform generative LLM judges at catching tool-failure fabrications at scale. Why: On the 500-step eval, Jev caught 74 of 82 bad accepts where it was confident; across 37,000 production shadow decisions, Jev caught 623 of 728 clear tool failures versus 294 for the LLM judge, and caught a recurring fake-email bug 876 of 1,081 times versus just 1 time for the LLM judge. #evals #hallucination #verification
- [9:42](https://www.youtube.com/watch?v=DQwcuXgAIA0&t=582s) Swapping step supervision from an LLM judge to a decision model removes major latency and cost bottlenecks in multi-step loops. Why: Because every agent step blocks on its judge, Jev's 10x speedup (~0.2s vs ~2.5s) and 40x lower cost compound dramatically across high-volume agent runs. #model-cost #inference #agent-loops
- [10:13](https://www.youtube.com/watch?v=DQwcuXgAIA0&t=613s) Attach deterministic tool-triggered post-condition questions into the same decision-model call (*Tool post-condition checks*). Why: Because the harness already knows which tool ran (e.g., send message or write record), appending tool-specific checks ('was the message delivered?', 'does the record exist?') requires zero extra latency or guesswork. #verification #agent-harnesses #agent-loops
- [10:44](https://www.youtube.com/watch?v=DQwcuXgAIA0&t=644s) Roll out replacement judges in shadow mode first and mine disagreements before handing over control (*Shadow mode*). Why: Running Jev silently alongside the live LLM judge generated 37,000 real production comparisons with zero customer risk, surfacing systemic hallucinations that offline intuition missed. #deployment #testing #verification

## Cases

- [2:01](https://www.youtube.com/watch?v=DQwcuXgAIA0&t=121s) **ZoomInfo (Agent Teams in GTM Studio)**: Multi-agent GTM workflows updating Salesforce/HubSpot/Slack suffered from agents fabricating completed actions and an LLM judge that was only 65% accurate, catching a recurring fake-email send only 1 out of 1,081 times. → Replaced the primary judge with a Jev typed decision model evaluating tool receipts against `accept`/`redo`/`stop` plus 7 yes/no questions (escalating 5–30% uncertainty to an LLM), validated across 37,000 shadow decisions—catching 623/728 tool failures (vs 294) and 876/1,081 fake emails at 10x speed and 40x lower cost. #verification #hallucination #model-cost #gtm #enterprise

## Quotes

- [1:01](https://www.youtube.com/watch?v=DQwcuXgAIA0&t=61s) "The agent made it up and the judge approved it."
- [4:05](https://www.youtube.com/watch?v=DQwcuXgAIA0&t=245s) "It turned out the judge was right 65% of the time, so more or less a coin flip."
- [9:42](https://www.youtube.com/watch?v=DQwcuXgAIA0&t=582s) "Jev was 10 times faster and 40 times cheaper. At this scale, it is massive."
