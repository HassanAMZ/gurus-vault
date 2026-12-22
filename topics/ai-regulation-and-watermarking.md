---
topic: ai-regulation-and-watermarking
gurus: [theo-browne]
built: 2026-11-12
---

# AI regulation and watermarking

Rules on AI and marking AI-generated content · [[cards/theo-browne|Theo Browne]]

## In short
- In the EU, the only legally binding part of the transparency code is the Article 50 duty to mark AI output in a machine-readable, detectable way. Everything else in the code is voluntary ([[videos/theo-browne/Be-NqsW-wuk|3:31]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=211s)) ([[videos/theo-browne/Be-NqsW-wuk|1:00]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=60s)).
- Freshly generated LLM text must be marked. Light assistive edits such as grammar fixes and small touch-ups that don't substantially change the input are exempt ([[videos/theo-browne/Be-NqsW-wuk|4:34]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=274s)).
- Watermarks are fragile. A JPEG re-export, a 1% sharpen, a resize, a grammar pass or a paraphrase usually destroys them, so only zero-effort copy-paste gets caught ([[videos/theo-browne/Be-NqsW-wuk|9:13]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=553s)) ([[videos/theo-browne/Be-NqsW-wuk|11:48]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=708s)) ([[videos/theo-browne/Be-NqsW-wuk|17:54]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=1074s)) ([[videos/theo-browne/Be-NqsW-wuk|29:09]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=1749s)).
- A detected mark is weak evidence and a missing mark proves nothing. Judging authorship by writing style alone also produces false positives ([[videos/theo-browne/Be-NqsW-wuk|16:54]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=1014s)) ([[videos/theo-browne/Be-NqsW-wuk|21:30]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=1290s)).
- The more durable fix is to cryptographically sign human-made content (C2PA) rather than chase AI content. Signing only works for file artifacts, not plain chat or agent text ([[videos/theo-browne/Be-NqsW-wuk|26:36]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=1596s)) ([[videos/theo-browne/Be-NqsW-wuk|27:37]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=1657s)).

## By guru

### Theo Browne
All material comes from one video dated 2026-08-14. There is no recorded change of mind.
- **What Claude does now:** Claude models launched in the EU on or after Aug 2, 2026 embed watermarks in generated text, including code. They also attach signed provenance metadata to files where the format supports it ([[videos/theo-browne/Be-NqsW-wuk|1:00]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=60s)).
- **Where the text mark appears:** It is applied at the model level, so it shows up across the API, claude.ai, Claude Code and cloud hosts (AWS, Google Cloud, Foundry), and it survives copy-paste ([[videos/theo-browne/Be-NqsW-wuk|15:51]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=951s)).
- **What's coming:** Anthropic plans a detection API, for example to check whether a PR came from Claude Code. Other labs are expected to add similar marks ([[videos/theo-browne/Be-NqsW-wuk|18:26]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=1106s)).
- **What the law requires:** Only the Article 50 marking duty is binding. Assistive editing that doesn't substantially alter the input is exempt, but new generations are not ([[videos/theo-browne/Be-NqsW-wuk|3:31]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=211s)) ([[videos/theo-browne/Be-NqsW-wuk|4:34]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=274s)).
- **Why media marks are weak:** Compression and imperceptible edits (JPEG re-export, scaling down and up, a 1% sharpen or blur) erase pixel-level and overlay marks like SynthID's or GPT Image's. He says he has evaded nearly every detector this way ([[videos/theo-browne/Be-NqsW-wuk|9:13]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=553s)) ([[videos/theo-browne/Be-NqsW-wuk|11:48]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=708s)).
- **Why text is harder:** Text has almost no spare room for a mark, so text watermarks are either very expensive to detect or very cheap to bypass ([[videos/theo-browne/Be-NqsW-wuk|14:20]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=860s)) ([[videos/theo-browne/Be-NqsW-wuk|29:09]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=1749s)).
- **When marks are missing:** No mark appears on short, edited, paraphrased or translated text, resaved or screenshotted files, or output from before the policy ([[videos/theo-browne/Be-NqsW-wuk|16:54]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=1014s)) ([[videos/theo-browne/Be-NqsW-wuk|17:54]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=1074s)).
- **Removal tools already exist:**
  - Open-source tools and agent skills already strip marks via Unicode hygiene, statistical rewrites, and C2PA removal from PNG, JPEG, SVG, PDF, DOCX, HTML and MD files ([[videos/theo-browne/Be-NqsW-wuk|28:08]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=1688s)).
  - Hidden Unicode IDs are trivially trimmed out ([[videos/theo-browne/Be-NqsW-wuk|24:02]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=1442s)).
  - Free public checkers help evaders iterate until their text tests negative ([[videos/theo-browne/Be-NqsW-wuk|25:35]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=1535s)).
- **Judging the policy:** Measure it against its goal. It may slightly deter essay cheating, but it won't stop any minimally determined misinformation campaign. The workable direction is signing human content ([[videos/theo-browne/Be-NqsW-wuk|26:36]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=1596s)) ([[videos/theo-browne/Be-NqsW-wuk|30:11]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=1811s)).

## Cases
- Theo demos a 1% sharpen or slight resize that leaves no visible change but removes the SynthID or GPT Image detection pattern ([[videos/theo-browne/Be-NqsW-wuk|11:48]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=708s)).
- Re-exporting as JPEG or scaling down and back up defeats most AI-image detectors, per Theo's own testing ([[videos/theo-browne/Be-NqsW-wuk|9:13]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=553s)).
- Vercel's toolbar editing feature used different whitespace characters to map on-page paragraphs to CMS rows. This shows hidden Unicode IDs are cheap to add and cheap to strip ([[videos/theo-browne/Be-NqsW-wuk|24:02]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=1442s)).
- A public repo ships a Python script and an installable agent skill that strip AI provenance marks across seven file formats ([[videos/theo-browne/Be-NqsW-wuk|28:08]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=1688s)).
- YouTubers whose speech was used in model training now get accused of using AI because they sound like the models ([[videos/theo-browne/Be-NqsW-wuk|21:30]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=1290s)).
- Anthropic's documentation states its marks don't prove authorship, since Claude is often used only to proofread or convert text ([[videos/theo-browne/Be-NqsW-wuk|16:54]] [▶](https://www.youtube.com/watch?v=Be-NqsW-wuk&t=1014s)).
