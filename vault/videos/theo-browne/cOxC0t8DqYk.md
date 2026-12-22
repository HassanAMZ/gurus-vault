---
guru: theo-browne
id: cOxC0t8DqYk
title: "Is it ever coming back?"
date: 20260624
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 19:57
url: https://www.youtube.com/watch?v=cOxC0t8DqYk
transcript: youtube-captions
tags: [ai-products, coding-agents, developer-tools, model-choice, usage-limits, security, model-cost, agent-harnesses]
---

# Is it ever coming back?

[Theo Browne](../../cards/theo-browne.md) · video · 20260624 · 19:57 · [watch](https://www.youtube.com/watch?v=cOxC0t8DqYk)

A news-commentary video on the US government's June 12 restriction that cut foreign nationals off from Anthropic's Fable 5 and Mythos 5 models, and why access still hadn't returned 11 days later. Theo explains the alleged causes (an SK Telecom resale issue and a disputed 'jailbreak' that amounts to asking the model to fix a codebase) and why identity-verified access is hard to offer over an API. He also covers a customer lawsuit and a bipartisan congressional pushback, and warns that frontier models can now be pulled suddenly while open-weight models such as GLM 5.2 cannot.

## Lessons

- [2:38](https://www.youtube.com/watch?v=cOxC0t8DqYk&t=158s) Agents struggle to sign up for SaaS products through human flows like forms and captchas; an agent-native signup standard (AuthMD) lets an agent register an account itself or register one for a user to claim later (*AuthMD*). Why: Sponsored segment for WorkOS: he argues that making agents pass captchas was never the right path, and says Cloudflare and Resend are collaborating on the spec. #ai-products #coding-agents #developer-tools
- [3:08](https://www.youtube.com/watch?v=cOxC0t8DqYk&t=188s) A model that is generally available today can vanish overnight with no timeline for its return, so treat frontier-model access as a fragile dependency. Why: He bought two $200 plans to maximize Fable usage and lost access three days after launch. He assumed it would be back within a weekend, but it was still gone 11 days later. #model-choice #usage-limits #ai-products
- [6:11](https://www.youtube.com/watch?v=cOxC0t8DqYk&t=371s) Publishing a security patch effectively hands out the exploit, because even weak models can rebuild the attack from the diff. Why: He says you can give a dumb model a patch diff and ask it to recreate the exploit, and it will. Near-frontier open-weight models make this pipeline realistic. #security #coding-agents #model-choice
- [6:42](https://www.youtube.com/watch?v=cOxC0t8DqYk&t=402s) The right defense is to use strong models to find vulnerabilities in your own software, patch them, and ship the fixes fast, before those capabilities spread. Why: He says this is the purpose of Anthropic's Project Last Wing and is better than restricting the models. #security #coding-agents
- [8:45](https://www.youtube.com/watch?v=cOxC0t8DqYk&t=525s) If you build on a model behind a citizenship or KYC gate, your product would have to verify every end user and pass that data to the lab, which is not a workable privacy chain. Why: He says this is why Anthropic could not simply ship 'verify your identity and use it': the model is also sold over API to products that serve their own users. #ai-products #model-choice #developer-tools
- [14:24](https://www.youtube.com/watch?v=cOxC0t8DqYk&t=864s) Fable 5 scored 60 on Artificial Analysis versus 56 for the next model (Opus), and the true score is probably higher. Why: Some Fable runs failed to respond and fell back to Opus, so the published number is a Fable/Opus blend. #model-choice
- [14:54](https://www.youtube.com/watch?v=cOxC0t8DqYk&t=894s) Open-weight GLM 5.2 is now a credible coding option: roughly at the 5.4 tier and approaching GPT-5.5, though a tier below Fable. Why: He says it is the first open-weight model he used without feeling he was missing out compared with the available hosted options. He also notes it ranks unusually high on the chart. #model-choice #coding-agents #model-cost
- [16:26](https://www.youtube.com/watch?v=cOxC0t8DqYk&t=986s) Keeping capable open-weight models on your own hardware hedges against access being revoked, because downloaded weights cannot be taken back. Why: He contrasts restricted hosted frontier models with slightly weaker models anyone can download and run without restriction. #model-choice #agent-harnesses #ai-products
- [17:56](https://www.youtube.com/watch?v=cOxC0t8DqYk&t=1076s) Expect slower or more cautious frontier releases from all labs while this precedent stands, and plan roadmaps without assuming the next model arrives on time. Why: He cites near silence from OpenAI staff, labs worried about being KYC'd, and leaks that GPT 5.6 may slip to mid-July. #model-choice #ai-products

## Quotes

- [7:12](https://www.youtube.com/watch?v=cOxC0t8DqYk&t=432s) "what the government sees as a jailbreak, Anthropic sees as intended behavior"
- [16:26](https://www.youtube.com/watch?v=cOxC0t8DqYk&t=986s) "When I have the weights, I have the weights. You're not getting them back."
- [17:56](https://www.youtube.com/watch?v=cOxC0t8DqYk&t=1076s) "Every time a new advancement occurs, we have to worry about it being taken away."
