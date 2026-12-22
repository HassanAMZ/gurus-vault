---
guru: theo-browne
id: VgLwsakPgo4
title: "NVIDIA Just Lost Their Lead"
date: 20260829
kind: video
format: other
value: medium
channel: @t3dotgg
duration: 25:27
url: https://www.youtube.com/watch?v=VgLwsakPgo4
transcript: youtube-captions
tags: [vendor-dependency, model-cost, ai-infrastructure, gpu-hardware, local-inference, developer-tools, model-choice, inference-speed, benchmarks, open-models, coding-agents, ai-products]
---

# NVIDIA Just Lost Their Lead

[Theo Browne](../../cards/theo-browne.md) · video · 20260829 · 25:27 · [watch](https://www.youtube.com/watch?v=VgLwsakPgo4)

Theo argues that Nvidia's grip on AI compute is weakening. He explains that Nvidia prices GPUs by memory capacity rather than raw speed, and that consumer cards can't simply be combined to hold big models. He then walks through the new challengers: Chinese labs serving huge free traffic on Huawei chips, Apple's M5 Ultra Mac Studio with large unified memory, and OpenAI's in-house Jalapeno inference chip.

## Lessons

- [0:31](https://www.youtube.com/watch?v=VgLwsakPgo4&t=31s) Having one compute supplier as a core dependency is a business risk, and the big AI labs are actively trying to get out of it. Why: He says OpenAI could not function if Nvidia charged it 10x more, and that current terms are bad and expected to get worse. #vendor-dependency #model-cost #ai-infrastructure
- [4:35](https://www.youtube.com/watch?v=VgLwsakPgo4&t=275s) For AI inference, a GPU has two parts that matter: the compute silicon and the high-bandwidth memory. The model's weights have to fit in that memory. Why: Inference walks through all of the model's weights, so it needs many parallel cores and enough fast memory to hold the weights. #gpu-hardware #local-inference #model-cost
- [5:37](https://www.youtube.com/watch?v=VgLwsakPgo4&t=337s) Nvidia prices cards by memory, not speed. The RTX Pro 6000 ($12k–16k) is about the same speed or slower than a 5090 (about $4,500 street, $2k MSRP), but it has 96GB of RAM instead of 32GB. Why: Buyers who need both a fast chip and lots of RAM will pay far more than gamers, and Nvidia did this even before RAM prices rose. #gpu-hardware #model-cost #local-inference
- [7:41](https://www.youtube.com/watch?v=VgLwsakPgo4&t=461s) You can't pool two consumer GPUs to run a model too big for one card. Even a 33GB model on 5090s has to be split, and consumer links don't have the bandwidth to share memory (*kitchen/fridge analogy*). Why: Kitchen analogy: moving the fridge a mile away means the chef runs back and forth for every ingredient. Mixture-of-experts models only partly avoid this. #gpu-hardware #local-inference
- [9:14](https://www.youtube.com/watch?v=VgLwsakPgo4&t=554s) Treat the $4k DGX Spark as an inference-only box. It has 128GB of slow unified memory and about 6,000 CUDA cores versus 24,000+ on a 5090, and it is not usable as a general computer. Why: It ships with a cluttered Ubuntu install on a 20-core ARM chip, and he says ARM Linux is painful. Its useful feature is the large amount of RAM. #gpu-hardware #local-inference #developer-tools
- [10:16](https://www.youtube.com/watch?v=VgLwsakPgo4&t=616s) Nvidia's lineup sells a cheap option with lots of RAM (Spark) and a cheap option with a fast chip (5090). Getting both costs up to 10x more (RTX Pro, $16k+). Why: He presents this as deliberate price segmentation. Sparks do have a 200Gb/s NIC so several can be linked, but he says setup is painful. #gpu-hardware #model-cost
- [11:47](https://www.youtube.com/watch?v=VgLwsakPgo4&t=707s) Large-scale inference without Nvidia is now proven. The anonymous model turned out to be GLM, and it served about 100 trillion free tokens a day entirely on Huawei chips at per-token cost comparable to Nvidia. Why: He used the model heavily and found it good. He had wrongly assumed only frontier labs on Nvidia could serve that much volume. #model-cost #model-choice #ai-infrastructure
- [15:22](https://www.youtube.com/watch?v=VgLwsakPgo4&t=922s) For running large models locally, the M5 Ultra Mac Studio (about $10k MSRP, up to 512GB unified memory, 1.2TB/s) beats Nvidia's options on RAM per dollar. He estimates it at about 6x the Spark's bandwidth and only 30–40% slower than a 5090. Why: Unified memory doubles as VRAM, and Apple claims time to first token is 10x faster than the M1 Ultra. He thinks this removes most reasons to buy a Spark. #local-inference #gpu-hardware #model-cost
- [16:54](https://www.youtube.com/watch?v=VgLwsakPgo4&t=1014s) OpenAI's Jalapeno is a general-purpose inference chip, not a narrow ASIC. SemiAnalysis reports it leads on performance per watt (216GB HBM4, 700W, 13.4 PF FP4). Why: This is SemiAnalysis's claim, which Theo reads out. It cites 700+ tokens/s per user on DeepSeek R1, 1400 tokens/s on Kimi and GPT-OSS, and GSM-8K evals on par with Nvidia. #ai-infrastructure #model-cost #inference-speed
- [19:28](https://www.youtube.com/watch?v=VgLwsakPgo4&t=1168s) Discount new-chip benchmarks until they are tested on very large models, and expect a lag before new generations matter. Why: Jalapeno has only been tested on relatively small models. Some Blackwell orders won't arrive for 2–3 years, so Rubin is far off. #ai-infrastructure #benchmarks
- [19:59](https://www.youtube.com/watch?v=VgLwsakPgo4&t=1199s) Power is the binding constraint on AI capacity, so tokens per megawatt matter more than chip price or floor space. Why: OpenAI is limited by data center power, not budget, and even Nvidia's CEO frames throughput per watt as revenue. Theo says the future will be fought on electricity. #ai-infrastructure #model-cost
- [22:02](https://www.youtube.com/watch?v=VgLwsakPgo4&t=1322s) He reads Nvidia's Hugging Face purchase as a way to keep people training and fine-tuning, which keeps them on CUDA. Why: Training still happens on CUDA, so more businesses training their own models means more chip customers for longer. #ai-infrastructure #open-models
- [24:34](https://www.youtube.com/watch?v=VgLwsakPgo4&t=1474s) AI coding tools are speeding up how fast newcomers can catch up in hard engineering work like chip design. Why: He credits OpenAI's use of AI for its fast catch-up, and notes it ported Doom to its new chip using only Codex prompts. #coding-agents #ai-products

## Quotes

- [4:05](https://www.youtube.com/watch?v=VgLwsakPgo4&t=245s) "Lots of small brains are a lot more powerful than one giant one in these cases."
- [10:16](https://www.youtube.com/watch?v=VgLwsakPgo4&t=616s) "But you're paying up to 10 times plus more if you need both."
- [24:34](https://www.youtube.com/watch?v=VgLwsakPgo4&t=1474s) "the future is going to be fought not on chips, but on electricity."
