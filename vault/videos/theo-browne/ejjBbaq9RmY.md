---
guru: theo-browne
id: ejjBbaq9RmY
title: "Getting the most out of Opus 5.5"
date: 20260925
kind: video
format: teaching
value: high
channel: @t3dotgg
duration: 28:41
url: https://www.youtube.com/watch?v=ejjBbaq9RmY
transcript: youtube-captions
tags: [coding-agents, prompting, model-choice, agent-harnesses, computer-use, long-runs, developer-tools, model-cost, reasoning-levels, ai-design, claude-code, sub-agents, code-review, testing, ai-products, safeguards]
---

# Getting the most out of Opus 5.5

[Theo Browne](../../cards/theo-browne.md) · video · 20260925 · 28:41 · [watch](https://www.youtube.com/watch?v=ejjBbaq9RmY)

Theo reacts to an Anthropic guide by Addy Osmani on using Opus 5.5 and adds his own workflows and benchmark data. The core advice is to define what 'done' looks like and pre-grant permissions so long agent runs finish, give the model an explicit way to stop and ask, and skip 'max' reasoning, since in his tests it cost far more for almost no gain. He also covers steering runs mid-task, naming unwanted design patterns, using sub-agents, reviewing code with models from other labs, and having the agent flag what it could not verify.

## Lessons

- [3:04](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=184s) Hand the agent the whole task with a concrete done state, e.g. build the feature with these three things, verify with a screenshot, then open a PR (*prompting wider / done states*). Why: Top-tier Anthropic and OpenAI models keep working until they reach a clearly defined finish line. #coding-agents #prompting #model-choice
- [11:11](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=671s) Structure long-task prompts in three parts: what to do, what done means (for example, the old client is deleted and the tests pass), and the one condition for stopping to ask (*what / done / out*). Why: This is Addy's guide example, which Theo endorses. Without a finish line, Opus 5.5 may still stop partway to ask for permission. #coding-agents #prompting
- [6:08](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=368s) Explicitly pre-authorize the sensitive steps you know the task needs, such as copying environment variables, and ask it to validate each step and report failures. Why: If it isn't told an action is allowed, the model gets cautious and pauses for approval, which breaks fire-and-forget runs. #coding-agents #agent-harnesses #prompting
- [6:38](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=398s) State what you don't want as well as what you want, e.g. don't use computer use or browser control on my main machine while I'm using it. Why: Negative constraints stop the agent from taking shortcuts you'd hate. Theo stopped using computer use for a while because Codex kept popping windows on his screen. #coding-agents #prompting #computer-use
- [8:09](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=489s) End prompts with an explicit way out, such as 'don't hesitate to ask questions if anything doesn't work as expected'. Why: Models are heavily RL-trained not to give up, so by default they answer their own doubts and push ahead on a wrong path. #coding-agents #prompting
- [9:40](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=580s) For multi-phase plans, say: hold all questions until the final phase, don't stop between phases, and only report back when you can give me a working link to test. Why: His first prompt didn't say this, and Opus did phase zero and then stopped. The stricter follow-up left it running unattended for hours. #coding-agents #prompting #long-runs
- [4:36](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=276s) Run agent threads on other machines (a home box or remote servers) rather than your laptop, and do other work while they run. Why: A max-reasoning thread on his laptop ran 6.5 hours without progress. Running remotely avoids interruptions and makes computer use tolerable. #agent-harnesses #developer-tools #coding-agents
- [12:13](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=733s) Treat reasoning levels as ceilings, not targets. Low through xhigh cap how much the model may think, while max forces it to think a lot. Why: Max removes the model's ability to think less on easy steps, which is why runs balloon. #model-choice #model-cost #reasoning-levels
- [13:16](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=796s) Don't use max reasoning on Opus 5.5. Default to high or xhigh. Why: On Skate Bench, max raised average tokens from 338 to about 5,000 and average time from 6s to 50s, and the slowest run went from 31s to 600s. Cost rose 13x and accuracy only moved from 78% to 79%. #model-choice #model-cost #reasoning-levels
- [14:18](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=858s) High and xhigh are nearly interchangeable, but low is too weak for this model. Why: Xhigh is a bit slower but catches small details high sometimes misses. The model needs some thinking, which is why there's no no-reasoning version. #model-choice #reasoning-levels
- [11:41](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=701s) Delete 'think carefully' or 'think deeply' lines from prompts. Why: Current models already decide how much to think, so the instruction adds nothing. #prompting #model-choice
- [15:20](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=920s) When you forget something mid-run, send a follow-up message to steer the running task instead of killing it and restarting with an edited prompt (*steering*). Why: Runs are long, so restarting is expensive. Newer models treat interruptions as additions rather than dropping the earlier tasks, as older per-message-trained models did. #coding-agents #agent-harnesses
- [17:23](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=1043s) For front-end design, list the specific patterns to avoid (cream backgrounds, italic accent words, numbered section labels, monospace labels, pill buttons) instead of saying 'avoid generic looks'. Why: Without direction Opus 5.5 falls back on default styles, and vague anti-generic instructions just swap one default for another. It follows specific design direction well. #ai-design #prompting #model-choice
- [17:54](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=1074s) Iterate on UI by screenshotting the result, drawing an arrow on the problem, and pasting it in with a short critique. Add rejected patterns to your avoid list. Why: Theo says annotated screenshots plus 'this sucks, make it better' work far better than you'd expect. #ai-design #developer-tools #prompting
- [18:25](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=1105s) Put a rule in CLAUDE.md naming when to stop: keep going when no input is needed, put status notes in the same message as the next action, and stop only when blocked or before destructive actions (deleting data, force-pushing, changes outside the repo). Why: Opus 5.5 tends to stop to report or offer choices on long tasks, and it follows instructions that name the stops. Theo pasted the rule into his own CLAUDE.md. #coding-agents #agent-harnesses #claude-code
- [20:29](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=1229s) For audits, migrations and large reviews, explicitly tell Opus 5.5 to use sub-agents. Why: Splitting the work keeps it within context and allows parallel exploration. Theo finds Opus 5.5 reluctant to spawn sub-agents unless told it may. #coding-agents #sub-agents #agent-harnesses
- [21:31](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=1291s) After long runs, first look for what the agent is waiting on you for. On old threads, ask 'what's the status, what do you need from me?'. Why: Opus 5.5 reports more clearly than Opus 5, so its summaries are worth reading. Asking is lighter than mandating summary headings in CLAUDE.md. #coding-agents #long-runs
- [22:02](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=1322s) Before reading a large agent-written PR, ask the model what the risks of merging today are and what the worst outcome would be. Why: This is his most common prompt. It tells him whether a 300-line diff is worth reading closely. #coding-agents #code-review
- [22:33](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=1353s) Have code reviewed by models from a different lab than the one that wrote it, e.g. OpenAI models or Grok reviewing Opus code. Why: OpenAI models dig into details and find issues Claude misses, though they report more noise. In his T3 Code review bench, Astra and Grok 4.7 each had 8 supported findings versus Fable's 5. Opus 5.5 roughly doubled Opus 5 with no contradicted findings. #code-review #model-choice #coding-agents
- [24:34](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=1474s) Give the agent tools to verify its work (browser, computer use, test suite) and ask it to mark anything it couldn't confirm. Why: Some things can't be checked (special hardware, missing env vars, subjective calls), and models will flag them if asked. Models don't yet know how to work with a human unless told. #coding-agents #testing #agent-harnesses
- [26:36](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=1596s) Avoid asking Opus about its 'reasoning'. Ask why it made the changes in other words, and start a new chat if you get switched to an older model. Why: Anthropic hides reasoning traces to prevent distillation, so mentioning reasoning risks a safety flag. Retrying in the same chat may flag again. #ai-products #model-choice #safeguards
- [27:36](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=1656s) Paste screenshots of errors and charts instead of copying the text. Why: Models read screenshots well, and Claude Code can crop high-res images to the region it needs. #developer-tools #prompting

## Quotes

- [8:09](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=489s) "these models have been RL'd to hell and back to not give up on tasks."
- [12:13](https://www.youtube.com/watch?v=ejjBbaq9RmY&t=733s) "Max isn't just making it so the model can think more, it is removing its ability to think less."
