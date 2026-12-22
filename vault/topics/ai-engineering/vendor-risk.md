---
topic: vendor-risk
gurus: [theo-browne]
built: 2026-12-22
---

# Vendor risk

Managing dependence on AI and platform vendors · [Theo Browne](../../cards/theo-browne.md)

# Vendor risk

*Managing dependence on AI and platform vendors*

## December 2026 update

- **Theo Browne** · Never steal harness OAuth tokens or call undocumented lab endpoints to unlock features like cloud voice. ([6:06](../../videos/theo-browne/8m89zd891xo.md) [▶](https://www.youtube.com/watch?v=8m89zd891xo&t=366s))
- **Theo Browne** · Ship urgent mobile fixes through the JS/OTA layer and maintain strict backwards compatibility for mobile clients. ([32:11](../../videos/theo-browne/8m89zd891xo.md) [▶](https://www.youtube.com/watch?v=8m89zd891xo&t=1931s))
- **Theo Browne** · GitHub API rate limits bottleneck high-throughput agent repos before LLM quotas do—move to a GitHub App and mirror reads. ([39:50](../../videos/theo-browne/8m89zd891xo.md) [▶](https://www.youtube.com/watch?v=8m89zd891xo&t=2390s))
- **Theo Browne (case)** · Open-source coding harness repo merging 150–400 PRs/day (T3 Code): With 3,300 open PRs (closing 4+ per merge), GitHub's 5,000-point/hr API limit starved automated PR triage faster than LLM quotas, with no paid tier to raise it. -> Audit GraphQL point costs and fall back to REST where cheaper, authenticate via a GitHub App (15,000 pts/hr), and shard read traffic to GitHub mirrors like Git Cafe and TanStack Source. ([case](../../cases/theo-browne/8m89zd891xo-open-source-coding-harness-repo-merging-150-400-pr-1.md), [37:16](../../videos/theo-browne/8m89zd891xo.md) [▶](https://www.youtube.com/watch?v=8m89zd891xo&t=2236s))

## In short
- **Assume vendor access can be revoked.** AI labs have repeatedly cut off parties after an acquisition, after a competitor tie-up, or when they suspected model distillation. Treat any single model provider as a revocable dependency. ([8:44](../../videos/theo-browne/jKCjLzjmiaA.md) [▶](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=524s)) ([25:01](../../videos/theo-browne/jKCjLzjmiaA.md) [▶](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1501s))
- **Keep critical vendor relationships direct.** Own your tools, and don't route key vendors through intermediary products that can be cut off for reasons unrelated to you. ([25:01](../../videos/theo-browne/jKCjLzjmiaA.md) [▶](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1501s))
- **Read enterprise contracts for change-of-control clauses.** Some allow cancellation on short notice after an acquisition. Plan your migration around that notice period, and expect future models to be withheld even while current access continues. ([12:17](../../videos/theo-browne/jKCjLzjmiaA.md) [▶](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=737s))
- **Don't put core accounts at risk through gray-area use.** Using a Google AI subscription inside third-party tools can get your whole Google account banned. ([25:31](../../videos/theo-browne/jKCjLzjmiaA.md) [▶](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1531s))
- **Expect company-owned open-source tools to prioritize the owner's needs.** Bugs outside the owner's main use case will be fixed late or not at all. Don't count on a community fork to rescue complex infrastructure. ([11:16](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=676s)) ([12:48](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=768s))

## By guru

### Theo Browne

- (2026-08-30) He sees access cutoffs as the start of a trend. He expects more of them from Anthropic, OpenAI, Google and SpaceX. ([25:01](../../videos/theo-browne/jKCjLzjmiaA.md) [▶](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1501s))
- (2026-08-30) Model access can disappear after an acquisition or a competitor deal. His precedents are:
  - Anthropic blocked Windsurf over a rumored OpenAI deal.
  - Anthropic blocked xAI's access via Cursor.
  - Anthropic revoked OpenAI's own API access on suspicion of distillation.
  ([8:44](../../videos/theo-browne/jKCjLzjmiaA.md) [▶](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=524s))
- (2026-08-30) Custom enterprise contracts can include a short cancellation window after a change of control. OpenAI used exactly that clause. It gave the maximum notice but withheld future models such as Astra. ([12:17](../../videos/theo-browne/jKCjLzjmiaA.md) [▶](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=737s))
- (2026-08-30) Own your tools and deal with critical vendors directly rather than through intermediary products. ([25:01](../../videos/theo-browne/jKCjLzjmiaA.md) [▶](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1501s))
- (2026-08-30) Google is the most aggressive about banning off-platform use of its subscriptions. Using a Google AI subscription in third-party tools risks the whole Google account, which is why T3 Code won't integrate it. ([25:31](../../videos/theo-browne/jKCjLzjmiaA.md) [▶](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1531s))
- (2026-08-30) When you lose a vendor, don't respond with a combative public post. Either stay quiet or publish the full reasoning and numbers behind any claim you make. ([case](../../cases/theo-browne/jKCjLzjmiaA-ai-code-editor-acquired-by-a-larger-company-1.md), [16:53](../../videos/theo-browne/jKCjLzjmiaA.md) [▶](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1013s))
- (2026-05-12) When a company owns an open-source tool, it fixes the bugs that hurt its own product first. Other use cases rot. His example is Bun deprioritizing bugs that don't affect Claude Code, such as monorepo package management. ([11:16](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=676s))
- (2026-05-12) Don't rely on a community fork as a safety net for complex infrastructure like a JS runtime. Node.js history shows such forks rarely succeed. ([12:48](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=768s))
- His view stays consistent across both dates, with no recorded change of mind. ([8:44](../../videos/theo-browne/jKCjLzjmiaA.md) [▶](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=524s)) ([11:16](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=676s))

## Cases

- **Windsurf:** Anthropic blocked it over a rumored OpenAI acquisition, showing that a deal by your vendor's competitor can end your access. ([8:44](../../videos/theo-browne/jKCjLzjmiaA.md) [▶](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=524s))
- **xAI via Cursor:** Anthropic blocked xAI's access even though it came through a third-party product, showing that intermediaries don't shield you. ([8:44](../../videos/theo-browne/jKCjLzjmiaA.md) [▶](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=524s)) ([25:01](../../videos/theo-browne/jKCjLzjmiaA.md) [▶](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1501s))
- **OpenAI's API access:** Anthropic revoked it over suspected distillation, showing that even the largest players get cut off. ([8:44](../../videos/theo-browne/jKCjLzjmiaA.md) [▶](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=524s))
- **OpenAI change-of-control clause:** OpenAI invoked the clause in a custom contract, giving maximum notice but withholding future models like Astra. ([12:17](../../videos/theo-browne/jKCjLzjmiaA.md) [▶](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=737s))
- **Acquired AI code editor:** After losing a major model provider, it posted a combative public response. Theo called the post needlessly dunky and misleading, since users could still reach OpenAI models via the API. He said it should have stayed quiet or shown the full math behind its "5% of traffic" figure. ([case](../../cases/theo-browne/jKCjLzjmiaA-ai-code-editor-acquired-by-a-larger-company-1.md), [16:53](../../videos/theo-browne/jKCjLzjmiaA.md) [▶](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1013s))
- **Bun:** Once Claude Code became Bun's main reason for being funded, bugs that didn't affect Claude Code (such as monorepo package management) were deprioritized. ([11:16](../../videos/theo-browne/gILMoijqeGA.md) [▶](https://www.youtube.com/watch?v=gILMoijqeGA&t=676s))
- **T3 Code:** It declined to integrate Google AI subscriptions because of the account-ban risk. ([25:31](../../videos/theo-browne/jKCjLzjmiaA.md) [▶](https://www.youtube.com/watch?v=jKCjLzjmiaA&t=1531s))
