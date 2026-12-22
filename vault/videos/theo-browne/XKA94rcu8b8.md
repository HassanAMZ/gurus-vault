---
guru: theo-browne
id: XKA94rcu8b8
title: "This is bad..."
date: 20260521
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 27:16
url: https://www.youtube.com/watch?v=XKA94rcu8b8
transcript: youtube-captions
tags: [coding-agents, agent-harnesses, developer-tools, npm, supply-chain-security, github-actions, ci, vs-code, incident-response, secrets, auto-update, account-security, ai-products]
---

# This is bad...

[Theo Browne](../../cards/theo-browne.md) · video · 20260521 · 27:16 · [watch](https://www.youtube.com/watch?v=XKA94rcu8b8)

Theo breaks down the breach of GitHub's internal repositories. A GitHub employee installed a poisoned version of the NX Console VS Code extension, which was published with a contributor token stolen in earlier npm supply-chain worm attacks. He explains why auto-updating extensions and packages, GitHub Actions cache poisoning, and leaked tokens make this attack class keep working. He then proposes platform fixes: automated audits of popular packages, a staging delay before auto-install, reversible publishes, and alerts pushed to users who installed a compromised version.

## Lessons

- [2:32](https://www.youtube.com/watch?v=XKA94rcu8b8&t=152s) In long agentic coding runs, tell the agent to keep rerunning an AI review CLI until it reports nothing new. This makes the agent run 2-3x longer and catch more of its own mistakes. Why: He says it changed his long-loop workflow. Note this comes from a paid sponsor segment for the review tool, not independent evidence. #coding-agents #agent-harnesses #developer-tools
- [4:02](https://www.youtube.com/watch?v=XKA94rcu8b8&t=242s) Don't treat npm trusted publishing as protection against supply-chain attacks. It only ties publishing to a specific repo and Action, and that pipeline itself can be poisoned. Why: He says most recently compromised packages were published through trusted publishing. #npm #supply-chain-security #developer-tools
- [4:34](https://www.youtube.com/watch?v=XKA94rcu8b8&t=274s) Audit GitHub Actions triggers. Using pull_request_target instead of pull_request lets a malicious PR poison the Actions cache, and a later release can restore that cache with the exploit inside. Why: This is how TanStack was compromised: an attacker opened and immediately deleted a PR, and the next release pulled the poisoned cache. #github-actions #supply-chain-security #ci
- [6:05](https://www.youtube.com/watch?v=XKA94rcu8b8&t=365s) Treat VS Code marketplace extensions as untrusted code. The marketplace is full of typosquats and malicious extensions, and that is how GitHub's own internal repos were exfiltrated. Why: GitHub confirmed a poisoned extension on one employee device led to roughly 3,800 internal repos being taken. #developer-tools #supply-chain-security #vs-code
- [11:41](https://www.youtube.com/watch?v=XKA94rcu8b8&t=701s) If you auto-updated an extension during its compromised window, assume compromise. Rotate every token, secret, SSH key and other credential on that machine. Why: The NX advisory says anything on disk should be considered exposed. #incident-response #secrets #supply-chain-security
- [12:41](https://www.youtube.com/watch?v=XKA94rcu8b8&t=761s) After a supply-chain breach, expect follow-on attacks for weeks. Stolen tokens stay valid until rotated, and attackers keep mining their pile of harvested credentials. Why: The NX compromise came from a token scraped in an earlier attack. He suspects attackers now run agents in a loop over the stolen data to find and use working tokens. #supply-chain-security #secrets #coding-agents
- [13:45](https://www.youtube.com/watch?v=XKA94rcu8b8&t=825s) Auto-update has flipped from a safety feature into a risk. Anyone holding a publishing credential gets a direct push channel into every machine running the extension. Why: Marketplaces have no review gate or waiting period between publish and install, and every major editor ships with auto-update on by default. #developer-tools #supply-chain-security #auto-update
- [14:16](https://www.youtube.com/watch?v=XKA94rcu8b8&t=856s) If you maintain a popular extension or package, your publishing account is a prime target for attackers who want to reach your users. Harden it beyond standard 2FA. Why: Attackers burned a novel 2FA bypass on his Google account to try to push malware through his 10-year-old Chrome extension with millions of installs. #supply-chain-security #account-security
- [15:48](https://www.youtube.com/watch?v=XKA94rcu8b8&t=948s) VS Code installs extension updates almost immediately whenever it touches the marketplace, not only on its 12-hour timer. Even opening the extensions sidebar can trigger installs. Why: Aikido's testing saw auto-updates fire within minutes of publish via the gallery sync path. That is why an 18-minute window on a 2.2M-install extension hit many developers. #vs-code #auto-update #developer-tools
- [17:20](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1040s) Long-lived publishing tokens stored in GitHub repo secrets can be stolen if any Action runs malicious code. Minimize and rotate them. Why: In the AsyncAPI case, years-old npm and OpenVSX tokens were stolen from repo secrets and used to publish malicious versions. #github-actions #secrets #supply-chain-security
- [18:20](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1100s) Removing a malicious version doesn't clean infected machines. To force users off a bad release, publish a new, higher clean version. Why: With the AsyncAPI extension, 100-200 new repos were compromised per day for a month. It only stopped when a clean higher version forced updates. #incident-response #supply-chain-security #auto-update
- [19:23](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1163s) Registries should automatically audit updates to anything above a popularity threshold before distributing them. He suggests about 1,000 installs or downloads, or being a dependency of high-download packages, with even a cheap agent doing the pass. Why: Small startups like Socket and Aikido already catch these attacks faster than Microsoft does. #supply-chain-security #npm #ai-products
- [20:24](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1224s) Package managers should not auto-install a version that is only minutes old and unaudited. Hold it in staging until checks pass, while still allowing explicit manual installs. Why: A short buffer would have kept most victims off the 18-minute malicious release. #npm #supply-chain-security #auto-update
- [20:54](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1254s) Publishers should be able to reverse any publish within about an hour and flag it as malware. Users who installed it should then be notified, for example by email via a CI env var, and npm commands should warn against a registry of compromised versions. Why: npm currently makes it impossible to unpublish, so there is no takedown flow once a bad version ships. #npm #supply-chain-security #incident-response
- [25:29](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1529s) A simple 12-hour delay before auto-updates roll out, plus a cheap automated review of the changes, would remove most of the incentive for this attack. Why: These attacks rely on the short window before detection. A delay makes publishing with stolen tokens not worth the effort. #supply-chain-security #auto-update #developer-tools

## Cases

- [22:54](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1374s) **Microsoft / GitHub / npm: registry and extension-marketplace platforms**: Stolen maintainer tokens let attackers push malicious extension and package versions that auto-install across millions of machines before anyone reacts. → Faster maintainer notification, a 'this was a hacked release' button, a safe buffer window before auto-install, and a push-out 'unupdate' to roll users back. He also says they should give security firms like Socket a takedown button or acquire them. #supply-chain-security #npm #vs-code

## Quotes

- [13:45](https://www.youtube.com/watch?v=XKA94rcu8b8&t=825s) "previously updating was the way you stayed secure. Now that all these tokens have leaked, updating is a little insecure"
- [14:47](https://www.youtube.com/watch?v=XKA94rcu8b8&t=887s) "Extension auto updates are a massive attack surface."
- [23:24](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1404s) "Any one of those things would have massively reduced the number of people affected."
