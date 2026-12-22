---
guru: theo-browne
id: FDxW2bfBOWE
title: "I hated making this video..."
date: 20260617
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 27:47
url: https://www.youtube.com/watch?v=FDxW2bfBOWE
transcript: youtube-captions
tags: [agent-harnesses, coding-agents, developer-tools, ai-products, usage-limits, model-cost, model-choice]
---

# I hated making this video...

[Theo Browne](../../cards/theo-browne.md) · video · 20260617 · 27:47 · [watch](https://www.youtube.com/watch?v=FDxW2bfBOWE)

Theo walks through the Claude Code features he thinks other coding-agent harnesses should copy. These include skills that run scripts when they load, CLAUDE.md file imports and local overrides, deep links, /btw side questions, worktrees, the flicker-free renderer, rewind and branch, and remote control. Most of the time goes to code-mode workflows that spawn staged sub-agents: he shows how powerful they are, how fast they burn usage, and how to switch accounts mid-run when you approach a limit.

## Lessons

- [3:32](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=212s) Claude Code skills can run a script when the skill loads, so the model already has live data (such as a directory listing) instead of spending a step fetching it. Why: It removes a step, would let him halve the skill's length, and makes the skill more reliable. Other harnesses force him to write a second, longer version. #agent-harnesses #coding-agents #developer-tools
- [4:03](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=243s) Build a 'repo explorer' skill: clone unfamiliar dependency repos into a fixed local cache, check the cache first, then have the agent read the real source instead of hunting through docs. Why: Models know little about niche libraries, and reading the actual implementation works better than hoping the docs cover it. He uses this skill constantly. #coding-agents #developer-tools #agent-harnesses
- [6:05](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=365s) The risk of skills that execute code is about the same as installing npm packages, and the code sits in plain text where an LLM can audit it. Harnesses should not refuse the feature over that risk. Why: Devs already accept arbitrary code execution through npm. He concedes the scripts do auto-run once installed, and that one Pi maintainer objected on security grounds. #agent-harnesses #developer-tools
- [8:08](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=488s) Don't generate CLAUDE.md with the /init command. Write it by hand. Why: He says the generated output is pretty bad. #coding-agents #developer-tools
- [8:38](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=518s) Use @path imports in CLAUDE.md, for example '@agents.md' plus Claude-only extras below it. This shares one AGENTS.md across tools without symlinks. Why: Imported files are expanded into context at launch. Relative paths resolve from the importing file, imports can nest up to 4 hops, and you can also pull in README or package.json. #coding-agents #agent-harnesses #developer-tools
- [10:08](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=608s) Put personal agent preferences in claude.local.md and add that file to your global gitignore. Why: Your preferences won't affect teammates, and you avoid git conflicts when different people want different CLAUDE.md content. #coding-agents #developer-tools
- [10:38](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=638s) Use claude-cli:// deep links, which can pass a working directory and repo, so an HTML plan page can launch agent sessions with one click. Why: It makes for nice planning UX. The catch is that it only works if the agent runs on the same machine you browse from. Codex has similar deep links. #coding-agents #developer-tools #ai-products
- [12:11](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=731s) Use /btw to ask a quick side question while the main agent keeps working, without derailing its context. Why: You get answers in parallel without interrupting the task. Codex has since added /side. #coding-agents #agent-harnesses
- [13:13](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=793s) For throwaway tasks (spin up, open a PR, discard), launch with --worktree. The worktree goes under .claude/worktrees, which is gitignored. Why: It gives you a clean, isolated copy of the repo for quick ideas without disturbing your main checkout. #coding-agents #developer-tools
- [14:13](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=853s) Before running a workflow, ask the agent to print the workflow code so you can review it first. Why: Workflows are generated code that can be expensive. Reading the code shows you the phases, prompts and parallelism before you spend tokens. #coding-agents #usage-limits
- [14:44](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=884s) Prefer 'code mode': let the agent write code that calls tools or MCP servers and filters results programmatically, so bulk data never floods the context window (*code mode*). Why: MCP calls can return thousands of database rows. Code can trim them before they reach the model. #agent-harnesses #coding-agents #developer-tools
- [16:16](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=976s) Turn on the full-screen, flicker-free renderer with /tui fullscreen or the env var CLAUDE_CODE_NO_FLICKER=1. Why: It takes over the terminal cleanly and restores your shell on exit. The trade-off is losing the normal scrollback, and tmux over SSH needed a fix, which he had the agent make. #developer-tools #coding-agents
- [16:47](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=1007s) Workflows split a task into staged groups of sub-agents with different roles, running up to 8 in parallel by default. Here the stages were audit, rule and verify (*workflows (audit/rule/verify)*). Why: Unlike one-shot parallel agents, the stages are dynamic: each sub-agent decides whether its item needs the next phase, such as an adversarial verifier. #coding-agents #agent-harnesses
- [17:50](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=1070s) Budget for workflows. On the top model one workflow cost about $100 per 10 minutes and ate about 12% of a $200/month plan's 5-hour window while he talked. Cut cost by having it orchestrate cheaper models like Sonnet or Opus. Why: He watched usage climb from 9% to 24% during the demo. #model-cost #usage-limits #model-choice
- [18:21](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=1101s) Letting the agent write throwaway orchestration code is more flexible than a fixed workflow feature, because each run is effectively a custom-built feature. Why: The agent wrote about 240 lines of single-use JS, with pre-fetched PR data, clusters, schemas and templated prompts. A rigid API would have constrained that structure. #coding-agents #agent-harnesses #ai-products
- [20:56](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=1256s) Different models judge code differently: Fable harshly rejected GPT-written PRs that Opus had praised. Factor reviewer-model bias into AI code reviews. Why: In his PR audits this was the single biggest difference he has seen between Fable and Opus. #model-choice #coding-agents
- [22:28](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=1348s) Strong current models now write good prompts for sub-agents of the same model family, including warnings about that family's typical failure modes. Why: The generated verifier prompt was precise, e.g. 'read only, do not fetch, check out, or modify'. This changed his view that models can't prompt themselves. #model-choice #coding-agents
- [24:32](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=1472s) When you're close to a usage limit, log in to a second account mid-run. A running agent will route its future requests through the new account. Why: Every tool call makes a new API request using the current auth, so the run continues. If the limit actually hits, the run can stop and be very hard to recover. #usage-limits #model-cost #coding-agents
- [26:04](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=1564s) Use rewind to undo a mistaken prompt by a step or two, and use /branch to take the current history in a new direction. Why: Rewind is handy, but fast-forwarding after an erroneous rewind is nearly impossible, so branching is safer for exploring. #coding-agents #developer-tools
- [26:35](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=1595s) Use /remote-control to monitor and drive a local Claude Code session from claude.ai or the phone app. Why: It's useful when you're away from your desk with long runs going, though he finds Codex's whole-instance remote control better. #coding-agents #developer-tools

## Quotes

- [18:21](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=1101s) "You can never be more dynamic than code."
- [20:56](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=1256s) "Opus loved OpenAI code. Fable hates it."
- [23:29](https://www.youtube.com/watch?v=FDxW2bfBOWE&t=1409s) "code isn't just the output of a model, code is a step between model runs."
