---
guru: theo-browne
id: WBT-z_-OPhw
title: "It’s time to go bigger"
date: 20260620
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 23:21
url: https://www.youtube.com/watch?v=WBT-z_-OPhw
transcript: youtube-captions
tags: [ai-products, coding-agents, strategy, experimentation, hiring, team-structure, developer-tools, product-strategy, b2b-saas, competition, extensibility, deployment, agent-harnesses, model-choice, model-cost, marketing, demos]
---

# It’s time to go bigger

[Theo Browne](../../cards/theo-browne.md) · video · 20260620 · 23:21 · [watch](https://www.youtube.com/watch?v=WBT-z_-OPhw)

Theo argues that AI coding tools have made writing code cheap, much as the cloud made infrastructure cheap, so builders should take on much larger projects instead of only automating old work. He explains the 'range vs depth' view of product strategy: startups used to win by going deep in one vertical, but a broad, shallow, all-in-one product is now viable. His example is his own Lakebed platform, which replaces glue code with a fully integrated stack.

## Lessons

- [0:30](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=30s) When AI cuts work that took hundreds of hours down to 10-15 hours, answer by taking on more ambitious work, not by fearing for your job. Why: Engineers feel fear because they see the tools' power but haven't worked out what new things the tools let them build. #ai-products #coding-agents #strategy
- [4:36](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=276s) Treat AI as the cloud shift applied to engineering headcount: it cuts the up-front cost and forecasting risk of trying new ideas. Why: Before the cloud you had to predict traffic and buy servers, so experiments were costly. The cloud let you start small and scale without an elite infra team, and that created new categories like Slack and Salesforce. #strategy #experimentation #ai-products
- [6:37](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=397s) Use agents to test big bets so you don't have to hire a team that may later need to be laid off when the bet fails. Why: He has laid off a team himself. The human cost of hiring for the wrong product makes founders avoid big bets, and AI removes much of that cost. #hiring #experimentation #coding-agents
- [7:08](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=428s) Re-examine how you spec projects, report incidents, structure teams, hire and release, and decide what is now worth rebuilding or replacing. Why: Those practices assumed writing code was expensive, and that assumption no longer holds. #team-structure #strategy #developer-tools
- [9:40](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=580s) Most of what a prospect needs is shared core features, plus one or two niche features they won't switch without. Covering 10 of their 12 needs still loses the deal (*feature spectrum (core vs long-tail features)*). Why: Once a customer relies on a niche feature, being better at the other 10 doesn't matter if the 2 they rely on are missing. #ai-products #product-strategy #b2b-saas
- [10:10](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=610s) Incumbents with huge feature sets used to be unbeatable because covering every customer's niche needs meant either a large team or pushing integration work onto the customer. Why: He estimates 95% of Salesforce customers need only 5% of its features, but that 5% differs between customers. He has seen many challengers run out of money partway through building it. #product-strategy #b2b-saas #competition
- [12:13](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=733s) Map a market on two axes: range (how many categories you cover) and depth (how many features you have within each category) (*range vs depth (horizontal vs vertical)*). Why: GitHub Pages and Vercel both host sites, but Vercel goes deeper. Vercel still has no database, so users have to go to another provider for that. #product-strategy #developer-tools #competition
- [12:44](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=764s) The classic startup playbook was to pick one vertical and go so deep that using the incumbent there feels bad (*range vs depth (horizontal vs vertical)*). Why: Vercel took real share from AWS while running on AWS by owning full-stack web hosting. Matching AWS's full range would have been a suicide mission. #product-strategy #competition #developer-tools
- [13:45](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=825s) Now aim to cover the whole range at shallow depth, and give users the primitives to build the extra depth they need themselves (*range vs depth (horizontal vs vertical)*). Why: Users of his cloud product built image sharing without native file storage by splitting binaries into the database. #product-strategy #developer-tools #extensibility
- [15:45](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=945s) As build time shrinks, deploy and integration work (database, auth, env vars, provider tokens) becomes the real bottleneck. Why: His Marker Thing app took 30-40 hours to build and about 3 hours to deploy. He could now build it in 30 minutes, but deploying still takes just as long. #developer-tools #deployment #coding-agents
- [18:18](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=1098s) Building glue between services (like tRPC, UploadThing, Shoe) just moves you to the next gap. Consider owning the whole stack instead (*glue solutions vs full-stack rebuild*). Why: Each time he fixed one gap he found another, because existing verticals weren't built to integrate with each other or for agents that act through code. #developer-tools #agent-harnesses #product-strategy
- [19:19](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=1159s) Design platforms so the code itself serves as the deployment instructions. That lets agents ship apps without dashboards or manual wiring. Why: Lakebed bundles its own framework, runtime, bundler, database and hosting, so agents can deploy without configuring separate providers. #coding-agents #developer-tools #deployment
- [19:49](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=1189s) Adopt a 'boil the ocean' mindset: a shoddy but functional all-in-one product across every category is now a viable strategy (*boil the ocean*). Why: A horizontal, mediocre-in-each-category product couldn't work before because of build cost. AI makes it workable. #product-strategy #ai-products #strategy
- [20:20](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=1220s) Use a cheaper, faster model for bulk scaffolding. Composer 2.5 in Cursor built and deployed 10 apps from scratch in about 8 minutes while Claude Code was still running. Why: A dumber, faster model was enough to build and deploy working apps on a well-integrated platform, while Claude Code took much longer. #model-choice #coding-agents #model-cost
- [20:20](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=1220s) Demo a dev tool by building many apps with it, not one. Why: Showing 10 working synced apps with Google sign-in proves the platform's breadth better than a single to-do app. #developer-tools #marketing #demos
- [21:52](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=1312s) Run ambitious projects partly to find where the approach breaks, and keep pushing until you hit the wall. Why: He built Lakebed to find where boiling the ocean fails, and kept being surprised that it hadn't. #experimentation #strategy #coding-agents
- [22:22](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=1342s) Use AI to do kinds of work that weren't possible before, not just to automate the tasks you already did. Why: He says the industry isn't building big enough, and the fun part starts when you build what didn't make sense before. #ai-products #strategy #coding-agents

## Quotes

- [9:40](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=580s) "If you're missing two, they're not going to come over."
- [14:15](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=855s) "Lakebed is meant to be the shitty cloud for shitty apps."
- [21:52](https://www.youtube.com/watch?v=WBT-z_-OPhw&t=1312s) "I don't think we're building big enough right now as an industry."
