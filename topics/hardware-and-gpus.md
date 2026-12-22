---
topic: hardware-and-gpus
gurus: [theo-browne, ai-engineer]
built: 2026-12-22
---

# Hardware and GPUs

Machines, GPUs and the supply of compute · [[cards/theo-browne|Theo Browne]] · [[cards/ai-engineer|AI Engineer (@aiDotEngineer)]]

## December 2026 update

- **Theo Browne** · Run agent harnesses on a cheap always-on local box and give them skills to SSH into cloud VMs for heavy compute. ([[videos/theo-browne/8m89zd891xo|46:28]] [▶](https://www.youtube.com/watch?v=8m89zd891xo&t=2788s))
- **AI Engineer (@aiDotEngineer)** · Disaggregate CPU-bound agentic API orchestration from GPU-bound prefill/decode pods, and branch swarms from shared checkpoints to reuse KV cache prefixes. ([[videos/ai-engineer/8qaJcrhTraA|31:15]] [▶](https://www.youtube.com/watch?v=8qaJcrhTraA&t=1875s))

## In short
- **Memory capacity decides what model you can run.** The model's weights must fit in GPU-accessible memory. If a model fits in about 30GB of discrete VRAM, run it on a GPU like a 5090, where it is 3x+ faster. If it is bigger, you need a unified-memory machine such as a high-RAM Mac or a Strix Halo box ([[videos/theo-browne/VgLwsakPgo4|4:35]] [▶](https://www.youtube.com/watch?v=VgLwsakPgo4&t=275s)) ([[videos/theo-browne/wnfxSxP8pGs|5:05]] [▶](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=305s)) ([[videos/theo-browne/wnfxSxP8pGs|6:37]] [▶](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=397s)) ([[videos/theo-browne/m5faQ13A90M|4:03]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=243s)) ([[videos/theo-browne/m5faQ13A90M|5:04]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=304s)).
- **Nvidia prices by memory, not speed.** The RTX Pro 6000 has 96GB and costs $12k–16k, yet runs at roughly 5090 speed. You also cannot pool two consumer GPUs to run a bigger model, because consumer links lack the bandwidth ([[videos/theo-browne/VgLwsakPgo4|5:37]] [▶](https://www.youtube.com/watch?v=VgLwsakPgo4&t=337s)) ([[videos/theo-browne/VgLwsakPgo4|7:41]] [▶](https://www.youtube.com/watch?v=VgLwsakPgo4&t=461s)) ([[videos/theo-browne/VgLwsakPgo4|10:16]] [▶](https://www.youtube.com/watch?v=VgLwsakPgo4&t=616s)) ([[videos/theo-browne/wnfxSxP8pGs|8:41]] [▶](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=521s)).
- **For large local models, buy a high-RAM Mac, not a DGX Spark.** A refurbished Mac or a Framework Desktop gives the best memory per dollar. The Spark is a mediocre, inference-only box ([[videos/theo-browne/VgLwsakPgo4|9:14]] [▶](https://www.youtube.com/watch?v=VgLwsakPgo4&t=554s)) ([[videos/theo-browne/VgLwsakPgo4|15:22]] [▶](https://www.youtube.com/watch?v=VgLwsakPgo4&t=922s)) ([[videos/theo-browne/m5faQ13A90M|6:36]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=396s)) ([[videos/theo-browne/m5faQ13A90M|8:09]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=489s)) ([[videos/theo-browne/m5faQ13A90M|8:40]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=520s)) ([[videos/theo-browne/m5faQ13A90M|19:01]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=1141s)).
- **Don't wait for RAM, SSD or GPU prices to fall.** Memory makers are moving capacity to AI, and new supply takes years to build. Buy refurbished where possible ([[videos/theo-browne/m5faQ13A90M|12:19]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=739s)) ([[videos/theo-browne/jB2iKoBSPyo|8:12]] [▶](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=492s)) ([[videos/theo-browne/jB2iKoBSPyo|13:51]] [▶](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=831s)) ([[videos/theo-browne/jB2iKoBSPyo|22:33]] [▶](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=1353s)) ([[videos/theo-browne/m5faQ13A90M|19:01]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=1141s)).
- **Expect compute to stay scarce.** Output is capped by the scarcest of fab allocation, high-bandwidth memory, storage and power. Big AI providers say openly that they are capacity-constrained ([[videos/theo-browne/jB2iKoBSPyo|0:00]] [▶](https://www.youtube.com/watch?v=jB2iKoBSPyo)) ([[videos/theo-browne/jB2iKoBSPyo|7:09]] [▶](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=429s)) ([[videos/theo-browne/jB2iKoBSPyo|17:25]] [▶](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=1045s)).

## By guru

### Theo Browne
- **Aug 2026:**
  - The M5 Ultra Mac Studio (about $10k, up to 512GB, 1.2TB/s) has about 6x the Spark's bandwidth and is only 30–40% slower than a 5090. He thinks it removes most reasons to buy a Spark.
  - The Spark should be treated as inference-only: 128GB of slow memory, about 6,000 CUDA cores versus 24,000+ on a 5090, and a painful ARM Linux setup ([[videos/theo-browne/VgLwsakPgo4|9:14]] [▶](https://www.youtube.com/watch?v=VgLwsakPgo4&t=554s)) ([[videos/theo-browne/VgLwsakPgo4|15:22]] [▶](https://www.youtube.com/watch?v=VgLwsakPgo4&t=922s)).
- **Aug 2026:** Nvidia segments its lineup on purpose. You can get cheap RAM (Spark) or a cheap fast chip (5090), but both together costs up to 10x more. Even a 33GB model has to be split across 5090s, and consumer links can't share memory well ([[videos/theo-browne/VgLwsakPgo4|5:37]] [▶](https://www.youtube.com/watch?v=VgLwsakPgo4&t=337s)) ([[videos/theo-browne/VgLwsakPgo4|7:41]] [▶](https://www.youtube.com/watch?v=VgLwsakPgo4&t=461s)) ([[videos/theo-browne/VgLwsakPgo4|10:16]] [▶](https://www.youtube.com/watch?v=VgLwsakPgo4&t=616s)).
- **Jul 2026:**
  - Only VRAM counts for inference. 128GB of desktop system RAM does not help once 16–32GB of VRAM is full.
  - More VRAM gets very expensive fast: a $75k box with four RTX Pro 6000s barely runs GLM 5.2 ([[videos/theo-browne/wnfxSxP8pGs|5:05]] [▶](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=305s)) ([[videos/theo-browne/wnfxSxP8pGs|8:41]] [▶](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=521s)).
- **Jul 2026:** The consumer routes to big unified memory are a Mac, a Spark or a Strix Halo machine, and all have heavy compromises. Don't expect cheap devices to catch up: budget phone CPUs have been flat since 2022, and RAM price hikes will make 2026 worse ([[videos/theo-browne/wnfxSxP8pGs|5:36]] [▶](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=336s)) ([[videos/theo-browne/wnfxSxP8pGs|18:57]] [▶](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=1137s)).
- **Jun 29 2026 (buying guide):**
  - A 128GB M5 Max ran GPT-OSS-120B at close to 100 tok/s.
  - A refurbished M5 Max with 128GB and 2TB was about $5,800, against about $10k new, with the same warranty.
  - For Docker-heavy work without big local models, a 64GB refurbished MacBook Pro with 2TB (about $3,700) is the sweet spot.
  - The Framework Desktop is the cheapest non-Mac route: $3,500 for 128GB, $2,000 for 64GB, about $1,700 refurbished for 64GB ([[videos/theo-browne/m5faQ13A90M|6:06]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=366s)) ([[videos/theo-browne/m5faQ13A90M|8:09]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=489s)) ([[videos/theo-browne/m5faQ13A90M|19:01]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=1141s)) ([[videos/theo-browne/m5faQ13A90M|21:34]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=1294s)).
- **Jun 29 2026:**
  - For real work, pick a 14-inch MacBook Pro (it has a fan) plus an external monitor. Avoid full-price Airs, which have no fan and throttle under load.
  - Keep a spare machine if your team stalls when your laptop dies.
  - An old 128GB Mac can later serve local models to other machines on your home network.
  - A base Mac mini runs agents only marginally, sitting at 100°C ([[videos/theo-browne/m5faQ13A90M|17:27]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=1047s)) ([[videos/theo-browne/m5faQ13A90M|20:01]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=1201s)) ([[videos/theo-browne/m5faQ13A90M|20:32]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=1232s)) ([[videos/theo-browne/m5faQ13A90M|21:02]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=1262s)) ([[videos/theo-browne/m5faQ13A90M|21:34]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=1294s)) ([[videos/theo-browne/m5faQ13A90M|22:04]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=1324s)).
- **Jun 29 2026:** Consumer memory prices have jumped. A 32GB DDR5 kit went from about $100 to $500–600. Apple's long-term supply contracts are being renegotiated, so further Apple price hikes are likely ([[videos/theo-browne/m5faQ13A90M|12:19]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=739s)) ([[videos/theo-browne/m5faQ13A90M|14:23]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=863s)).
- **Jun 9 2026 (supply):**
  - GPU output is capped by TSMC allocation, high-bandwidth memory (made by only SK Hynix, Samsung and Micron), storage and power.
  - Fabs take 8–10 years to build, and their capacity is sold 6–8 years ahead.
  - Refurbished 16TB drives went from about $170 to about $360.
  - His advice is not to wait for prices to drop ([[videos/theo-browne/jB2iKoBSPyo|7:09]] [▶](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=429s)) ([[videos/theo-browne/jB2iKoBSPyo|8:12]] [▶](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=492s)) ([[videos/theo-browne/jB2iKoBSPyo|10:45]] [▶](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=645s)) ([[videos/theo-browne/jB2iKoBSPyo|13:51]] [▶](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=831s)) ([[videos/theo-browne/jB2iKoBSPyo|22:33]] [▶](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=1353s)).
- **No change of mind.** His stance on the Spark hardened over three videos rather than reversing: "skip unless you need CUDA" (Jun 29), then "sits unused" (Jul 7), then "the Mac Studio removes most reasons to buy one" (Aug 29) ([[videos/theo-browne/m5faQ13A90M|8:40]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=520s)) ([[videos/theo-browne/wnfxSxP8pGs|5:36]] [▶](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=336s)) ([[videos/theo-browne/VgLwsakPgo4|15:22]] [▶](https://www.youtube.com/watch?v=VgLwsakPgo4&t=922s)).

## Cases

- **GPT-OSS-120B (about 60GB):** loaded on a 128GB M5 Max and generated at close to 100 tok/s ([[videos/theo-browne/m5faQ13A90M|6:06]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=366s)).
- **DeepSeek V4 Flash:** needs 100GB+ of RAM. It runs okay on his Mac but terribly on his 5090 desktop for lack of VRAM ([[videos/theo-browne/wnfxSxP8pGs|6:37]] [▶](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=397s)) ([[videos/theo-browne/jB2iKoBSPyo|9:12]] [▶](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=552s)).
- **His DGX Spark:** manages about 12 tok/s at best and sits unused ([[videos/theo-browne/wnfxSxP8pGs|5:36]] [▶](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=336s)).
- **Four RTX Pro 6000s:** a $75k box that can barely run GLM 5.2 ([[videos/theo-browne/wnfxSxP8pGs|8:41]] [▶](https://www.youtube.com/watch?v=wnfxSxP8pGs&t=521s)).
- **xAI Colossus 1:** cost about $3–4B and rents for about $1B/month, paying back in roughly 4 months ([[videos/theo-browne/jB2iKoBSPyo|18:58]] [▶](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=1138s)).
- **Anthropic renting from rivals:** it banned xAI from its models but reportedly still pays SpaceX about $1B/month for compute. It bought conservatively a year earlier and is now constrained, while xAI overbought and resells ([[videos/theo-browne/jB2iKoBSPyo|0:31]] [▶](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=31s)) ([[videos/theo-browne/jB2iKoBSPyo|17:57]] [▶](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=1077s)).
- **Apple's memory costs:** an unconfirmed rumor says Apple accepted Samsung's opening 100% price increase without pushing back ([[videos/theo-browne/m5faQ13A90M|14:23]] [▶](https://www.youtube.com/watch?v=m5faQ13A90M&t=863s)).
- **Western Digital:** sold out of hard drives for all of 2026 by February ([[videos/theo-browne/jB2iKoBSPyo|10:45]] [▶](https://www.youtube.com/watch?v=jB2iKoBSPyo&t=645s)).
