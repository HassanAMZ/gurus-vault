---
topic: architecture-and-software-design
gurus: [theo-browne, ai-engineer]
built: 2026-12-22
---

# Architecture and software design

Structuring systems so they stay simple · [Theo Browne](../../cards/theo-browne.md) · [AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md)

## Latest

- 2026-11-17 · **Lauren Tan (@poteto)** · Encode architectural boundaries in directory names and block forbidden imports with a dependency analyzer and lint rules, as her team does for Electron main and renderer code. ([6:03](../../videos/lauren-tan/hlmqHG-KDtw.md) [▶](https://www.youtube.com/watch?v=hlmqHG-KDtw&t=363s))
- 2026-11-17 · **Lauren Tan (@poteto)** · Ban APIs that take a lot of nuance to use well from product code, and allow them only inside a few framework internals. Her team does this with React's useEffect. ([5:17](../../videos/lauren-tan/hlmqHG-KDtw.md) [▶](https://www.youtube.com/watch?v=hlmqHG-KDtw&t=317s))

## December 2026 update

- **Theo Browne** · Peer-to-peer multi-machine agent fleets need a peer-leader machine to hold settings and proxy mobile clients. ([22:02](../../videos/theo-browne/8m89zd891xo.md) [▶](https://www.youtube.com/watch?v=8m89zd891xo&t=1322s))
- **AI Engineer (@aiDotEngineer)** · Assemble a deterministic in-memory evidence graph over traces, edits, and check receipts before calling LLMs. ([13:27](../../videos/ai-engineer/8DEN90VhnRo.md) [▶](https://www.youtube.com/watch?v=8DEN90VhnRo&t=807s))
- **AI Engineer (@aiDotEngineer)** · Reduce multi-agent conflicts upfront by partitioning domain/file/function ownership, claiming work on tickets, and freezing each agent's test world. ([5:53](../../videos/ai-engineer/jff02Et8VvA.md) [▶](https://www.youtube.com/watch?v=jff02Et8VvA&t=353s))
- **AI Engineer (@aiDotEngineer)** · Reject blanket "dark factories"—tier auto-merge and release automation by business risk, blast radius, and rollbackability. ([19:18](../../videos/ai-engineer/jff02Et8VvA.md) [▶](https://www.youtube.com/watch?v=jff02Et8VvA&t=1158s))
- **AI Engineer (@aiDotEngineer)** · During server-side auto-compaction, preserve task constraints, unfinished work, retrieved docs, and tool calls while compressing noisy logs—and keep full uncompacted history for audits. ([28:43](../../videos/ai-engineer/8qaJcrhTraA.md) [▶](https://www.youtube.com/watch?v=8qaJcrhTraA&t=1723s))
- **AI Engineer (@aiDotEngineer)** · Replace rigid multi-agent DAGs with a lightweight OS-scheduler orchestrator that assigns areas of ownership (*Workstreams*). ([6:40](../../videos/ai-engineer/PEkRWqhBbl4.md) [▶](https://www.youtube.com/watch?v=PEkRWqhBbl4&t=400s))
- **AI Engineer (@aiDotEngineer)** · Structure operational swarms on a uniform loop: cron or event trigger, fan-out to one agent per surface area, anomaly judgment, and Slack escalation to the right human owner (*One Surface Per Agent*). ([3:51](../../videos/ai-engineer/UexsaUJzmjg.md) [▶](https://www.youtube.com/watch?v=UexsaUJzmjg&t=231s))
- **AI Engineer (@aiDotEngineer)** · Redesign your software development workflow around AI instead of bolting agents onto existing phases. ([0:46](../../videos/ai-engineer/dhlpFrzDyoU.md) [▶](https://www.youtube.com/watch?v=dhlpFrzDyoU&t=46s))
- **AI Engineer (@aiDotEngineer)** · Keyword search breaks for agents because agents write long, multi-constraint sentences instead of short human queries. ([5:18](../../videos/ai-engineer/4P4T9fvAsmA.md) [▶](https://www.youtube.com/watch?v=4P4T9fvAsmA&t=318s))
- **AI Engineer (@aiDotEngineer)** · Expect automation to migrate across every successive SDLC bottleneck as coding becomes abundant. ([2:32](../../videos/ai-engineer/c3Zw3I_aowU.md) [▶](https://www.youtube.com/watch?v=c3Zw3I_aowU&t=152s))
- **AI Engineer (@aiDotEngineer)** · Decouple conversation state from machine environment state so multiple agents can collaborate over persistent files. ([7:08](../../videos/ai-engineer/8y9S9nh60zQ.md) [▶](https://www.youtube.com/watch?v=8y9S9nh60zQ&t=428s))

## In short

- **Put a hard API boundary in front of your data.** Clients should ask the server specific questions. They should not get raw or full database access. This keeps clients off slow workarounds, lets you optimize queries without touching clients, and closes the class of exploits seen with Supabase and Firebase ([21:33](../../videos/theo-browne/hiI0Vk4NgeY.md) [▶](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=1293s)) ([30:06](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1806s)).
- **Make core data immutable and build the flexible views on top.** Content-addressed records that never change can be cached by any server without coordination, so horizontal scaling becomes nearly free ([23:06](../../videos/theo-browne/hiI0Vk4NgeY.md) [▶](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=1386s)).
- **Choose designs that remove whole classes of failure.** Examples are memory-safe languages like Rust, no client-side database access, and one shared data layer across platforms so a change can't break one client silently ([30:44](../../videos/theo-browne/Jf54k7tFeEc.md) [▶](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=1844s)) ([30:06](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1806s)).
- **Spend hard thinking up front on the simplest abstraction that still works.** Reject bloat and Clean Code-style over-abstraction alike ([5:06](../../videos/theo-browne/iN_9aH3VuzU.md) [▶](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=306s)) ([16:17](../../videos/theo-browne/iN_9aH3VuzU.md) [▶](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=977s)).
- **Keep architecture human-led, with human cognitive load as an explicit limit.** Agents review designs and execute a confident plan with verification tools, but they won't keep a system simple on their own ([30:33](../../videos/theo-browne/0wemf5SZkW4.md) [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1833s)) ([14:16](../../videos/theo-browne/iN_9aH3VuzU.md) [▶](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=856s)).

## By guru

### Theo Browne

- **API boundary (2026-10-16).** Put a strict server API in front of internal data. He has seen clients with internal access invent slow, CPU-heavy workarounds. With an API, you can add optimized queries later without changing any client ([21:33](../../videos/theo-browne/hiI0Vk4NgeY.md) [▶](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=1293s)).
- **Immutable records (2026-10-16).** Store data as immutable, content-addressed records and compute views on top. Data that never changes can be cached blindly by any server, so scaling out needs almost no coordination ([23:06](../../videos/theo-browne/hiI0Vk4NgeY.md) [▶](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=1386s)).
- **Shared data layer (2026-08-25).** Share one TypeScript data layer across web, desktop and mobile. In T3 Code, the shared code across web, Electron and React Native makes cross-platform breaks nearly impossible. Weigh that before going native: his SwiftUI rewrite is better in some ways but has already regressed, so he is holding it back ([30:44](../../videos/theo-browne/Jf54k7tFeEc.md) [▶](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=1844s)).
- **Strategic vs tactical work (2026-08-24).** He agrees with Ousterhout's split, cited via Matt:
  - Keep strategic work like codebase health and architecture human-led.
  - Use agents as consultants to review the architecture and test theories.
  - Then give them a confident plan plus verification tools, and they execute very fast.
  - Agents won't proactively care for architecture over time ([30:33](../../videos/theo-browne/0wemf5SZkW4.md) [▶](https://www.youtube.com/watch?v=0wemf5SZkW4&t=1833s)).
- **Human time as a constraint (2026-06-04).** Limit how much system complexity you accept. Good engineering comes from constraints, and LLMs have no time constraint, so they won't simplify unprompted ([14:16](../../videos/theo-browne/iN_9aH3VuzU.md) [▶](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=856s)).
- **Simplicity requires up-front thinking (2026-06-04).** He endorses Cantrill's argument that real laziness means turning a problem over until you find an abstraction "as simple as possible but no simpler." That pays off for your future self and for anyone composing on your system later ([5:06](../../videos/theo-browne/iN_9aH3VuzU.md) [▶](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=306s)).
- **The three virtues (2026-06-04).** Laziness, impatience and hubris push you to build durable fixes you never have to touch again, instead of repeating manual maintenance ([0:00](../../videos/theo-browne/iN_9aH3VuzU.md) [▶](https://www.youtube.com/watch?v=iN_9aH3VuzU)).
- **Syntax vs bloat (2026-06-04).** Losing syntax to AI is fine, as Uncle Bob says. You should still care about bloat and avoid over-abstraction, which breaks the same simplicity rule ([16:17](../../videos/theo-browne/iN_9aH3VuzU.md) [▶](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=977s)).
- **Secure by design (2026-05-15).** Remove exploit classes structurally:
  - Memory bugs drive kernel exploits, so prefer memory-safe languages.
  - Never let the client reach your entire database ([30:06](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1806s)).

No changes of mind appear in the material. His views from May to October 2026 are consistent.

## Cases

- **T3 Code's shared layer:** one TypeScript data layer across web, Electron and React Native makes platform-specific breakage nearly impossible ([30:44](../../videos/theo-browne/Jf54k7tFeEc.md) [▶](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=1844s)).
- **SwiftUI rewrite:** the native client is better in some ways but already regressed, so Theo is holding it back ([30:44](../../videos/theo-browne/Jf54k7tFeEc.md) [▶](https://www.youtube.com/watch?v=Jf54k7tFeEc&t=1844s)).
- **Clients with internal access:** given raw access, clients built slow, CPU-heavy workarounds instead of asking the server for what they needed ([21:33](../../videos/theo-browne/hiI0Vk4NgeY.md) [▶](https://www.youtube.com/watch?v=hiI0Vk4NgeY&t=1293s)).
- **Supabase and Firebase exploits:** both trace back to client-side database access ([30:06](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1806s)).
- **Kernel exploits:** these are driven by memory bugs, which is the argument for Rust-style memory safety ([30:06](../../videos/theo-browne/M_HxHr7du5M.md) [▶](https://www.youtube.com/watch?v=M_HxHr7du5M&t=1806s)).
- **Clean Code over-abstraction:** Theo treats it as a failure of "as simple as possible, but no simpler," even while accepting AI taking over syntax ([16:17](../../videos/theo-browne/iN_9aH3VuzU.md) [▶](https://www.youtube.com/watch?v=iN_9aH3VuzU&t=977s)).
