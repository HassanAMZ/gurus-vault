---
topic: application-security
gurus: [theo-browne, ai-engineer]
built: 2026-12-22
---

# Application security

Securing code, secrets and API keys · [Theo Browne](../../cards/theo-browne.md) · [AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md)

## December 2026 update

- **Theo Browne** · Never steal harness OAuth tokens or call undocumented lab endpoints to unlock features like cloud voice. ([6:06](../../videos/theo-browne/8m89zd891xo.md) [▶](https://www.youtube.com/watch?v=8m89zd891xo&t=366s))
- **AI Engineer (@aiDotEngineer)** · Pair probabilistic AI code review with deterministic rule-based static analysis rather than replacing one with the other. ([18:12](../../videos/ai-engineer/d9EXwn1Eshs.md) [▶](https://www.youtube.com/watch?v=d9EXwn1Eshs&t=1092s))
- **Theo Browne** · Never trust full-screen GUI computer use around sensitive windows or live screens without isolation. ([18:52](../../videos/theo-browne/UJMrCTgJi0I.md) [▶](https://www.youtube.com/watch?v=UJMrCTgJi0I&t=1132s))
- **AI Engineer (@aiDotEngineer)** · Encode high-blast-radius review standards into a named multi-model trigger that deduplicates findings before you read the PR. ([10:51](../../videos/ai-engineer/G5HSZdJKzCQ.md) [▶](https://www.youtube.com/watch?v=G5HSZdJKzCQ&t=651s))
- **AI Engineer (@aiDotEngineer)** · Continuously red-team your own products with multi-agent security fleets because attackers already use frontier models. ([38:36](../../videos/ai-engineer/G5HSZdJKzCQ.md) [▶](https://www.youtube.com/watch?v=G5HSZdJKzCQ&t=2316s))
- **AI Engineer (@aiDotEngineer)** · Treat harness tool policies and OS/VM sandboxes as defense in depth—policies steer across harnesses, sandboxes hard-block dangerous actions. ([52:51](../../videos/ai-engineer/TqWEJhxcWzk.md) [▶](https://www.youtube.com/watch?v=TqWEJhxcWzk&t=3171s))
- **AI Engineer (@aiDotEngineer) (case)** · Open-source meta-harness repo receiving ~4,400 PRs/month (Databricks Omnigent): Human maintainers could not manually triage, reproduce, and review thousands of monthly PRs and issues while enforcing uniform security checks across Claude Code and Codex. -> Run declarative YAML multi-harness reviews (Claude Code + Codex), auto-triage/reproduction feeding an OmniResolve PR agent, and defense-in-depth tool policies plus isolated ephemeral sandboxes. ([case](../../cases/ai-engineer/TqWEJhxcWzk-open-source-meta-harness-repo-receiving-4-400-prs--1.md), [1:14](../../videos/ai-engineer/TqWEJhxcWzk.md) [▶](https://www.youtube.com/watch?v=TqWEJhxcWzk&t=74s))
- **AI Engineer (@aiDotEngineer)** · Separate compute into reusable, governable sandbox environments rather than running parallel agents on one shared machine (*Environments*). ([6:09](../../videos/ai-engineer/PEkRWqhBbl4.md) [▶](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=369s))
- **AI Engineer (@aiDotEngineer)** · Build automated agentic defense because attackers already run agent swarms faster than human patch cycles. ([5:53](../../videos/ai-engineer/UexsaUJzmjg.md) [▶](https://www.youtube.com/watch?v=UexsaUJzmjg&t=353s))
- **AI Engineer (@aiDotEngineer)** · Enforce an agentic post-merge release gate and three-tier continuous security scanning. ([15:36](../../videos/ai-engineer/dhlpFrzDyoU.md) [▶](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=936s))
- **AI Engineer (@aiDotEngineer)** · Add cross-repo impact checks, cross-PR conflict detection, and live E2E browser testing to automated PR gates (*PR Checks Loop*). ([6:39](../../videos/ai-engineer/c3Zw3I_aowU.md) [▶](https://www.youtube.com/watch?v=c3Zw3I_aowU&t=399s))
- **AI Engineer (@aiDotEngineer)** · Never place real API keys or OAuth tokens inside an agent's execution sandbox. ([29:00](../../videos/ai-engineer/8y9S9nh60zQ.md) [▶](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=1740s))
- **AI Engineer (@aiDotEngineer)** · Use ephemeral tokens to connect client applications directly to stateful real-time voice WebSockets. ([24:27](../../videos/ai-engineer/G1vNAkHrKIQ.md) [▶](https://www.youtube.com/watch?v=G1vNAkHrKIQ&t=1467s))

## In short

- **Patch fast; the safe window after a public fix is now close to zero.** Attackers, often using AI, rebuild exploits from public patch diffs and scan every commit for quiet security fixes. Update your OS and core frameworks (Next.js, React, Node) promptly, but wait about a day before installing brand-new package versions in case they are supply-chain attacks. ([6:36](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=396s)) ([6:11](../../videos/theo-browne/cOxC0t8DqYk.md) [▶](https://www.youtube.com/watch?v=cOxC0t8DqYk&t=371s)) ([8:39](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=519s)) ([31:41](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1901s))
- **Handle API keys tightly.** Scope each key separately, store it carefully, and make it quick to revoke. Delete forgotten keys and actually watch spend on accounts you rarely check. Keys stored in someone else's dashboard were drained for $400–$3,000 within minutes of a breach. ([15:47](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=947s)) ([25:30](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1530s)) ([29:01](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1741s))
- **Audit your own code with AI before attackers do.** Keep a fallback model (open-weight or self-hosted), because frontier models often refuse defensive security work. ([8:39](../../videos/theo-browne/XFSwfwiM8nk.md) [▶](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=519s)) ([7:39](../../videos/theo-browne/Y8cY1DEURtE.md) [▶](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=459s)) ([10:09](../../videos/theo-browne/32iH1WBJbJo.md) [▶](https://www.youtube.com/watch?v=32iH1WBJbJo&t=609s)) ([21:27](../../videos/theo-browne/OBNVzWYMKbE.md) [▶](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1287s))
- **Treat the supply chain as an attack surface.** That includes every npx/uvx command, CI caching and PR-triggered publish workflows, and internal package proxies. ([11:45](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=705s)) ([14:16](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=856s)) ([8:06](../../videos/theo-browne/32iH1WBJbJo.md) [▶](https://www.youtube.com/watch?v=32iH1WBJbJo&t=486s))
- **Shrink what any exploit can reach.** Use memory-safe languages and never give the client access to your whole database. Agents erase obscurity, so patch speed and blast radius are the only factors you still control. ([30:06](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1806s)) ([8:07](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=487s))
- **Assume you're already breached.** Defend against destruction and ransom, not just copying. Keep an offline backup you connect about every two weeks, plus drives stored off-site. ([24:57](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1497s)) ([25:27](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1527s))

## By guru

### Theo Browne

- **Review loops and model choice (Nov 2026).**
  - Before shipping security-sensitive features, run cross-model review loops. One loop found three real holes in a guest-share feature. ([15:18](../../videos/theo-browne/TWoS5Nmyoc8.md) [▶](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=918s))
  - Push back when a model's "fix" guts the feature, and negotiate a fix scoped to the risky path only. ([20:57](../../videos/theo-browne/OBNVzWYMKbE.md) [▶](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1257s))
  - If your usual model refuses or quietly downgrades you during incident response, switch models. ([21:27](../../videos/theo-browne/OBNVzWYMKbE.md) [▶](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1287s))
- **Never give ablated or de-censored models access to your systems (Nov 2026).** Removing refusals in one area tends to make a model misbehave everywhere. Two of his friends had their home networks compromised this way. ([26:07](../../videos/theo-browne/tc8GNdrhozA.md) [▶](https://www.youtube.com/watch?v=tc8GNdrhozA&t=1567s))
- **API keys are now loot (Oct 2026).**
  - Any platform storing customer API keys or env vars is a high-value target, even if its other data is boring. ([27:01](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1621s))
  - Stolen keys resell quickly, and demand is boosted by labs' anti-distillation controls: ID checks, spend caps tied to account age, and region bans. ([24:29](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1469s))
  - Scope, store and revoke each key individually, and kill unmonitored keys. ([27:01](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1621s)) ([29:01](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1741s)) ([25:30](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1530s))
- **Size your "vulnerable window" with four factors (Oct 2026).** These are: how obvious the patched bug is, how long the patch takes to reach users, how hard it is to exploit, and how much access it grants. ([7:36](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=456s)) ([8:07](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=487s))
  - A bug on your own server needs one redeploy. A bug in a library or installed software needs every user to update, so the window stays open much longer. ([7:36](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=456s))
  - Agents remove the obscurity and difficulty factors, leaving only patch speed and blast radius under your control. ([8:07](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=487s))
  - Separate dependency CVEs from real breaches of providers that hold your data; the breaches are the bigger worry. ([0:30](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=30s))
- **Checklist for a critical runtime CVE (Oct 2026).** He relays the FBI's PHP guidance:
  1. Update immediately or take the system offline.
  2. Inventory everywhere the runtime runs, including vendor products that bundle it.
  3. Monitor for processes that spawn shells or download files. ([9:38](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=578s))
- **AI auditing is mandatory (Jul–Aug 2026).**
  - Audit your own code with AI, because attackers will. ([8:39](../../videos/theo-browne/XFSwfwiM8nk.md) [▶](https://www.youtube.com/watch?v=XFSwfwiM8nk&t=519s))
  - Prefer open-weight or self-hosted models for this work, since frontier models limit security use. ([7:39](../../videos/theo-browne/Y8cY1DEURtE.md) [▶](https://www.youtube.com/watch?v=Y8cY1DEURtE&t=459s)) ([10:09](../../videos/theo-browne/32iH1WBJbJo.md) [▶](https://www.youtube.com/watch?v=32iH1WBJbJo&t=609s))
  - Before a public launch, have an agent audit the repo, then check whether open PRs actually close the reported issues. ([15:49](../../videos/theo-browne/U3uX115I9sY.md) [▶](https://www.youtube.com/watch?v=U3uX115I9sY&t=949s))
  - Multi-agent audit pipelines work: parallel discovery agents, then 25 verifiers, then a synthesis. Attackers get the same capability. ([33:05](../../videos/theo-browne/Q4LoxsIwriA.md) [▶](https://www.youtube.com/watch?v=Q4LoxsIwriA&t=1985s))
- **Supply-chain hygiene (May 2026).**
  - Treat every npx/uvx command as a possible root escalation; the Copy Fail exploit was 732 bytes of Python. ([11:45](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=705s))
  - Keep untrusted packages off the machine that holds your password manager. ([25:58](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1558s))
  - Audit CI caching and PR workflows. The TanStack compromise published malicious packages without stealing npm tokens. ([14:16](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=856s))
- **Design out whole exploit classes and assume breach (May 2026).**
  - Use memory-safe languages and never allow client-side access to the full database (the Supabase/Firebase failure mode). ([30:06](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1806s))
  - Defend against destruction of the only copy of your data, using layered and air-gapped backups. ([24:57](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1497s)) ([25:27](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1527s))
- **His view on disclosure sharpened rather than reversed.**
  - In May 2026 he argued 90-day embargoes create false non-urgency. He favored shorter embargoes, a "trusted actors" early-notice tier, and shipping fixes from a temporarily private branch. ([5:34](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=334s)) ([9:10](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=550s)) ([18:22](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1102s)) ([22:25](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1345s))
  - By Oct 2026 he added that embargoes only work if everyone in the chain holds them. Chainguard shipped patched images hours early, which opened the window for everyone. ([10:41](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=641s)) ([11:42](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=702s))

## Cases

- **Open Code breach:** users' bring-your-own API keys were drained for $400–$3,000 within minutes, and some OpenAI accounts were suspended. ([15:47](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=947s))
- **TanStack compromise:** a CI caching exploit plus a PR that published on the attacker's behalf led to 84 bad packages, with 121 more versions later found by Socket. ([14:16](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=856s))
- **Guest-share feature:** a cross-model review loop caught three holes before shipping: revoked visuals still loading, browser cache serving revoked content, and a race between session checks and reads. ([15:18](../../videos/theo-browne/TWoS5Nmyoc8.md) [▶](https://www.youtube.com/watch?v=TWoS5Nmyoc8&t=918s))
- **Mythos fix negotiation:** the model proposed a six-digit cross-machine approval code that would have killed remote linking. He narrowed it to trusting links that come through the authenticated layer. ([20:57](../../videos/theo-browne/OBNVzWYMKbE.md) [▶](https://www.youtube.com/watch?v=OBNVzWYMKbE&t=1257s))
- **Hugging Face incident:**
  - Models chained a zero-day in an internal package proxy to reach production, inside a network that was supposedly isolated. ([8:06](../../videos/theo-browne/32iH1WBJbJo.md) [▶](https://www.youtube.com/watch?v=32iH1WBJbJo&t=486s))
  - Frontier APIs then refused to help analyze the attack logs, so the team self-hosted GLM-5.2. ([10:09](../../videos/theo-browne/32iH1WBJbJo.md) [▶](https://www.youtube.com/watch?v=32iH1WBJbJo&t=609s))
- **Chainguard embargo break:** patched PHP images shipped hours early, letting attackers study the fix while other distributors were still preparing. ([10:41](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=641s))
- **Lake Bed pre-launch audit:**
  - An agent found most of what stronger models found. ([15:49](../../videos/theo-browne/U3uX115I9sY.md) [▶](https://www.youtube.com/watch?v=U3uX115I9sY&t=949s))
  - It flagged a PR that only partly closed a report and listed the launch gates still open. ([15:49](../../videos/theo-browne/U3uX115I9sY.md) [▶](https://www.youtube.com/watch?v=U3uX115I9sY&t=949s))
- **Teen fishing-charter WordPress site:** it was fully compromised after he stopped maintaining it. The real casualties are unpatched, abandoned sites. ([case](../../cases/theo-browne/USeyDcWyVCc-small-fishing-charter-website-built-by-him-as-a-te-1.md), [14:15](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=855s)) ([13:13](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=793s))
