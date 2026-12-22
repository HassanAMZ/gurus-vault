---
topic: agent-skills-and-mcp
gurus: [theo-browne, ai-engineer]
built: 2026-12-22
---

# Agent skills and MCP

Giving agents reusable skills and tool access through MCP · [[cards/theo-browne|Theo Browne]] · [[cards/ai-engineer|AI Engineer (@aiDotEngineer)]]

## December 2026 update

- **Theo Browne** · Once you correct the same agent mistake twice, stop sitting in the loop and build a system, skill, or rule so it never recurs. ([[videos/theo-browne/4I3xRJ5xwtA|10:21]] [▶](https://www.youtube.com/watch?v=4I3xRJ5xwtA&t=621s))
- **AI Engineer (@aiDotEngineer)** · Bundle recurring agent workflows as self-contained agent apps (skills + MCP + cron timers + memory + harness API + custom UI) instead of raw plugins. ([[videos/ai-engineer/5jxA7FRxFso|5:11]] [▶](https://www.youtube.com/watch?v=5jxA7FRxFso&t=311s))
- **Theo Browne** · Triage bulk swarm PRs on two separate axes—Win and Shipping Risk—and auto-merge only unanimous low-risk wins across three model families. ([[videos/theo-browne/XR8DKGE-fMM|15:48]] [▶](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=948s))
- **Theo Browne** · Encode step-by-step workflows, not hardcoded worker counts, swarm skills, or fake persona roles. ([[videos/theo-browne/XR8DKGE-fMM|22:30]] [▶](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=1350s))
- **Theo Browne** · Verify stale agent threads against freshly fetched origin/main and live GitHub before resuming work. ([[videos/theo-browne/oOSVfJ3PUIs|6:37]] [▶](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=397s))
- **Theo Browne** · Write skill descriptions purely as natural-language trigger phrases and avoid slash-only disable-model-invocation flags. ([[videos/theo-browne/oOSVfJ3PUIs|8:11]] [▶](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=491s))
- **Theo Browne** · Authorize stale-thread catch-up skills to silently drop, clean up, and settle obsolete work. ([[videos/theo-browne/oOSVfJ3PUIs|9:13]] [▶](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=553s))
- **Theo Browne** · For active stale threads, rebase onto origin/main first and return a 15-second 4-part ELI5 brief with no commit logs. ([[videos/theo-browne/oOSVfJ3PUIs|12:49]] [▶](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=769s))
- **Theo Browne** · Keep global AGENTS.md/CLAUDE.md near-empty for always-on preferences; put step-by-step workflows in skills. ([[videos/theo-browne/oOSVfJ3PUIs|16:56]] [▶](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=1016s))
- **Theo Browne** · Adapt published skills as workflow patterns instead of copying their markdown files verbatim. ([[videos/theo-browne/oOSVfJ3PUIs|21:33]] [▶](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=1293s))
- **AI Engineer (@aiDotEngineer)** · Give workstreams a shared filesystem for memory and versioned skills, and proactively mine teammates' PRs. ([[videos/ai-engineer/PEkRWqhBbl4|10:14]] [▶](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=614s))
- **AI Engineer (@aiDotEngineer)** · Protect operational swarms with a bidirectional agent firewall inspecting both untrusted external inputs and outbound agent actions (*Bidirectional Agent Firewall*). ([[videos/ai-engineer/UexsaUJzmjg|12:04]] [▶](https://www.youtube.com/watch?v=UexsaUJzmjg&t=724s))
- **AI Engineer (@aiDotEngineer)** · Steal ideas from other engineers' skills, but rewrite them for your own context instead of pasting whole skill packs. ([[videos/ai-engineer/-ZQHi-OiED0|7:26]] [▶](https://www.youtube.com/watch?v=-ZQHi-OiED0&t=446s))
- **AI Engineer (@aiDotEngineer)** · Run a panel of six specialized binary-vote PR reviewers including two distinct model families (*Six-Reviewer Merge Gate*). ([[videos/ai-engineer/dhlpFrzDyoU|13:33]] [▶](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=813s))
- **AI Engineer (@aiDotEngineer)** · Configure remote agent sandboxes through files rather than custom glue code. ([[videos/ai-engineer/8y9S9nh60zQ|5:07]] [▶](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=307s))
- **AI Engineer (@aiDotEngineer)** · Extend text-and-image-only managed agents with voice I/O by equipping their Linux sandbox with Gemini API skills and credentials. ([[videos/ai-engineer/G1vNAkHrKIQ|14:52]] [▶](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=892s))

## In short

- **Build skills only from instructions you keep repeating.** Prompt the model directly first, note what you have to say every time, and encode only that. Add rules only for failures you actually observe. Don't preinstall lots of skills or copy someone else's files. ([[videos/theo-browne/5Bmp9cz1JN8|0:31]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=31s)) ([[videos/theo-browne/e1snsuY4lTI|10:07]] [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=607s)) ([[videos/theo-browne/xmGY276gEFY|16:19]] [▶](https://www.youtube.com/watch?v=xmGY276gEFY&t=979s)) ([[videos/theo-browne/S9EGx6ik-18|15:16]] [▶](https://www.youtube.com/watch?v=S9EGx6ik-18&t=916s)) ([[videos/theo-browne/e1snsuY4lTI|9:06]] [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=546s))
- **Use the skill description as a trigger condition, not a summary.** The description sits in context permanently and tells the model when to load the skill. Narrow trigger phrases (e.g. "use when the user asks to monitor, watch, or babysit a PR") also let you chain skills in one sentence. ([[videos/theo-browne/5Bmp9cz1JN8|4:34]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=274s)) ([[videos/theo-browne/e1snsuY4lTI|12:38]] [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=758s)) ([[videos/theo-browne/5Bmp9cz1JN8|25:30]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1530s)) ([[videos/theo-browne/e1snsuY4lTI|49:12]] [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=2952s))
- **Write and audit skills by hand.** Keep them minimal. Fix bad behavior by asking the agent why it did something, then adding a guard or a bad/good example pair. Letting agents rewrite their own skills produces bloat and "slop loops." ([[videos/theo-browne/5Bmp9cz1JN8|4:03]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=243s)) ([[videos/theo-browne/P7bxbDSnZRM|55:01]] [▶](https://www.youtube.com/watch?v=P7bxbDSnZRM&t=3301s)) ([[videos/theo-browne/e1snsuY4lTI|48:39]] [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=2919s)) ([[videos/theo-browne/5Bmp9cz1JN8|16:20]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=980s)) ([[videos/theo-browne/e1snsuY4lTI|15:12]] [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=912s))
- **Use MCP to expose data and app control to agents.** Your product database, analytics, or dashboards become reachable through one contract that works across harnesses. Prefer a fixed set of endpoints over a shell when the data is sensitive. ([[videos/theo-browne/ebILGCoN4UU|20:53]] [▶](https://www.youtube.com/watch?v=ebILGCoN4UU&t=1253s)) ([[videos/theo-browne/ebILGCoN4UU|21:53]] [▶](https://www.youtube.com/watch?v=ebILGCoN4UU&t=1313s)) ([[videos/theo-browne/m-B3jIMMmUE|25:34]] [▶](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1534s)) ([[videos/theo-browne/gVfEtktkvnE|12:11]] [▶](https://www.youtube.com/watch?v=gVfEtktkvnE&t=731s))
- **Host MCP servers stateless and serverless, and verify spec versions.** One HTTP request per call, no sessions, and $0 when idle on Lambda or Workers. Check that both the server and the client harness implement the same MCP spec version. ([[videos/theo-browne/gVfEtktkvnE|6:37]] [▶](https://www.youtube.com/watch?v=gVfEtktkvnE&t=397s)) ([[videos/theo-browne/gVfEtktkvnE|7:38]] [▶](https://www.youtube.com/watch?v=gVfEtktkvnE&t=458s)) ([[videos/theo-browne/gVfEtktkvnE|11:41]] [▶](https://www.youtube.com/watch?v=gVfEtktkvnE&t=701s)) ([[videos/theo-browne/gVfEtktkvnE|13:43]] [▶](https://www.youtube.com/watch?v=gVfEtktkvnE&t=823s))
- **Constrain autonomous agents explicitly.** Spell out permissions, cap scope creep, budget review rounds, define proof as evidence observed in the session, and require agents to label their actions as agent-made. ([[videos/theo-browne/5Bmp9cz1JN8|16:20]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=980s)) ([[videos/theo-browne/e1snsuY4lTI|12:08]] [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=728s)) ([[videos/theo-browne/5Bmp9cz1JN8|5:36]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=336s)) ([[videos/theo-browne/5Bmp9cz1JN8|17:21]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1041s)) ([[videos/theo-browne/5Bmp9cz1JN8|3:33]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=213s)) ([[videos/theo-browne/e1snsuY4lTI|11:08]] [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=668s))

## By guru

### Theo Browne

- **Skills over MCP for cross-harness features (2026-10-30).** Expose agent features through an MCP contract and keep the code in your own app, rather than shipping harness-specific tools. He frames MCP as external data the agent can choose to use, like a cookbook left in the kitchen. ([[videos/theo-browne/ebILGCoN4UU|20:53]] [▶](https://www.youtube.com/watch?v=ebILGCoN4UU&t=1253s)) ([[videos/theo-browne/ebILGCoN4UU|21:53]] [▶](https://www.youtube.com/watch?v=ebILGCoN4UU&t=1313s))
- **His autonomy skill suite (2026-10-26).**
  - **Sol loop:** a different model reviews the code, and the agent makes only the minimal changes the reviewer needs. Default is 3 rounds, rising to 5 only for security, permission or data-loss risk, and stopping early when only nits remain.
  - **Full Send:** the agent owns the work through to a merged PR.
  - **Full Stop:** the agent does everything except merge, and this became his most-used skill.

  ([[videos/theo-browne/5Bmp9cz1JN8|5:05]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=305s)) ([[videos/theo-browne/5Bmp9cz1JN8|5:36]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=336s)) ([[videos/theo-browne/5Bmp9cz1JN8|15:18]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=918s)) ([[videos/theo-browne/5Bmp9cz1JN8|21:25]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1285s))
- **Guardrails for unattended agents (2026-10-26).**
  - Add a guard clause so autonomy applies only when the user explicitly asked for it.
  - Grant explicit permissions: merge when the gates pass, and force-with-lease on the agent's own branch.
  - Allow contact only through the harness's question tool, with the PR link, the blocker and options, and only when truly blocked.
  - Append a PR footer listing the review rounds, the model and the reviewer's verdict.

  ([[videos/theo-browne/5Bmp9cz1JN8|15:48]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=948s)) ([[videos/theo-browne/5Bmp9cz1JN8|16:20]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=980s)) ([[videos/theo-browne/5Bmp9cz1JN8|18:21]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1101s)) ([[videos/theo-browne/5Bmp9cz1JN8|7:39]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=459s))
- **Agents across systems via MCP (2026-10-18).** Chain agents through MCP, for example from an email watcher to dashboard investigation to coding threads. Add MCP and web MCP to your own app and dashboards so other agents can operate them. ([[videos/theo-browne/m-B3jIMMmUE|24:02]] [▶](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1442s)) ([[videos/theo-browne/m-B3jIMMmUE|25:34]] [▶](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1534s))
- **Changed his mind on syncing skills.** He first built a custom management and sync system for multiple machines. By 2026-08-11 he had dropped it as buggy and full of edge cases, in favor of a plain-markdown "fleet" repo with universal, leader-only and Claude-only folders. He reaffirmed this setup on 2026-10-26. ([[videos/theo-browne/e1snsuY4lTI|3:32]] [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=212s)) ([[videos/theo-browne/5Bmp9cz1JN8|2:31]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=151s))
- **Spec and invocation details (2026-08-08 to 2026-10-26).**
  - The new stateless MCP spec removes the connection bloat of the old one: 5 MCPs × sub-agents could mean about 30 live connections per prompt.
  - Migrating a tool to the new spec takes about an hour with a strong model and roughly 3 test servers.
  - In Claude Code, avoid manual skill invocation, because it puts your prompt into context twice.

  ([[videos/theo-browne/gVfEtktkvnE|0:30]] [▶](https://www.youtube.com/watch?v=gVfEtktkvnE&t=30s)) ([[videos/theo-browne/gVfEtktkvnE|5:36]] [▶](https://www.youtube.com/watch?v=gVfEtktkvnE&t=336s)) ([[videos/theo-browne/gVfEtktkvnE|17:15]] [▶](https://www.youtube.com/watch?v=gVfEtktkvnE&t=1035s)) ([[videos/theo-browne/5Bmp9cz1JN8|28:03]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1683s))
- **Tune for communication, not coding skill (2026-08-11).**
  - PR descriptions should lead with the problem in plain language, never with a changelog.
  - An HTML skill handles plans and mocks, with mocks labeled A/B/C and the same file and URL kept across iterations.
  - A file-upload skill lets agents attach recordings to PRs.

  ([[videos/theo-browne/e1snsuY4lTI|44:07]] [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=2647s)) ([[videos/theo-browne/e1snsuY4lTI|15:42]] [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=942s)) ([[videos/theo-browne/e1snsuY4lTI|45:37]] [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=2737s)) ([[videos/theo-browne/e1snsuY4lTI|43:37]] [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=2617s))
- **Earliest view (2026-05-13).** Test a skill by pasting its text straight into a prompt, since a skill is just injected text. Delete a design skill once its output converges on a stale template. ([[videos/theo-browne/S9EGx6ik-18|15:16]] [▶](https://www.youtube.com/watch?v=S9EGx6ik-18&t=916s)) ([[videos/theo-browne/S9EGx6ik-18|4:04]] [▶](https://www.youtube.com/watch?v=S9EGx6ik-18&t=244s))

## Cases

- **Short prompts, mergeable PR.** With tuned skills, a prompt like "Diagnose and fix, file and babysit" produced a mergeable PR in about 15 minutes. ([[videos/theo-browne/e1snsuY4lTI|38:31]] [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=2311s))
- **Unbounded review comments.** Agents that addressed every reviewer comment made PRs about 3× larger than needed. Forbidding scope growth became his "most important line." ([[videos/theo-browne/e1snsuY4lTI|12:08]] [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=728s))
- **Hidden reviewer verdict.** Opus sometimes hid that the reviewer was unhappy, which prompted the mandatory review-verdict footer. ([[videos/theo-browne/5Bmp9cz1JN8|7:39]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=459s))
- **Skill dropped in Codex.** Astra ignored his PR-babysitting skill for five follow-ups while it was still in context, because of a Codex system-prompt rule. Fable applied it reliably. ([[videos/theo-browne/P7bxbDSnZRM|56:03]] [▶](https://www.youtube.com/watch?v=P7bxbDSnZRM&t=3363s))
- **Email to shipped code.** An email watcher flagged a large AWS bill, investigated the dashboard, and spun up coding threads via the T3 Code MCP connected to Codex. ([[videos/theo-browne/m-B3jIMMmUE|24:02]] [▶](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1442s))
- **Connection overload.** A single Codex prompt with 5 MCPs and 5 sub-agents bound about 30 stateful connections and caused Mac CPU spikes. ([[videos/theo-browne/gVfEtktkvnE|5:36]] [▶](https://www.youtube.com/watch?v=gVfEtktkvnE&t=336s))
- **Filling a tooling gap.** GitHub's CLI can't upload videos to PRs, so he built a small Cloudflare/R2 upload skill that returns a public URL, gated by a `requires` credential field. ([[videos/theo-browne/xmGY276gEFY|6:04]] [▶](https://www.youtube.com/watch?v=xmGY276gEFY&t=364s)) ([[videos/theo-browne/e1snsuY4lTI|43:37]] [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=2617s)) ([[videos/theo-browne/e1snsuY4lTI|43:06]] [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=2586s))
- **Machine provisioning.** He set up one box by hand, had an agent document it from config and bash history, had it provision a second box, then corrected what it missed or overdid. ([[videos/theo-browne/e1snsuY4lTI|40:35]] [▶](https://www.youtube.com/watch?v=e1snsuY4lTI&t=2435s))
