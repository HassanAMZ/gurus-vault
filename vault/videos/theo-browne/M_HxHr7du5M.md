---
guru: theo-browne
id: M_HxHr7du5M
title: "AI Is Hacking Everything Now..."
date: 20260515
kind: video
format: teaching
value: medium
channel: @t3dotgg
duration: 33:58
url: https://www.youtube.com/watch?v=M_HxHr7du5M
transcript: youtube-captions
tags: [security, coding-agents, model-cost, vulnerability-disclosure, model-choice, developer-tools, supply-chain, linux, ci, open-source, backups, social-engineering, decision-making, ai-products, architecture, web-stacks, dependencies, typescript]
---

# AI Is Hacking Everything Now...

[Theo Browne](../../cards/theo-browne.md) · video · 20260515 · 33:58 · [watch](https://www.youtube.com/watch?v=M_HxHr7du5M)

Theo argues that AI has broken the three assumptions software security relied on: only experts can find exploits, 90-day disclosure is enough time, and turning a quiet patch into a working exploit is hard. He uses the Copy Fail Linux exploits and the TanStack npm supply chain attack as examples. He proposes industry changes, including a trusted-actor disclosure tier and staged open-source releases, and gives personal defenses: assume everything is already compromised, keep offline backups, patch operating systems fast, but wait about a day before installing package updates.

## Lessons

- [4:33](https://www.youtube.com/watch?v=M_HxHr7du5M&t=273s) Anyone with an agent running in a loop and enough token budget can now find exploits in real software, so finding exploits is no longer limited to experts (*Three security truths (experts-only, 90-day disclosure, patch-to-exploit is hard)*). Why: He cites a week of major exploits (Linux root escalations, the GitHub RCE, a curl bug) surfacing at an unprecedented rate. #security #coding-agents #model-cost
- [5:34](https://www.youtube.com/watch?v=M_HxHr7du5M&t=334s) Don't assume coordinated 90-day disclosure protects you; exploits are being posted publicly before patches reach stable releases. Why: He shows a blog post that publicly disclosed an exploit whose patch had not yet been merged into stable. #security #vulnerability-disclosure
- [8:39](https://www.youtube.com/watch?v=M_HxHr7du5M&t=519s) Quiet 'bugs are bugs' patching no longer hides vulnerabilities, because AI can cheaply scan every commit to spot security fixes (*Coordinated disclosure vs. bugs-are-bugs culture*). Why: In an article he reads, the author gave the Copy Fail 2 fix to three frontier models; all three flagged it from the full commit, and two of three from the diff alone (the author's quick test, no control group). #security #model-choice #vulnerability-disclosure
- [9:10](https://www.youtube.com/watch?v=M_HxHr7du5M&t=550s) Long embargoes now raise risk by creating false non-urgency; shorter embargoes are a better starting point. Why: The article notes two parties independently reported the same ESP vulnerability 9 hours apart. Theo says he mostly agrees with this. #security #vulnerability-disclosure
- [11:45](https://www.youtube.com/watch?v=M_HxHr7du5M&t=705s) Treat every npx or uvx command as a possible root-escalation vector, because kernel exploits can ship as a tiny script inside a package. Why: Copy Fail needed only 732 bytes of easily obfuscated Python, and he admits he runs far too many random npx commands daily. #security #developer-tools #supply-chain
- [12:46](https://www.youtube.com/watch?v=M_HxHr7du5M&t=766s) Kernel fixes can sit unshipped in your distro, because distro maintainers are not part of the kernel security disclosure loop. Why: Disclosure goes only to kernel security engineers; maintainers of Ubuntu, Arch and others are just asked to keep updating the kernel. #security #linux #vulnerability-disclosure
- [14:16](https://www.youtube.com/watch?v=M_HxHr7du5M&t=856s) Audit CI caching and PR workflows, because attackers can get your CI to publish compromised packages without stealing npm tokens. Why: The TanStack compromise (84 packages, then 121 more versions found by Socket) used a CI caching exploit and a PR that published on the attacker's behalf. #security #supply-chain #ci
- [18:22](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1102s) Add a verified 'trusted actors' tier between the project's own maintainers and the public, so distro and IT teams get early notice. Companies could pay for certification, which would fund open source (*Trusted actors disclosure tier*). Why: Without it, Ubuntu's maintainers learn of a bug at the same moment as North Korean hackers, and attackers move faster than users update. #security #open-source #vulnerability-disclosure
- [22:25](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1345s) Use staged openness: ship security fixes from a temporarily private branch, notify trusted actors, then make the code public once enough users are patched (*Four-step staged disclosure flow (find, patch and plan, ship privately, notify trusted actors, then publish)*). Why: Some companies already keep private forks and upstream on a release cadence; he wants GitHub to support hiding files, PRs and features until release. #security #open-source #developer-tools
- [24:57](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1497s) Assume your data is already leaked and shift your defense toward ransomware or destruction of the only copy of critical business data (*Assume the killer is already in the house*). Why: He says his own deal databases and channel assets matter most if they are destroyed or taken, not just copied; this goes beyond zero trust to 'negative one trust'. #security #backups
- [25:27](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1527s) Keep multiple backups, including an offline device you connect only about every two weeks, plus drives stored with family. Why: Air-gapped copies survive a compromise of your networked systems. #backups #security
- [25:58](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1558s) Don't run npx or untrusted packages on the same machine that holds your password manager. Why: A malicious package with local privilege escalation could reach everything on that machine. #security #developer-tools #supply-chain
- [26:28](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1588s) Brief your family: set safe words against voice clones, explain SIM swaps, and back up what they would miss if every computer died today. Why: A call in your voice from your number no longer proves it's you, and non-technical relatives don't grasp the risk. #security #social-engineering
- [27:30](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1650s) For any strong stance, write down what evidence would prove you wrong. Here: monthly CVE counts falling once the low-hanging bugs are exhausted (*What would convince me I'm wrong*). Why: It's possible AI just compressed 5 years of discovery into 3 weeks, but current monthly CVE numbers don't support that yet. #decision-making #security
- [29:04](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1744s) Defenders only win if maintainers find bugs first, which needs large token budgets and unrestricted security models, such as OpenAI's Daybreak scans with 5.5 Cyber. Why: Whoever spends the most tokens finds the bugs first, and the public models are restricted for security work. #model-cost #security #ai-products
- [30:06](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1806s) Remove whole classes of exploits by design: use memory-safe languages like Rust, and never let the client access your entire database (*Secure by design*). Why: Memory bugs drive the kernel exploits, and client-side database access is how the Supabase and Firebase exploits happen. #security #architecture #web-stacks
- [31:41](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1901s) Patch your OS and core frameworks (Next.js, React, Node) promptly, but wait about a day before installing new package versions. Why: macOS 26.5 alone fixed 79 CVEs, and fresh dot releases can be supply chain attacks. Waiting months is also dangerous because patches get exploited a day after release. #security #dependencies #typescript

## Quotes

- [1:01](https://www.youtube.com/watch?v=M_HxHr7du5M&t=61s) "how in the end whoever has the most tokens wins."
- [24:57](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1497s) "If you assume the killer's already in the house, you'll have a better time."
- [31:41](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1901s) "keep everything up to date. Except packages, wait a day for those."
