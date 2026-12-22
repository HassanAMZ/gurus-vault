---
guru: theo-browne
id: W-kM56mf-Nw
title: "BREAKING: Fable and Mythos have been taken down for security concerns."
date: 20260613
kind: video
format: other
value: low
channel: @t3dotgg
duration: 14:20
url: https://www.youtube.com/watch?v=W-kM56mf-Nw
transcript: youtube-captions
tags: [model-cost, model-choice, usage-limits, ai-products, developer-tools, coding-agents, agent-harnesses]
---

# BREAKING: Fable and Mythos have been taken down for security concerns.

[Theo Browne](../../cards/theo-browne.md) · video · 20260613 · 14:20 · [watch](https://www.youtube.com/watch?v=W-kM56mf-Nw)

A breaking-news reaction to a US export-control directive that forced Anthropic to switch off its newest models, Fable 5 and Mythos 5, for all customers. Theo reads Anthropic's statement, explains its defense-in-depth safeguard approach, and argues the takedown is an overreaction because other public models can find the same vulnerabilities. The practical takeaway is that access to a frontier model can disappear overnight for regulatory reasons, so teams should not depend on a single model or prepay heavily for it.

## Lessons

- [1:32](https://www.youtube.com/watch?v=W-kM56mf-Nw&t=92s) Don't prepay heavily for seats on one brand-new frontier model; access can be revoked overnight and the money may not come back. Why: He bought many Claude subscriptions for non-US employees to use Fable, and three days later all access was cut by government directive. #model-cost #model-choice #usage-limits
- [1:02](https://www.youtube.com/watch?v=W-kM56mf-Nw&t=62s) Expect a provider to cut off everyone when it cannot verify who is legally allowed to use a model. Why: The directive only targeted foreign nationals, but Anthropic had no citizenship verification, so it disabled Fable for all customers, including US citizens like him. #model-choice #ai-products #usage-limits
- [6:05](https://www.youtube.com/watch?v=W-kM56mf-Nw&t=365s) Frontier model safety here comes from filters on prompts and outputs plus monitoring, not from the model itself being trained to refuse (*defense in depth*). Why: His explanation: the model was trained to be very capable, so Anthropic screens unsafe prompts, blocks unsafe responses, and patches the filters as jailbreaks are detected. #ai-products #model-choice
- [6:36](https://www.youtube.com/watch?v=W-kM56mf-Nw&t=396s) Mandatory prompt-retention rules are a real adoption cost; weigh a provider's data-retention terms before routing customer data through it. Why: He notes the new 30-day required prompt retention for Fable made Anthropic lose a bunch of customers. #ai-products #model-choice #developer-tools
- [8:36](https://www.youtube.com/watch?v=W-kM56mf-Nw&t=516s) A harmless-sounding coding task such as 'fix the flaws in this codebase' can surface security findings that a direct request would refuse. Why: He highlights that the reported jailbreak asked the model to fix software flaws rather than find hacks; the vulnerabilities could then be reverse engineered from the fixes. #coding-agents #ai-products
- [8:06](https://www.youtube.com/watch?v=W-kM56mf-Nw&t=486s) Regulatory risk can spread across providers, so keep a fallback model from a different vendor ready. Why: Anthropic's statement says GPT 5.5 has the same capability, and he worries this could get 5.5 restricted too. #model-choice #agent-harnesses
- [12:40](https://www.youtube.com/watch?v=W-kM56mf-Nw&t=760s) Check which model your tool is actually calling during an outage or deprecation; the tool may not tell you it rerouted. Why: His client still appeared to be using Fable and gave no notice of any reroute, so he had to test model selection by hand. #developer-tools #agent-harnesses #model-choice
- [13:10](https://www.youtube.com/watch?v=W-kM56mf-Nw&t=790s) When a model's availability is in doubt, community status pages that probe the API every few minutes are a quick way to track it. Why: He points to a site already testing roughly every 5 minutes whether Fable still responds on the API. #developer-tools #model-choice

## Quotes

- [0:00](https://www.youtube.com/watch?v=W-kM56mf-Nw) "Some things are just too good to be true, and apparently Fable was one of those things"
- [7:06](https://www.youtube.com/watch?v=W-kM56mf-Nw&t=426s) "I am on Anthropic's side on this one."
- [8:06](https://www.youtube.com/watch?v=W-kM56mf-Nw&t=486s) "The snitching is unreal."
