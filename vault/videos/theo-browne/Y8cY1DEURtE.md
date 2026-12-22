---
guru: theo-browne
id: Y8cY1DEURtE
title: "Codeberg, are you serious?!?"
date: 20260728
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 38:47
url: https://www.youtube.com/watch?v=Y8cY1DEURtE
transcript: youtube-captions
tags: [code-security, coding-agents, open-source, model-choice, open-weight-models, ai-code-quality, agent-harnesses, platform-policy, usage-limits, developer-tools, ai-products, trust, licensing, energy, argumentation]
---

# Codeberg, are you serious?!?

[Theo Browne](../../cards/theo-browne.md) · video · 20260728 · 38:47 · [watch](https://www.youtube.com/watch?v=Y8cY1DEURtE)

Theo reacts to Codeberg's member vote to ban mostly AI-generated (vibe-coded) projects from its terms of use. He argues the ban rests on wrong claims about AI code quality, security and environmental cost. He says the only legitimate issue, oversized projects with no users eating CI and storage, should be handled with resource-based limits instead of a ban on the tool.

## Lessons

- [7:09](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=429s) Banning AI-assisted patching on a platform makes its software less secure, because attackers can still use AI to find exploits in that code elsewhere. Why: Defenders lose AI tooling while attackers keep it, so the gap favors exploits. #code-security #coding-agents #open-source
- [7:39](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=459s) For AI security auditing of your own code, consider open-weight models, since the top frontier models put hard limits on security-related use. Why: He says the best models (Fable, GPT-5-6) restrict how much you can use them for security work. #model-choice #code-security #open-weight-models
- [16:15](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=975s) Treat modern frontier-model output as a raised quality floor: a vibe-coded package from current tools is likely more secure than a below-average developer's package. Why: Labs spend billions refining models, and every user inherits that floor. In his live poll, 90% of chat agreed. #ai-code-quality #model-choice #coding-agents
- [16:45](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=1005s) You can train a weak junior developer, but you cannot improve a weak model, so pick a strong model rather than expecting it to improve on the job. Why: Models don't learn from your feedback the way a hire does. Only the lab can raise their quality. #model-choice #coding-agents
- [16:45](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=1005s) Code from Opus 4.5-class models or newer now beats the average human's code, a view that has flipped within about a year. Why: This is from his own reading of a lot of AI and human code. He and his chat say they would have answered differently a year earlier. #ai-code-quality #model-choice
- [17:15](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=1035s) Mainstream coding agents like Codex and Claude Code have built-in safeguards against writing malicious software, which human authors don't. Why: Only the law stops a human from writing harmful code, so he thinks humans are more likely to upload it. #coding-agents #code-security #agent-harnesses
- [20:51](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=1251s) Base platform abuse policy on measured cost, such as the share of CI going to no-user projects. Then gate free CI or limit unverified users rather than banning a tool. Why: Codeberg's real problem is single-dev ghost projects using more CI and storage than large community projects. A cost-based rule addresses that directly. #platform-policy #usage-limits #developer-tools
- [29:31](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=1771s) AI assistance can multiply open-source output: he built a self-hostable Frame.io alternative and T3 Code with AI help. Why: T3 Code supports Open Code, a fully open harness, so you can run an end-to-end open AI stack with open-weight models. #agent-harnesses #open-source #ai-products
- [30:01](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=1801s) Treat trust as one of your most valuable assets right now, because AI-generated content is eroding it broadly. Why: He agrees with Codeberg on this point and calls it one of the few real problems raised. #trust #ai-products #open-source
- [30:31](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=1831s) Low-effort AI pull requests are a real maintainer burden that the AI labs should have built tooling to absorb. Why: Well-meaning AI contributions take substantial review time. He says Anthropic and OpenAI did too little about it early. #coding-agents #open-source #developer-tools
- [31:32](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=1892s) Use LLMs to lighten maintainer workload so projects aren't handed off to strangers, which is a known supply-chain attack path. Why: He cites recent cases where burnt-out maintainers handed off projects and the new owner exploited them. #code-security #open-source #coding-agents
- [32:02](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=1922s) Claims of AI 'license laundering' need evidence: show the model reproducing licensed code without internet access. Why: If that proof exists, it would make a compelling lawsuit. Without it, the claim isn't an argument. #licensing #open-source #ai-products
- [25:25](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=1525s) Criticize technologies with real numbers. Weak or false complaints, like the AI water-use claim, discredit the valid critiques. Why: His figures: data centers use about 1/1000 of the water US corn farming uses and under 1% of residential electricity. The real issue is too little new generation capacity. #ai-products #energy #argumentation
- [37:09](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=2229s) Make AI tools help maintainers rather than banning them; quoting Linus, ignoring AI doesn't make it go away. Why: Linus says usefulness is no longer in question. The open question is how to reduce the pain AI causes maintainers. #coding-agents #open-source #developer-tools

## Cases

- [20:51](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=1251s) **Nonprofit, volunteer-run open-source git hosting platform**: Ran a member vote (358 to 144) to ban mostly AI-generated projects, citing cost, security, environment and collaboration concerns. → Drop the political framing and measure the actual CI and storage burden of no-user vibe-coded projects. Restrict free CI or limit unverified users based on resource use instead of banning AI-written code, and hold policy discussions in the open. #platform-policy #usage-limits #open-source

## Quotes

- [11:40](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=700s) "a person who is not trying to communicate. They are trying to punch."
- [22:23](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=1343s) "I want free and open-source software to win. You guys want free and open-source software to feel good."
- [30:01](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=1801s) "trust is a really, really valuable thing to build."
