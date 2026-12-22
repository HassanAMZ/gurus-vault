---
guru: theo-browne
id: 2cVnzx6ztJo
title: "Google Fixed Your Antigravity Sub (Kinda)"
date: 20261210
kind: video
format: teaching
value: high
channel: @theo
duration: 19:20
url: https://www.youtube.com/watch?v=2cVnzx6ztJo
transcript: youtube-captions
tags: [usage-limits, agent-harnesses, subscriptions, model-cost, policy, coding-agents, acp, developer-tools, evals, ci, compliance, ai-products]
---

# Google Fixed Your Antigravity Sub (Kinda)

[Theo Browne](../../cards/theo-browne.md) · video · 20261210 · 19:20 · [watch](https://www.youtube.com/watch?v=2cVnzx6ztJo)

Google now lets Google AI Ultra subscribers use their plan in third-party harnesses such as Pi, Hermes, OpenCode and OpenClaw, but only as a 30-day pilot with a small monthly bucket that Theo's team measured at exactly $200. He breaks subscription policy into who may use it, where, and how much, explains why labs push their own harnesses, and spells out the one-subscription-one-person rule. He argues Google combined the worst parts of the Anthropic and OpenAI policies and asks them to fix it.

## Lessons

- [1:00](https://www.youtube.com/watch?v=2cVnzx6ztJo&t=60s) Google AI Ultra subs now work in listed third-party harnesses (Amp, Hermes, Oh My Pi, OpenClaw, OpenCode, Pi) only as a 30-day pilot with a small separate monthly quota. Why: Google framed it as a pilot to learn how people use Gemini Neon; Antigravity and its ACP or headless CLI keep the full limits. #usage-limits #agent-harnesses #subscriptions
- [4:03](https://www.youtube.com/watch?v=2cVnzx6ztJo&t=243s) Judge any AI plan on three axes: who may use it, where you may use it, and how much usage you get for the money (*Who / where / how much*). Why: Policies differ by lab on each axis, and mixing them up causes most of the confusion. #subscriptions #model-cost #policy
- [4:33](https://www.youtube.com/watch?v=2cVnzx6ztJo&t=273s) Use $200 subscriptions for heavy dev work instead of API keys: he cites about $12,000 of Opus usage on Claude's top plan, about $10,400 on Gemini Ultra, and about $4,500 on OpenAI's. Why: The figures come from a third-party analysis he quotes and assume you hit limits all month; he sees API prices as inflated by 95%+ margins rather than subs as subsidized. #model-cost #subscriptions #usage-limits
- [6:03](https://www.youtube.com/watch?v=2cVnzx6ztJo&t=363s) Spread heavy agent usage across several subscriptions rather than paying API prices. Why: His day-to-day work would cost upwards of $40,000 a month at API prices; he covers it with seven Claude subs plus a few Codex and Gemini subs. #model-cost #subscriptions
- [7:33](https://www.youtube.com/watch?v=2cVnzx6ztJo&t=453s) Expect lab models to work best in the lab's own harness, because labs now train models on their harnesses. Why: Third-party harnesses like Pi and OpenCode used fewer tokens in 2025, but labs caught up by training models for their own tools and want new features such as swarms to show up there. #agent-harnesses #coding-agents
- [9:04](https://www.youtube.com/watch?v=2cVnzx6ztJo&t=544s) Labs restrict subscription use in other tools partly because of support costs from tools that burn usage unexpectedly. Why: Anthropic's bans followed support tickets from users whose limits were drained by needless crons or extra sub-agents. #agent-harnesses #usage-limits
- [10:06](https://www.youtube.com/watch?v=2cVnzx6ztJo&t=606s) Build on a lab's official integration point (Antigravity's ACP, Anthropic's agent SDK, Codex's app server) so subscriptions keep their full limits. Why: T3 Code drives Antigravity through ACP, a supported path with all limits, which is why it is not on Google's third-party list. #agent-harnesses #acp #developer-tools
- [11:08](https://www.youtube.com/watch?v=2cVnzx6ztJo&t=668s) Use the recurring $200 API credit that comes with top Claude plans (and, he believes, OpenAI's) for evals and CI jobs. Why: He runs T3 Code evals on it and a capped key in GitHub CI writes release summaries; API keys can also serve other users, unlike subs. #model-cost #evals #ci
- [12:09](https://www.youtube.com/watch?v=2cVnzx6ztJo&t=729s) Keep each subscription to one person: they may work for their company and relay others' requests, but must be the one who sends the prompt (*One subscription, one user*). Why: All labs bar letting others SSH in to use your sub or pooling subs across employees; agents may prompt each other if it starts from that person's prompt. #subscriptions #policy #compliance
- [14:12](https://www.youtube.com/watch?v=2cVnzx6ztJo&t=852s) Serve other users through API keys, never through a signed-in subscription. Why: API keys may be used anywhere, including a public chat service; a sub used to answer other people's prompts is not allowed. #policy #ai-products
- [15:13](https://www.youtube.com/watch?v=2cVnzx6ztJo&t=913s) Expect Google's third-party bucket to run out fast: it measured at exactly $200 of usage. Why: It is a $200 credit limited to partner harnesses, without the freedom of an API key; he predicts partners will face limit complaints. #usage-limits #subscriptions
- [17:49](https://www.youtube.com/watch?v=2cVnzx6ztJo&t=1069s) Treat pilot terms as changeable: Google says apps, models, quotas and duration may change. Why: The pilot is fixed at 30 days and Google says it will learn from usage. #policy #usage-limits

## Quotes

- [12:09](https://www.youtube.com/watch?v=2cVnzx6ztJo&t=729s) "they all limit your subscription to one user."
- [16:16](https://www.youtube.com/watch?v=2cVnzx6ztJo&t=976s) "API prices, I'll be fully frank here, are too high for most real world code work right now."
