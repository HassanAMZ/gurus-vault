---
topic: supply-chain-and-dependencies
gurus: [theo-browne]
built: 2026-11-12
---

# Supply chain and dependencies

Managing npm packages, updates and patches without getting compromised · [[cards/theo-browne|Theo Browne]]

## In short

- **Patch fast, but don't install brand-new package versions blind.** Update the OS and core frameworks (Next.js, React, Node) promptly, because public fixes get exploited within about a day. Wait roughly a day before adopting fresh dependency releases, since those can be supply-chain attacks. ([[videos/theo-browne/USeyDcWyVCc|6:36]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=396s)) ([[videos/theo-browne/M_HxHr7du5M|31:41]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1901s))
- **Auto-update is now an attack channel.** Anyone holding a stolen publishing token can push code straight onto every machine. Treat editor extensions and freshly published packages as untrusted, and add a buffer before installing. ([[videos/theo-browne/XKA94rcu8b8|6:05]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=365s)) ([[videos/theo-browne/XKA94rcu8b8|13:45]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=825s)) ([[videos/theo-browne/XKA94rcu8b8|15:48]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=948s)) ([[videos/theo-browne/XKA94rcu8b8|20:24]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1224s)) ([[videos/theo-browne/XKA94rcu8b8|25:29]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1529s))
- **Lock down your CI pipeline.** "Trusted publishing" doesn't make a pipeline safe. Avoid `pull_request_target`, and minimize and rotate the long-lived tokens stored in repo secrets. ([[videos/theo-browne/XKA94rcu8b8|4:02]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=242s)) ([[videos/theo-browne/XKA94rcu8b8|4:34]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=274s)) ([[videos/theo-browne/XKA94rcu8b8|17:20]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1040s))
- **Plan for credential theft.** Scope each API key separately and make it quick to revoke. If something compromised ran on a machine, rotate every secret on it. Expect follow-on attacks for weeks. ([[videos/theo-browne/USeyDcWyVCc|29:01]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1741s)) ([[videos/theo-browne/XKA94rcu8b8|11:41]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=701s)) ([[videos/theo-browne/XKA94rcu8b8|12:41]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=761s))
- **Real breaches of providers that hold your data are a bigger risk than CVEs.** Track them as a separate problem from patching dependencies. ([[videos/theo-browne/USeyDcWyVCc|0:30]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=30s)) ([[videos/theo-browne/USeyDcWyVCc|29:01]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1741s))

## By guru

### Theo Browne

- **(Oct 2026) Two separate problems.** He splits risk into CVEs (bugs that could be exploited) and actual breaches of providers that hold your data. He considers the breaches the bigger worry, citing Open Code and Railway leaking customer secrets. ([[videos/theo-browne/USeyDcWyVCc|0:30]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=30s))
- **(Oct 2026) The vulnerable window.** Most real exploits target bugs whose fixes are already public, because attackers study the diff. He sizes exposure with four factors:
  - how obvious the patched problem is
  - how long the patch takes to reach users
  - how hard it is to exploit
  - how much access it grants

  A bug on your own server needs one redeploy, while a library or installed-software bug stays open until every user updates. ([[videos/theo-browne/USeyDcWyVCc|6:36]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=396s)) ([[videos/theo-browne/USeyDcWyVCc|7:36]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=456s))
- **(Oct 2026) Checklist for a critical runtime CVE.** He relays the FBI's advice for the PHP CVEs (scored 9.2, remote code execution up to root): ([[videos/theo-browne/USeyDcWyVCc|9:38]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=578s))
  1. Update immediately or take the system offline.
  2. Inventory everywhere the runtime runs, including vendor products that bundle it.
  3. Watch for processes that spawn shells or download files.
- **(Oct 2026) Embargoes and key hygiene.** Coordinated disclosure breaks if anyone in the chain releases early. Chainguard shipping patched PHP images hours early let attackers study the fix while others were still preparing. He also says to scope, store and quickly revoke each API key separately, and expects key theft to get worse before it improves. ([[videos/theo-browne/USeyDcWyVCc|10:41]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=641s)) ([[videos/theo-browne/USeyDcWyVCc|29:01]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=1741s))
- **(May 2026) Auto-update has become a risk.** Editors ship with auto-update on, and marketplaces have no review gate or delay. VS Code pulls updates within minutes whenever it touches the marketplace, even when you just open the extensions sidebar. That is how an 18-minute malicious window on a 2.2M-install extension hit many developers. ([[videos/theo-browne/XKA94rcu8b8|13:45]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=825s)) ([[videos/theo-browne/XKA94rcu8b8|15:48]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=948s))
- **(May 2026) Harden CI and publishing.**
  - Trusted publishing only ties releases to a repo and Action. He says most recently compromised packages were published that way. ([[videos/theo-browne/XKA94rcu8b8|4:02]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=242s))
  - `pull_request_target` lets a malicious PR poison the Actions cache that a later release restores. ([[videos/theo-browne/XKA94rcu8b8|4:34]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=274s))
  - Years-old npm and OpenVSX tokens in repo secrets get stolen, so minimize and rotate them. ([[videos/theo-browne/XKA94rcu8b8|17:20]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1040s))
  - Popular publishers' accounts need more than standard 2FA. ([[videos/theo-browne/XKA94rcu8b8|14:16]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=856s))
- **(May 2026) Incident response.**
  - If you auto-updated during a compromised window, assume everything on disk is exposed and rotate all tokens, secrets and SSH keys. ([[videos/theo-browne/XKA94rcu8b8|11:41]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=701s))
  - Expect weeks of follow-on attacks from harvested credentials. ([[videos/theo-browne/XKA94rcu8b8|12:41]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=761s))
  - Unpublishing doesn't clean infected machines. Push a higher clean version instead. ([[videos/theo-browne/XKA94rcu8b8|18:20]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1100s))
- **(May 2026) What registries should change.** ([[videos/theo-browne/XKA94rcu8b8|19:23]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1163s)) ([[videos/theo-browne/XKA94rcu8b8|20:24]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1224s)) ([[videos/theo-browne/XKA94rcu8b8|20:54]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1254s)) ([[videos/theo-browne/XKA94rcu8b8|25:29]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1529s)) ([[cases/theo-browne/XKA94rcu8b8-microsoft-github-npm-registry-and-extension-market-1|case]], [[videos/theo-browne/XKA94rcu8b8|22:54]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1374s))
  - Auto-audit updates to packages above about 1,000 installs.
  - Hold minutes-old versions in staging before auto-install, using roughly a 12-hour delay plus a cheap automated review.
  - Allow reversing a publish within about an hour, notify the users who installed it, and warn on known-bad versions.
- **(May 2026 vs Oct 2026) No change of mind, but a shift in emphasis.** In May he says to wait about a day on new package versions. In October he stresses staying on the latest versions. He reconciles the two in May: patch core software promptly, delay fresh dot releases briefly, and never wait months. ([[videos/theo-browne/USeyDcWyVCc|6:36]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=396s)) ([[videos/theo-browne/M_HxHr7du5M|31:41]] [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1901s))

## Cases

- **TanStack:** An attacker opened and immediately deleted a PR. A `pull_request_target` workflow had poisoned the Actions cache, and the next release shipped the exploit. ([[videos/theo-browne/XKA94rcu8b8|4:34]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=274s))
- **GitHub:** One poisoned VS Code extension on an employee's device led to roughly 3,800 internal repos being exfiltrated. ([[videos/theo-browne/XKA94rcu8b8|6:05]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=365s))
- **AsyncAPI:** Old npm and OpenVSX tokens were stolen from repo secrets. 100–200 new repos were compromised per day for a month, until a higher clean version forced updates. ([[videos/theo-browne/XKA94rcu8b8|17:20]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1040s)) ([[videos/theo-browne/XKA94rcu8b8|18:20]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1100s))
- **NX:** The compromise came from a token scraped in an earlier attack. The advisory said to treat everything on disk as exposed. ([[videos/theo-browne/XKA94rcu8b8|11:41]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=701s)) ([[videos/theo-browne/XKA94rcu8b8|12:41]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=761s))
- **18-minute malicious extension release:** It had 2.2M installs and reached many developers because VS Code updates within minutes of publish. ([[videos/theo-browne/XKA94rcu8b8|15:48]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=948s))
- **Theo's Chrome extension:** It is 10 years old with millions of installs. Attackers burned a novel 2FA bypass on his Google account to try to push malware through it. ([[videos/theo-browne/XKA94rcu8b8|14:16]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=856s))
- **PHP CVEs and Chainguard:** Patched images shipped hours ahead of the embargo, opening the attack window for everyone still waiting on their distributor. ([[videos/theo-browne/USeyDcWyVCc|9:38]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=578s)) ([[videos/theo-browne/USeyDcWyVCc|10:41]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=641s))
- **Theo's teen-era WordPress site:** A fishing charter site he stopped maintaining was thoroughly compromised. The typical victims are unmaintained, unpatched sites. ([[cases/theo-browne/USeyDcWyVCc-small-fishing-charter-website-built-by-him-as-a-te-1|case]], [[videos/theo-browne/USeyDcWyVCc|14:15]] [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=855s))
- **npm, GitHub and Microsoft platforms:** Stolen tokens push auto-installing malware. His proposed fixes are: ([[cases/theo-browne/XKA94rcu8b8-microsoft-github-npm-registry-and-extension-market-1|case]], [[videos/theo-browne/XKA94rcu8b8|22:54]] [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1374s))
  - a buffer window before auto-install
  - a "this was a hacked release" button
  - pushed rollbacks
  - a takedown button for security firms like Socket
