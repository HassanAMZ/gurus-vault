---
guru: theo-browne
id: m5faQ13A90M
title: "I hope you already own a Macbook..."
date: 20260629
kind: video
format: teaching
value: medium
channel: @t3dotgg
duration: 22:43
url: https://www.youtube.com/watch?v=m5faQ13A90M
transcript: youtube-captions
tags: [local-models, hardware, model-choice, model-cost, coding-agents, developer-tools, ai-industry, operations, agent-harnesses]
---

# I hope you already own a Macbook...

[Theo Browne](../../cards/theo-browne.md) · video · 20260629 · 22:43 · [watch](https://www.youtube.com/watch?v=m5faQ13A90M)

Theo explains why Macs became a relatively good value during the AI-driven RAM and flash shortage, and why Apple has now raised prices sharply. He covers why Apple's unified memory matters for running large local models, compares alternatives such as the Framework Desktop and the DGX Spark, and gives specific buying advice for developers: refurbished M5 Max units, 64GB machines for Docker-heavy work, Pro over Air, and the 14-inch over the 16-inch.

## Lessons

- [4:03](https://www.youtube.com/watch?v=m5faQ13A90M&t=243s) On Apple silicon, the CPU and GPU share one pool of RAM, so a high-RAM Mac can use nearly all of it to hold a model for inference. Why: On a PC the GPU has its own separate VRAM, and even a 5090 tops out at 32GB, so larger models have to offload and slow down drastically. #local-models #hardware #model-choice
- [5:04](https://www.youtube.com/watch?v=m5faQ13A90M&t=304s) If a model fits inside a discrete GPU's VRAM (roughly 30GB or less), run it there rather than on a Mac. Why: Models that fit run much faster on his 5090 desktop than on his maxed-out MacBook; the Mac only wins once the model exceeds GPU memory. #local-models #hardware #model-choice
- [6:06](https://www.youtube.com/watch?v=m5faQ13A90M&t=366s) A 128GB M5 Max MacBook can load GPT-OSS-120B (about 60GB) and generate at close to 100 tokens per second. Why: He demoed it live: memory use climbed past 100GB while loading, and the model then ran fast because the whole thing fit in unified memory. #local-models #hardware #model-cost
- [6:36](https://www.youtube.com/watch?v=m5faQ13A90M&t=396s) To experiment with local models larger than about 30GB, a high-RAM MacBook remains one of the best-value options even after the price hikes. Why: Few consumer machines can hold models that size in GPU-accessible memory at all, and he names DeepSeek-4 Flash as a model where this is practically useful. #local-models #model-choice #hardware
- [7:07](https://www.youtube.com/watch?v=m5faQ13A90M&t=427s) Local models are useful offline and without depending on a provider, but they do not replace frontier cloud models for serious work. Why: They fall short of frontier lab models and even of GLM-52, and squeezing bigger models onto local hardware through heavy quantization badly hurts quality. #model-choice #local-models #coding-agents
- [8:09](https://www.youtube.com/watch?v=m5faQ13A90M&t=489s) The cheapest non-Mac route to large local models is the Framework Desktop with AMD's Max+ 395: about $3,500 for 128GB, $2,000 for 64GB, or roughly $1,700 refurbished for 64GB. Storage is not included. Why: Its AMD chip shares fast LPDDR5 memory between CPU and GPU, much like Apple's unified memory. #hardware #local-models #model-cost
- [8:40](https://www.youtube.com/watch?v=m5faQ13A90M&t=520s) Skip Nvidia's DGX Spark unless you specifically need CUDA with a lot of memory and cannot justify data-center GPUs like an H100. Why: He owns one, calls it mediocre, and prefers his Framework box and his MacBook. #hardware #local-models #developer-tools
- [10:17](https://www.youtube.com/watch?v=m5faQ13A90M&t=617s) The internal SSD in a high-end Mac writes at about 12,000 to 15,000 MB/s, roughly double a standard PCIe 4 NVMe drive's 7,000 to 7,500 MB/s. Why: In the Blackmagic disk speed test it came close to DDR4 RAM speeds (21,000 to 36,000 MB/s), which matters for heavy video work, and PCIe 5 drives that compete are rarely used. #hardware #developer-tools
- [12:19](https://www.youtube.com/watch?v=m5faQ13A90M&t=739s) Consumer RAM and SSD prices have jumped because memory makers are shifting production to the far more profitable AI GPU supply chain. Why: A 32GB DDR5 kit went from about $100 to $500 to $600, a 64GB kit from $600 to $900, and one of his drives from about $700 to nearly $2,000. #hardware #ai-industry #model-cost
- [14:23](https://www.youtube.com/watch?v=m5faQ13A90M&t=863s) Apple held prices for a year thanks to long-term supply contracts and lean inventory. Those contracts are now being renegotiated at much higher prices, so expect further hikes. Why: He cites an unconfirmed rumor that Apple accepted Samsung's opening 100% memory price increase without pushing back, and reports Apple lobbying to buy from the blacklisted Chinese memory maker CXMT. #hardware #ai-industry
- [16:57](https://www.youtube.com/watch?v=m5faQ13A90M&t=1017s) For light users, a discounted older MacBook Air beats the MacBook Neo now that the Neo has risen from $600 to $700. Why: An M3 Air with 16GB and 512GB was $800 on Amazon days before the hike, with a better screen, trackpad and keyboard. #hardware #developer-tools
- [17:27](https://www.youtube.com/watch?v=m5faQ13A90M&t=1047s) Do not pay full price for a MacBook Air; buy refurbished or wait for retailer sales, and avoid it for sustained heavy work. Why: The Air and the Neo have no fan, so they throttle under load, and a full-price Air with 24GB and 1TB now costs about $2,000. #hardware
- [19:01](https://www.youtube.com/watch?v=m5faQ13A90M&t=1141s) Apple's certified refurbished store had an M5 Max with 128GB and 2TB for about $5,800, against roughly $10,000 new. Why: Refurbished units carry the same warranty as new. The catches: no Apple Card payment plan, not available in every country, and no stacking with student discounts. #hardware #model-cost
- [20:01](https://www.youtube.com/watch?v=m5faQ13A90M&t=1201s) Keep a spare work machine ready if your company depends on your laptop. Why: His whole team stalls when he cannot work, and he has been caught without a replacement during a battery issue before. #hardware #operations
- [20:32](https://www.youtube.com/watch?v=m5faQ13A90M&t=1232s) For real work, choose a MacBook Pro over an Air and get the nano-texture display. Why: The Pro's fan keeps sessions longer than about 20 minutes from overheating, its 120Hz screen is a big upgrade, and he found nano-texture better than he expected. #hardware #developer-tools
- [21:02](https://www.youtube.com/watch?v=m5faQ13A90M&t=1262s) A 128GB Mac stays useful after you replace it, because it can serve local models to other machines on your home network. Why: The large unified memory keeps it a capable inference box even once it is no longer your daily driver. #local-models #hardware
- [21:34](https://www.youtube.com/watch?v=m5faQ13A90M&t=1294s) If you want lots of Docker but not big local models, a 64GB refurbished MacBook Pro is the sweet spot; he would upgrade to 2TB. Why: The 2TB nano-texture refurbished unit is about $3,700, against $4,349 for the equivalent new machine. #hardware #developer-tools
- [21:34](https://www.youtube.com/watch?v=m5faQ13A90M&t=1294s) Skip the 16-inch MacBook Pro: buy a 14-inch and add an external monitor. Why: There is currently no reasonably priced 16-inch option, and he returned his because the size was unpleasant to live with. #hardware
- [22:04](https://www.youtube.com/watch?v=m5faQ13A90M&t=1324s) A base Mac mini can run agent workloads only marginally, and there are no good Mac mini or Mac Studio deals right now. Why: His base Mac mini doing agent work spends most of its time at 100°C and 100% CPU. #coding-agents #hardware #agent-harnesses

## Quotes

- [5:04](https://www.youtube.com/watch?v=m5faQ13A90M&t=304s) "if a model fits, my 5090 will absolutely smoke my MacBook."
- [16:26](https://www.youtube.com/watch?v=m5faQ13A90M&t=986s) "God, codex is such a performance hog."
- [17:27](https://www.youtube.com/watch?v=m5faQ13A90M&t=1047s) "don't pay full price for a MacBook Air right now."
