---
guru: theo-browne
id: 131yAOjxHHQ
title: "I’m done."
date: 20260514
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 45:51
url: https://www.youtube.com/watch?v=131yAOjxHHQ
transcript: youtube-captions
tags: [usage-limits, model-cost, coding-agents, agent-harnesses, ai-products, model-choice, developer-tools, typescript]
---

# I’m done.

[Theo Browne](../../cards/theo-browne.md) · video · 20260514 · 45:51 · [watch](https://www.youtube.com/watch?v=131yAOjxHHQ)

Theo breaks down Anthropic's June 15 change: Claude subscriptions get a separate monthly credit ($20/$100/$200) for Agent SDK and claude -p usage, while subscription limits stay reserved for Anthropic's own interactive UIs. He explains why Anthropic subsidizes subscriptions, how harnesses and caching change token costs, and why third-party Claude Code wrappers like T3 Code effectively lose 25-40x of their usage. He concludes that builders should avoid depending on one vendor's terms and should support multiple providers, especially Codex.

## Lessons

- [4:35](https://www.youtube.com/watch?v=131yAOjxHHQ&t=275s) From June 15, Agent SDK and claude -p usage draws from a separate monthly credit equal to the plan price ($20, $100 or $200). It must be claimed manually, does not roll over, and overage is billed at API rates or paused. Why: He reads Anthropic's announcement. Subscription limits are now reserved for interactive use only. #usage-limits #model-cost #coding-agents
- [7:37](https://www.youtube.com/watch?v=131yAOjxHHQ&t=457s) Think of Claude usage as a spectrum: chat site, Claude Code, claude -p, Agent SDK, third-party harnesses, raw API. The further right you go, the less a subscription covers you (*control spectrum (chat → Claude Code → harnesses → API)*). Why: Anthropic's control over caching and behavior drops at each step, so it subsidizes less. #agent-harnesses #usage-limits #coding-agents
- [8:38](https://www.youtube.com/watch?v=131yAOjxHHQ&t=518s) A maxed-out $200 Claude plan buys an estimated $5,000 of API-equivalent inference, now about $7,500 after the limit increases. That is roughly a 40x subsidy. Why: Weekly limits were raised 50% after the 5-hour limits were doubled. Anthropic must therefore ration peak-hour usage. #model-cost #usage-limits
- [10:10](https://www.youtube.com/watch?v=131yAOjxHHQ&t=610s) Consumer subscriptions work as marketing. Enterprise API spend, with only 20-30% discounts, pays for them once habituated engineers bring heavy token use to work. Why: He knows engineers spending about $10K a month through the API. He cites reporting that Anthropic's revenue now exceeds OpenAI's on enterprise token burn. #model-cost #ai-products
- [11:41](https://www.youtube.com/watch?v=131yAOjxHHQ&t=701s) Claude Code is a weak harness for Anthropic's own models. Cursor and Open Code get better results with Opus and are less buggy. Why: Theo's own assessment from using them. Open Code is also open source and supports other providers. #agent-harnesses #model-choice #developer-tools
- [12:41](https://www.youtube.com/watch?v=131yAOjxHHQ&t=761s) Pruning old tool-call output from context breaks the prompt cache but still lowers total cost and latency. Why: Dax's tests in Open Code showed that a leaner context and smaller caches outweigh the extra cache misses. #model-cost #agent-harnesses
- [19:24](https://www.youtube.com/watch?v=131yAOjxHHQ&t=1164s) For TypeScript AI work, prefer the Vercel AI SDK, the Pi SDK or TanStack's AI library (for client-side React UI) over the Claude Agent SDK. Why: The Agent SDK is closed source and misses common standards. Its only advantage was subscription billing, which is now gone. #typescript #developer-tools #coding-agents
- [20:57](https://www.youtube.com/watch?v=131yAOjxHHQ&t=1257s) Scheduled agent polling that runs outside the cache window quietly burns money. His barely-used Open Claw costs over $5 a day asking Opus whether anything needs doing. Why: Each cron hit misses the cache and pays full price for a premium model. #model-cost #coding-agents #agent-harnesses
- [25:00](https://www.youtube.com/watch?v=131yAOjxHHQ&t=1500s) Separate always-on token-farm agents from human-in-the-loop UI wrappers. Throttle heavy categories instead of blocking or billing everyone. Why: Anthropic's crude detection (keywords in prompts and commit messages) misfired, and its blanket rule now hits legitimate wrappers too. #usage-limits #ai-products
- [29:32](https://www.youtube.com/watch?v=131yAOjxHHQ&t=1772s) Bundling a small, flexible API credit with a subscription is a strong product idea. Users can experiment with building on your platform and then get upsold to paid API usage. Why: No other provider does this. It would make more people build apps on Claude, which is the outcome Anthropic wants. #ai-products #model-cost
- [32:05](https://www.youtube.com/watch?v=131yAOjxHHQ&t=1925s) claude -p is not just the API with extra steps. It runs the full Claude Code harness (system prompt, skills, permissions) non-interactively. Why: The API is a bare endpoint where you define everything yourself. claude -p reuses Anthropic's whole harness and caching. #coding-agents #agent-harnesses
- [33:07](https://www.youtube.com/watch?v=131yAOjxHHQ&t=1987s) Don't build on workarounds like fake claude -p wrappers that drive the interactive CLI through tmux. Expect them to be patched. Why: He expects the month of lead time to be used to obfuscate endpoints and force updates, setting up a cat-and-mouse game. #developer-tools #usage-limits
- [35:41](https://www.youtube.com/watch?v=131yAOjxHHQ&t=2141s) T3 Code's planned response is a toggle: a good custom UI with reduced limits, or Anthropic's terminal embedded for full subscription limits. Why: Only Anthropic-made UIs keep the full subscription. Zed is doing the same in its editor. #developer-tools #agent-harnesses #usage-limits
- [40:16](https://www.youtube.com/watch?v=131yAOjxHHQ&t=2416s) Automated uses such as Claude Code in GitHub or GitLab CI, programmatic codebase sweeps, and having Codex call claude -p for code review now draw from the limited credit. Why: Any programmatic call counts. Anthropic did not separate automated runs from human-in-the-loop tools. #coding-agents #usage-limits #model-cost
- [42:18](https://www.youtube.com/watch?v=131yAOjxHHQ&t=2538s) Expect coding-agent interfaces to become less hands-on, such as bots you text or Slack bots that suggest work from discussions. Don't rely on a terminal session. Why: He agrees that interactive CLI use isn't how people will work with AI in the future, which makes the programmatic penalty backwards. #coding-agents #ai-products
- [43:20](https://www.youtube.com/watch?v=131yAOjxHHQ&t=2600s) Treat a vendor's informal assurances about terms as temporary. Build multi-provider support (Claude, Codex, Cursor, Open Code, ACP) so a policy change can't strand your users. Why: T3 Code followed the path Anthropic said was supported and still had its users' limits cut by up to 40x. #developer-tools #model-choice #ai-products
- [43:50](https://www.youtube.com/watch?v=131yAOjxHHQ&t=2630s) Try Codex with GPT 5.5 on low reasoning in fast mode as a primary coding model. Why: Most T3 Code users and most of his own usage are already on Codex, which he calls reliable and supportive of third-party tools. #model-choice #coding-agents

## Quotes

- [11:41](https://www.youtube.com/watch?v=131yAOjxHHQ&t=701s) "Claude Code's the worst harness you can use Anthropic models in."
- [25:00](https://www.youtube.com/watch?v=131yAOjxHHQ&t=1500s) "These things are token farms that just burn tokens constantly."
- [35:09](https://www.youtube.com/watch?v=131yAOjxHHQ&t=2109s) "If Anthropic won't let us make a better UI for Claude models, we will use their shitty UI instead."
