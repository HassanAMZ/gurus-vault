---
topic: testing-and-debugging
gurus: [theo-browne, ai-engineer]
built: 2026-12-22
---

# Testing and debugging

Verifying that code works and finding bugs · [Theo Browne](../../cards/theo-browne.md) · [AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md)

## Latest

- 2026-12-24 · **Theo Browne** · Make agent work mergeable by letting agents run and check it themselves: support several dev servers per machine, share realistic data, and add CPU and RAM through extra machines over SSH. ([21:26](../../videos/theo-browne/vndWIXZtD1A.md) [▶](https://www.youtube.com/watch?v=vndWIXZtD1A&t=1286s))
- 2026-12-23 · **Jon Loomer** · Use AI to work out why something is broken, not only to build new things. ([6:05](../../videos/jon-loomer/2hMO-qJ8nkQ.md) [▶](https://www.youtube.com/watch?v=2hMO-qJ8nkQ&t=365s))
- 2026-11-17 · **Lauren Tan (@poteto)** · Layer formal and property-based checks onto runtime verification for difficult behavior. Her team model-checks cross-device notification flows in TLA+, uses Lean for virtualization algorithms, and tries property-based testing on UIs. ([10:47](../../videos/lauren-tan/hlmqHG-KDtw.md) [▶](https://www.youtube.com/watch?v=hlmqHG-KDtw&t=647s))
- 2026-11-17 · **Lauren Tan (@poteto)** · Let agents run the app with real debugging tools, a feature map written from the user's point of view, and a reusable, testable CLI driver. Then review the resulting videos, screenshots and diagrams. ([9:58](../../videos/lauren-tan/hlmqHG-KDtw.md) [▶](https://www.youtube.com/watch?v=hlmqHG-KDtw&t=598s))

## December 2026 update

- **Theo Browne** · Earn the right to swarms by building CPU/RAM capacity, realistic multi-OS test environments, and self-verification first. ([8:11](../../videos/theo-browne/XR8DKGE-fMM.md) [▶](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=491s))
- **AI Engineer (@aiDotEngineer)** · Require a reproducer sub-agent to attach the exact failing command and output to each bug card before running fixer and reviewer sub-agents in a loop. ([21:27](../../videos/ai-engineer/5jxA7FRxFso.md) [▶](https://www.youtube.com/watch?v=5jxA7FRxFso&t=1287s))
- **Theo Browne** · Pair autonomous swarms with release-level safety nets such as nightly channels, gradual rollouts, and feature flags. ([25:31](../../videos/theo-browne/XR8DKGE-fMM.md) [▶](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=1531s))
- **AI Engineer (@aiDotEngineer)** · High-volume agent coding creates review queues and business-logic incidents that require automated CI verification and fixing, not just passive review comments. ([5:20](../../videos/ai-engineer/d9EXwn1Eshs.md) [▶](https://www.youtube.com/watch?v=d9EXwn1Eshs&t=320s))
- **AI Engineer (@aiDotEngineer)** · Tune AI code-review agents aggressively for signal-to-noise because every false positive burns tokens and risks unintended regressions. ([6:54](../../videos/ai-engineer/d9EXwn1Eshs.md) [▶](https://www.youtube.com/watch?v=d9EXwn1Eshs&t=414s))
- **AI Engineer (@aiDotEngineer)** · Pair probabilistic AI code review with deterministic rule-based static analysis rather than replacing one with the other. ([18:12](../../videos/ai-engineer/d9EXwn1Eshs.md) [▶](https://www.youtube.com/watch?v=d9EXwn1Eshs&t=1092s))
- **AI Engineer (@aiDotEngineer)** · Commit business invariants and conditional PR-check rules into the repo so CI reviewers catch intent violations that pass unit tests. ([24:30](../../videos/ai-engineer/d9EXwn1Eshs.md) [▶](https://www.youtube.com/watch?v=d9EXwn1Eshs&t=1470s))
- **AI Engineer (@aiDotEngineer)** · Extend CI verification beyond single diffs to ticket validation, cross-repo dependency graphs, and cross-PR conflict detection. ([40:14](../../videos/ai-engineer/d9EXwn1Eshs.md) [▶](https://www.youtube.com/watch?v=d9EXwn1Eshs&t=2414s))
- **AI Engineer (@aiDotEngineer)** · Generate PR descriptions from raw branch-scoped agent traces in a fresh pass, never from the coding agent's compacted context. ([2:45](../../videos/ai-engineer/8DEN90VhnRo.md) [▶](https://www.youtube.com/watch?v=8DEN90VhnRo&t=165s))
- **AI Engineer (@aiDotEngineer)** · Always run an explicit evidence-review pass on AI-written PR descriptions—even Opus-class models make factual and ordering errors on a single pass. ([9:21](../../videos/ai-engineer/8DEN90VhnRo.md) [▶](https://www.youtube.com/watch?v=8DEN90VhnRo&t=561s))
- **AI Engineer (@aiDotEngineer)** · Deduplicate multi-source engineering signals into a single spec before writing any code. ([8:42](../../videos/ai-engineer/PEkRWqhBbl4.md) [▶](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=522s))
- **AI Engineer (@aiDotEngineer)** · Coding agents went autonomous first because software repos already provide unified context, automated tests, git history, code review, and instant rollback. ([2:18](../../videos/ai-engineer/UexsaUJzmjg.md) [▶](https://www.youtube.com/watch?v=UexsaUJzmjg&t=138s))
- **AI Engineer (@aiDotEngineer)** · Run code review in an empty context and require every finding to include a user-reachable proof. ([5:23](../../videos/ai-engineer/-ZQHi-OiED0.md) [▶](https://www.youtube.com/watch?v=-ZQHi-OiED0&t=323s))
- **AI Engineer (@aiDotEngineer)** · Shift shipping confidence from manual code reading to comprehensive automated testing. ([11:30](../../videos/ai-engineer/dhlpFrzDyoU.md) [▶](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=690s))
- **AI Engineer (@aiDotEngineer)** · Build software-factory safety through four defense-in-depth loops rather than relying on a single CI gate (*Four-Loop Safe Software Factory*). ([4:04](../../videos/ai-engineer/c3Zw3I_aowU.md) [▶](https://www.youtube.com/watch?v=c3Zw3I_aowU&t=244s))
- **AI Engineer (@aiDotEngineer)** · Stream every intermediate agent action to external observability tools when native tracing is missing. ([25:56](../../videos/ai-engineer/8y9S9nh60zQ.md) [▶](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=1556s))
- **Theo Browne** · Turn agent failures into evals: collect examples, have an agent find similar ones across your history, build fake threads from them, and test changes until the problem goes away. ([6:42](../../videos/theo-browne/DkNUoPbqdQ4.md) [▶](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=402s))
- **Theo Browne** · Make the agent build a benchmark for the exact problem first; agents will work indefinitely toward a goal they can check. ([13:53](../../videos/theo-browne/DkNUoPbqdQ4.md) [▶](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=833s))
- **Lauren Tan** · Name a broken behavior the test must catch and a harmless refactor it must survive. [Verification principles](../../cards/lauren-tan.md)

## In short

- **Give the agent a way to prove its change works, or it will skip verification.** Let it run the real app, use a browser or computer use, and attach a screenshot or video to the PR. Ask it to flag anything it couldn't confirm ([11:48](../../videos/theo-browne/TFCDWrEBaFM.md) [▶](https://www.youtube.com/watch?v=TFCDWrEBaFM&t=708s)) ([16:24](../../videos/theo-browne/TFCDWrEBaFM.md) [▶](https://www.youtube.com/watch?v=TFCDWrEBaFM&t=984s)) ([24:34](../../videos/theo-browne/ejjBbaq9RmY.md) [▶](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=1474s)) ([4:02](../../videos/theo-browne/0wemf5SZkW4.md) [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=242s)) ([16:23](../../videos/theo-browne/0wemf5SZkW4.md) [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=983s)).
- **Judge bugs by running the result, not by reading the code.** Reserve code review for architecture, wrong dependencies and missing or unneeded tests. Watch the proof videos too, because agents often present broken output as success ([22:58](../../videos/theo-browne/0wemf5SZkW4.md) [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1378s)) ([25:29](../../videos/theo-browne/0wemf5SZkW4.md) [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1529s)) ([8:44](../../videos/theo-browne/TKlOCjLMNtw.md) [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=524s)).
- **Generate lots of throwaway verification code that never ships.** Examples are one-off tests, fuzzers, debug toggles and simulations. Aim for roughly 100 lines of tests per shipped line, and up to 10,000 for critical code ([35:57](../../videos/theo-browne/hiI0Vk4NgeY.md) [▶](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=2157s)) ([30:39](../../videos/theo-browne/FsDUOUV9Vs8.md) [▶](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=1839s)) ([4:37](../../videos/theo-browne/XFSwfwiM8nk.md) [▶](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=277s)) ([9:08](../../videos/theo-browne/434cG4g5KLE.md) [▶](https://www.youtube.com/watch?v=434cG4g5KLE&t=548s)) ([12:12](../../videos/theo-browne/434cG4g5KLE.md) [▶](https://www.youtube.com/watch?v=434cG4g5KLE&t=732s)).
- **Make testing a change trivial.** Use one command or a PR label that produces a preview URL or a downloadable build. If testing takes 15-25 minutes, people and agents skip it ([35:44](../../videos/theo-browne/FsDUOUV9Vs8.md) [▶](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=2144s)) ([37:15](../../videos/theo-browne/q1D90-uGvBg.md) [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2235s)) ([41:22](../../videos/theo-browne/q1D90-uGvBg.md) [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2482s)) ([16:23](../../videos/theo-browne/0wemf5SZkW4.md) [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=983s)).
- **Prefer safety nets to guardrails.** Use frequent nightly builds for an opt-in group, 1% rollouts or QA, so a break reaches few users and gets caught fast ([19:23](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1163s)) ([44:59](../../videos/theo-browne/q1D90-uGvBg.md) [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2699s)) ([47:01](../../videos/theo-browne/q1D90-uGvBg.md) [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2821s)).
- **Before blaming the model, check the harness and the environment.** Dropped tool output, missing context and other browser tabs have all looked like model or code failures ([13:44](../../videos/theo-browne/HQlk9RGx2dk.md) [▶](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=824s)) ([16:51](../../videos/theo-browne/OBNVzWYMKbE.md) [▶](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1011s)) ([24:01](../../videos/theo-browne/TKlOCjLMNtw.md) [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=1441s)).

## By guru

### Theo Browne

- **Nov 2026: suspect the harness first, and prune tests aggressively.**
  - Missing artifacts and "hallucinations" were caused by his own adapter dropping HTML output or not sending line numbers. He says to audit the integration before blaming the model ([13:44](../../videos/theo-browne/HQlk9RGx2dk.md) [▶](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=824s)) ([16:51](../../videos/theo-browne/OBNVzWYMKbE.md) [▶](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1011s)).
  - He deleted about half of T3 Code's 11,000 tests (about 250k lines) in one PR and restored only 4, with no regressions. His reason is that useless tests push agents toward needless edge cases ([38:48](../../videos/theo-browne/GtJKFhztgdM.md) [▶](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2328s)).
- **Oct–Nov 2026: agents should verify the way a user would.**
  - For UI or complex changes, the agent runs the real app and attaches a recorded video ([11:48](../../videos/theo-browne/TFCDWrEBaFM.md) [▶](https://www.youtube.com/watch?v=TFCDWrEBaFM&t=708s)).
  - Dev-only fake model options replay pre-baked events, so full end-to-end runs cost no model tokens ([12:18](../../videos/theo-browne/TFCDWrEBaFM.md) [▶](https://www.youtube.com/watch?v=TFCDWrEBaFM&t=738s)).
  - In his view, most poor agent results come from giving the agent no way to check its own work ([16:24](../../videos/theo-browne/TFCDWrEBaFM.md) [▶](https://www.youtube.com/watch?v=TFCDWrEBaFM&t=984s)).
- **Oct 26, 2026: an explicit definition of proof and a merge gate. This is a change of mind.**
  - Proof means:
    1. Reproduce the failure.
    2. Fix it.
    3. Watch the same repro pass.
    4. Run CI.
    5. Add one test that fails without the fix.
    6. Run the app for UI changes ([17:21](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1041s)).
  - Merge requires green checks, all review bots resolved in writing, no human change requests, a current branch, and a mergeable status ([17:51](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1071s)).
  - With this gate, 27 of 32 runs merged without him looking again, with no incidents ([19:23](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1163s)).
  - On Aug 3, 2026 he had said humans should still read code before merging on most projects ([4:37](../../videos/theo-browne/XFSwfwiM8nk.md) [▶](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=277s)). By Oct 26 he trusts the gate plus safety nets instead ([17:51](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1071s)) ([19:23](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1163s)) ([19:23](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1163s)).
- **Oct 2026: cheap verification code over coverage rules.**
  - Agents can now build fuzzers and hermetic simulations that used to be too costly ([35:57](../../videos/theo-browne/hiI0Vk4NgeY.md) [▶](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=2157s)).
  - He writes about 100 lines of tests per shipped line, including a couple-thousand-line suite he never read ([30:39](../../videos/theo-browne/FsDUOUV9Vs8.md) [▶](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=1839s)).
  - He avoids hard coverage gates. At Twitch, deleting 500k lines of dead code was blocked because coverage would drop from 95% to 94% ([32:12](../../videos/theo-browne/FsDUOUV9Vs8.md) [▶](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=1932s)).
- **Sep 2026: de-risk the merge button.**
  - One command serves a PR's dev server over Tailscale ([37:15](../../videos/theo-browne/q1D90-uGvBg.md) [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2235s)).
  - A `preview:mac` label posts a desktop build link that needs no GitHub sign-in ([41:22](../../videos/theo-browne/q1D90-uGvBg.md) [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2482s)).
  - Mobile uses a remote build service with an install link ([39:49](../../videos/theo-browne/q1D90-uGvBg.md) [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2389s)).
  - Nightly builds ship every 3 hours to a few thousand opt-in users, which protects a 200k+ stable base ([44:59](../../videos/theo-browne/q1D90-uGvBg.md) [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2699s)). By Oct the cadence he cites is every 6 hours ([19:23](../../videos/theo-browne/5Bmp9cz1JN8.md) [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1163s)).
  - He doesn't look at a PR until agents are confident it's ready ([46:30](../../videos/theo-browne/q1D90-uGvBg.md) [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2790s)) ([47:01](../../videos/theo-browne/q1D90-uGvBg.md) [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2821s)).
- **Aug 2026: results over code, and a practical performance-debugging method.**
  - Agents open PRs without ever viewing the change, so a code review no longer implies anyone tested it ([4:02](../../videos/theo-browne/0wemf5SZkW4.md) [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=242s)) ([25:29](../../videos/theo-browne/0wemf5SZkW4.md) [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1529s)). Failed verification should route back to planning or implementation ([13:18](../../videos/theo-browne/0wemf5SZkW4.md) [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=798s)).
  - Web surfaces are far easier for agents to verify than Electron ([17:55](../../videos/theo-browne/0wemf5SZkW4.md) [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1075s)).
  - Keep proof artifacts out of the repo ([22:28](../../videos/theo-browne/0wemf5SZkW4.md) [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1348s)).
  - Use a Tailscale dev server loaded with a read-only snapshot of real data ([24:28](../../videos/theo-browne/0wemf5SZkW4.md) [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1468s)).
  - For GPU or compositor issues, his steps are:
    1. Use the browser task manager instead of DevTools, and close DevTools first ([6:41](../../videos/theo-browne/TKlOCjLMNtw.md) [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=401s)) ([14:52](../../videos/theo-browne/TKlOCjLMNtw.md) [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=892s)).
    2. Isolate the app in a clean browser against a trivial page ([7:13](../../videos/theo-browne/TKlOCjLMNtw.md) [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=433s)).
    3. Have the agent build toggle tooling and bisect one category at a time ([11:48](../../videos/theo-browne/TKlOCjLMNtw.md) [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=708s)) ([12:50](../../videos/theo-browne/TKlOCjLMNtw.md) [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=770s)) ([15:22](../../videos/theo-browne/TKlOCjLMNtw.md) [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=922s)).
    4. Measure after every "fix" ([8:44](../../videos/theo-browne/TKlOCjLMNtw.md) [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=524s)).
    5. Check that the fix covers every instance of the cause ([17:23](../../videos/theo-browne/TKlOCjLMNtw.md) [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=1043s)).
- **Jul 2026: simple end-to-end checks and hard limits.**
  - Two Playwright bots, one sending a chat message and one confirming it renders, out-caught almost everything at Twitch ([4:04](../../videos/theo-browne/xmGY276gEFY.md) [▶](https://www.youtube.com/watch?v=xmGY276gEFY&t=244s)).
  - Cap agent-run tests with real OS controls (cgroups via systemd-run, PID namespaces), not prompt instructions ([19:47](../../videos/theo-browne/kAjNWanR3n8.md) [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1187s)).
  - Verify that tests actually ran rather than being skipped, on every platform ([20:18](../../videos/theo-browne/kAjNWanR3n8.md) [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1218s)).
  - Unit tests miss memory leaks that appear in long-running processes ([44:25](../../videos/theo-browne/kAjNWanR3n8.md) [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=2665s)).
  - If code is too critical for AI to write, generate 100–10,000 lines of disposable verification for it and keep that code out of production ([9:08](../../videos/theo-browne/434cG4g5KLE.md) [▶](https://www.youtube.com/watch?v=434cG4g5KLE&t=548s)) ([10:11](../../videos/theo-browne/434cG4g5KLE.md) [▶](https://www.youtube.com/watch?v=434cG4g5KLE&t=611s)) ([12:12](../../videos/theo-browne/434cG4g5KLE.md) [▶](https://www.youtube.com/watch?v=434cG4g5KLE&t=732s)) ([21:52](../../videos/theo-browne/434cG4g5KLE.md) [▶](https://www.youtube.com/watch?v=434cG4g5KLE&t=1312s)).
- **May → Jul/Sep/Oct 2026: his view on rewrites shifted.**
  - May 12: a rewrite trades known bugs for unknown ones, and passing the old suite doesn't prove sameness ([10:44](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=644s)).
  - From Jul 15 on, a mechanical port is viable when a language-independent suite covers it ([10:10](../../videos/theo-browne/kAjNWanR3n8.md) [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=610s)).
  - Rewrites suit systems whose inputs and outputs can be verified ([19:21](../../videos/theo-browne/5KvY8CnBB3w.md) [▶](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=1161s)).
  - The method is to pin the reference version and require exact output match on real projects ([12:47](../../videos/theo-browne/NBCM_ZoWZo8.md) [▶](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=767s)).
  - He also uses agents for live incident debugging, one variable at a time ([17:17](../../videos/theo-browne/xjucOlb_mFM.md) [▶](https://www.youtube.com/watch?v=xjucOlb_mFM&t=1037s)).
  - Agents catch obvious planted bugs but miss subtle cross-codebase ones ([9:37](../../videos/theo-browne/rTMRlqT8Q8c.md) [▶](https://www.youtube.com/watch?v=rTMRlqT8Q8c&t=577s)).

## Cases

- **T3 Code test purge:** about 5,500 tests deleted, 4 restored, no regressions the deleted tests would have caught ([38:48](../../videos/theo-browne/GtJKFhztgdM.md) [▶](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2328s)).
- **Twitch coverage gate:** a 50k-line rewrite at 100% coverage couldn't remove 500k dead lines because total coverage would fall 1 point ([32:12](../../videos/theo-browne/FsDUOUV9Vs8.md) [▶](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=1932s)).
- **Twitch two-bot test:** a send-and-confirm chat check caught failures before almost anything else did ([4:04](../../videos/theo-browne/xmGY276gEFY.md) [▶](https://www.youtube.com/watch?v=xmGY276gEFY&t=244s)).
- **T3 Code GPU hunt:**
  - Codex's 10k-line rewrite changed nothing ([8:44](../../videos/theo-browne/TKlOCjLMNtw.md) [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=524s)).
  - A `window.__t3gpu` toggle tool cut GPU from 10–20% to about 3% and pointed at animations ([11:48](../../videos/theo-browne/TKlOCjLMNtw.md) [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=708s)) ([12:50](../../videos/theo-browne/TKlOCjLMNtw.md) [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=770s)).
  - The PR only fixed one icon ([17:23](../../videos/theo-browne/TKlOCjLMNtw.md) [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=1043s)).
  - Two idle claude.ai tabs masked the result ([24:01](../../videos/theo-browne/TKlOCjLMNtw.md) [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=1441s)).
- **Electron agent app (major AI lab):** truncated text shipped and the app lagged its web version. The root cause was the lack of an easy verification loop ([case](../../cases/theo-browne/0wemf5SZkW4-ai-coding-agent-desktop-app-electron-from-a-major--1.md), [16:53](../../videos/theo-browne/0wemf5SZkW4.md) [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1013s)).
- **Bun's Rust port:**
  - The TypeScript test suite validated both versions ([10:10](../../videos/theo-browne/kAjNWanR3n8.md) [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=610s)).
  - Tests spawned 10,000+ processes until OS limits were added ([19:47](../../videos/theo-browne/kAjNWanR3n8.md) [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1187s)).
  - Merge required 100% passing tests, checked to have really run, on every platform ([20:18](../../videos/theo-browne/kAjNWanR3n8.md) [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1218s)).
- **Gemini in T3 Code:** some errors came from the old ACP setup not sending line numbers. DeepMind audited and fixed it ([16:51](../../videos/theo-browne/OBNVzWYMKbE.md) [▶](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1011s)).
- **Financial ERP developer:** high-stakes code argues for more throwaway verification code, never merged ([case](../../cases/theo-browne/434cG4g5KLE-financial-erp-software-developer-chat-commenter-1.md), [8:38](../../videos/theo-browne/434cG4g5KLE.md) [▶](https://www.youtube.com/watch?v=434cG4g5KLE&t=518s)).
- **TS Rust port:** requiring exact output match against a pinned reference got it working in a day ([12:47](../../videos/theo-browne/NBCM_ZoWZo8.md) [▶](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=767s)).
