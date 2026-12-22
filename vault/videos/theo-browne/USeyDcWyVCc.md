---
guru: theo-browne
id: USeyDcWyVCc
title: "Even The NSA Got Involved"
date: 20261022
kind: video
format: teaching
value: medium
channel: @t3dotgg
duration: 29:22
url: https://www.youtube.com/watch?v=USeyDcWyVCc
transcript: youtube-captions
tags: [security, dependencies, developer-tools, patching, coding-agents, open-weight-models, incident-response, disclosure, model-choice, web-stacks, wordpress, api-keys, agent-harnesses, model-cost, hosting, infrastructure, distillation, ai-products, usage-limits]
---

# Even The NSA Got Involved

[Theo Browne](../../cards/theo-browne.md) · video · 20261022 · 29:22 · [watch](https://www.youtube.com/watch?v=USeyDcWyVCc)

Theo separates the same-day wave of published CVEs (PHP, Node, GitLab, Oracle) from actual breaches (Open Code, Railway). He explains a 'vulnerable window' model for why AI agents make patched-but-not-updated software far more dangerous. He argues the breaches were about stealing Anthropic and OpenAI API keys, which are in demand for model distillation by labs those companies won't sell to, so any platform holding API keys is now a target.

## Lessons

- [0:30](https://www.youtube.com/watch?v=USeyDcWyVCc&t=30s) Treat disclosed vulnerabilities in dependencies (CVEs) and real breaches of services that hold your data as two separate problems. Actual attacks on providers are the bigger worry. Why: CVEs are bugs that could be exploited. Breaches like Open Code and Railway already leaked customer secrets. #security #dependencies #developer-tools
- [6:36](https://www.youtube.com/watch?v=USeyDcWyVCc&t=396s) Most real exploits target vulnerabilities that already have a fix you haven't applied yet. Keep your OS, browser, apps and dependencies on the latest versions (*vulnerable window*). Why: Once a fix is merged publicly, attackers can study the diff and hit everyone still on old versions. #security #dependencies #patching
- [7:36](https://www.youtube.com/watch?v=USeyDcWyVCc&t=456s) Size your exposure with four factors: how obvious the patched problem is, how long the patch takes to reach users, how hard it is to exploit, and how much access the exploit gives (*vulnerable window*). Why: A bug on your own server needs one redeploy. A bug in a library or installed software needs every user to update, so the window stays open much longer. #security #patching #dependencies
- [8:07](https://www.youtube.com/watch?v=USeyDcWyVCc&t=487s) Assume agents erase the obscurity and difficulty parts of the window. The only factors left that you control are how fast the patch ships and how much access an exploit would give (*vulnerable window*). Why: Agents can scan every commit for silent security fixes and write working exploits. If a frontier model refuses, an open-weight model will do it. #coding-agents #security #open-weight-models
- [9:38](https://www.youtube.com/watch?v=USeyDcWyVCc&t=578s) For a critical runtime CVE, he relays the FBI's PHP checklist: update immediately or take the system offline, inventory everywhere it runs (including vendor products that bundle it), and monitor for processes spawning shells or downloading files. Why: The PHP CVEs scored 9.2 out of 10 and allow remote code execution up to root access ('PHP to shell'). #security #patching #incident-response
- [10:41](https://www.youtube.com/watch?v=USeyDcWyVCc&t=641s) Coordinated disclosure only works if everyone in the chain holds the embargo. One early release opens the window for all users. Why: Chainguard shipped patched PHP images hours early, letting attackers study the fix while other distributors were still preparing updates. #security #disclosure #dependencies
- [11:42](https://www.youtube.com/watch?v=USeyDcWyVCc&t=702s) Even older, weaker models find serious exploits, and several groups often find the same bug independently. Don't count on private disclosure keeping you safe. Why: The PHP bugs were found with GPT 5.6 Soul, which several open-weight models now nearly match, and Wiz found them independently. #model-choice #security #open-weight-models
- [13:13](https://www.youtube.com/watch?v=USeyDcWyVCc&t=793s) Ignore headline stats like 'PHP runs 70% of websites' when judging real-world impact. Weight by traffic instead, and focus on unmaintained sites as the actual casualties. Why: Most counted sites are dead. Nearly every high-traffic service he uses isn't PHP. The damage lands on abandoned WordPress installs nobody patches. #security #web-stacks #wordpress
- [15:47](https://www.youtube.com/watch?v=USeyDcWyVCc&t=947s) Bring-your-own API keys stored in a third-party tool's dashboard or server side can leak in a breach of that tool and get drained within minutes. Why: After the Open Code breach, users reported $400 to $3,000 of abuse within minutes, and some OpenAI accounts were suspended. #api-keys #agent-harnesses #model-cost
- [18:21](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1101s) Separate a provider's security incident from its operational failures. Repeated platform instability is a reason to move critical workloads, independent of the hack. Why: Railway deploys were down for 16 hours, so he couldn't redeploy with rotated secrets, and he says this wasn't the first time. He also cut fly.io as a sponsor over instability. #hosting #developer-tools #infrastructure
- [20:55](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1255s) Stolen Anthropic and OpenAI keys are valuable mainly for distillation: generating Claude-style agent traces to train competing models. Why: Agentic, terminal-based problem-solving data barely exists online and has to be manufactured. Labs Anthropic bans can't buy those tokens legitimately. #distillation #model-cost #ai-products
- [24:29](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1469s) Anthropic's anti-distillation controls push demand toward stolen keys. Those controls are request-pattern detection, ID verification, usage caps tied to account age and spend level, and IP or region bans. Why: Banned labs can't open or scale accounts. Someone else's already-trusted key skips cards, identity checks and caps entirely. #usage-limits #api-keys #model-choice
- [25:30](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1530s) Find and kill forgotten or unmonitored model API keys, and actually watch spend on accounts you rarely check. Why: Keys nobody watches are the prime target: attackers burn them on someone else's billing before the ban lands. Even he admits he doesn't monitor his OpenAI spend well. #api-keys #model-cost #usage-limits
- [27:01](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1621s) Any platform that stores customer API keys or env vars is now a high-value target, even if its other data is boring. Why: Before AI, dumping a database rarely paid off before lockout. Keys worth $100 to a few thousand dollars each can be resold quickly on black markets. #api-keys #security #ai-products
- [28:01](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1681s) Expect frontier models to refuse some defensive security work, so plan for tooling that doesn't depend on them. Why: OpenAI and Anthropic models refuse because they assume you might be the attacker. #model-choice #coding-agents #security
- [29:01](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1741s) Scope each API key separately, store it carefully, and make it easy to revoke quickly. Keep everything updated and watch for incident news. Why: He expects this wave of key theft and exploitation to get much worse before it improves. #api-keys #security #patching

## Cases

- [14:15](https://www.youtube.com/watch?v=USeyDcWyVCc&t=855s) **small fishing charter website (built by him as a teen)**: A WordPress site he built and then stopped maintaining got thoroughly compromised. → He uses it as his own example: the real casualties are unmaintained sites whose owners never patch, not the 70% stat. #wordpress #security #patching

## Quotes

- [13:44](https://www.youtube.com/watch?v=USeyDcWyVCc&t=824s) "I don't care if your old unmaintained WordPress blog from 2014 is pwned."
- [27:01](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1621s) "every platform that hosts API keys is a target now"
- [29:01](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1741s) "make sure your API keys are very well protected, very well separated, and easy to revoke"
