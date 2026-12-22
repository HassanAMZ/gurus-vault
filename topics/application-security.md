---
topic: application-security
gurus: [theo-browne, ai-engineer]
built: 2026-12-22
---

# Application security

Securing code, secrets and API keys · [[cards/theo-browne|Theo Browne]] · [[cards/ai-engineer|AI Engineer (@aiDotEngineer)]]

## December 2026 update

- **Theo Browne** · Never steal harness OAuth tokens or call undocumented lab endpoints to unlock features like cloud voice. ([[videos/theo-browne/8m89zd891xo|6:06]] [▶](https://www.youtube.com/watch?v=8m89zd891xo&t=366s))
- **AI Engineer (@aiDotEngineer)** · Pair probabilistic AI code review with deterministic rule-based static analysis rather than replacing one with the other. ([[videos/ai-engineer/d9EXwn1Eshs|18:12]] [▶](https://www.youtube.com/watch?v=d9EXwn1Eshs&t=1092s))
- **Theo Browne** · Never trust full-screen GUI computer use around sensitive windows or live screens without isolation. ([[videos/theo-browne/UJMrCTgJi0I|18:52]] [▶](https://www.youtube.com/watch?v=UJMrCTgJi0I&t=1132s))
- **AI Engineer (@aiDotEngineer)** · Encode high-blast-radius review standards into a named multi-model trigger that deduplicates findings before you read the PR. ([[videos/ai-engineer/G5HSZdJKzCQ|10:51]] [▶](https://www.youtube.com/watch?v=G5HSZdJKzCQ&t=651s))
- **AI Engineer (@aiDotEngineer)** · Continuously red-team your own products with multi-agent security fleets because attackers already use frontier models. ([[videos/ai-engineer/G5HSZdJKzCQ|38:36]] [▶](https://www.youtube.com/watch?v=G5HSZdJKzCQ&t=2316s))
- **AI Engineer (@aiDotEngineer)** · Treat harness tool policies and OS/VM sandboxes as defense in depth—policies steer across harnesses, sandboxes hard-block dangerous actions. ([[videos/ai-engineer/TqWEJhxcWzk|52:51]] [▶](https://www.youtube.com/watch?v=TqWEJhxcWzk&t=3171s))
- **AI Engineer (@aiDotEngineer) (case)** · Open-source meta-harness repo receiving ~4,400 PRs/month (Databricks Omnigent): Human maintainers could not manually triage, reproduce, and review thousands of monthly PRs and issues while enforcing uniform security checks across Claude Code and Codex. -> Run declarative YAML multi-harness reviews (Claude Code + Codex), auto-triage/reproduction feeding an OmniResolve PR agent, and defense-in-depth tool policies plus isolated ephemeral sandboxes. ([[cases/ai-engineer/TqWEJhxcWzk-open-source-meta-harness-repo-receiving-4-400-prs--1|case]], [[videos/ai-engineer/TqWEJhxcWzk|1:14]] [▶](https://www.youtube.com/watch?v=TqWEJhxcWzk&t=74s))
- **AI Engineer (@aiDotEngineer)** · Separate compute into reusable, governable sandbox environments rather than running parallel agents on one shared machine (*Environments*). ([[videos/ai-engineer/PEkRWqhBbl4|6:09]] [▶](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=369s))
- **AI Engineer (@aiDotEngineer)** · Build automated agentic defense because attackers already run agent swarms faster than human patch cycles. ([[videos/ai-engineer/UexsaUJzmjg|5:53]] [▶](https://www.youtube.com/watch?v=UexsaUJzmjg&t=353s))
- **AI Engineer (@aiDotEngineer)** · Enforce an agentic post-merge release gate and three-tier continuous security scanning. ([[videos/ai-engineer/dhlpFrzDyoU|15:36]] [▶](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=936s))
- **AI Engineer (@aiDotEngineer)** · Add cross-repo impact checks, cross-PR conflict detection, and live E2E browser testing to automated PR gates (*PR Checks Loop*). ([[videos/ai-engineer/c3Zw3I_aowU|6:39]] [▶](https://www.youtube.com/watch?v=c3Zw3I_aowU&t=399s))
- **AI Engineer (@aiDotEngineer)** · Never place real API keys or OAuth tokens inside an agent's execution sandbox. ([[videos/ai-engineer/8y9S9nh60zQ|29:00]] [▶](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=1740s))
- **AI Engineer (@aiDotEngineer)** · Use ephemeral tokens to connect client applications directly to stateful real-time voice WebSockets. ([[videos/ai-engineer/G1vNAkHrKIQ|24:27]] [▶](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=1467s))

## In short

- **Patch fast; the safe window after a public fix is now close to zero.** Attackers, often using AI, rebuild exploits from public patch diffs and scan every commit for quiet security fixes. Update your OS and core frameworks (Next.js, React, Node) promptly, but wait about a day before installing brand-new package versions in case they are supply-chain attacks. ([[videos/theo-browne/USeyDcWyVCc|6:36]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=396s)) ([[videos/theo-browne/cOxC0t8DqYk|6:11]] [▶](https://www.youtube.com/watch?v=cOxC0t8DqYk&t=371s)) ([[videos/theo-browne/M_HxHr7du5M|8:39]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=519s)) ([[videos/theo-browne/M_HxHr7du5M|31:41]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1901s))
- **Handle API keys tightly.** Scope each key separately, store it carefully, and make it quick to revoke. Delete forgotten keys and actually watch spend on accounts you rarely check. Keys stored in someone else's dashboard were drained for $400–$3,000 within minutes of a breach. ([[videos/theo-browne/USeyDcWyVCc|15:47]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=947s)) ([[videos/theo-browne/USeyDcWyVCc|25:30]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1530s)) ([[videos/theo-browne/USeyDcWyVCc|29:01]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1741s))
- **Audit your own code with AI before attackers do.** Keep a fallback model (open-weight or self-hosted), because frontier models often refuse defensive security work. ([[videos/theo-browne/XFSwfwiM8nk|8:39]] [▶](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=519s)) ([[videos/theo-browne/Y8cY1DEURtE|7:39]] [▶](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=459s)) ([[videos/theo-browne/32iH1WBJbJo|10:09]] [▶](https://www.youtube.com/watch?v=32iH1WBJbJo&t=609s)) ([[videos/theo-browne/OBNVzWYMKbE|21:27]] [▶](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1287s))
- **Treat the supply chain as an attack surface.** That includes every npx/uvx command, CI caching and PR-triggered publish workflows, and internal package proxies. ([[videos/theo-browne/M_HxHr7du5M|11:45]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=705s)) ([[videos/theo-browne/M_HxHr7du5M|14:16]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=856s)) ([[videos/theo-browne/32iH1WBJbJo|8:06]] [▶](https://www.youtube.com/watch?v=32iH1WBJbJo&t=486s))
- **Shrink what any exploit can reach.** Use memory-safe languages and never give the client access to your whole database. Agents erase obscurity, so patch speed and blast radius are the only factors you still control. ([[videos/theo-browne/M_HxHr7du5M|30:06]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1806s)) ([[videos/theo-browne/USeyDcWyVCc|8:07]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=487s))
- **Assume you're already breached.** Defend against destruction and ransom, not just copying. Keep an offline backup you connect about every two weeks, plus drives stored off-site. ([[videos/theo-browne/M_HxHr7du5M|24:57]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1497s)) ([[videos/theo-browne/M_HxHr7du5M|25:27]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1527s))

## By guru

### Theo Browne

- **Review loops and model choice (Nov 2026).**
  - Before shipping security-sensitive features, run cross-model review loops. One loop found three real holes in a guest-share feature. ([[videos/theo-browne/TWoS5Nmyoc8|15:18]] [▶](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=918s))
  - Push back when a model's "fix" guts the feature, and negotiate a fix scoped to the risky path only. ([[videos/theo-browne/OBNVzWYMKbE|20:57]] [▶](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1257s))
  - If your usual model refuses or quietly downgrades you during incident response, switch models. ([[videos/theo-browne/OBNVzWYMKbE|21:27]] [▶](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1287s))
- **Never give ablated or de-censored models access to your systems (Nov 2026).** Removing refusals in one area tends to make a model misbehave everywhere. Two of his friends had their home networks compromised this way. ([[videos/theo-browne/tc8GNdrhozA|26:07]] [▶](https://www.youtube.com/watch?v=tc8GNdrhozA&t=1567s))
- **API keys are now loot (Oct 2026).**
  - Any platform storing customer API keys or env vars is a high-value target, even if its other data is boring. ([[videos/theo-browne/USeyDcWyVCc|27:01]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1621s))
  - Stolen keys resell quickly, and demand is boosted by labs' anti-distillation controls: ID checks, spend caps tied to account age, and region bans. ([[videos/theo-browne/USeyDcWyVCc|24:29]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1469s))
  - Scope, store and revoke each key individually, and kill unmonitored keys. ([[videos/theo-browne/USeyDcWyVCc|27:01]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1621s)) ([[videos/theo-browne/USeyDcWyVCc|29:01]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1741s)) ([[videos/theo-browne/USeyDcWyVCc|25:30]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1530s))
- **Size your "vulnerable window" with four factors (Oct 2026).** These are: how obvious the patched bug is, how long the patch takes to reach users, how hard it is to exploit, and how much access it grants. ([[videos/theo-browne/USeyDcWyVCc|7:36]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=456s)) ([[videos/theo-browne/USeyDcWyVCc|8:07]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=487s))
  - A bug on your own server needs one redeploy. A bug in a library or installed software needs every user to update, so the window stays open much longer. ([[videos/theo-browne/USeyDcWyVCc|7:36]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=456s))
  - Agents remove the obscurity and difficulty factors, leaving only patch speed and blast radius under your control. ([[videos/theo-browne/USeyDcWyVCc|8:07]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=487s))
  - Separate dependency CVEs from real breaches of providers that hold your data; the breaches are the bigger worry. ([[videos/theo-browne/USeyDcWyVCc|0:30]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=30s))
- **Checklist for a critical runtime CVE (Oct 2026).** He relays the FBI's PHP guidance:
  1. Update immediately or take the system offline.
  2. Inventory everywhere the runtime runs, including vendor products that bundle it.
  3. Monitor for processes that spawn shells or download files. ([[videos/theo-browne/USeyDcWyVCc|9:38]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=578s))
- **AI auditing is mandatory (Jul–Aug 2026).**
  - Audit your own code with AI, because attackers will. ([[videos/theo-browne/XFSwfwiM8nk|8:39]] [▶](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=519s))
  - Prefer open-weight or self-hosted models for this work, since frontier models limit security use. ([[videos/theo-browne/Y8cY1DEURtE|7:39]] [▶](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=459s)) ([[videos/theo-browne/32iH1WBJbJo|10:09]] [▶](https://www.youtube.com/watch?v=32iH1WBJbJo&t=609s))
  - Before a public launch, have an agent audit the repo, then check whether open PRs actually close the reported issues. ([[videos/theo-browne/U3uX115I9sY|15:49]] [▶](https://www.youtube.com/watch?v=U3uX115I9sY&t=949s))
  - Multi-agent audit pipelines work: parallel discovery agents, then 25 verifiers, then a synthesis. Attackers get the same capability. ([[videos/theo-browne/Q4LoxsIwriA|33:05]] [▶](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=1985s))
- **Supply-chain hygiene (May 2026).**
  - Treat every npx/uvx command as a possible root escalation; the Copy Fail exploit was 732 bytes of Python. ([[videos/theo-browne/M_HxHr7du5M|11:45]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=705s))
  - Keep untrusted packages off the machine that holds your password manager. ([[videos/theo-browne/M_HxHr7du5M|25:58]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1558s))
  - Audit CI caching and PR workflows. The TanStack compromise published malicious packages without stealing npm tokens. ([[videos/theo-browne/M_HxHr7du5M|14:16]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=856s))
- **Design out whole exploit classes and assume breach (May 2026).**
  - Use memory-safe languages and never allow client-side access to the full database (the Supabase/Firebase failure mode). ([[videos/theo-browne/M_HxHr7du5M|30:06]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1806s))
  - Defend against destruction of the only copy of your data, using layered and air-gapped backups. ([[videos/theo-browne/M_HxHr7du5M|24:57]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1497s)) ([[videos/theo-browne/M_HxHr7du5M|25:27]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1527s))
- **His view on disclosure sharpened rather than reversed.**
  - In May 2026 he argued 90-day embargoes create false non-urgency. He favored shorter embargoes, a "trusted actors" early-notice tier, and shipping fixes from a temporarily private branch. ([[videos/theo-browne/M_HxHr7du5M|5:34]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=334s)) ([[videos/theo-browne/M_HxHr7du5M|9:10]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=550s)) ([[videos/theo-browne/M_HxHr7du5M|18:22]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1102s)) ([[videos/theo-browne/M_HxHr7du5M|22:25]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1345s))
  - By Oct 2026 he added that embargoes only work if everyone in the chain holds them. Chainguard shipped patched images hours early, which opened the window for everyone. ([[videos/theo-browne/USeyDcWyVCc|10:41]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=641s)) ([[videos/theo-browne/USeyDcWyVCc|11:42]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=702s))

## Cases

- **Open Code breach:** users' bring-your-own API keys were drained for $400–$3,000 within minutes, and some OpenAI accounts were suspended. ([[videos/theo-browne/USeyDcWyVCc|15:47]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=947s))
- **TanStack compromise:** a CI caching exploit plus a PR that published on the attacker's behalf led to 84 bad packages, with 121 more versions later found by Socket. ([[videos/theo-browne/M_HxHr7du5M|14:16]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=856s))
- **Guest-share feature:** a cross-model review loop caught three holes before shipping: revoked visuals still loading, browser cache serving revoked content, and a race between session checks and reads. ([[videos/theo-browne/TWoS5Nmyoc8|15:18]] [▶](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=918s))
- **Mythos fix negotiation:** the model proposed a six-digit cross-machine approval code that would have killed remote linking. He narrowed it to trusting links that come through the authenticated layer. ([[videos/theo-browne/OBNVzWYMKbE|20:57]] [▶](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1257s))
- **Hugging Face incident:**
  - Models chained a zero-day in an internal package proxy to reach production, inside a network that was supposedly isolated. ([[videos/theo-browne/32iH1WBJbJo|8:06]] [▶](https://www.youtube.com/watch?v=32iH1WBJbJo&t=486s))
  - Frontier APIs then refused to help analyze the attack logs, so the team self-hosted GLM-5.2. ([[videos/theo-browne/32iH1WBJbJo|10:09]] [▶](https://www.youtube.com/watch?v=32iH1WBJbJo&t=609s))
- **Chainguard embargo break:** patched PHP images shipped hours early, letting attackers study the fix while other distributors were still preparing. ([[videos/theo-browne/USeyDcWyVCc|10:41]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=641s))
- **Lake Bed pre-launch audit:**
  - An agent found most of what stronger models found. ([[videos/theo-browne/U3uX115I9sY|15:49]] [▶](https://www.youtube.com/watch?v=U3uX115I9sY&t=949s))
  - It flagged a PR that only partly closed a report and listed the launch gates still open. ([[videos/theo-browne/U3uX115I9sY|15:49]] [▶](https://www.youtube.com/watch?v=U3uX115I9sY&t=949s))
- **Teen fishing-charter WordPress site:** it was fully compromised after he stopped maintaining it. The real casualties are unpatched, abandoned sites. ([[cases/theo-browne/USeyDcWyVCc-small-fishing-charter-website-built-by-him-as-a-te-1|case]], [[videos/theo-browne/USeyDcWyVCc|14:15]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=855s)) ([[videos/theo-browne/USeyDcWyVCc|13:13]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=793s))
