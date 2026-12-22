---
guru: theo-browne
id: NvVbCqDgfCs
title: "How I Code Without Typing"
date: 20260916
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 38:21
url: https://www.youtube.com/watch?v=NvVbCqDgfCs
transcript: youtube-captions
tags: [coding-agents, voice-input, developer-tools, workflow, mobile, agent-harnesses, infrastructure, release-process, model-choice, prompting, ai-products, computer-use, productivity, code-review, parallel-work, model-cost, usage-limits]
---

# How I Code Without Typing

[Theo Browne](../../cards/theo-browne.md) · video · 20260916 · 38:21 · [watch](https://www.youtube.com/watch?v=NvVbCqDgfCs)

After a hand injury, Theo explains how he stays productive without typing. He dictates to coding agents through a small close-range mic and avoids terminals. He also hands agents whole tasks, from fuzzy idea to verified, merged PR, instead of doing the in-between steps himself. He backs the approach with numbers: about 150 PRs merged autonomously by models with only 2 minor regressions, and his argument that model speed rarely matters once you run many threads in parallel.

## Lessons

- [4:03](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=243s) Don't try to dictate code syntax by voice; use voice to describe intent to an agent that writes the code. Why: Speaking a simple while loop aloud is unworkable, but AI can turn spoken intent into code and drive the computer. #coding-agents #voice-input #developer-tools
- [5:35](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=335s) Leave windows not quite full screen, with a slice of each visible, so you can switch apps with one mouse click instead of hotkeys. Why: Command-tab became painful one-handed, so moving navigation onto the mouse removed friction. #developer-tools #workflow
- [7:07](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=427s) Make your phone a real control surface for your agents, using swipe typing or voice, so you can start and steer work away from the desk. Why: Phones are built for one-handed use while desktops assume two hands. He launched a custom build job from his phone while getting ready. #coding-agents #developer-tools #mobile
- [9:49](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=589s) Try your laptop's built-in mic for dictation first. If you work around others, a roughly $70 close-range podium mic lets you whisper prompts. Why: Whispering dropped his level from about -4 dB to -40 dB and still transcribed cleanly, even with a louder video playing nearby. His whole team bought one. #voice-input #developer-tools
- [12:53](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=773s) Run agentic dev in a GUI agent app rather than a terminal, and keep the terminal only for isolated background runs. Why: Terminals are miserable to drive by voice. He hasn't opened one for weeks except for one long side experiment. #agent-harnesses #coding-agents #developer-tools
- [13:54](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=834s) Keep a dedicated 'fleet' repo that documents every machine: how to SSH in, what it's for and what's installed. Start agent threads from it for cross-machine chores (*fleet repo*). Why: With that context the agent handles installs, setup and file transfers, so he never has to SSH or write scp commands by hand. #coding-agents #developer-tools #infrastructure
- [15:56](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=956s) Hand the agent a task before its prerequisites are finished, e.g. 'when this download completes, copy it to machine X', then walk away. Why: The real cost is waiting for step one to finish before starting step two. The agent absorbs that waiting and pings you when done. #coding-agents #workflow
- [17:28](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1048s) Don't hide a new, frequently wiped database behind a feature flag; ship it as a separate build with its own home directory instead. Why: Feature-flagging a constantly changing data layer would make shipping harder, not easier. #developer-tools #release-process
- [19:00](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1140s) With models weaker at inferring intent, over-specify constraints such as naming, a custom home directory, install method and 'must not interfere with my existing install'. Why: He says Astra needs a nudge on intent, but talking enough gets it there. #model-choice #prompting #coding-agents
- [19:31](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1171s) Delegate the whole chain, not just the middle step: find the PR, fetch the branch, build it and install it. Why: Previously he would clone the repo and find the branch himself, then ask an agent to build. Now the agent does every step before and after. #coding-agents #workflow
- [20:31](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1231s) Use computer-use models for tedious web-dashboard chores like bulk downloading and organizing files from a clunky portal. Why: The model downloaded, verified and organized 49 medical PDFs in about 20 minutes, which would have taken him hours. #ai-products #computer-use
- [23:03](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1383s) Stop letting task length decide when you do a task: check in when you start it and when it finishes, and let agents and spare machines run it in between. Why: Hour-long tasks used to get postponed forever whenever a meeting was 40 minutes away. #coding-agents #workflow #productivity
- [25:04](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1504s) Tell the agent to verify its own work before bothering you: test via computer use, address AI code-review bots, run sub-agent review passes, and only report back when confident there are no user-facing regressions. Why: This removes the slow manual step of spinning up the app and testing it yourself. #coding-agents #agent-harnesses #code-review
- [25:35](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1535s) Start agents earlier by describing the problem rather than the solution, and ask for proposed solutions or a full PR when you're unsure. Why: This extends where the agent enters your process. #coding-agents #prompting
- [26:06](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1566s) Consider letting capable models merge their own PRs instead of holding the merge yourself (*merge line*). Why: Astra merged over 100 PRs and Fable at least 50. Only 2 had regressions, both removed animations, which he calls a better hit rate than most good developers. #coding-agents #model-choice #code-review
- [27:07](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1627s) Widen the agent's window on both ends: bring it in earlier in the idea-to-done spectrum, and let it run longer before it needs you (*idea-to-done spectrum*). Why: This is the theme he says his workflow is moving toward, with his injury acting as a forcing function. #coding-agents #workflow
- [27:38](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1658s) Model speed matters only for in-the-loop work like emergency fixes or design iteration; for background threads, pick on quality, not latency. Why: Going through his open threads, nearly every one would be fine even 3x slower, because he moves on as soon as he starts it. #model-choice #coding-agents
- [29:08](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1748s) Use a 'send and stay' shortcut to fire off several threads in a row during a brain dump without leaving the prompt box. Why: In T3 Code, command+enter opens a new thread while keeping you on the prompt screen, which suits dumping many small tasks at once. #developer-tools #coding-agents #parallel-work
- [31:12](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1872s) Send prompts with typos and wrong dictated words; only correct them if the model actually gets confused. Why: The models handle wrong words fine, so polishing prompts is wasted effort. #prompting #voice-input
- [31:43](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1903s) Improve your setup by listing your specific daily friction points and offloading each one to an agent. Why: This was his main method for adapting, e.g. GitHub had become slow and painful to navigate. #productivity #developer-tools
- [32:15](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1935s) Replace browsing GitHub with an agent prompt like 'recent PRs from the last ~3 days touching my areas, 2-3 sentence summary each, plus one line on why I'd care'. Why: He went from 30-50 GitHub tabs to basically none and gets a readable digest in moments. #coding-agents #developer-tools #code-review
- [35:19](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=2119s) Instead of copy-pasting context between threads, tell the agent where the context lives, e.g. 'see my earlier thread reviewing PRs', and let it fetch it. Why: It's slower and costs a few more tokens, but he's doing other work meanwhile and the models are good at building context with tools. #coding-agents #model-cost #agent-harnesses
- [35:50](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=2150s) This delegate-everything style assumes frontier models on $200/month plans; cheaper models may not manage it. Why: On those plans the extra tokens spent gathering context don't add up to much, but he doubts cheaper models like Terra or Kim K3 handle it as well. #model-cost #usage-limits #model-choice
- [36:20](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=2180s) Exercise: next time you'd plan or research a bug or feature, first fire off an agent with only your raw thoughts, do your usual process in parallel, then compare. Why: He expects you'll find most of your manual prep work could have been done by the agent. #coding-agents #workflow

## Quotes

- [4:03](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=243s) "you're not writing code with your voice."
- [27:07](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1627s) "The agent should come in earlier in your process and it should go longer before it bothers you."
- [35:19](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=2119s) "don't do work the agents can do themselves."
