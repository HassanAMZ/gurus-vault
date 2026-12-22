---
guru: theo-browne
id: n2YtM-MecZk
title: "Cloudflare bought Vite to destroy Vercel"
date: 20260606
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 30:11
url: https://www.youtube.com/watch?v=n2YtM-MecZk
transcript: youtube-captions
tags: [developer-tools, deployment, coding-agents, ai-products, infrastructure-as-code, vendor-lock-in, typescript, model-cost, infrastructure, platform-strategy, agent-harnesses, model-choice, databases]
---

# Cloudflare bought Vite to destroy Vercel

[Theo Browne](../../cards/theo-browne.md) · video · 20260606 · 30:11 · [watch](https://www.youtube.com/watch?v=n2YtM-MecZk)

Theo argues that Cloudflare bought Void Zero (the company behind Vite, Vitest, Rolldown and OXC) to fix its weak developer experience and compete with Vercel. His case is that AI has made writing code fast but left deployment and service wiring slow. He says the winning cloud will let agents provision infrastructure from code alone, never touching dashboards, and demos his own agent-first platform, Lakebed, to show what that looks like.

## Lessons

- [5:07](https://www.youtube.com/watch?v=n2YtM-MecZk&t=307s) With AI, building a side project dropped from 30-40 hours to about 30 minutes, but wiring up deployment (hosting, database, auth) still takes 3+ hours, so deployment is now the bottleneck. Why: Deploying MarkerThing took 2-3 hours against 30-40 hours of building, under 10% of the total. The same setup time now dwarfs build time. #developer-tools #deployment #coding-agents
- [6:39](https://www.youtube.com/watch?v=n2YtM-MecZk&t=399s) The slow part is linking separate services together for a new project (Vercel, Convex, auth providers), not the deploy command itself. Why: He clarifies that the 3 hours is setup across tools AI likes to use, not build or run time once configured. #developer-tools #deployment #ai-products
- [6:09](https://www.youtube.com/watch?v=n2YtM-MecZk&t=369s) Application code should declare the infrastructure it needs. For example, importing a database module should provision both a local dev DB and the matching production resource. Why: Void's model does this for DB, KV, storage, queues and AI. It removes config files, Terraform and dashboard work that the code already implies. #developer-tools #infrastructure-as-code #deployment
- [9:11](https://www.youtube.com/watch?v=n2YtM-MecZk&t=551s) Cloudflare apps carry more platform-specific config than Next.js apps on Vercel, so they are more locked in than people assume. Why: On Cloudflare he always ends up with config files and Wrangler, runs 'wrangler dev' instead of 'vite dev', and adds features by editing Cloudflare config. Next.js apps contain only Next and TypeScript code. #vendor-lock-in #developer-tools #typescript
- [10:13](https://www.youtube.com/watch?v=n2YtM-MecZk&t=613s) Moving to Cloudflare to save on compute can cost heavy engineering time. Serving a static SPA plus API routes from one worker needed stacked hacks. Why: Porting T3 Chat took about 15 layers of hacks, three conflicting overrides, contradictory docs and calls with Cloudflare staff. On Vercel the same thing is create-next-app plus connecting the GitHub repo. #model-cost #deployment #developer-tools
- [11:45](https://www.youtube.com/watch?v=n2YtM-MecZk&t=705s) Judge a cloud by the gap between 'works on my machine' and 'running in production', not just raw infra capability. Why: Cloudflare's infra is better in many ways, and isolates lacking full Node support is fine for most workloads. The real pain is emulating Cloudflare locally with Wrangler. #developer-tools #deployment #infrastructure
- [12:16](https://www.youtube.com/watch?v=n2YtM-MecZk&t=736s) Before depending on new platform features, check that the official Terraform provider supports them alongside the features you already use. Why: For UploadThing, Cloudflare's v6 provider had workers and routes but not pooling. v7 had pooling and durable objects but lacked routes and workers, so they couldn't adopt the new features. #infrastructure-as-code #developer-tools
- [14:17](https://www.youtube.com/watch?v=n2YtM-MecZk&t=857s) Map a platform's coverage along a stack spectrum: CSS libraries, frameworks, bundlers, CDN, compute, database/auth. The pain lives in the gaps you must stitch together yourself. Why: Vercel covers framework to compute and relies on marketplace integrations for DB and auth; its white-labeled Neon 'Vercel Postgres' was deprecated. Cloudflare covers CDN, compute and D1 but has no framework or bundler. #developer-tools #platform-strategy #deployment
- [19:52](https://www.youtube.com/watch?v=n2YtM-MecZk&t=1192s) Design tooling so agents never have to click through dashboards. Agents are decent at writing code and poor at navigating UIs. Why: Agents struggle with dashboards like Cloudflare's or GCP's. He saw a browser agent fail to find an email field because its placeholder text was too light. #coding-agents #agent-harnesses #developer-tools
- [20:53](https://www.youtube.com/watch?v=n2YtM-MecZk&t=1253s) Projects once too big to justify, like wrapping every cloud feature in one typed SDK, are now worth building. Agents both do the tedious work and benefit from the result (*boil the ocean*). Why: Tabbing out to a dashboard was a minor cost for humans but a major one for agents. Agents also make huge integration codebases cheap to write, so it is now worth 'boiling the ocean'. #coding-agents #ai-products #developer-tools
- [23:27](https://www.youtube.com/watch?v=n2YtM-MecZk&t=1407s) An agent-first platform should go from new project to a live app with database, auth and sync in two commands, on a stock machine with no prior login or setup. Why: His Lakebed demo: 'npx lakebed new' then 'npx lakebed deploy' produced a real live app on an unconfigured box. #developer-tools #deployment #ai-products
- [24:27](https://www.youtube.com/watch?v=n2YtM-MecZk&t=1467s) Agent-facing docs (an agent instructions file) must be clear enough that the agent uses the right commands. Unclear docs cause failed runs. Why: His live demo first hit a 404 and he noted he needed to make the docs easier for agents to understand. #coding-agents #agent-harnesses #developer-tools
- [25:00](https://www.youtube.com/watch?v=n2YtM-MecZk&t=1500s) If your primitives look like TypeScript and Vite patterns agents already know, even a cheap fast model can build and deploy a real-time feature. Why: Composer built a live kanban with chat and auto-deployed it within about a minute. Agents are very good at TypeScript and Vite. #model-choice #model-cost #typescript #coding-agents
- [27:04](https://www.youtube.com/watch?v=n2YtM-MecZk&t=1624s) The hardest remaining piece of an end-to-end cloud is the database-to-client sync layer. Invest there if you're building platform tooling. Why: Void Zero doesn't solve it yet. He put much of Lakebed's effort into sync and data reliability, and says a Cloudflare purchase of Convex would complete the puzzle. #developer-tools #databases #ai-products
- [28:04](https://www.youtube.com/watch?v=n2YtM-MecZk&t=1684s) Tools that agents can use reliably drive platform adoption. Cloudflare's Vite plugin became a large share of its new deployments once agents could use it. Why: AI favors Vite because it is fast, well understood, well documented and compatible with everything. #coding-agents #developer-tools #ai-products
- [28:34](https://www.youtube.com/watch?v=n2YtM-MecZk&t=1714s) A small team building a cloud platform can position itself for acquisition by building entirely on one big provider's infrastructure. Why: A profitable cloud is hard with an expensive engineering team. Building fully on Cloudflare made Void Zero a natural fit to be folded in. #platform-strategy #ai-products
- [29:05](https://www.youtube.com/watch?v=n2YtM-MecZk&t=1745s) Cloudflare's planned Vite-based CLI (cf dev, cf build, cf deploy) is promising, but treat it as unfinished while official docs still point to wrangler deploy. Why: The announcement's own getting-started still says 'npm create vite' then 'npx wrangler deploy', which is the part that needs fixing. #developer-tools #deployment

## Quotes

- [6:09](https://www.youtube.com/watch?v=n2YtM-MecZk&t=369s) "The code should be enough to tell the infrastructure what it needs to provision."
- [11:15](https://www.youtube.com/watch?v=n2YtM-MecZk&t=675s) "The problem with Cloudflare was never the capabilities of the infra."
- [19:52](https://www.youtube.com/watch?v=n2YtM-MecZk&t=1192s) "agents are better at writing code than they are at navigating bad dashboards."
