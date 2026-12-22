---
topic: testing-and-debugging
gurus: [theo-browne, ai-engineer]
built: 2026-12-22
---

# Testing and debugging

Verifying that code works and finding bugs · [[cards/theo-browne|Theo Browne]] · [[cards/ai-engineer|AI Engineer (@aiDotEngineer)]]

## December 2026 update

- **Theo Browne** · Earn the right to swarms by building CPU/RAM capacity, realistic multi-OS test environments, and self-verification first. ([[videos/theo-browne/XR8DKGE-fMM|8:11]] [▶](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=491s))
- **AI Engineer (@aiDotEngineer)** · Require a reproducer sub-agent to attach the exact failing command and output to each bug card before running fixer and reviewer sub-agents in a loop. ([[videos/ai-engineer/5jxA7FRxFso|21:27]] [▶](https://www.youtube.com/watch?v=5jxA7FRxFso&t=1287s))
- **Theo Browne** · Pair autonomous swarms with release-level safety nets such as nightly channels, gradual rollouts, and feature flags. ([[videos/theo-browne/XR8DKGE-fMM|25:31]] [▶](https://www.youtube.com/watch?v=XR8DKGE-fMM&t=1531s))
- **AI Engineer (@aiDotEngineer)** · High-volume agent coding creates review queues and business-logic incidents that require automated CI verification and fixing, not just passive review comments. ([[videos/ai-engineer/d9EXwn1Eshs|5:20]] [▶](https://www.youtube.com/watch?v=d9EXwn1Eshs&t=320s))
- **AI Engineer (@aiDotEngineer)** · Tune AI code-review agents aggressively for signal-to-noise because every false positive burns tokens and risks unintended regressions. ([[videos/ai-engineer/d9EXwn1Eshs|6:54]] [▶](https://www.youtube.com/watch?v=d9EXwn1Eshs&t=414s))
- **AI Engineer (@aiDotEngineer)** · Pair probabilistic AI code review with deterministic rule-based static analysis rather than replacing one with the other. ([[videos/ai-engineer/d9EXwn1Eshs|18:12]] [▶](https://www.youtube.com/watch?v=d9EXwn1Eshs&t=1092s))
- **AI Engineer (@aiDotEngineer)** · Commit business invariants and conditional PR-check rules into the repo so CI reviewers catch intent violations that pass unit tests. ([[videos/ai-engineer/d9EXwn1Eshs|24:30]] [▶](https://www.youtube.com/watch?v=d9EXwn1Eshs&t=1470s))
- **AI Engineer (@aiDotEngineer)** · Extend CI verification beyond single diffs to ticket validation, cross-repo dependency graphs, and cross-PR conflict detection. ([[videos/ai-engineer/d9EXwn1Eshs|40:14]] [▶](https://www.youtube.com/watch?v=d9EXwn1Eshs&t=2414s))
- **AI Engineer (@aiDotEngineer)** · Generate PR descriptions from raw branch-scoped agent traces in a fresh pass, never from the coding agent's compacted context. ([[videos/ai-engineer/8DEN90VhnRo|2:45]] [▶](https://www.youtube.com/watch?v=8DEN90VhnRo&t=165s))
- **AI Engineer (@aiDotEngineer)** · Always run an explicit evidence-review pass on AI-written PR descriptions—even Opus-class models make factual and ordering errors on a single pass. ([[videos/ai-engineer/8DEN90VhnRo|9:21]] [▶](https://www.youtube.com/watch?v=8DEN90VhnRo&t=561s))
- **AI Engineer (@aiDotEngineer)** · Deduplicate multi-source engineering signals into a single spec before writing any code. ([[videos/ai-engineer/PEkRWqhBbl4|8:42]] [▶](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=522s))
- **AI Engineer (@aiDotEngineer)** · Coding agents went autonomous first because software repos already provide unified context, automated tests, git history, code review, and instant rollback. ([[videos/ai-engineer/UexsaUJzmjg|2:18]] [▶](https://www.youtube.com/watch?v=UexsaUJzmjg&t=138s))
- **AI Engineer (@aiDotEngineer)** · Run code review in an empty context and require every finding to include a user-reachable proof. ([[videos/ai-engineer/-ZQHi-OiED0|5:23]] [▶](https://www.youtube.com/watch?v=-ZQHi-OiED0&t=323s))
- **AI Engineer (@aiDotEngineer)** · Shift shipping confidence from manual code reading to comprehensive automated testing. ([[videos/ai-engineer/dhlpFrzDyoU|11:30]] [▶](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=690s))
- **AI Engineer (@aiDotEngineer)** · Build software-factory safety through four defense-in-depth loops rather than relying on a single CI gate (*Four-Loop Safe Software Factory*). ([[videos/ai-engineer/c3Zw3I_aowU|4:04]] [▶](https://www.youtube.com/watch?v=c3Zw3I_aowU&t=244s))
- **AI Engineer (@aiDotEngineer)** · Stream every intermediate agent action to external observability tools when native tracing is missing. ([[videos/ai-engineer/8y9S9nh60zQ|25:56]] [▶](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=1556s))
- **Theo Browne** · Turn agent failures into evals: collect examples, have an agent find similar ones across your history, build fake threads from them, and test changes until the problem goes away. ([[videos/theo-browne/DkNUoPbqdQ4|6:42]] [▶](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=402s))
- **Theo Browne** · Make the agent build a benchmark for the exact problem first; agents will work indefinitely toward a goal they can check. ([[videos/theo-browne/DkNUoPbqdQ4|13:53]] [▶](https://www.youtube.com/watch?v=DkNUoPbqdQ4&t=833s))
- **Lauren Tan** · Name a broken behavior the test must catch and a harmless refactor it must survive. [[cards/lauren-tan|Verification principles]]

## In short

- **Give the agent a way to prove its change works, or it will skip verification.** Let it run the real app, use a browser or computer use, and attach a screenshot or video to the PR. Ask it to flag anything it couldn't confirm ([[videos/theo-browne/TFCDWrEBaFM|11:48]] [▶](https://www.youtube.com/watch?v=TFCDWrEBaFM&t=708s)) ([[videos/theo-browne/TFCDWrEBaFM|16:24]] [▶](https://www.youtube.com/watch?v=TFCDWrEBaFM&t=984s)) ([[videos/theo-browne/ejjBbaq9RmY|24:34]] [▶](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=1474s)) ([[videos/theo-browne/0wemf5SZkW4|4:02]] [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=242s)) ([[videos/theo-browne/0wemf5SZkW4|16:23]] [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=983s)).
- **Judge bugs by running the result, not by reading the code.** Reserve code review for architecture, wrong dependencies and missing or unneeded tests. Watch the proof videos too, because agents often present broken output as success ([[videos/theo-browne/0wemf5SZkW4|22:58]] [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1378s)) ([[videos/theo-browne/0wemf5SZkW4|25:29]] [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1529s)) ([[videos/theo-browne/TKlOCjLMNtw|8:44]] [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=524s)).
- **Generate lots of throwaway verification code that never ships.** Examples are one-off tests, fuzzers, debug toggles and simulations. Aim for roughly 100 lines of tests per shipped line, and up to 10,000 for critical code ([[videos/theo-browne/hiI0Vk4NgeY|35:57]] [▶](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=2157s)) ([[videos/theo-browne/FsDUOUV9Vs8|30:39]] [▶](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=1839s)) ([[videos/theo-browne/XFSwfwiM8nk|4:37]] [▶](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=277s)) ([[videos/theo-browne/434cG4g5KLE|9:08]] [▶](https://www.youtube.com/watch?v=434cG4g5KLE&t=548s)) ([[videos/theo-browne/434cG4g5KLE|12:12]] [▶](https://www.youtube.com/watch?v=434cG4g5KLE&t=732s)).
- **Make testing a change trivial.** Use one command or a PR label that produces a preview URL or a downloadable build. If testing takes 15-25 minutes, people and agents skip it ([[videos/theo-browne/FsDUOUV9Vs8|35:44]] [▶](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=2144s)) ([[videos/theo-browne/q1D90-uGvBg|37:15]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2235s)) ([[videos/theo-browne/q1D90-uGvBg|41:22]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2482s)) ([[videos/theo-browne/0wemf5SZkW4|16:23]] [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=983s)).
- **Prefer safety nets to guardrails.** Use frequent nightly builds for an opt-in group, 1% rollouts or QA, so a break reaches few users and gets caught fast ([[videos/theo-browne/5Bmp9cz1JN8|19:23]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1163s)) ([[videos/theo-browne/q1D90-uGvBg|44:59]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2699s)) ([[videos/theo-browne/q1D90-uGvBg|47:01]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2821s)).
- **Before blaming the model, check the harness and the environment.** Dropped tool output, missing context and other browser tabs have all looked like model or code failures ([[videos/theo-browne/HQlk9RGx2dk|13:44]] [▶](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=824s)) ([[videos/theo-browne/OBNVzWYMKbE|16:51]] [▶](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1011s)) ([[videos/theo-browne/TKlOCjLMNtw|24:01]] [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=1441s)).

## By guru

### Theo Browne

- **Nov 2026: suspect the harness first, and prune tests aggressively.**
  - Missing artifacts and "hallucinations" were caused by his own adapter dropping HTML output or not sending line numbers. He says to audit the integration before blaming the model ([[videos/theo-browne/HQlk9RGx2dk|13:44]] [▶](https://www.youtube.com/watch?v=HQlk9RGx2dk&t=824s)) ([[videos/theo-browne/OBNVzWYMKbE|16:51]] [▶](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1011s)).
  - He deleted about half of T3 Code's 11,000 tests (about 250k lines) in one PR and restored only 4, with no regressions. His reason is that useless tests push agents toward needless edge cases ([[videos/theo-browne/GtJKFhztgdM|38:48]] [▶](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2328s)).
- **Oct–Nov 2026: agents should verify the way a user would.**
  - For UI or complex changes, the agent runs the real app and attaches a recorded video ([[videos/theo-browne/TFCDWrEBaFM|11:48]] [▶](https://www.youtube.com/watch?v=TFCDWrEBaFM&t=708s)).
  - Dev-only fake model options replay pre-baked events, so full end-to-end runs cost no model tokens ([[videos/theo-browne/TFCDWrEBaFM|12:18]] [▶](https://www.youtube.com/watch?v=TFCDWrEBaFM&t=738s)).
  - In his view, most poor agent results come from giving the agent no way to check its own work ([[videos/theo-browne/TFCDWrEBaFM|16:24]] [▶](https://www.youtube.com/watch?v=TFCDWrEBaFM&t=984s)).
- **Oct 26, 2026: an explicit definition of proof and a merge gate. This is a change of mind.**
  - Proof means:
    1. Reproduce the failure.
    2. Fix it.
    3. Watch the same repro pass.
    4. Run CI.
    5. Add one test that fails without the fix.
    6. Run the app for UI changes ([[videos/theo-browne/5Bmp9cz1JN8|17:21]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1041s)).
  - Merge requires green checks, all review bots resolved in writing, no human change requests, a current branch, and a mergeable status ([[videos/theo-browne/5Bmp9cz1JN8|17:51]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1071s)).
  - With this gate, 27 of 32 runs merged without him looking again, with no incidents ([[videos/theo-browne/5Bmp9cz1JN8|19:23]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1163s)).
  - On Aug 3, 2026 he had said humans should still read code before merging on most projects ([[videos/theo-browne/XFSwfwiM8nk|4:37]] [▶](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=277s)). By Oct 26 he trusts the gate plus safety nets instead ([[videos/theo-browne/5Bmp9cz1JN8|17:51]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1071s)) ([[videos/theo-browne/5Bmp9cz1JN8|19:23]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1163s)) ([[videos/theo-browne/5Bmp9cz1JN8|19:23]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1163s)).
- **Oct 2026: cheap verification code over coverage rules.**
  - Agents can now build fuzzers and hermetic simulations that used to be too costly ([[videos/theo-browne/hiI0Vk4NgeY|35:57]] [▶](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=2157s)).
  - He writes about 100 lines of tests per shipped line, including a couple-thousand-line suite he never read ([[videos/theo-browne/FsDUOUV9Vs8|30:39]] [▶](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=1839s)).
  - He avoids hard coverage gates. At Twitch, deleting 500k lines of dead code was blocked because coverage would drop from 95% to 94% ([[videos/theo-browne/FsDUOUV9Vs8|32:12]] [▶](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=1932s)).
- **Sep 2026: de-risk the merge button.**
  - One command serves a PR's dev server over Tailscale ([[videos/theo-browne/q1D90-uGvBg|37:15]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2235s)).
  - A `preview:mac` label posts a desktop build link that needs no GitHub sign-in ([[videos/theo-browne/q1D90-uGvBg|41:22]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2482s)).
  - Mobile uses a remote build service with an install link ([[videos/theo-browne/q1D90-uGvBg|39:49]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2389s)).
  - Nightly builds ship every 3 hours to a few thousand opt-in users, which protects a 200k+ stable base ([[videos/theo-browne/q1D90-uGvBg|44:59]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2699s)). By Oct the cadence he cites is every 6 hours ([[videos/theo-browne/5Bmp9cz1JN8|19:23]] [▶](https://www.youtube.com/watch?v=5Bmp9cz1JN8&t=1163s)).
  - He doesn't look at a PR until agents are confident it's ready ([[videos/theo-browne/q1D90-uGvBg|46:30]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2790s)) ([[videos/theo-browne/q1D90-uGvBg|47:01]] [▶](https://www.youtube.com/watch?v=q1D90-uGvBg&t=2821s)).
- **Aug 2026: results over code, and a practical performance-debugging method.**
  - Agents open PRs without ever viewing the change, so a code review no longer implies anyone tested it ([[videos/theo-browne/0wemf5SZkW4|4:02]] [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=242s)) ([[videos/theo-browne/0wemf5SZkW4|25:29]] [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1529s)). Failed verification should route back to planning or implementation ([[videos/theo-browne/0wemf5SZkW4|13:18]] [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=798s)).
  - Web surfaces are far easier for agents to verify than Electron ([[videos/theo-browne/0wemf5SZkW4|17:55]] [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1075s)).
  - Keep proof artifacts out of the repo ([[videos/theo-browne/0wemf5SZkW4|22:28]] [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1348s)).
  - Use a Tailscale dev server loaded with a read-only snapshot of real data ([[videos/theo-browne/0wemf5SZkW4|24:28]] [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1468s)).
  - For GPU or compositor issues, his steps are:
    1. Use the browser task manager instead of DevTools, and close DevTools first ([[videos/theo-browne/TKlOCjLMNtw|6:41]] [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=401s)) ([[videos/theo-browne/TKlOCjLMNtw|14:52]] [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=892s)).
    2. Isolate the app in a clean browser against a trivial page ([[videos/theo-browne/TKlOCjLMNtw|7:13]] [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=433s)).
    3. Have the agent build toggle tooling and bisect one category at a time ([[videos/theo-browne/TKlOCjLMNtw|11:48]] [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=708s)) ([[videos/theo-browne/TKlOCjLMNtw|12:50]] [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=770s)) ([[videos/theo-browne/TKlOCjLMNtw|15:22]] [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=922s)).
    4. Measure after every "fix" ([[videos/theo-browne/TKlOCjLMNtw|8:44]] [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=524s)).
    5. Check that the fix covers every instance of the cause ([[videos/theo-browne/TKlOCjLMNtw|17:23]] [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=1043s)).
- **Jul 2026: simple end-to-end checks and hard limits.**
  - Two Playwright bots, one sending a chat message and one confirming it renders, out-caught almost everything at Twitch ([[videos/theo-browne/xmGY276gEFY|4:04]] [▶](https://www.youtube.com/watch?v=xmGY276gEFY&t=244s)).
  - Cap agent-run tests with real OS controls (cgroups via systemd-run, PID namespaces), not prompt instructions ([[videos/theo-browne/kAjNWanR3n8|19:47]] [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1187s)).
  - Verify that tests actually ran rather than being skipped, on every platform ([[videos/theo-browne/kAjNWanR3n8|20:18]] [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1218s)).
  - Unit tests miss memory leaks that appear in long-running processes ([[videos/theo-browne/kAjNWanR3n8|44:25]] [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=2665s)).
  - If code is too critical for AI to write, generate 100–10,000 lines of disposable verification for it and keep that code out of production ([[videos/theo-browne/434cG4g5KLE|9:08]] [▶](https://www.youtube.com/watch?v=434cG4g5KLE&t=548s)) ([[videos/theo-browne/434cG4g5KLE|10:11]] [▶](https://www.youtube.com/watch?v=434cG4g5KLE&t=611s)) ([[videos/theo-browne/434cG4g5KLE|12:12]] [▶](https://www.youtube.com/watch?v=434cG4g5KLE&t=732s)) ([[videos/theo-browne/434cG4g5KLE|21:52]] [▶](https://www.youtube.com/watch?v=434cG4g5KLE&t=1312s)).
- **May → Jul/Sep/Oct 2026: his view on rewrites shifted.**
  - May 12: a rewrite trades known bugs for unknown ones, and passing the old suite doesn't prove sameness ([[videos/theo-browne/gILMoijqeGA|10:44]] [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=644s)).
  - From Jul 15 on, a mechanical port is viable when a language-independent suite covers it ([[videos/theo-browne/kAjNWanR3n8|10:10]] [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=610s)).
  - Rewrites suit systems whose inputs and outputs can be verified ([[videos/theo-browne/5KvY8CnBB3w|19:21]] [▶](https://www.youtube.com/watch?v=5KvY8CnBB3w&t=1161s)).
  - The method is to pin the reference version and require exact output match on real projects ([[videos/theo-browne/NBCM_ZoWZo8|12:47]] [▶](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=767s)).
  - He also uses agents for live incident debugging, one variable at a time ([[videos/theo-browne/xjucOlb_mFM|17:17]] [▶](https://www.youtube.com/watch?v=xjucOlb_mFM&t=1037s)).
  - Agents catch obvious planted bugs but miss subtle cross-codebase ones ([[videos/theo-browne/rTMRlqT8Q8c|9:37]] [▶](https://www.youtube.com/watch?v=rTMRlqT8Q8c&t=577s)).

## Cases

- **T3 Code test purge:** about 5,500 tests deleted, 4 restored, no regressions the deleted tests would have caught ([[videos/theo-browne/GtJKFhztgdM|38:48]] [▶](https://www.youtube.com/watch?v=GtJKFhztgdM&t=2328s)).
- **Twitch coverage gate:** a 50k-line rewrite at 100% coverage couldn't remove 500k dead lines because total coverage would fall 1 point ([[videos/theo-browne/FsDUOUV9Vs8|32:12]] [▶](https://www.youtube.com/watch?v=FsDUOUV9Vs8&t=1932s)).
- **Twitch two-bot test:** a send-and-confirm chat check caught failures before almost anything else did ([[videos/theo-browne/xmGY276gEFY|4:04]] [▶](https://www.youtube.com/watch?v=xmGY276gEFY&t=244s)).
- **T3 Code GPU hunt:**
  - Codex's 10k-line rewrite changed nothing ([[videos/theo-browne/TKlOCjLMNtw|8:44]] [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=524s)).
  - A `window.__t3gpu` toggle tool cut GPU from 10–20% to about 3% and pointed at animations ([[videos/theo-browne/TKlOCjLMNtw|11:48]] [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=708s)) ([[videos/theo-browne/TKlOCjLMNtw|12:50]] [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=770s)).
  - The PR only fixed one icon ([[videos/theo-browne/TKlOCjLMNtw|17:23]] [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=1043s)).
  - Two idle claude.ai tabs masked the result ([[videos/theo-browne/TKlOCjLMNtw|24:01]] [▶](https://www.youtube.com/watch?v=TKlOCjLMNtw&t=1441s)).
- **Electron agent app (major AI lab):** truncated text shipped and the app lagged its web version. The root cause was the lack of an easy verification loop ([[cases/theo-browne/0wemf5SZkW4-ai-coding-agent-desktop-app-electron-from-a-major--1|case]], [[videos/theo-browne/0wemf5SZkW4|16:53]] [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1013s)).
- **Bun's Rust port:**
  - The TypeScript test suite validated both versions ([[videos/theo-browne/kAjNWanR3n8|10:10]] [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=610s)).
  - Tests spawned 10,000+ processes until OS limits were added ([[videos/theo-browne/kAjNWanR3n8|19:47]] [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1187s)).
  - Merge required 100% passing tests, checked to have really run, on every platform ([[videos/theo-browne/kAjNWanR3n8|20:18]] [▶](https://www.youtube.com/watch?v=kAjNWanR3n8&t=1218s)).
- **Gemini in T3 Code:** some errors came from the old ACP setup not sending line numbers. DeepMind audited and fixed it ([[videos/theo-browne/OBNVzWYMKbE|16:51]] [▶](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1011s)).
- **Financial ERP developer:** high-stakes code argues for more throwaway verification code, never merged ([[cases/theo-browne/434cG4g5KLE-financial-erp-software-developer-chat-commenter-1|case]], [[videos/theo-browne/434cG4g5KLE|8:38]] [▶](https://www.youtube.com/watch?v=434cG4g5KLE&t=518s)).
- **TS Rust port:** requiring exact output match against a pinned reference got it working in a day ([[videos/theo-browne/NBCM_ZoWZo8|12:47]] [▶](https://www.youtube.com/watch?v=NBCM_ZoWZo8&t=767s)).
