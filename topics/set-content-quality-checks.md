---
topic: set-content-quality-checks
gurus: [aleyda-solis, neil-patel-eric-siu, glenn-gabe, kevin-indig, lily-ray, mike-king]
built: 2026-12-05
---

# Set content quality checks

Establish repeatable checks for accuracy, usefulness, and publishing quality. · [[cards/aleyda-solis|Aleyda Solis]] · [[cards/neil-patel-eric-siu|Neil Patel and Eric Siu]] · [[cards/glenn-gabe|Glenn Gabe]] · [[cards/kevin-indig|Kevin Indig]] · [[cards/lily-ray|Lily Ray]] · [[cards/mike-king|Mike King]]

# Set content quality checks

## In short
- **Keep a human approval gate before anything ships.** Automated checks can block failing drafts, but an editor or reviewer signs off before publication or production changes. Only 5% of survey respondents let AI changes go live without approval. ([[videos/aleyda-solis/NFYAwIYV1Ao|10:45]] [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=645s)) ([[videos/neil-patel-eric-siu/Kj-tdb7w14U|20:56]] [▶](https://www.youtube.com/watch?v=Kj-tdb7w14U&t=1256s)) ([[videos/mike-king/hDYQ3AqMOOs|38:00]] [▶](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=2280s))
- **Define "good" before you automate.** Document the manual process. Write pass/fail criteria with examples of acceptable and unacceptable output. Set brand-voice and use-case rules before choosing a model or platform. ([[videos/aleyda-solis/h2vwC2kvlSs|2:33]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=153s)) ([[videos/aleyda-solis/h2vwC2kvlSs|19:31]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=1171s)) ([[videos/aleyda-solis/h2vwC2kvlSs|37:02]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=2222s)) ([[videos/aleyda-solis/emZDDYrdaCw|8:11]] [▶](https://www.youtube.com/watch?v=emZDDYrdaCw&t=491s))
- **Use rules and code for objective checks, and keep the LLM from judging itself alone.** Measure the error rate and feed failures back into the workflow before you expand automation. ([[videos/aleyda-solis/NFYAwIYV1Ao|13:54]] [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=834s)) ([[videos/aleyda-solis/h2vwC2kvlSs|3:33]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=213s)) ([[videos/aleyda-solis/h2vwC2kvlSs|19:31]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=1171s)) ([[videos/aleyda-solis/emZDDYrdaCw|23:08]] [▶](https://www.youtube.com/watch?v=emZDDYrdaCw&t=1388s))
- **Run a "could a competitor publish this?" test.** If a rival using the same AI could produce the same piece, add firsthand evidence such as company numbers, client data (with permission) or real mistakes. ([[videos/neil-patel-eric-siu/7qOP30htmNY|7:10]] [▶](https://www.youtube.com/watch?v=7qOP30htmNY&t=430s)) ([[videos/aleyda-solis/h2vwC2kvlSs|35:58]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=2158s)) ([[videos/kevin-indig/EG5QcTirpNs|42:18]] [▶](https://www.youtube.com/watch?v=EG5QcTirpNs&t=2538s)) ([[videos/kevin-indig/vd69QTbrGuQ|24:12]] [▶](https://www.youtube.com/watch?v=vd69QTbrGuQ&t=1452s)) ([[videos/lily-ray/DKAGf2lk488|18:30]] [▶](https://www.youtube.com/watch?v=DKAGf2lk488&t=1110s))
- **Judge content by its usefulness, not by whether AI wrote it.** Be wary of scaling near-duplicate pages. Scaled thin content can drag down a whole site, and early visibility spikes often collapse. ([[videos/neil-patel-eric-siu/7qOP30htmNY|1:00]] [▶](https://www.youtube.com/watch?v=7qOP30htmNY&t=60s)) ([[videos/glenn-gabe/DOOV8LbC97I|5:05]] [▶](https://www.youtube.com/watch?v=DOOV8LbC97I&t=305s)) ([[videos/glenn-gabe/Bm1TJ-euaRY|9:44]] [▶](https://www.youtube.com/watch?v=Bm1TJ-euaRY&t=584s)) ([[videos/kevin-indig/EG5QcTirpNs|45:53]] [▶](https://www.youtube.com/watch?v=EG5QcTirpNs&t=2753s)) ([[videos/glenn-gabe/aHd4Sdll-xM|10:15]] [▶](https://www.youtube.com/watch?v=aHd4Sdll-xM&t=615s)) ([[videos/glenn-gabe/ahx1ykEuPIg|2:31]] [▶](https://www.youtube.com/watch?v=ahx1ykEuPIg&t=151s))
- **Raise the bar for consequential topics.** Health, finance, legal and gambling content gets stricter scrutiny, and one page element such as an author bio does not establish trust. ([[videos/lily-ray/gRfP9sM_ZfA|15:53]] [▶](https://www.youtube.com/watch?v=gRfP9sM_ZfA&t=953s)) ([[videos/lily-ray/gRfP9sM_ZfA|21:29]] [▶](https://www.youtube.com/watch?v=gRfP9sM_ZfA&t=1289s)) ([[videos/lily-ray/i5bj1pgQLhA|10:05]] [▶](https://www.youtube.com/watch?v=i5bj1pgQLhA&t=605s)) ([[videos/glenn-gabe/aHd4Sdll-xM|3:04]] [▶](https://www.youtube.com/watch?v=aHd4Sdll-xM&t=184s))

## By guru

### Aleyda Solis
- Do not let AI-generated technical changes reach production without human approval, and involve the team in QA. Output accuracy was the top technical SEO challenge in her survey. ([[videos/aleyda-solis/NFYAwIYV1Ao|10:45]] [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=645s))
- Track the workflow's error rate and feed failures back in before expanding automation. Treat adoption as iterative learning from mistakes. ([[videos/aleyda-solis/NFYAwIYV1Ao|13:54]] [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=834s))
- Before building anything, document the manual process and agree on a stable definition of success. Shifting criteria make reliable workflows impossible. ([[videos/aleyda-solis/h2vwC2kvlSs|2:33]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=153s))
- Add an evaluation layer that measures how often the automation errs. Without it you cannot tell whether the workflow works. ([[videos/aleyda-solis/h2vwC2kvlSs|3:33]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=213s))
- Build pass/fail acceptance criteria with examples:
  - use deterministic rules for objective checks;
  - compare samples independently;
  - never make the LLM the sole judge of its own output. ([[videos/aleyda-solis/h2vwC2kvlSs|19:31]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=1171s))
- Write good and bad example outputs before picking the model or platform. This gives better context and a workflow closer to the real goal. ([[videos/aleyda-solis/h2vwC2kvlSs|37:02]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=2222s))
- Judge automated content by customer experience and differentiation, not just by whether Google allows it. ([[videos/aleyda-solis/h2vwC2kvlSs|35:58]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=2158s))
- Set quality, brand-voice and use-case criteria before bulk content or third-party citation work. Fear-driven bulk execution produces spam and misrepresents the brand. ([[videos/aleyda-solis/emZDDYrdaCw|8:11]] [▶](https://www.youtube.com/watch?v=emZDDYrdaCw&t=491s))
- For e-commerce, audit consistency between the site, product feed and schema mostly with deterministic code. A cited tool runs about 70 checks, using Python where possible and saving LLMs and manual review for ambiguous cases. ([[videos/aleyda-solis/emZDDYrdaCw|23:08]] [▶](https://www.youtube.com/watch?v=emZDDYrdaCw&t=1388s))

### Neil Patel and Eric Siu
- **Neil:** test GEO (AI-search visibility) tactics against Google rankings and total revenue before scaling thin pages. Some businesses gain AI visibility while losing SEO revenue. ([[videos/neil-patel-eric-siu/y67yweh1GuQ|25:46]] [▶](https://www.youtube.com/watch?v=y67yweh1GuQ&t=1546s))
- **Neil:** do not mass-produce overlapping pages to rank. Fifty generic pages on one topic can cannibalize each other and weaken an existing strong page, which falls under Google's scaled content abuse policy. ([[videos/neil-patel-eric-siu/7qOP30htmNY|1:00]] [▶](https://www.youtube.com/watch?v=7qOP30htmNY&t=60s))
- **Neil's draft test:** if a competitor with the same AI could publish the same piece, add evidence unique to your business, such as company numbers, client data (with client permission) or firsthand mistakes. ([[videos/neil-patel-eric-siu/7qOP30htmNY|7:10]] [▶](https://www.youtube.com/watch?v=7qOP30htmNY&t=430s))
- **Eric:** run more than 100 automated checks on drafts. Critical failures stop a draft from advancing, and an editor still approves before publication. ([[videos/neil-patel-eric-siu/Kj-tdb7w14U|20:56]] [▶](https://www.youtube.com/watch?v=Kj-tdb7w14U&t=1256s))

### Glenn Gabe
- Make genuinely helpful content a precondition for expanding to thousands or millions of URLs. ([[videos/glenn-gabe/DOOV8LbC97I|5:05]] [▶](https://www.youtube.com/watch?v=DOOV8LbC97I&t=305s))
- Build for user usefulness rather than ChatGPT spam tactics that work today. OpenAI followed up on his spam example, which suggests enforcement will tighten quickly. ([[videos/glenn-gabe/DOOV8LbC97I|7:10]] [▶](https://www.youtube.com/watch?v=DOOV8LbC97I&t=430s))
- Affiliate pages need original expertise beyond copied merchant descriptions and reviews. A scraped Amazon affiliate site lost rankings for about 14,000 queries. ([[videos/glenn-gabe/Bm1TJ-euaRY|7:08]] [▶](https://www.youtube.com/watch?v=Bm1TJ-euaRY&t=428s))
- Audit the quality of the entire indexed inventory, not just the spammy sections. A 1.5-million-URL site lost visibility across multiple sections. ([[videos/glenn-gabe/Bm1TJ-euaRY|9:44]] [▶](https://www.youtube.com/watch?v=Bm1TJ-euaRY&t=584s))
- Health, finance, legal and gambling content faces higher algorithmic standards. Gambling and casino sites were especially volatile in a recent update. ([[videos/glenn-gabe/aHd4Sdll-xM|3:04]] [▶](https://www.youtube.com/watch?v=aHd4Sdll-xM&t=184s))
- A sharp rise from mass AI or programmatic publishing is often temporary. An AI-generated encyclopedia repeated the rise-then-collapse pattern. ([[videos/glenn-gabe/aHd4Sdll-xM|10:15]] [▶](https://www.youtube.com/watch?v=aHd4Sdll-xM&t=615s))
- Assess underlying quality before scaling translations. Google accepts high-quality AI translation, but a thin multilingual site lost about 60% of its visibility. ([[videos/glenn-gabe/aHd4Sdll-xM|15:47]] [▶](https://www.youtube.com/watch?v=aHd4Sdll-xM&t=947s))
- The risk is low quality and purpose, not AI itself. Publishing 850,000 low-quality URLs would be a problem without AI too. ([[videos/glenn-gabe/ahx1ykEuPIg|2:31]] [▶](https://www.youtube.com/watch?v=ahx1ykEuPIg&t=151s))

### Kevin Indig
- Before scaling AI content, check three things: topic relevance to the core business, firsthand expertise, and whether the piece adds a distinctive perspective. Losing sites tend to drift off-topic, publish generic prose and repeat what already exists. ([[videos/kevin-indig/EG5QcTirpNs|42:18]] [▶](https://www.youtube.com/watch?v=EG5QcTirpNs&t=2538s))
- Judge AI-assisted content by its quality and contribution. Well-executed AI content can match human-written content, and detection is unreliable. ([[videos/kevin-indig/EG5QcTirpNs|45:53]] [▶](https://www.youtube.com/watch?v=EG5QcTirpNs&t=2753s))
- Invest in firsthand expertise and original work rather than summaries of existing results. Recent core updates have demoted derivative "commodity" content. ([[videos/kevin-indig/vd69QTbrGuQ|24:12]] [▶](https://www.youtube.com/watch?v=vd69QTbrGuQ&t=1452s))

### Lily Ray
- Scale your investment in expertise and trust with potential harm. E-E-A-T matters more for health and finance than for entertainment. ([[videos/lily-ray/gRfP9sM_ZfA|15:53]] [▶](https://www.youtube.com/watch?v=gRfP9sM_ZfA&t=953s))
- An author bio does not complete the work of showing expertise and trust. ([[videos/lily-ray/gRfP9sM_ZfA|21:29]] [▶](https://www.youtube.com/watch?v=gRfP9sM_ZfA&t=1289s))
- Good faith is not immunity: she estimates about 40% of sites hit by the helpful content update were trying to follow Google's guidance. ([[videos/lily-ray/gRfP9sM_ZfA|24:31]] [▶](https://www.youtube.com/watch?v=gRfP9sM_ZfA&t=1471s))
- Treat E-E-A-T as an indirect, many-signal quality framework, not a technical checklist or score. ([[videos/lily-ray/i5bj1pgQLhA|10:05]] [▶](https://www.youtube.com/watch?v=i5bj1pgQLhA&t=605s))
- Read Google's 160-plus-page quality rater guidelines, including the good and bad page examples. Track small wording changes, especially about AI content, as clues to Google's priorities. ([[videos/lily-ray/i5bj1pgQLhA|12:37]] [▶](https://www.youtube.com/watch?v=i5bj1pgQLhA&t=757s))
- Publish fewer, genuinely informative comparison pages. A thousand competitor permutations with 80% similar content is scaled content abuse, even with legitimate intent. ([[videos/lily-ray/DKAGf2lk488|9:21]] [▶](https://www.youtube.com/watch?v=DKAGf2lk488&t=561s))
- Use question headings only where they help readers. Converting every heading mechanically reads as artificial, though she has not yet seen it penalized. ([[videos/lily-ray/DKAGf2lk488|17:29]] [▶](https://www.youtube.com/watch?v=DKAGf2lk488&t=1049s))
- Add firsthand experience instead of aggregating other sites' recommendations. Helpful-content losers included travel pages by authors who never visited the places. ([[videos/lily-ray/DKAGf2lk488|18:30]] [▶](https://www.youtube.com/watch?v=DKAGf2lk488&t=1110s))
- Back leadership claims with specific third-party awards, dates and the work that earned them, rather than self-declared "best." ([[videos/lily-ray/DKAGf2lk488|24:36]] [▶](https://www.youtube.com/watch?v=DKAGf2lk488&t=1476s))

### Mike King
- Add human-in-the-loop checkpoints before consequential steps. For example, an n8n workflow can pause and send a Slack message, email or text for review. ([[videos/mike-king/hDYQ3AqMOOs|38:00]] [▶](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=2280s))
- Treat retrieval-friendly structure as a constraint on audience-first writing, not a licence for bot-only content. ([[videos/mike-king/hDYQ3AqMOOs|52:23]] [▶](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=3143s))

*No guru on this topic visibly changed their mind. Each one's views are consistent across the dates shown.*

## Where they disagree
- **How much checking you can automate.**
  - Eric relies on more than 100 automated checks as a hard gate, plus an editor's approval. ([[videos/neil-patel-eric-siu/Kj-tdb7w14U|20:56]] [▶](https://www.youtube.com/watch?v=Kj-tdb7w14U&t=1256s))
  - Aleyda insists on deterministic rules plus independent sample comparison, and warns against letting an LLM grade its own output. ([[videos/aleyda-solis/h2vwC2kvlSs|19:31]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=1171s)) ([[videos/aleyda-solis/emZDDYrdaCw|23:08]] [▶](https://www.youtube.com/watch?v=emZDDYrdaCw&t=1388s))
  - Both keep a human in the loop, but they trust automated judgment to different degrees. ([[videos/aleyda-solis/NFYAwIYV1Ao|10:45]] [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=645s)) ([[videos/neil-patel-eric-siu/Kj-tdb7w14U|20:56]] [▶](https://www.youtube.com/watch?v=Kj-tdb7w14U&t=1256s))
- **Whether quality protects you.**
  - Gabe and Indig frame quality and contribution as the deciding factor. ([[videos/kevin-indig/EG5QcTirpNs|45:53]] [▶](https://www.youtube.com/watch?v=EG5QcTirpNs&t=2753s)) ([[videos/glenn-gabe/ahx1ykEuPIg|2:31]] [▶](https://www.youtube.com/watch?v=ahx1ykEuPIg&t=151s))
  - Ray cautions that sites following Google's guidance in good faith still lost heavily. ([[videos/lily-ray/gRfP9sM_ZfA|24:31]] [▶](https://www.youtube.com/watch?v=gRfP9sM_ZfA&t=1471s))
- **Optimizing structure for AI or search.**
  - King accepts retrieval-friendly structure as a legitimate constraint. ([[videos/mike-king/hDYQ3AqMOOs|52:23]] [▶](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=3143s))
  - Ray warns that templated formats such as universal question headings feel artificial, while admitting she has not seen them penalized. ([[videos/lily-ray/DKAGf2lk488|17:29]] [▶](https://www.youtube.com/watch?v=DKAGf2lk488&t=1049s))

## Cases
- **Scraped Amazon affiliate site:** merchant data plus apparently AI text, with no original expertise. It lost about 14,000 query rankings, and recovery is hard because the whole site was thin. ([[videos/glenn-gabe/Bm1TJ-euaRY|7:08]] [▶](https://www.youtube.com/watch?v=Bm1TJ-euaRY&t=428s)) ([[cases/glenn-gabe/Bm1TJ-euaRY-amazon-affiliate-product-website-2|case]], [[videos/glenn-gabe/Bm1TJ-euaRY|5:35]] [▶](https://www.youtube.com/watch?v=Bm1TJ-euaRY&t=335s))
- **Multilingual programmatic site:** it scaled thin content and translations across countries and lost about 60% of visibility. Remediation is large because of the volume. ([[videos/glenn-gabe/aHd4Sdll-xM|15:47]] [▶](https://www.youtube.com/watch?v=aHd4Sdll-xM&t=947s)) ([[cases/glenn-gabe/aHd4Sdll-xM-an-unnamed-multilingual-programmatic-content-site-3|case]], [[videos/glenn-gabe/aHd4Sdll-xM|16:18]] [▶](https://www.youtube.com/watch?v=aHd4Sdll-xM&t=978s))
- **1.5-million-URL site:** losses spread beyond the spammy sections, which is why the whole indexed inventory needs auditing. ([[videos/glenn-gabe/DOOV8LbC97I|5:05]] [▶](https://www.youtube.com/watch?v=DOOV8LbC97I&t=305s)) ([[videos/glenn-gabe/Bm1TJ-euaRY|9:44]] [▶](https://www.youtube.com/watch?v=Bm1TJ-euaRY&t=584s))
- **AI-generated encyclopedia:** a brief visibility surge followed by collapse, the typical mass-AI pattern. ([[videos/glenn-gabe/aHd4Sdll-xM|10:15]] [▶](https://www.youtube.com/watch?v=aHd4Sdll-xM&t=615s))
- **Thousand comparison pages at 80% similarity:** labelled scaled content abuse despite legitimate intent. ([[videos/lily-ray/DKAGf2lk488|9:21]] [▶](https://www.youtube.com/watch?v=DKAGf2lk488&t=561s))
- **E-commerce consistency audit tool:** about 70 checks across site, feed and schema, using Python where possible and LLM or manual review only for ambiguous cases. ([[videos/aleyda-solis/emZDDYrdaCw|23:08]] [▶](https://www.youtube.com/watch?v=emZDDYrdaCw&t=1388s))
- **Eric's draft pipeline:** more than 100 automated checks, critical failures block progress, and an editor gives final approval. ([[videos/neil-patel-eric-siu/Kj-tdb7w14U|20:56]] [▶](https://www.youtube.com/watch?v=Kj-tdb7w14U&t=1256s))
- **Travel sites hit by the helpful content update:** recommendations written by authors who never visited. ([[videos/lily-ray/DKAGf2lk488|18:30]] [▶](https://www.youtube.com/watch?v=DKAGf2lk488&t=1110s))
- **AI technical SEO survey:** output accuracy was the top challenge, and only 5% allowed unapproved AI changes. ([[videos/aleyda-solis/NFYAwIYV1Ao|10:45]] [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=645s))
