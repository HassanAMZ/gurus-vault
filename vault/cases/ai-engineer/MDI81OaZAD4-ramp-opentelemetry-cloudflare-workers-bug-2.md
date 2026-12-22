---
guru: ai-engineer
video: MDI81OaZAD4
date: 20261120
tags: [debugging, infrastructure, customer-trust]
---

# Ramp OpenTelemetry / Cloudflare Workers Bug

**Problem:** Newly instrumented Inspect threw errors and claimed its own telemetry library was the culprit, causing a skeptical engineer to threaten switching to Claude Code.

**Advice (AI Engineer (@aiDotEngineer)):** Collaborated in a public multiplayer thread to inspect the library source, discovering an uncancelled fetch response body on Cloudflare Workers; Inspect patched and deployed the fix within an hour, turning the skeptic into an active contributor.

Source: [How to build an agent that builds the culture — Zach Bruggeman, Ramp](../../videos/ai-engineer/MDI81OaZAD4.md) at [7:25](https://www.youtube.com/watch?v=MDI81OaZAD4&t=445s)
