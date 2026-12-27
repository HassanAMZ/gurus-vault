---
topic: sub-agents-and-agent-loops
gurus: [theo-browne, ai-engineer]
built: 2026-12-22
---

# Sub-agents and agent loops

Splitting work across sub-agents and running agents in long loops · [Theo Browne](../../cards/theo-browne.md) · [AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md)

## Latest

- 2026-12-24 · **Theo Browne** · For long runs, write a bolder prompt with a numeric target, such as cutting bytes over the wire by 50%, instead of relying on the goal command. Have the agent label every resulting PR so you can close them together. ([18:57](../../videos/theo-browne/vndWIXZtD1A.md) [▶](https://www.youtube.com/watch?v=vndWIXZtD1A&t=1137s))
- 2026-12-24 · **Theo Browne** · Have one lead thread recheck that each issue is still real, spawn a thread per fix, and return only when the fix is verified, the PR is ready and merge risk is low. Cap cross-model review at about three to five rounds. ([11:41](../../videos/theo-browne/vndWIXZtD1A.md) [▶](https://www.youtube.com/watch?v=vndWIXZtD1A&t=701s))
- 2026-12-22 · **Theo Browne** · For AI-built games, try Opus as the planner and orchestrator and Astra for implementation details. ([35:17](../../videos/theo-browne/ezKv7ToxU60.md) [▶](https://www.youtube.com/watch?v=ezKv7ToxU60&t=2117s))
- 2026-11-17 · **Lauren Tan (@poteto)** · Strengthen the codebase and verification before automating an outer loop of agents. Only then add steps such as fuzzing each release and auto-merging fixes. ([15:09](../../videos/lauren-tan/hlmqHG-KDtw.md) [▶](https://www.youtube.com/watch?v=hlmqHG-KDtw&t=909s))

## December 2026 update

- **Theo Browne** · Flat thread groups break multi-agent orchestration because child updates interrupt user replies on equal footing. ([10:43](../../videos/theo-browne/8m89zd891xo.md) [▶](https://www.youtube.com/watch?v=8m89zd891xo&t=643s))
- **AI Engineer (@aiDotEngineer)** · 80% of a personal agent is commodity plumbing (memory, model, search, browser); the real 20% moat is proactivity without spamming. ([8:24](../../videos/ai-engineer/ENfIOhcxbWg.md) [▶](https://www.youtube.com/watch?v=ENfIOhcxbWg&t=504s))
- **Theo Browne** · Reserve swarms for unbound parallel discovery of many small wins, never single hard bugs or planning. ([2:32](../../videos/theo-browne/XR8DKGE-fMM.md) [▶](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=152s))
- **AI Engineer (@aiDotEngineer)** · Split high-volume issue backlogs into an autonomous bug reproduction/fix pipeline and a human-decision feature triage lane. ([6:12](../../videos/ai-engineer/5jxA7FRxFso.md) [▶](https://www.youtube.com/watch?v=5jxA7FRxFso&t=372s))
- **Theo Browne** · Earn the right to swarms by building CPU/RAM capacity, realistic multi-OS test environments, and self-verification first. ([8:11](../../videos/theo-browne/XR8DKGE-fMM.md) [▶](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=491s))
- **AI Engineer (@aiDotEngineer)** · Require a reproducer sub-agent to attach the exact failing command and output to each bug card before running fixer and reviewer sub-agents in a loop. ([21:27](../../videos/ai-engineer/5jxA7FRxFso.md) [▶](https://www.youtube.com/watch?v=5jxA7FRxFso&t=1287s))
- **Theo Browne** · Let one model family command its own swarm; bring other model families in read-only at the end to review. ([11:15](../../videos/theo-browne/XR8DKGE-fMM.md) [▶](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=675s))
- **AI Engineer (@aiDotEngineer) (case)** · Open-source agent harness repo receiving ~195 GitHub issues/day (AWS Kiro Crew): Humans could not manually triage nearly 200 daily incoming bug reports and feature requests. -> Run a label-driven Backlog Factory app inside Kiro Crew that autonomously reproduces, fixes, and loops-reviews bugs while routing feature requests to a human "needs your opinion" lane for 5-Whys prioritization. ([case](../../cases/ai-engineer/5jxA7FRxFso-open-source-agent-harness-repo-receiving-195-githu-1.md), [6:12](../../videos/ai-engineer/5jxA7FRxFso.md) [▶](https://www.youtube.com/watch?v=5jxA7FRxFso&t=372s))
- **Theo Browne** · Triage bulk swarm PRs on two separate axes—Win and Shipping Risk—and auto-merge only unanimous low-risk wins across three model families. ([15:48](../../videos/theo-browne/XR8DKGE-fMM.md) [▶](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=948s))
- **AI Engineer (@aiDotEngineer)** · The hardest part of autonomous product agents is suppressing low-value output so humans only see what deserves attention. ([8:58](../../videos/ai-engineer/bQp756z71R0.md) [▶](https://www.youtube.com/watch?v=bQp756z71R0&t=538s))
- **AI Engineer (@aiDotEngineer)** · Avoid upfront-only multi-agent specs that discourage mid-run interruption or silo context to one user. ([2:34](../../videos/ai-engineer/PEkRWqhBbl4.md) [▶](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=154s))
- **AI Engineer (@aiDotEngineer)** · Structure operational swarms on a uniform loop: cron or event trigger, fan-out to one agent per surface area, anomaly judgment, and Slack escalation to the right human owner (*One Surface Per Agent*). ([3:51](../../videos/ai-engineer/UexsaUJzmjg.md) [▶](https://www.youtube.com/watch?v=UexsaUJzmjg&t=231s))
- **AI Engineer (@aiDotEngineer)** · Remove human attention from the inner agent feedback loop to break past 2–3 concurrent sessions (*Five-Stage Session Scaling*). ([7:27](../../videos/ai-engineer/dhlpFrzDyoU.md) [▶](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=447s))
- **AI Engineer (@aiDotEngineer)** · Offload tool execution loops and context compaction to the managed server-side harness (*Interactions API*). ([6:07](../../videos/ai-engineer/8y9S9nh60zQ.md) [▶](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=367s))
- **AI Engineer (@aiDotEngineer)** · Let agents explore messy web workflows first, then compile the solution into deterministic CLI scripts. ([4:49](../../videos/ai-engineer/GURwzKssTnk.md) [▶](https://www.youtube.com/watch?v=GURwzKssTnk&t=289s))
- **AI Engineer (@aiDotEngineer)** · Superhuman AI performance comes from broad parallel exploration of the decision space, not just faster single-threaded execution. ([0:32](../../videos/ai-engineer/1KedACPCONk.md) [▶](https://www.youtube.com/watch?v=1KedACPCONk&t=32s))
- **Theo Browne** · Start bold prompting on low-risk targets such as purging low-signal tests, then lean in as it works. ([3:36](../../videos/theo-browne/DkNUoPbqdQ4.md) [▶](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=216s))
- **Theo Browne** · Cap review rounds in your agent instructions and add a harness bail-out for repeated loops. ([5:40](../../videos/theo-browne/z2m8RI1upl4.md) [▶](https://www.youtube.com/watch?v=z2m8RI1upl4&t=340s))

## In short

- **Match the setup to the task.** Use a single agent for anything it can finish in one pass. For audits, migrations and large reviews, split the work across sub-agents, and say so explicitly, because Opus 5.5 rarely spawns them on its own. When sub-agents run in parallel, assign file ownership up front so they don't edit the same files. ([20:29](../../videos/theo-browne/ejjBbaq9RmY.md) [▶](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=1229s)) ([8:05](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=485s))
- **Use a cheap, fast model for investigation.** Have the main model call Sonnet 5.5 as a sub-agent for codebase research and checking hunches, rather than making it your main coder. On a large audit it matched or beat Opus at about half the cost and in about 5 minutes. ([21:54](../../videos/theo-browne/8WbW_n95wc4.md) [▶](https://www.youtube.com/watch?v=8WbW_n95wc4&t=1314s)) ([23:56](../../videos/theo-browne/8WbW_n95wc4.md) [▶](https://www.youtube.com/watch?v=8WbW_n95wc4&t=1436s))
- **Prefer structured workflows that end on their own.** A Claude Code workflow is a JS file defining stages, prompts and sub-agents per stage. It used about a quarter of the tokens of open-ended orchestration modes, with equal or better output, because code terminates. ([4:37](../../videos/theo-browne/Noo0NWD0gHU.md) [▶](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=277s)) ([5:08](../../videos/theo-browne/Noo0NWD0gHU.md) [▶](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=308s)) ([4:07](../../videos/theo-browne/Noo0NWD0gHU.md) [▶](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=247s))
- **Design the loop instead of prompting by hand.**
  1. List every step you do after the agent finishes: run, test, commit, push, open a PR, pass on review comments.
  2. Hand each of those steps to the agent.
  3. Chain them as implement → fresh-thread review → fix until approved → merge → next PR.
  4. Drive the chain with a heartbeat every 5-10 minutes.

  ([1:32](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=92s)) ([12:15](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=735s)) ([12:47](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=767s)) ([16:53](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1013s))
- **Put guardrails on loops.** Keep a human in charge of merges on production codebases with real users. Hold off on heavy loops if you pay per-token API prices. Watch for loops that overreact to small feedback. ([13:18](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=798s)) ([18:55](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1135s)) ([19:27](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1167s))

## By guru

### Theo Browne

- **Sep 29, 2026:** Don't use Sonnet 5.5 as your main model; it is mediocre at direct coding. Let Opus or Fable call it as a sub-agent for research, deep dives and confirming hunches.
  - Set up this way, it should make Opus feel faster and slightly cheaper.
  - In his judged benchmark on splitting a giant PR, Sonnet scored slightly above Opus at about half the cost in about 5 minutes. Opus took about 2x as long and Astra about 3x, though Astra wrote the best plan.

  ([21:54](../../videos/theo-browne/8WbW_n95wc4.md) [▶](https://www.youtube.com/watch?v=8WbW_n95wc4&t=1314s)) ([23:56](../../videos/theo-browne/8WbW_n95wc4.md) [▶](https://www.youtube.com/watch?v=8WbW_n95wc4&t=1436s))
- **Sep 25, 2026:** Explicitly tell Opus 5.5 it may use sub-agents for audits, migrations and big reviews. Splitting keeps each piece within context and allows parallel exploration, and Opus is reluctant to do it unprompted. ([20:29](../../videos/theo-browne/ejjBbaq9RmY.md) [▶](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=1229s))
- **Aug 11, 2026:** Match the setup to the task: no sub-agents for one-pass work. When sub-agents run in parallel, assign file ownership in the prompt; that one line fixed most of the collisions he kept seeing. ([8:05](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=485s))
- **Jul 16, 2026:** Use Claude Code workflows instead of ad-hoc spawning or open-ended modes.
  - The model writes one JS plan file, which runs top to bottom.
  - He saw about 1/4 of the token use on the same tasks.
  - Codex's Ultra mode, by contrast, tends to run forever.

  ([4:37](../../videos/theo-browne/Noo0NWD0gHU.md) [▶](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=277s)) ([5:08](../../videos/theo-browne/Noo0NWD0gHU.md) [▶](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=308s))
- **Jul 16, 2026:** Tooling caveats:
  - Non-Claude models in Claude Code need a nudge to use workflows. Put named model aliases (e.g. Soul, Terra, Fable) and the instruction in your system prompt or global agents.md so the workflow can assign models to stages.
  - Codex sub-agents V2 is opt-in. It copies the whole context and allows nested, message-passing sub-agents, which adds overhead and chaos.
  - Pi, OpenCode and similar harnesses have no workflows: with Pi you build them yourself, and OpenCode's hard-coded sub-agents are weak.

  ([4:07](../../videos/theo-browne/Noo0NWD0gHU.md) [▶](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=247s)) ([26:33](../../videos/theo-browne/Noo0NWD0gHU.md) [▶](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=1593s)) ([28:08](../../videos/theo-browne/Noo0NWD0gHU.md) [▶](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=1688s))
- **Jun 18, 2026, change in practice:** He used to run the loop himself (plan, approve, review, paste feedback back). By June he argued that most agent runs should be started by loops or other agents, and that your job is to design the loop.
  - He reports shipping much more code since.
  - He also says not to predefine sub-agent personas like "security reviewer" or "explorer" in markdown files. Let the main agent decide how to split the work.

  ([1:32](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=92s)) ([6:08](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=368s))
- **Jun 18, 2026:** Concrete loop patterns:
  - Have the agent watch its own PR and fix comments from review bots (CodeRabbit, Greptile, Macroscope).
  - Build a full implement/review/fix/merge pipeline with a 5-10 minute heartbeat. The heartbeat checks thread status, starts a new review on each new commit, and pulls the latest main before each new worktree.
  - Use scheduled loops outside coding too, such as a morning PR digest or deal and repo watchers that ping you.

  ([9:14](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=554s)) ([12:15](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=735s)) ([12:47](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=767s)) ([15:51](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=951s)) ([16:53](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1013s))
- **Jun 18, 2026, limits:**
  - Keep autonomous merge loops away from production codebases with millions of users, and keep human oversight.
  - Avoid heavy loops on per-token API pricing, since loops multiply token use and run longer down wrong paths.
  - Watch for Opus spinning up 8+ step workflows for trivial review comments.

  ([13:18](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=798s)) ([18:55](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1135s)) ([19:27](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1167s))

## Cases

- **Overnight PR pipeline:** started at 2:29 a.m.; four stacked PRs were reviewed and merged by 6:50 a.m. ([12:47](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=767s))
- **PR-watching agent:** ran 6+ hours fixing review-bot comments with no follow-up prompts. ([9:14](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=554s))
- **Overreaction:** under 10 minutes of reviewer feedback led to an 8-hour Opus run using 3M+ tokens to fix about three small comments. ([19:27](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1167s))
- **Giant-PR audit benchmark:** Sonnet scored slightly above Opus at about half the cost in about 5 minutes. Opus took about 2x as long and Astra about 3x, though Astra wrote the best plan. ([23:56](../../videos/theo-browne/8WbW_n95wc4.md) [▶](https://www.youtube.com/watch?v=8WbW_n95wc4&t=1436s))
- **Workflows vs open-ended orchestration:** about 1/4 of the tokens with equal or better output. ([5:08](../../videos/theo-browne/Noo0NWD0gHU.md) [▶](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=308s))
- **File collisions:** parallel sub-agents kept editing the same files until one line assigning ownership fixed most of it. ([8:05](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=485s))
- **Non-coding loop:** a hotspot-deal watcher posted a new Verizon plan to Discord before he'd heard of it. ([15:51](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=951s))
- **Collateral damage:** the overnight loop broke his editor ([13:18](../../videos/theo-browne/iJVJwmCKW9o.md) [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=798s)), and Oh My Pi froze his terminal for 2 minutes dumping a 150-page changelog. ([28:08](../../videos/theo-browne/Noo0NWD0gHU.md) [▶](https://www.youtube.com/watch?v=Noo0NWD0gHU&t=1688s))
