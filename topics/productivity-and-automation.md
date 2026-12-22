---
topic: productivity-and-automation
gurus: [theo-browne, ai-engineer]
built: 2026-12-22
---

# Productivity and automation

Automating work and improving daily workflows · [[cards/theo-browne|Theo Browne]] · [[cards/ai-engineer|AI Engineer (@aiDotEngineer)]]

## December 2026 update

- **Theo Browne** · Once you correct the same agent mistake twice, stop sitting in the loop and build a system, skill, or rule so it never recurs. ([[videos/theo-browne/4I3xRJ5xwtA|10:21]] [▶](https://www.youtube.com/watch?v=4I3xRJ5xwtA&t=621s))
- **AI Engineer (@aiDotEngineer)** · Match the agent UI to the workflow—lists, queues, Kanban boards, and pipelines beat chat windows for batch work. ([[videos/ai-engineer/5jxA7FRxFso|3:05]] [▶](https://www.youtube.com/watch?v=5jxA7FRxFso&t=185s))
- **Theo Browne** · Flat thread groups break multi-agent orchestration because child updates interrupt user replies on equal footing. ([[videos/theo-browne/8m89zd891xo|10:43]] [▶](https://www.youtube.com/watch?v=8m89zd891xo&t=643s))
- **AI Engineer (@aiDotEngineer)** · Split high-volume issue backlogs into an autonomous bug reproduction/fix pipeline and a human-decision feature triage lane. ([[videos/ai-engineer/5jxA7FRxFso|6:12]] [▶](https://www.youtube.com/watch?v=5jxA7FRxFso&t=372s))
- **Theo Browne** · Verify stale agent threads against freshly fetched origin/main and live GitHub before resuming work. ([[videos/theo-browne/oOSVfJ3PUIs|6:37]] [▶](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=397s))
- **AI Engineer (@aiDotEngineer) (case)** · Open-source agent harness repo receiving ~195 GitHub issues/day (AWS Kiro Crew): Humans could not manually triage nearly 200 daily incoming bug reports and feature requests. -> Run a label-driven Backlog Factory app inside Kiro Crew that autonomously reproduces, fixes, and loops-reviews bugs while routing feature requests to a human "needs your opinion" lane for 5-Whys prioritization. ([[cases/ai-engineer/5jxA7FRxFso-open-source-agent-harness-repo-receiving-195-githu-1|case]], [[videos/ai-engineer/5jxA7FRxFso|6:12]] [▶](https://www.youtube.com/watch?v=5jxA7FRxFso&t=372s))
- **Theo Browne** · Authorize stale-thread catch-up skills to silently drop, clean up, and settle obsolete work. ([[videos/theo-browne/oOSVfJ3PUIs|9:13]] [▶](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=553s))
- **AI Engineer (@aiDotEngineer)** · The hardest part of autonomous product agents is suppressing low-value output so humans only see what deserves attention. ([[videos/ai-engineer/bQp756z71R0|8:58]] [▶](https://www.youtube.com/watch?v=bQp756z71R0&t=538s))
- **Theo Browne** · For active stale threads, rebase onto origin/main first and return a 15-second 4-part ELI5 brief with no commit logs. ([[videos/theo-browne/oOSVfJ3PUIs|12:49]] [▶](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=769s))
- **AI Engineer (@aiDotEngineer)** · Give scheduled background scouts durable markdown memory and meta-scouts that audit other scouts. ([[videos/ai-engineer/bQp756z71R0|18:20]] [▶](https://www.youtube.com/watch?v=bQp756z71R0&t=1100s))
- **AI Engineer (@aiDotEngineer)** · Ramp coding-agent autonomy one checkpoint at a time instead of handing over full lights-out control on day one (*Software Factory Loop*). ([[videos/ai-engineer/PEkRWqhBbl4|0:01]] [▶](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=1s))
- **AI Engineer (@aiDotEngineer)** · Structure operational swarms on a uniform loop: cron or event trigger, fan-out to one agent per surface area, anomaly judgment, and Slack escalation to the right human owner (*One Surface Per Agent*). ([[videos/ai-engineer/UexsaUJzmjg|3:51]] [▶](https://www.youtube.com/watch?v=UexsaUJzmjg&t=231s))
- **AI Engineer (@aiDotEngineer)** · Split diff stats into separate buckets for production code, tests, and evals to spot agent bloat instantly. ([[videos/ai-engineer/-ZQHi-OiED0|2:50]] [▶](https://www.youtube.com/watch?v=-ZQHi-OiED0&t=170s))
- **AI Engineer (@aiDotEngineer)** · Redesign your software development workflow around AI instead of bolting agents onto existing phases. ([[videos/ai-engineer/dhlpFrzDyoU|0:46]] [▶](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=46s))
- **AI Engineer (@aiDotEngineer)** · Expect automation to migrate across every successive SDLC bottleneck as coding becomes abundant. ([[videos/ai-engineer/c3Zw3I_aowU|2:32]] [▶](https://www.youtube.com/watch?v=c3Zw3I_aowU&t=152s))
- **AI Engineer (@aiDotEngineer)** · Extend text-and-image-only managed agents with voice I/O by equipping their Linux sandbox with Gemini API skills and credentials. ([[videos/ai-engineer/G1vNAkHrKIQ|14:52]] [▶](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=892s))
- **Theo Browne** · When a model's output can't be shipped directly, use its screenshots as design references for other models to build against. ([[videos/theo-browne/yvVo3eq0UKE|8:06]] [▶](https://www.youtube.com/watch?v=yvVo3eq0UKE&t=486s))

## In short

- **Hand agents whole chains of work, not single steps.** List every manual step before and after the agent's part (cloning, building, testing, committing, opening the PR, pasting review comments) and delegate each one. ([[videos/theo-browne/NvVbCqDgfCs|19:31]] [▶](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1171s)) ([[videos/theo-browne/iJVJwmCKW9o|16:53]] [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1013s)) ([[videos/theo-browne/NvVbCqDgfCs|31:43]] [▶](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1903s))
- **Launch work and walk away.** Queue tasks before their prerequisites finish, run slow high-effort models in the background, ignore running threads, and check in only at start and finish. Task length then stops deciding when work gets done. ([[videos/theo-browne/m-B3jIMMmUE|10:08]] [▶](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=608s)) ([[videos/theo-browne/NvVbCqDgfCs|15:56]] [▶](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=956s)) ([[videos/theo-browne/NvVbCqDgfCs|23:03]] [▶](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1383s)) ([[videos/theo-browne/q1D90-uGvBg|10:44]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=644s))
- **Turn recurring fixes and frictions into permanent automation.** Examples are lint rules, CI steps, simple end-to-end checks, and tooling for whatever makes you hesitate to merge. Each speedup multiplies across every parallel agent. ([[videos/theo-browne/q1D90-uGvBg|43:26]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2606s)) ([[videos/theo-browne/xmGY276gEFY|4:04]] [▶](https://www.youtube.com/watch?v=xmGY276gEFY&t=244s)) ([[videos/theo-browne/xmGY276gEFY|5:04]] [▶](https://www.youtube.com/watch?v=xmGY276gEFY&t=304s)) ([[videos/theo-browne/xmGY276gEFY|8:07]] [▶](https://www.youtube.com/watch?v=xmGY276gEFY&t=487s))
- **Expect the bottleneck to move, not disappear.** Once generation is cheap, human review, prioritization, and steering become the constraint. Use agent-on-agent review first, then budget about 10 minutes of human steering per step. ([[videos/theo-browne/iJVJwmCKW9o|17:24]] [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1044s)) ([[videos/theo-browne/xjucOlb_mFM|7:07]] [▶](https://www.youtube.com/watch?v=xjucOlb_mFM&t=427s)) ([[videos/theo-browne/xjucOlb_mFM|22:22]] [▶](https://www.youtube.com/watch?v=xjucOlb_mFM&t=1342s)) ([[videos/theo-browne/xjucOlb_mFM|29:00]] [▶](https://www.youtube.com/watch?v=xjucOlb_mFM&t=1740s))
- **Cheap prompts make small tools and experiments worth doing.** This covers one-off scripts, niche automations, scheduled watchers, and product ideas you've shelved for years. ([[videos/theo-browne/TDoXk7o3rxs|19:34]] [▶](https://www.youtube.com/watch?v=TDoXk7o3rxs&t=1174s)) ([[videos/theo-browne/m-B3jIMMmUE|10:38]] [▶](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=638s)) ([[videos/theo-browne/xmGY276gEFY|8:37]] [▶](https://www.youtube.com/watch?v=xmGY276gEFY&t=517s)) ([[videos/theo-browne/iJVJwmCKW9o|15:51]] [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=951s))

## By guru

### Theo Browne
- **AI speedups are real but self-reported.** He relays Anthropic staff self-reports of about 5× productivity with the released Mythos model and about 12× with an internal model. He treats this as a speed edge, not evidence of autonomous self-improvement (Nov 2026). ([[videos/theo-browne/B2rFx4Fy1us|33:55]] [▶](https://www.youtube.com/watch?v=B2rFx4Fy1us&t=2035s))
- **Automating recurring implementation work frees room to test ideas.** He says he has now built most projects he'd contemplated for over a decade (Nov 2026). ([[videos/theo-browne/TDoXk7o3rxs|19:34]] [▶](https://www.youtube.com/watch?v=TDoXk7o3rxs&t=1174s))
- **Alternate between product work and platform work.** When a feature is harder than it should be, stop, fix the platform, then return to the feature. As a solo dev his PRs ran about 50/50, and he calls this his biggest career level-up (Nov 2026). ([[videos/theo-browne/GtJKFhztgdM|21:57]] [▶](https://www.youtube.com/watch?v=GtJKFhztgdM&t=1317s))
- **Token budget matters more than headcount.** One top agentic engineer with unlimited tokens would out-produce 26 staff engineers with $0 in tokens (Oct 2026). ([[videos/theo-browne/FHGfSjDGUIw|8:13]] [▶](https://www.youtube.com/watch?v=FHGfSjDGUIw&t=493s))
- **Delegate anything that costs only a prompt** (Oct 2026):
  - Run slow, high-effort models in the background.
  - Build throwaway tools, such as a bug-specific visualizer or a script merging two music-history exports.
  - Query an AI assistant across all your inboxes instead of checking them manually. ([[videos/theo-browne/m-B3jIMMmUE|10:08]] [▶](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=608s)) ([[videos/theo-browne/m-B3jIMMmUE|10:38]] [▶](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=638s)) ([[videos/theo-browne/m-B3jIMMmUE|23:30]] [▶](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1410s))
- **Widen the agent's window on both ends** (Sep 2026):
  - Bring it in earlier, at the raw-idea stage.
  - Let it run longer before it needs you.
  - Hand off tasks before their prerequisites finish ("when this download completes, copy it to machine X").
  - Work through your daily friction list one item at a time.
  - Small ergonomics count too: he leaves windows slightly un-maximized so he can switch apps with one mouse click. ([[videos/theo-browne/NvVbCqDgfCs|5:35]] [▶](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=335s)) ([[videos/theo-browne/NvVbCqDgfCs|15:56]] [▶](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=956s)) ([[videos/theo-browne/NvVbCqDgfCs|27:07]] [▶](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1627s)) ([[videos/theo-browne/NvVbCqDgfCs|31:43]] [▶](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1903s)) ([[videos/theo-browne/NvVbCqDgfCs|36:20]] [▶](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=2180s))
- **Thread hygiene** (Sep 2026):
  - Spin up a thread the moment you notice a bug.
  - Have an agent audit something before you invest effort testing it.
  - Ask for an explain-like-I'm-five version when output is hard to read.
  - Rarely reopen old threads; start fresh.
  - Manage the sidebar like an inbox: settle finished threads, snooze the rest.
  - Turn every source of merge hesitation into tooling. He says this more than doubled his throughput while on vacation. ([[videos/theo-browne/q1D90-uGvBg|10:44]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=644s)) ([[videos/theo-browne/q1D90-uGvBg|12:15]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=735s)) ([[videos/theo-browne/q1D90-uGvBg|18:28]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=1108s)) ([[videos/theo-browne/q1D90-uGvBg|19:28]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=1168s)) ([[videos/theo-browne/q1D90-uGvBg|20:30]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=1230s)) ([[videos/theo-browne/q1D90-uGvBg|22:03]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=1323s)) ([[videos/theo-browne/q1D90-uGvBg|43:26]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2606s))
- **Automate loops and checks, but humans still set up the pipeline** (Jun–Aug 2026):
  - Run a heartbeat every 5–10 minutes that checks threads, reviews new commits, and pulls main.
  - Run scheduled digests and watchers.
  - Turn repeated fixes into lint/CI rules, including niche 400-line rules that were never worth hand-coding.
  - Keep a human doing the engineering setup for pipelines like bug report → repro → fix. ([[videos/theo-browne/0wemf5SZkW4|32:35]] [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1955s)) ([[videos/theo-browne/xmGY276gEFY|5:04]] [▶](https://www.youtube.com/watch?v=xmGY276gEFY&t=304s)) ([[videos/theo-browne/xmGY276gEFY|8:07]] [▶](https://www.youtube.com/watch?v=xmGY276gEFY&t=487s)) ([[videos/theo-browne/xmGY276gEFY|8:37]] [▶](https://www.youtube.com/watch?v=xmGY276gEFY&t=517s)) ([[videos/theo-browne/iJVJwmCKW9o|12:47]] [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=767s)) ([[videos/theo-browne/iJVJwmCKW9o|15:51]] [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=951s))
- **Review and steering are the new constraint** (Jun 2026):
  - Don't read agent code until another agent has reviewed it.
  - Steer long agent runs with about 10-minute check-ins.
  - Plan review capacity before scaling output, because Amdahl's law applies to organizations.
  - The hard part of execution is now persistence when the "slot machine" keeps missing. ([[videos/theo-browne/iJVJwmCKW9o|17:24]] [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=1044s)) ([[videos/theo-browne/xjucOlb_mFM|7:07]] [▶](https://www.youtube.com/watch?v=xjucOlb_mFM&t=427s)) ([[videos/theo-browne/xjucOlb_mFM|22:22]] [▶](https://www.youtube.com/watch?v=xjucOlb_mFM&t=1342s)) ([[videos/theo-browne/xjucOlb_mFM|29:00]] [▶](https://www.youtube.com/watch?v=xjucOlb_mFM&t=1740s)) ([[videos/theo-browne/xjucOlb_mFM|24:24]] [▶](https://www.youtube.com/watch?v=xjucOlb_mFM&t=1464s))

*No reversals of view are recorded. His workflow did evolve, though: by Sep 2026 he had stopped doing the pre- and post-agent steps himself. ([[videos/theo-browne/NvVbCqDgfCs|19:31]] [▶](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1171s))*

## Cases

- **Overnight heartbeat loop:** started at 2:29 a.m., it had four stacked PRs reviewed and merged by 6:50 a.m. ([[videos/theo-browne/iJVJwmCKW9o|12:47]] [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=767s))
- **Email via AI:** across five inboxes, his checking dropped from about 10 times a day to about once a day. ([[videos/theo-browne/m-B3jIMMmUE|23:30]] [▶](https://www.youtube.com/watch?v=m-B3jIMMmUE&t=1410s))
- **Twitch two-bot test:** one Playwright bot sends a chat message and another confirms it renders. This trivial check caught failures before almost anything else did. ([[videos/theo-browne/xmGY276gEFY|4:04]] [▶](https://www.youtube.com/watch?v=xmGY276gEFY&t=244s))
- **Deal watcher:** a scheduled loop flagged a new Verizon hotspot plan early and posted it to Discord on its own. ([[videos/theo-browne/iJVJwmCKW9o|15:51]] [▶](https://www.youtube.com/watch?v=iJVJwmCKW9o&t=951s))
- **Throughput while away:** removing merge frictions more than doubled his output while he was on vacation. ([[videos/theo-browne/q1D90-uGvBg|43:26]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2606s))
- **Platform/product split:** half his solo PRs had no visible user impact but made the other half much easier to land. ([[videos/theo-browne/GtJKFhztgdM|21:57]] [▶](https://www.youtube.com/watch?v=GtJKFhztgdM&t=1317s))
- **Postponed tasks:** before letting agents absorb the waiting, hour-long tasks got postponed forever whenever a meeting was 40 minutes away. ([[videos/theo-browne/NvVbCqDgfCs|23:03]] [▶](https://www.youtube.com/watch?v=NvVbCqDgfCs&t=1383s))
