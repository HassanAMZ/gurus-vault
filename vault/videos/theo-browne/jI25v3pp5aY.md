---
guru: theo-browne
id: jI25v3pp5aY
title: "So about Antigravity..."
date: 20261201
kind: video
format: other
value: medium
channel: @theo
duration: 16:33
url: https://www.youtube.com/watch?v=jI25v3pp5aY
transcript: youtube-captions
tags: [account-security, developer-tools, usage-limits, model-cost, coding-agents, agent-harnesses, model-choice, ai-products]
---

# So about Antigravity...

[Theo Browne](../../cards/theo-browne.md) · video · 20261201 · 16:33 · [watch](https://www.youtube.com/watch?v=jI25v3pp5aY)

A news-and-drama recap of whether using Google's Antigravity subscription inside third-party tools like T3 Code can get your whole Google account banned. Theo explains the difference between officially driving the Antigravity binary and auth hacks, and walks through how the viral ban turned out to be an unrelated security lock. He ends with Google's updated terms, which allow calling the Antigravity harness from other harnesses and limit any penalty to Antigravity access only.

## Lessons

- [0:30](https://www.youtube.com/watch?v=jI25v3pp5aY&t=30s) Treat the Google account you use for single sign-on as critical infrastructure, and don't run risky subscription experiments on it. Why: A Claude or OpenAI ban just means making a new account, but a Google ban can cut off ChatGPT, Cursor, Claude logins and even a YouTube channel. #account-security #developer-tools #usage-limits
- [5:04](https://www.youtube.com/watch?v=jI25v3pp5aY&t=304s) The $200 Google AI plan gives far more than $200 of model usage, but only inside Antigravity, the same deal as Claude Code subscriptions. Why: The labs subsidize their own surfaces, which is why people try to route those subscriptions into other tools. #model-cost #usage-limits #coding-agents
- [5:04](https://www.youtube.com/watch?v=jI25v3pp5aY&t=304s) As of this video, Codex was the only subscription officially allowed in third-party harnesses; others required the lab's own harness. Why: Google and Anthropic tie subsidized usage to their own harnesses, and OpenAI does not. #agent-harnesses #usage-limits #model-choice
- [6:06](https://www.youtube.com/watch?v=jI25v3pp5aY&t=366s) To use a subsidized subscription in another UI, drive the lab's official harness binary (for example via ACP). Don't shim auth to endpoints you're not meant to call. Why: Pi Antigravity spoofed auth to a direct endpoint and got cracked down on. T3 Code calls Google's official Antigravity binary as intended and was explicitly endorsed by a DeepMind engineer. #agent-harnesses #coding-agents #developer-tools
- [11:13](https://www.youtube.com/watch?v=jI25v3pp5aY&t=673s) Even small extras, like reading usage limits through an API the official CLI/ACP doesn't expose, can break the rules. Stay strictly within what the harness exposes. Why: Google asked T3 Code to stop calling a usage endpoint with Antigravity auth, so the usage tab had to be pulled until an official route exists. #usage-limits #agent-harnesses #developer-tools
- [9:10](https://www.youtube.com/watch?v=jI25v3pp5aY&t=550s) Reviving a long-dormant Google account and immediately starting a trial can trip automated fraud locks that look like tool-related bans. Why: The viral ban came from an old alt account being reactivated and starting a trial. Google confirmed this was a security signal, not Antigravity use, and is expanding SMS verification for self-service unlocks. #account-security #ai-products
- [7:07](https://www.youtube.com/watch?v=jI25v3pp5aY&t=427s) When judging policy rumors, weight public commitments from people with reputation at stake over viral, unsourced terms-of-service claims. Why: Logan's 'you have my word' and a DeepMind engineer's endorsement proved right, while the viral tweet saying delegation would get you banned was FUD. #ai-products #developer-tools
- [12:14](https://www.youtube.com/watch?v=jI25v3pp5aY&t=734s) Google's updated Antigravity terms allow calling the Antigravity harness from other harnesses. Violations only affect Antigravity access, with an appeal path, and not your wider Google account. Why: Google clarified its terms within about two days of the backlash, and the CEO followed up publicly. #agent-harnesses #usage-limits #account-security
- [14:16](https://www.youtube.com/watch?v=jI25v3pp5aY&t=856s) It is now sanctioned to mix and match subsidized agents (Claude, Codex, Antigravity, Cursor, Grok Build) by having one agent delegate to another through a shared UI. Why: All the labs now allow this kind of orchestration with subscription subsidies still applied. #coding-agents #agent-harnesses #model-choice #model-cost
- [0:00](https://www.youtube.com/watch?v=jI25v3pp5aY) Revisit a lab's models when a new release lands: Gemini 4 Neon is smaller and cheaper yet much more pleasant to use than its predecessor. Why: Google models weren't worth the hassle before, but Neon changed the calculation and raised interest in Google's subscriptions. #model-choice #model-cost

## Quotes

- [0:30](https://www.youtube.com/watch?v=jI25v3pp5aY&t=30s) "getting your Claude account banned isn't a big deal because you can just make a new one"
- [5:34](https://www.youtube.com/watch?v=jI25v3pp5aY&t=334s) "T3 Code is not a harness. So know that."
- [9:40](https://www.youtube.com/watch?v=jI25v3pp5aY&t=580s) "Sundar has now talked more about account bans and the sanctity of your account on the platform then Dario"
