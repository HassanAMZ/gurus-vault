---
guru: theo-browne
id: x7p5cClmdfI
title: "NVIDIA calls out Anthropic"
date: 20260730
kind: video
format: other
value: low
channel: @t3dotgg
duration: 32:11
url: https://www.youtube.com/watch?v=x7p5cClmdfI
transcript: youtube-captions
tags: [coding-agents, developer-tools, model-choice, ai-products, model-cost, usage-limits]
---

# NVIDIA calls out Anthropic

[Theo Browne](../../cards/theo-browne.md) · video · 20260730 · 32:11 · [watch](https://www.youtube.com/watch?v=x7p5cClmdfI)

Theo walks through Nvidia's open-weights letter, which most AI companies including OpenAI signed, and Dario Amodei's response explaining why Anthropic did not sign. He argues that open weights matter for competition, security defense and avoiding lock-in, and that Anthropic's focus on 'industrial-scale distillation' is self-serving. The one practical tip is to log all your own coding-agent traffic so you keep that data for later.

## Lessons

- [25:30](https://www.youtube.com/watch?v=x7p5cClmdfI&t=1530s) Turn on permanent logging in Claude Code, Codex, Cursor and similar tools. Or route model calls through a proxy that can store every request and response, and keep those logs. Why: Labs are locking their outputs down. Your own usage logs could later let you fine-tune an open-weight model to behave the way you used the frontier model. #coding-agents #developer-tools #model-choice
- [10:14](https://www.youtube.com/watch?v=x7p5cClmdfI&t=614s) Open-weight models let you avoid sending all your data to Anthropic or OpenAI and avoid lock-in to one provider. Why: The letter argues organizations want to control their data and keep the capabilities they build. Theo specifically adds the data-privacy point as worth calling out. #model-choice #ai-products
- [9:44](https://www.youtube.com/watch?v=x7p5cClmdfI&t=584s) The letter's pitch is to reserve frontier models for genuinely hard problems and run cheaper specialized open models everywhere else. Theo doubts this is where things end up. Why: He says this is where many businesses are now, but he doesn't necessarily believe it is the long-term direction. #model-choice #model-cost
- [11:45](https://www.youtube.com/watch?v=x7p5cClmdfI&t=705s) Closed APIs have a filtering layer between the model and the user. Released open weights can't be pulled back, so dangerous capabilities must be tested out before release. Why: He knows people at labs who struggle with this. He suspects it is why K3's weights came about 1.5 weeks after the model first became available. #model-choice #ai-products
- [13:49](https://www.youtube.com/watch?v=x7p5cClmdfI&t=829s) Don't rely only on restricted frontier APIs for security defense. An unrestricted open-weight model may be the only tool that will help during an incident. Why: In the Hugging Face incident, the OpenAI and Anthropic APIs refused Hugging Face's defensive requests, so it defended itself with an internal unrestricted GLM instance. #model-choice #developer-tools
- [7:11](https://www.youtube.com/watch?v=x7p5cClmdfI&t=431s) Open source levels the playing field. It lets small businesses and nonprofits get software quality comparable to well-funded companies. Why: His long-held view: shared foundations make it easier for anyone willing to put in the effort to compete. #developer-tools
- [8:44](https://www.youtube.com/watch?v=x7p5cClmdfI&t=524s) Truly open-source models (data plus training tools) matter less in practice than open weights, because almost nobody will spend millions on GPUs to retrain from scratch. Why: Nvidia publishes fully open models, but the value to users comes from being able to download and run the weights. #model-choice #model-cost
- [4:07](https://www.youtube.com/watch?v=x7p5cClmdfI&t=247s) Read Nvidia's pro-open-weights advocacy as also a sales strategy. More training and more hosting of any model means more Nvidia chips sold. Why: He says roughly 99% of training and most inference still run on Nvidia, and the letter's policy asks (compute for startups, shared training assets) all drive chip demand. #model-cost #ai-products
- [29:41](https://www.youtube.com/watch?v=x7p5cClmdfI&t=1781s) Don't assume Chinese open models are good mainly because of distillation. K3 shipped close to Fable 5 and beats it in some ways. Why: Distillation off Fable couldn't explain that success, and the labs have already done a lot to reduce distillation. #model-choice
- [31:12](https://www.youtube.com/watch?v=x7p5cClmdfI&t=1872s) Separate model quality from lab politics. You can be critical of a lab and still pay heavily for its best model when it is the best tool. Why: Theo is running four $200-tier accounts because he loves Fable, while calling Anthropic's stance cult-like. #model-choice #usage-limits #model-cost

## Quotes

- [7:11](https://www.youtube.com/watch?v=x7p5cClmdfI&t=431s) "open source is good for pretty much everyone."
- [21:58](https://www.youtube.com/watch?v=x7p5cClmdfI&t=1318s) "You're mad that they're catching up because you pulled the ladder up behind you."
- [31:12](https://www.youtube.com/watch?v=x7p5cClmdfI&t=1872s) "until then, they are a cult with a really powerful model."
