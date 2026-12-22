---
topic: vulnerabilities-and-incident-response
gurus: [theo-browne]
built: 2026-11-12
---

# Vulnerabilities and incident response

Disclosing vulnerabilities and handling incidents · [Theo Browne](../../cards/theo-browne.md)

## In short

- **Treat a critical vulnerability as urgent.** Patch immediately or take the system offline. Then inventory every place the vulnerable component runs, including vendor products that bundle it. ([9:38](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=578s))
- **If you were exposed during a compromise window, assume you were breached.** Rotate every token, secret, SSH key and credential on the affected machine. ([11:41](../../videos/theo-browne/XKA94rcu8b8.md) [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=701s))
- **Removing a bad release doesn't fix infected installs.** Ship a new, higher-numbered clean version so updaters are forced off the malicious one. ([18:20](../../videos/theo-browne/XKA94rcu8b8.md) [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1100s))
- **Secrecy no longer buys time.** AI can spot silent security fixes in commits, exploits appear before patches reach stable, and long embargoes create false calm. Shorter embargoes are the better default. ([5:34](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=334s)) ([8:39](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=519s)) ([9:10](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=550s))
- **Know your downstream patch path.** A fix existing upstream doesn't mean it has reached your distro or vendor. ([12:46](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=766s)) ([18:22](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1102s))

## By guru

### Theo Browne

- **Critical runtime CVEs (Oct 2026).** He relays the FBI's PHP checklist:
  1. Update immediately or take the system offline.
  2. Inventory everywhere PHP runs, including vendor products that embed it.
  3. Monitor for processes spawning shells or downloading files.

  The CVEs scored 9.2/10 and allowed remote code execution up to root. ([9:38](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=578s))
- **Compromised extensions (May 2026).** If you auto-updated an extension during its compromised window, consider everything on that machine's disk exposed and rotate all credentials. ([11:41](../../videos/theo-browne/XKA94rcu8b8.md) [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=701s))
- **Forcing users off a bad release (May 2026).** Pulling a malicious version doesn't clean machines that already installed it. Only publishing a higher clean version forces the fix through. ([18:20](../../videos/theo-browne/XKA94rcu8b8.md) [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1100s))
- **Registries need a takedown flow (May 2026).** Publishers should be able to reverse a publish within about an hour and flag it as malware. Installers should then be notified, for example by email triggered via a CI env var. Package commands should warn against a list of compromised versions. npm currently offers none of this. ([20:54](../../videos/theo-browne/XKA94rcu8b8.md) [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1254s))
- **Coordinated disclosure is weaker than it looks (May 2026).** Don't assume a 90-day disclosure window protects you. Exploits are being published before patches land in stable. ([5:34](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=334s))
- **Quiet patching is dead (May 2026).** The "bugs are bugs" approach of silently fixing security issues no longer hides them, because AI can cheaply scan every commit for security fixes. ([8:39](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=519s))
- **Embargo length (May 2026).** He mostly agrees that long embargoes raise risk by signalling non-urgency, and that shorter ones are a better starting point. ([9:10](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=550s))
- **Distros are outside the loop (May 2026).** Kernel security disclosures go only to kernel security engineers, so fixes can sit unshipped in Ubuntu, Arch and other distros. He proposes a verified, possibly paid, "trusted actors" tier that gives distro and IT teams early notice. Certification fees could also fund open source. ([12:46](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=766s)) ([18:22](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1102s))

*No change of mind recorded. His later advice (Oct 2026) on urgent patching fits his May 2026 view that disclosure windows can't be relied on.* ([9:38](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=578s)) ([5:34](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=334s))

## Cases

- **PHP "PHP to shell" CVEs:** scored 9.2/10, allowed RCE to root, and prompted an FBI checklist to patch, inventory and monitor. ([9:38](../../videos/theo-browne/USeyDcWyVCc.md) [▶](https://www.youtube.com/watch?v=USeyDcWyVCc&t=578s))
- **AsyncAPI extension compromise:** 100–200 new repos were compromised per day for about a month. It stopped only when a clean higher version forced updates. ([18:20](../../videos/theo-browne/XKA94rcu8b8.md) [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1100s))
- **NX advisory:** anything on disk of a machine that auto-updated during the window should be considered exposed. ([11:41](../../videos/theo-browne/XKA94rcu8b8.md) [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=701s))
- **npm unpublish gap:** there is no way to unpublish, so there is no takedown flow once a bad version ships. ([20:54](../../videos/theo-browne/XKA94rcu8b8.md) [▶](https://www.youtube.com/watch?v=XKA94rcu8b8&t=1254s))
- **Exploit blogged before stable patch:** a public post disclosed an exploit whose fix hadn't been merged into stable. ([5:34](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=334s))
- **Copy Fail 2 AI test:** three frontier models all flagged the fix from the full commit, and two of three from the diff alone. This was an informal test with no control group. ([8:39](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=519s))
- **ESP duplicate report:** two parties independently reported the same vulnerability 9 hours apart, which argues against long embargoes. ([9:10](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=550s))
- **Kernel vs. distros:** Ubuntu and Arch maintainers learn of bugs at the same time as attackers. ([12:46](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=766s)) ([18:22](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1102s))
