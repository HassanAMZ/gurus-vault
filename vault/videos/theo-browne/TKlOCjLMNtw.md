---
guru: theo-browne
id: TKlOCjLMNtw
title: "Fable Broke My App and Couldn't Fix It"
date: 20260804
kind: video
format: story
value: high
channel: @t3dotgg
duration: 27:32
url: https://www.youtube.com/watch?v=TKlOCjLMNtw
transcript: youtube-captions
tags: [agent-harnesses, coding-agents, developer-tools, web-performance, debugging, typescript, ai-products]
---

# Fable Broke My App and Couldn't Fix It

[Theo Browne](../../cards/theo-browne.md) · video · 20260804 · 27:32 · [watch](https://www.youtube.com/watch?v=TKlOCjLMNtw)

Theo walks through a day and a half spent debugging high GPU use in his T3 Code web app. Codex and Fable could not diagnose the problem, and some of their earlier code had helped cause it. The fix came from changing how he used the agents: instead of asking them to find the bug, he had them build quick console toggles so he could test his own hypotheses. That traced the cost to infinite CSS animations combined with a full-page noise layer and backdrop blur.

## Lessons

- [6:11](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=371s) When a multi-agent dashboard is slow, check the harnesses first: Claude Code and Codex use a lot of memory, so run them on other machines and keep the UI client light. Why: He says T3 Code's performance problems have almost always come from the harnesses it runs, not from the app or its websocket backend. #agent-harnesses #coding-agents #developer-tools
- [6:41](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=401s) Don't trust DevTools profiles for GPU or compositor problems. Use the browser task manager and watch the GPU process instead. Why: DevTools focuses on JavaScript, load times and resources. Once work moves to the CSS or compositor layer, it showed nothing wrong even though the GPU was pegged. #web-performance #developer-tools #debugging
- [7:13](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=433s) Isolate the suspect app in a separate browser with only that one tab, then compare it against a trivial page. Why: The task manager reports the whole browser, not one tab. In a clean Chrome, google.com showed about 3% GPU versus 18%+ for T3 Code, which proved the app was the cause. #web-performance #debugging
- [8:44](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=524s) Measure after every agent 'fix' instead of accepting its confident report. A vague perf prompt produced a 10,000+ line rewrite that changed nothing. Why: Codex rewrote the network and React update layers and said the problem was solved, but GPU load on his machine did not improve at all. #coding-agents #debugging #web-performance
- [9:45](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=585s) Use your own experience to narrow the search, then have the agent list every element in the codebase that triggers rendering or GPU work. Why: He suspected anything running at high frame rate because he was on a 120 FPS 5K display, and the agent is fast at finding code once pointed at a category. #coding-agents #web-performance
- [11:48](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=708s) When the model can't find the bug, have it build test tooling instead. His was a window.__t3gpu console helper that injects CSS to switch off animations, filters, shadows, blur, media layers and noise in production. Why: Both Codex and Fable fixated on an irrelevant Ultra Think gradient. A toggle tool let him test many theories quickly against the real build. #coding-agents #debugging #developer-tools
- [12:50](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=770s) Bisect with the tool: apply every toggle, confirm the drop, reset to confirm the regression, then re-enable one category at a time. Why: applyAll cut GPU from roughly 10-20% to about 3%, reset spiked it back, and toggling one at a time pointed at animations; noise and blur alone did not fix it. #debugging #web-performance
- [14:21](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=861s) If an agent keeps failing through one integration, redirect it to a different capability. Why: Codex spent 30 minutes failing to pull debug info through the Chrome extension. Telling it to use computer use and look at the tabs directly helped. #coding-agents #agent-harnesses
- [14:52](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=892s) Close DevTools before taking performance readings. Why: Having DevTools open puts the page into a debug mode that adds overhead and makes it slower, so readings are less accurate than the task manager with DevTools closed. #web-performance #debugging
- [15:22](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=922s) Split broad toggles into finer ones, for example CSS animations versus transitions, to narrow down the culprit. Why: His animations rule disabled both animations and transitions, so the results were ambiguous until the two were separated. #debugging #web-performance
- [16:23](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=983s) Avoid infinite CSS animations, even cheap opacity pulses (e.g. Tailwind animate-pulse), on persistent UI like sidebar status icons. Why: Fable's diagnosis, which Theo accepted: each infinite animation promotes its element to its own GPU layer and keeps the compositor committing frames at the display refresh rate (120 FPS here), so the page never goes idle. Several rows multiply the cost. #web-performance #typescript
- [16:53](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=1013s) Reject agent perf suggestions that degrade the design, such as a 2.5-second finite pulse, and judge the trade-off yourself. Why: He calls Codex's advice the worst guidance he's heard and says suggestions like this are why people think Codex is bad at design. #coding-agents #ai-products
- [17:23](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=1043s) Check that an agent's fix covers every instance of the cause, not just the one example you mentioned. Why: Codex's PR removed the pulse from the terminal icon only, while the working, completed and in-progress thread indicators were also adding meaningful load. #coding-agents #debugging
- [17:54](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=1074s) Run competing agents on separate machines when you try a second model, so they don't see or tangle with each other's changes. Why: He ran Codex on one MacBook and Fable on a Linux Framework Desktop at the same time, switching between them over T3 Code remotely. #coding-agents #developer-tools
- [20:57](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=1257s) Watch for stacked visual effects. A full-page low-opacity noise overlay plus backdrop blur plus constant animation became expensive together, so he removed the noise and retuned the colors. Why: Each effect was common and fine alone. The combination is what drove the GPU cost. #web-performance #typescript
- [21:57](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=1317s) After removing filters or overlays, check the colors on an HDR display. Why: The agent's color fixes left mismatched grays between the sidebar, body and composer strip. They were barely visible on SDR but jarring on his HDR displays, and took several rounds to fix. #coding-agents #web-performance
- [24:01](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=1441s) Before concluding a shipped fix failed, re-isolate the environment. Other tabs can mask the result. Why: Back in his daily browser, GPU still read 18-20% until he closed two idle claude.ai windows, each of which he says used about 10% GPU. #web-performance #debugging
- [25:33](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=1533s) Divide the work: agents search the codebase and build custom diagnostic tools faster than you, while the engineer brings the real information and judgment. Why: He says the agents made a day-and-a-half diagnosis much faster than doing it by hand, even though every root-cause suggestion they made was wrong. #coding-agents #ai-products

## Quotes

- [2:03](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=123s) "Spoiler, it was a single built-in Tailwind class. Kind of."
- [6:41](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=401s) "the built-in browser performance tools were not helpful at all."
- [27:04](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=1624s) "Just cuz your agents don't know the solution to the problem doesn't mean they can't be helpful"
