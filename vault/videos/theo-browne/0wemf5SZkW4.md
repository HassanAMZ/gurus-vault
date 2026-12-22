---
guru: theo-browne
id: 0wemf5SZkW4
title: "Boris Is Right Again (I Hate It)"
date: 20260824
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 33:48
url: https://www.youtube.com/watch?v=0wemf5SZkW4
transcript: youtube-captions
tags: [coding-agents, verification, code-review, ai-engineering, software-engineering, planning, specs, agent-harnesses, qa, developer-tools, web-stack, model-capability, bug-fixing, architecture, automation]
---

# Boris Is Right Again (I Hate It)

[Theo Browne](../../cards/theo-browne.md) · video · 20260824 · 33:48 · [watch](https://www.youtube.com/watch?v=0wemf5SZkW4)

Theo argues that 'coding is solved' and 'software engineering is not solved' are both true, because people use the word 'coding' to mean different things. Agents now reliably turn a well-specified plan into working code. What still fails is verification: agents usually don't run or look at what they built. The fix is engineering work. Make codebases easy to spin up and test, have agents prove their work with screenshots or video, and check results instead of just reading code.

## Lessons

- [4:02](https://www.youtube.com/watch?v=0wemf5SZkW4&t=242s) Agents by default open PRs without ever running or viewing the change, so UI bugs like truncated text ship. Require agents to render and check output before the PR goes up. Why: Humans used to at least look at the feature in the browser before bothering coworkers. With agent PRs, a code review no longer implies anyone tested the change. #coding-agents #verification #code-review
- [6:38](https://www.youtube.com/watch?v=0wemf5SZkW4&t=398s) Separate 'coding' (turning a spec into working code) from 'software engineering' (planning, verification, architecture, bugs). Only the narrow sense is solved by AI (*coding vs software engineering*). Why: The online fight happens because both sides use the same word with different scopes. Agents excel at the spec-to-code middle step but not the full loop. #coding-agents #ai-engineering #software-engineering
- [9:42](https://www.youtube.com/watch?v=0wemf5SZkW4&t=582s) Bad output can come from missing details in the plan or from bad details in the plan. Diagnose which one before blaming the engineer or agent. Why: A skilled coder executes the plan they're given. They typically won't push back on a bad plan, so the output inherits the plan's flaws. #planning #coding-agents #specs
- [11:44](https://www.youtube.com/watch?v=0wemf5SZkW4&t=704s) Expect outcome ranges by plan quality: good plan plus good engineers lands around 8-10/10, a bad plan around 1-4/10, and a vague or empty plan anywhere from 1-10 (*plan quality vs output range*). Why: With a bare plan, results depend on complexity, the implementer's grasp of users, and luck. Agents eager to open PRs make a good outcome closer to random. #planning #specs #coding-agents
- [13:18](https://www.youtube.com/watch?v=0wemf5SZkW4&t=798s) Add a verification layer after code generation: QA, staging or preview builds, slow rollouts, or agents running the app and recording a video. Route failures back to planning, or straight back to implementation if it's just an implementation slip (*plan → build → verify loop*). Why: Even good plans hide bad experiences that only show up when you try the result. A good verification loop catches problems before users do and can lift outcomes toward 9-10/10. #verification #agent-harnesses #qa
- [16:23](https://www.youtube.com/watch?v=0wemf5SZkW4&t=983s) Make it trivial to spin up and test the app locally. If that's harder than making the change, agents will skip verification entirely. Why: He has seen many codebases where testing locally was more work than the change itself, so people just waited for preview builds. Agents hit the same wall. #developer-tools #verification #agent-harnesses
- [17:55](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1075s) Web-based surfaces are much easier for agents to verify than desktop or Electron apps. One machine can run many dev builds in separate tabs. Why: He credits much of Claude Code web improving faster than the desktop app to the web being easy to put in an agent test loop. Desktop needs a graphical VM per thread and good computer-use ability. #verification #web-stack #coding-agents
- [21:28](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1288s) Give agents well-specified changes. His rough estimate is that they do what you ask about 99% of the time and fix it when told what's wrong about 95% of the time. Why: The hard remaining part is finding and preventing bugs on their own, which is limited as much by poorly set-up codebases as by the models. #coding-agents #model-capability #specs
- [22:28](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1348s) Make agents attach proof of their work (screenshots or video) to PRs without committing the files to the repo. Why: Committing proof artifacts to repos has caused disasters across many projects. He says a new GitHub CLI update finally supports uploading them separately. #coding-agents #developer-tools #verification
- [22:58](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1378s) Actually watch the proof videos agents share. They often show the feature not working, and asking 'what did you see?' gets the agent to notice and fix it. Why: He has repeatedly caught agents presenting broken results as success. #coding-agents #verification
- [23:28](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1408s) A detailed bug report (what's wrong and what the fix should look like) plus even minimal verification lets frontier agents fix most bugs. Why: The bottleneck is identifying and specifying bugs, not the models' ability to fix them once they're clearly described and checkable. #coding-agents #bug-fixing #model-capability
- [24:28](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1468s) Invest in agent test infrastructure, for example a dev server exposed over Tailscale for remote review that loads a read-only snapshot of real data. Why: In T3 Code he changed thousands of lines so both he and the agents could verify changes. Localhost links fail from another network, and empty data makes tests less useful. #agent-harnesses #developer-tools #verification
- [25:29](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1529s) Check results, not code, for bugs. Use code review for architecture problems, touching the wrong places, wrong dependencies, and missing or unnecessary tests. Why: Bugs visible in the code are ones agents can already catch. The truncated-text bug looked fine in code and only showed up in the running app. #code-review #verification #coding-agents
- [28:30](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1710s) Even top engineers gain from agents through parallelism: testing theories and talking out complex ideas that were previously too time-consuming. Why: He cites the Solid.js creator using a model to explore and test ideas on his framework at near-expert quality with far more parallel attempts. #coding-agents #model-capability
- [30:33](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1833s) Keep strategic work (codebase health, architecture) human-led and use agents as consultants to review architecture and test theories. Then hand agents a confident plan plus verification tools so they can execute fast (*tactical vs strategic programming (John Ousterhout, cited via Matt)*). Why: He agrees with the tactical vs strategic split Matt cites: agents won't proactively care for architecture over time, but they execute a solid plan unbelievably fast. #coding-agents #architecture #planning
- [31:34](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1894s) Codebase practices that make new hires effective also make agents effective: easy pulling and verifying of others' changes, easy navigation, smooth review, ship and rollback. Why: A great new engineer who can't get a test build running is as stuck as an agent. Working blind degrades anyone's output. #developer-tools #agent-harnesses #software-engineering
- [32:35](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1955s) Agent pipelines (e.g. bug report → repro → fix) still need human judgment to manage. T3 Code still has a human paste tweets in rather than auto-proposing fixes from them. Why: Matt raises the pipeline point and Theo agrees: to make agents act like engineers, you must do the engineering setup up front yourself. #coding-agents #agent-harnesses #automation

## Cases

- [16:53](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1013s) **AI coding agent desktop app (Electron) from a major AI lab**: Model-written update text gets truncated, and the desktop app improves much more slowly than the web version. → The root cause is a missing verification loop. Electron needs a full graphical VM per agent thread and strong computer use, so build systems that make testing easy, as the web version already allows. #verification #coding-agents #developer-tools

## Quotes

- [0:00](https://www.youtube.com/watch?v=0wemf5SZkW4) "if you're writing your code by hand still, you are largely falling behind."
- [25:29](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1529s) "we need to check the results, not necessarily the code."
- [32:35](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1955s) "you have to do the engineering upfront yourself."
