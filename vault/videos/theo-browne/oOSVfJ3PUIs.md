---
guru: theo-browne
id: oOSVfJ3PUIs
title: "My New Favorite Skill Is Effortless"
date: 20261217
kind: video
format: teaching
value: high
channel: @theo
duration: 22:11
url: https://www.youtube.com/watch?v=oOSVfJ3PUIs
transcript: youtube-captions
tags: [skills, workflow, coding-agents, productivity, agent-skills, prompting, agent-harnesses, agents-md, documentation]
---

# My New Favorite Skill Is Effortless

[Theo Browne](../../cards/theo-browne.md) · video · 20261217 · 22:11 · [watch](https://www.youtube.com/watch?v=oOSVfJ3PUIs)

Theo walks through his catch-up skill (published in tstack) for managing 200+ daily agent threads without cognitive overload: verifying stale threads against live origin/main and GitHub, silently closing and settling obsolete work (>50% of threads), rebasing active PRs into 15-second ELI5 decision briefs, and keeping AGENTS.md tiny while putting workflows in skills.

## Lessons

- [6:37](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=397s) Verify stale agent threads against freshly fetched origin/main and live GitHub before resuming work. Why: On fast-moving repos, even perfect memory of a 2-day-old thread wastes tokens and human effort if a teammate already merged a fix or architecture moved on. #skills #workflow #coding-agents #productivity
- [8:11](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=491s) Write skill descriptions purely as natural-language trigger phrases and avoid slash-only disable-model-invocation flags. Why: Explicit triggers ("trigger this if the user says catch up") prevent unwanted firing without doubling input arguments or breaking skill stacking in harnesses. #skills #agent-skills #prompting
- [9:13](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=553s) Authorize stale-thread catch-up skills to silently drop, clean up, and settle obsolete work (*Catch-up (catch-up)*). Why: Checking four drop criteria against live main (merged/closed, bug gone, teammate further along, or no longer worth attention), closing PRs with a teammate handoff comment, killing only recorded process handles (never by port/name), and settling lets >50% of stale threads vanish with zero cognitive load. #skills #workflow #productivity #agent-harnesses
- [12:49](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=769s) For active stale threads, rebase onto origin/main first and return a 15-second 4-part ELI5 brief with no commit logs (*Catch-up (catch-up)*). Why: Returning only what it is, where it's at (live CI/PR state), concrete blockers left, and one recommended next decision gets you back into flow without rereading diffs. #skills #workflow #productivity #prompting
- [16:56](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=1016s) Keep global AGENTS.md/CLAUDE.md near-empty for always-on preferences; put step-by-step workflows in skills. Why: AGENTS.md acts like global environment variables loaded into every thread, whereas skills are scripts executed only when needed. #agents-md #skills #documentation
- [21:33](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=1293s) Adapt published skills as workflow patterns instead of copying their markdown files verbatim. Why: Pointing your agent at a reference skill repo and asking how to apply the pattern to your own repo and harness avoids inheriting mismatched assumptions. #skills #agent-skills #workflow

## Cases

- [9:13](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=553s) **Maintainer running 200+ daily agent threads across a fast-moving repo (T3 Code)**: Returning to archived or multi-PR threads after hours/days required exhausting recontextualization and often duplicated fixes teammates had already merged. → Run the catch-up skill against live origin/main and GitHub: auto-drop, comment-handoff, clean recorded handles, and settle >50% of stale threads silently, while rebasing active threads (like held SQLite and mobile cold-start PRs) into 15-second ELI5 decision briefs. #skills #workflow #productivity #agent-harnesses

## Quotes

- [12:49](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=769s) "If the thread doesn't need you, it should not take up UI... It should just go away."
- [16:56](https://www.youtube.com/watch?v=oOSVfJ3PUIs&t=1016s) "think of your agent MD as a global environment variable set... Skills are scripts."
