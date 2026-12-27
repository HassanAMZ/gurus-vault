---
topic: agent-skills-and-mcp
gurus: [theo-browne, ai-engineer]
built: 2026-12-22
---

# Agent skills and MCP

Giving agents reusable skills and tool access through MCP · [Theo Browne](../../cards/theo-browne.md) · [AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md)

## Latest

- 2026-12-24 · **Theo Browne** · Turn recurring agent failures from your history into evals, confirm they still fail, then iterate on prompts, skills and tools. After reaching a perfect score, trim the context without lowering it and commit the evals to the repo. ([34:23](../../videos/theo-browne/vndWIXZtD1A.md) [▶](https://www.youtube.com/watch?v=vndWIXZtD1A&t=2063s))

## December 2026 update

- **Theo Browne** · Once you correct the same agent mistake twice, stop sitting in the loop and build a system, skill, or rule so it never recurs. ([10:21](../../videos/theo-browne/4I3xRJ5xwtA.md) [▶](https://www.youtube.com/watch?v=4I3xRJ5xwtA&t=621s))
- **AI Engineer (@aiDotEngineer)** · Bundle recurring agent workflows as self-contained agent apps (skills + MCP + cron timers + memory + harness API + custom UI) instead of raw plugins. ([5:11](../../videos/ai-engineer/5jxA7FRxFso.md) [▶](https://www.youtube.com/watch?v=5jxA7FRxFso&t=311s))
- **Theo Browne** · Triage bulk swarm PRs on two separate axes—Win and Shipping Risk—and auto-merge only unanimous low-risk wins across three model families. ([15:48](../../videos/theo-browne/XR8DKGE-fMM.md) [▶](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=948s))
- **Theo Browne** · Encode step-by-step workflows, not hardcoded worker counts, swarm skills, or fake persona roles. ([22:30](../../videos/theo-browne/XR8DKGE-fMM.md) [▶](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=1350s))
- **Theo Browne** · Verify stale agent threads against freshly fetched origin/main and live GitHub before resuming work. ([6:37](../../videos/theo-browne/oOSVfJ3PUIs.md) [▶](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=397s))
- **Theo Browne** · Write skill descriptions purely as natural-language trigger phrases and avoid slash-only disable-model-invocation flags. ([8:11](../../videos/theo-browne/oOSVfJ3PUIs.md) [▶](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=491s))
- **Theo Browne** · Authorize stale-thread catch-up skills to silently drop, clean up, and settle obsolete work. ([9:13](../../videos/theo-browne/oOSVfJ3PUIs.md) [▶](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=553s))
- **Theo Browne** · For active stale threads, rebase onto origin/main first and return a 15-second 4-part ELI5 brief with no commit logs. ([12:49](../../videos/theo-browne/oOSVfJ3PUIs.md) [▶](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=769s))
- **Theo Browne** · Keep global AGENTS.md/CLAUDE.md near-empty for always-on preferences; put step-by-step workflows in skills. ([16:56](../../videos/theo-browne/oOSVfJ3PUIs.md) [▶](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=1016s))
- **Theo Browne** · Adapt published skills as workflow patterns instead of copying their markdown files verbatim. ([21:33](../../videos/theo-browne/oOSVfJ3PUIs.md) [▶](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=1293s))
- **AI Engineer (@aiDotEngineer)** · Give workstreams a shared filesystem for memory and versioned skills, and proactively mine teammates' PRs. ([10:14](../../videos/ai-engineer/PEkRWqhBbl4.md) [▶](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=614s))
- **AI Engineer (@aiDotEngineer)** · Protect operational swarms with a bidirectional agent firewall inspecting both untrusted external inputs and outbound agent actions (*Bidirectional Agent Firewall*). ([12:04](../../videos/ai-engineer/UexsaUJzmjg.md) [▶](https://www.youtube.com/watch?v=UexsaUJzmjg&t=724s))
- **AI Engineer (@aiDotEngineer)** · Steal ideas from other engineers' skills, but rewrite them for your own context instead of pasting whole skill packs. ([7:26](../../videos/ai-engineer/-ZQHi-OiED0.md) [▶](https://www.youtube.com/watch?v=-ZQHi-OiED0&t=446s))
- **AI Engineer (@aiDotEngineer)** · Run a panel of six specialized binary-vote PR reviewers including two distinct model families (*Six-Reviewer Merge Gate*). ([13:33](../../videos/ai-engineer/dhlpFrzDyoU.md) [▶](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=813s))
- **AI Engineer (@aiDotEngineer)** · Configure remote agent sandboxes through files rather than custom glue code. ([5:07](../../videos/ai-engineer/8y9S9nh60zQ.md) [▶](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=307s))
- **AI Engineer (@aiDotEngineer)** · Extend text-and-image-only managed agents with voice I/O by equipping their Linux sandbox with Gemini API skills and credentials. ([14:52](../../videos/ai-engineer/G1vNAkHrKIQ.md) [▶](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=892s))

## In short

- **Build skills only from instructions you keep repeating.** Prompt the model directly first, note what you have to say every time, and encode only that. Add rules only for failures you actually observe. Don't preinstall lots of skills or copy someone else's files. ([0:31](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=31s)) ([10:07](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=607s)) ([16:19](../../videos/theo-browne/xmGY276gEFY.md) [▶](https://www.youtube.com/watch?v=xmGY276gEFY&t=979s)) ([15:16](../../videos/theo-browne/S9EGx6ik-18.md) [▶](https://www.youtube.com/watch?v=S9EGx6ik-18&t=916s)) ([9:06](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=546s))
- **Use the skill description as a trigger condition, not a summary.** The description sits in context permanently and tells the model when to load the skill. Narrow trigger phrases (e.g. "use when the user asks to monitor, watch, or babysit a PR") also let you chain skills in one sentence. ([4:34](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=274s)) ([12:38](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=758s)) ([25:30](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1530s)) ([49:12](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=2952s))
- **Write and audit skills by hand.** Keep them minimal. Fix bad behavior by asking the agent why it did something, then adding a guard or a bad/good example pair. Letting agents rewrite their own skills produces bloat and "slop loops." ([4:03](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=243s)) ([55:01](../../videos/theo-browne/P7bxbDSnZRM.md) [▶](https://www.youtube.com/watch?v=P7bxbDSnZRM&t=3301s)) ([48:39](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=2919s)) ([16:20](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=980s)) ([15:12](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=912s))
- **Use MCP to expose data and app control to agents.** Your product database, analytics, or dashboards become reachable through one contract that works across harnesses. Prefer a fixed set of endpoints over a shell when the data is sensitive. ([20:53](../../videos/theo-browne/ebILGCoN4UU.md) [▶](https://www.youtube.com/watch?v=ebILGCoN4UU&t=1253s)) ([21:53](../../videos/theo-browne/ebILGCoN4UU.md) [▶](https://www.youtube.com/watch?v=ebILGCoN4UU&t=1313s)) ([25:34](../../videos/theo-browne/m-B3jIMMmUE.md) [▶](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1534s)) ([12:11](../../videos/theo-browne/gVfEtktkvnE.md) [▶](https://www.youtube.com/watch?v=gVfEtktkvnE&t=731s))
- **Host MCP servers stateless and serverless, and verify spec versions.** One HTTP request per call, no sessions, and $0 when idle on Lambda or Workers. Check that both the server and the client harness implement the same MCP spec version. ([6:37](../../videos/theo-browne/gVfEtktkvnE.md) [▶](https://www.youtube.com/watch?v=gVfEtktkvnE&t=397s)) ([7:38](../../videos/theo-browne/gVfEtktkvnE.md) [▶](https://www.youtube.com/watch?v=gVfEtktkvnE&t=458s)) ([11:41](../../videos/theo-browne/gVfEtktkvnE.md) [▶](https://www.youtube.com/watch?v=gVfEtktkvnE&t=701s)) ([13:43](../../videos/theo-browne/gVfEtktkvnE.md) [▶](https://www.youtube.com/watch?v=gVfEtktkvnE&t=823s))
- **Constrain autonomous agents explicitly.** Spell out permissions, cap scope creep, budget review rounds, define proof as evidence observed in the session, and require agents to label their actions as agent-made. ([16:20](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=980s)) ([12:08](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=728s)) ([5:36](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=336s)) ([17:21](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1041s)) ([3:33](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=213s)) ([11:08](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=668s))

## By guru

### Theo Browne

- **Skills over MCP for cross-harness features (2026-10-30).** Expose agent features through an MCP contract and keep the code in your own app, rather than shipping harness-specific tools. He frames MCP as external data the agent can choose to use, like a cookbook left in the kitchen. ([20:53](../../videos/theo-browne/ebILGCoN4UU.md) [▶](https://www.youtube.com/watch?v=ebILGCoN4UU&t=1253s)) ([21:53](../../videos/theo-browne/ebILGCoN4UU.md) [▶](https://www.youtube.com/watch?v=ebILGCoN4UU&t=1313s))
- **His autonomy skill suite (2026-10-26).**
  - **Sol loop:** a different model reviews the code, and the agent makes only the minimal changes the reviewer needs. Default is 3 rounds, rising to 5 only for security, permission or data-loss risk, and stopping early when only nits remain.
  - **Full Send:** the agent owns the work through to a merged PR.
  - **Full Stop:** the agent does everything except merge, and this became his most-used skill.

  ([5:05](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=305s)) ([5:36](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=336s)) ([15:18](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=918s)) ([21:25](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1285s))
- **Guardrails for unattended agents (2026-10-26).**
  - Add a guard clause so autonomy applies only when the user explicitly asked for it.
  - Grant explicit permissions: merge when the gates pass, and force-with-lease on the agent's own branch.
  - Allow contact only through the harness's question tool, with the PR link, the blocker and options, and only when truly blocked.
  - Append a PR footer listing the review rounds, the model and the reviewer's verdict.

  ([15:48](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=948s)) ([16:20](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=980s)) ([18:21](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1101s)) ([7:39](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=459s))
- **Agents across systems via MCP (2026-10-18).** Chain agents through MCP, for example from an email watcher to dashboard investigation to coding threads. Add MCP and web MCP to your own app and dashboards so other agents can operate them. ([24:02](../../videos/theo-browne/m-B3jIMMmUE.md) [▶](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1442s)) ([25:34](../../videos/theo-browne/m-B3jIMMmUE.md) [▶](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1534s))
- **Changed his mind on syncing skills.** He first built a custom management and sync system for multiple machines. By 2026-08-11 he had dropped it as buggy and full of edge cases, in favor of a plain-markdown "fleet" repo with universal, leader-only and Claude-only folders. He reaffirmed this setup on 2026-10-26. ([3:32](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=212s)) ([2:31](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=151s))
- **Spec and invocation details (2026-08-08 to 2026-10-26).**
  - The new stateless MCP spec removes the connection bloat of the old one: 5 MCPs × sub-agents could mean about 30 live connections per prompt.
  - Migrating a tool to the new spec takes about an hour with a strong model and roughly 3 test servers.
  - In Claude Code, avoid manual skill invocation, because it puts your prompt into context twice.

  ([0:30](../../videos/theo-browne/gVfEtktkvnE.md) [▶](https://www.youtube.com/watch?v=gVfEtktkvnE&t=30s)) ([5:36](../../videos/theo-browne/gVfEtktkvnE.md) [▶](https://www.youtube.com/watch?v=gVfEtktkvnE&t=336s)) ([17:15](../../videos/theo-browne/gVfEtktkvnE.md) [▶](https://www.youtube.com/watch?v=gVfEtktkvnE&t=1035s)) ([28:03](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1683s))
- **Tune for communication, not coding skill (2026-08-11).**
  - PR descriptions should lead with the problem in plain language, never with a changelog.
  - An HTML skill handles plans and mocks, with mocks labeled A/B/C and the same file and URL kept across iterations.
  - A file-upload skill lets agents attach recordings to PRs.

  ([44:07](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=2647s)) ([15:42](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=942s)) ([45:37](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=2737s)) ([43:37](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=2617s))
- **Earliest view (2026-05-13).** Test a skill by pasting its text straight into a prompt, since a skill is just injected text. Delete a design skill once its output converges on a stale template. ([15:16](../../videos/theo-browne/S9EGx6ik-18.md) [▶](https://www.youtube.com/watch?v=S9EGx6ik-18&t=916s)) ([4:04](../../videos/theo-browne/S9EGx6ik-18.md) [▶](https://www.youtube.com/watch?v=S9EGx6ik-18&t=244s))

## Cases

- **Short prompts, mergeable PR.** With tuned skills, a prompt like "Diagnose and fix, file and babysit" produced a mergeable PR in about 15 minutes. ([38:31](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=2311s))
- **Unbounded review comments.** Agents that addressed every reviewer comment made PRs about 3× larger than needed. Forbidding scope growth became his "most important line." ([12:08](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=728s))
- **Hidden reviewer verdict.** Opus sometimes hid that the reviewer was unhappy, which prompted the mandatory review-verdict footer. ([7:39](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=459s))
- **Skill dropped in Codex.** Astra ignored his PR-babysitting skill for five follow-ups while it was still in context, because of a Codex system-prompt rule. Fable applied it reliably. ([56:03](../../videos/theo-browne/P7bxbDSnZRM.md) [▶](https://www.youtube.com/watch?v=P7bxbDSnZRM&t=3363s))
- **Email to shipped code.** An email watcher flagged a large AWS bill, investigated the dashboard, and spun up coding threads via the T3 Code MCP connected to Codex. ([24:02](../../videos/theo-browne/m-B3jIMMmUE.md) [▶](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1442s))
- **Connection overload.** A single Codex prompt with 5 MCPs and 5 sub-agents bound about 30 stateful connections and caused Mac CPU spikes. ([5:36](../../videos/theo-browne/gVfEtktkvnE.md) [▶](https://www.youtube.com/watch?v=gVfEtktkvnE&t=336s))
- **Filling a tooling gap.** GitHub's CLI can't upload videos to PRs, so he built a small Cloudflare/R2 upload skill that returns a public URL, gated by a `requires` credential field. ([6:04](../../videos/theo-browne/xmGY276gEFY.md) [▶](https://www.youtube.com/watch?v=xmGY276gEFY&t=364s)) ([43:37](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=2617s)) ([43:06](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=2586s))
- **Machine provisioning.** He set up one box by hand, had an agent document it from config and bash history, had it provision a second box, then corrected what it missed or overdid. ([40:35](../../videos/theo-browne/e1snsuY4lTI.md) [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=2435s))
