---
topic: automate-repeatable-marketing-work
gurus: [aleyda-solis, mike-king, neil-patel-eric-siu, kevin-indig, lily-ray]
built: 2026-12-05
---

# Automate repeatable marketing work

Use AI-assisted automation for recurring tasks that otherwise consume a small team's time. · [Aleyda Solis](../../cards/aleyda-solis.md) · [Mike King](../../cards/mike-king.md) · [Neil Patel and Eric Siu](../../cards/neil-patel-eric-siu.md) · [Kevin Indig](../../cards/kevin-indig.md) · [Lily Ray](../../cards/lily-ray.md)

# Automate repeatable marketing work

## In short
- **Fix the process before automating it.** Write down the manual process, remove unnecessary steps, simplify, and agree on a stable definition of a good result. Automating an unexamined workflow only bakes in its delays ([2:33](../../videos/aleyda-solis/h2vwC2kvlSs.md) [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=153s)) ([12:47](../../videos/neil-patel-eric-siu/Kj-tdb7w14U.md) [▶](https://www.youtube.com/watch?v=Kj-tdb7w14U&t=767s)).
- **Start small and measure errors.** Begin with narrow micro-tools or pilots instead of replacing a whole process. Track the error rate and feed failures back in before you expand ([13:54](../../videos/aleyda-solis/NFYAwIYV1Ao.md) [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=834s)) ([29:47](../../videos/aleyda-solis/NFYAwIYV1Ao.md) [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=1787s)) ([3:33](../../videos/aleyda-solis/h2vwC2kvlSs.md) [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=213s)) ([28:14](../../videos/aleyda-solis/h2vwC2kvlSs.md) [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=1694s)).
- **Prefer deterministic checks over the model.** Use AI to write code and rules for objective checks, and keep the LLM for genuinely ambiguous cases. Repeatable tools hallucinate less ([19:31](../../videos/aleyda-solis/h2vwC2kvlSs.md) [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=1171s)) ([23:08](../../videos/aleyda-solis/emZDDYrdaCw.md) [▶](https://www.youtube.com/watch?v=emZDDYrdaCw&t=1388s)) ([31:04](../../videos/kevin-indig/EG5QcTirpNs.md) [▶](https://www.youtube.com/watch?v=EG5QcTirpNs&t=1864s)).
- **Keep a human gate before anything consequential.** Have the workflow pause for approval before changes reach production or the next step runs ([10:45](../../videos/aleyda-solis/NFYAwIYV1Ao.md) [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=645s)) ([38:00](../../videos/mike-king/hDYQ3AqMOOs.md) [▶](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=2280s)).
- **Context matters more than model size.** Build a first-party context pipeline or shared knowledge vault before paying for a more expensive model. Without it, output is generic ([28:24](../../videos/mike-king/8rr2IWofQ-8.md) [▶](https://www.youtube.com/watch?v=8rr2IWofQ-8&t=1704s)) ([8:09](../../videos/aleyda-solis/h2vwC2kvlSs.md) [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=489s)).
- **Automate the extract-transform-publish grunt work.** Reporting, dashboards and data shuffling are the best targets, which frees people for strategy and edge cases ([9:45](../../videos/aleyda-solis/NFYAwIYV1Ao.md) [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=585s)) ([36:02](../../videos/mike-king/8rr2IWofQ-8.md) [▶](https://www.youtube.com/watch?v=8rr2IWofQ-8&t=2162s)) ([28:07](../../videos/lily-ray/DKAGf2lk488.md) [▶](https://www.youtube.com/watch?v=DKAGf2lk488&t=1687s)).

## By guru

### Aleyda Solis
- AI should speed up crawl analysis, reporting, implementation tickets and specs, but it cannot run SEO on its own. Survey respondents reported faster audits, yet accuracy, integration and implementation stayed bottlenecks ([9:45](../../videos/aleyda-solis/NFYAwIYV1Ao.md) [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=585s)).
- Require human approval before AI-generated technical changes go live, and involve the team in QA. Only 5% of surveyed respondents let AI changes ship without approval ([10:45](../../videos/aleyda-solis/NFYAwIYV1Ao.md) [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=645s)).
- Treat adoption as iterative. Log error rates, learn from failures, and expand automation only once it is reliable ([13:54](../../videos/aleyda-solis/NFYAwIYV1Ao.md) [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=834s)) ([3:33](../../videos/aleyda-solis/h2vwC2kvlSs.md) [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=213s)).
- Make outputs implementation-ready with example code, and prove value with small pilots before committing more ([29:47](../../videos/aleyda-solis/NFYAwIYV1Ao.md) [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=1787s)).
- **Before building (Oct 2026):**
  - Document the manual process and fix the success criteria.
  - Write instructions as if training a capable intern who is new to the field, so implicit knowledge gets written down ([2:33](../../videos/aleyda-solis/h2vwC2kvlSs.md) [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=153s)) ([15:24](../../videos/aleyda-solis/h2vwC2kvlSs.md) [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=924s)).
- **Quality control (Oct 2026):**
  - Set pass/fail acceptance criteria with examples, and use rules for objective checks.
  - Compare samples independently. The LLM should never be the only judge of its own output ([19:31](../../videos/aleyda-solis/h2vwC2kvlSs.md) [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=1171s)).
- **Build order (Oct 2026):**
  - Build the first-party context pipeline before upgrading to a pricier model.
  - Start with narrowly scoped micro-tools ([8:09](../../videos/aleyda-solis/h2vwC2kvlSs.md) [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=489s)) ([28:14](../../videos/aleyda-solis/h2vwC2kvlSs.md) [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=1694s)).
- **E-commerce checks (Oct 2026):**
  - Set quality, brand-voice and use-case criteria before bulk-automating content or citation work, because fear-driven volume produces spam.
  - Audit site, product feed and schema consistency with deterministic checks. One panelist's tool runs about 70 checks, using Python where possible ([8:11](../../videos/aleyda-solis/emZDDYrdaCw.md) [▶](https://www.youtube.com/watch?v=emZDDYrdaCw&t=491s)) ([23:08](../../videos/aleyda-solis/emZDDYrdaCw.md) [▶](https://www.youtube.com/watch?v=emZDDYrdaCw&t=1388s)).

### Mike King
- Give client-facing agents a shared knowledge vault wired to operational systems. His agency connects ClickUp and Slack so agents can surface tasks and pull details like voice and tone ([28:24](../../videos/mike-king/8rr2IWofQ-8.md) [▶](https://www.youtube.com/watch?v=8rr2IWofQ-8&t=1704s)).
- Much SEO reporting and implementation is ETL work (extract, transform, load) that agents can do. Humans should direct the workflows and spot the advantages tools miss ([36:02](../../videos/mike-king/8rr2IWofQ-8.md) [▶](https://www.youtube.com/watch?v=8rr2IWofQ-8&t=2162s)).
- Orchestrate agents with explicit sequential or parallel steps. Pass completed outputs downstream and route final results into documents or databases ([44:02](../../videos/mike-king/NVcLF2reldk.md) [▶](https://www.youtube.com/watch?v=NVcLF2reldk&t=2642s)).
- On very large crawls, consider local models and embeddings when API cost or privacy matters. Token charges escalate on a 10-million-page crawl; he integrates Ollama with Screaming Frog ([36:26](../../videos/mike-king/hDYQ3AqMOOs.md) [▶](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=2186s)).
- Insert human-in-the-loop checkpoints. For example, n8n can pause a workflow and send a Slack message, email or text for review before it continues ([38:00](../../videos/mike-king/hDYQ3AqMOOs.md) [▶](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=2280s)).

### Neil Patel and Eric Siu
- **Neil:** Aim review requests at the platforms where your coverage or growth is weakest. Spreading requests across relevant review sites shows momentum on the sources AI systems consult ([39:45](../../videos/neil-patel-eric-siu/y67yweh1GuQ.md) [▶](https://www.youtube.com/watch?v=y67yweh1GuQ&t=2385s)).
- **Eric:** Challenge, eliminate, simplify, then accelerate a workflow before automating it (his "QESA" sequence). Automating an unchanged editorial process keeps its handoffs and delays ([12:47](../../videos/neil-patel-eric-siu/Kj-tdb7w14U.md) [▶](https://www.youtube.com/watch?v=Kj-tdb7w14U&t=767s)).
- **Eric:** Have experienced editors turn their judgment into explicit success criteria that AI applies to every draft. This replaces repeated manual review ([13:17](../../videos/neil-patel-eric-siu/Kj-tdb7w14U.md) [▶](https://www.youtube.com/watch?v=Kj-tdb7w14U&t=797s)).

### Kevin Indig
- Separate the tasks shoppers want automated (shipping, returns, research) from the purchase decision itself. Shoppers still want control over buying and over preferences they find hard to articulate ([37:23](../../videos/kevin-indig/z3GBpcB3YUU.md) [▶](https://www.youtube.com/watch?v=z3GBpcB3YUU&t=2243s)).
- Use AI to build deterministic measurement tools rather than having the model do every analysis directly. He uses generated code for topic prioritisation and automated tests because repeatable tools are less prone to hallucination ([31:04](../../videos/kevin-indig/EG5QcTirpNs.md) [▶](https://www.youtube.com/watch?v=EG5QcTirpNs&t=1864s)).

### Lily Ray
- Combine search and AI-visibility data into a dashboard that updates daily. She connects Search Console and third-party SEO tools via APIs and MCPs to cut tedious reporting and flag changes quickly ([28:07](../../videos/lily-ray/DKAGf2lk488.md) [▶](https://www.youtube.com/watch?v=DKAGf2lk488&t=1687s)).

## Where they disagree
- **Can AI judge its own work?**
  - Eric wants editor-defined criteria that AI uses to evaluate drafts ([13:17](../../videos/neil-patel-eric-siu/Kj-tdb7w14U.md) [▶](https://www.youtube.com/watch?v=Kj-tdb7w14U&t=797s)).
  - Aleyda says an LLM should not be the sole judge. She wants rule-based checks and independent sample comparisons alongside it ([19:31](../../videos/aleyda-solis/h2vwC2kvlSs.md) [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=1171s)).
- **How big to start?**
  - Mike describes multi-agent orchestration with a shared vault across systems ([28:24](../../videos/mike-king/8rr2IWofQ-8.md) [▶](https://www.youtube.com/watch?v=8rr2IWofQ-8&t=1704s)) ([44:02](../../videos/mike-king/NVcLF2reldk.md) [▶](https://www.youtube.com/watch?v=NVcLF2reldk&t=2642s)).
  - Aleyda advises narrow micro-tools and small pilots first, scaling only once error rates are known ([29:47](../../videos/aleyda-solis/NFYAwIYV1Ao.md) [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=1787s)) ([28:14](../../videos/aleyda-solis/h2vwC2kvlSs.md) [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=1694s)).
- **How much autonomy?**
  - Mike frames much reporting and implementation as work agents can perform, though he adds approval checkpoints ([36:02](../../videos/mike-king/8rr2IWofQ-8.md) [▶](https://www.youtube.com/watch?v=8rr2IWofQ-8&t=2162s)) ([38:00](../../videos/mike-king/hDYQ3AqMOOs.md) [▶](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=2280s)).
  - Aleyda stresses that AI does not run SEO autonomously, and that accuracy and implementation remain bottlenecks ([9:45](../../videos/aleyda-solis/NFYAwIYV1Ao.md) [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=585s)) ([10:45](../../videos/aleyda-solis/NFYAwIYV1Ao.md) [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=645s)).

## Cases
- **Survey on approval:** only 5% of respondents let AI technical changes ship without human approval, and output accuracy was the top challenge ([10:45](../../videos/aleyda-solis/NFYAwIYV1Ao.md) [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=645s)).
- **E-commerce consistency audit:** a tool runs about 70 checks across site, product feed and schema, using Python first and manual review for ambiguous issues ([23:08](../../videos/aleyda-solis/emZDDYrdaCw.md) [▶](https://www.youtube.com/watch?v=emZDDYrdaCw&t=1388s)).
- **Local models for scale:** Mike integrates Ollama with Screaming Frog to avoid escalating token costs on a 10-million-page crawl ([36:26](../../videos/mike-king/hDYQ3AqMOOs.md) [▶](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=2186s)).
- **Human-in-the-loop pause:** an n8n workflow stops and pings Slack, email or text for review before continuing ([38:00](../../videos/mike-king/hDYQ3AqMOOs.md) [▶](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=2280s)).
- **Agency knowledge vault:** client information is linked to ClickUp and Slack so agents surface tasks and recall voice and tone ([28:24](../../videos/mike-king/8rr2IWofQ-8.md) [▶](https://www.youtube.com/watch?v=8rr2IWofQ-8&t=1704s)).
- **Daily dashboard:** Lily merges Search Console and SEO-tool data via APIs and MCPs into a daily-updating view that flags shifts ([28:07](../../videos/lily-ray/DKAGf2lk488.md) [▶](https://www.youtube.com/watch?v=DKAGf2lk488&t=1687s)).
- **Generated code instead of direct analysis:** Kevin uses AI-written code for topic prioritisation and automated tests ([31:04](../../videos/kevin-indig/EG5QcTirpNs.md) [▶](https://www.youtube.com/watch?v=EG5QcTirpNs&t=1864s)).
- **Editorial streamlining:** Eric applies challenge, eliminate, simplify, accelerate to the editorial process before automating it ([12:47](../../videos/neil-patel-eric-siu/Kj-tdb7w14U.md) [▶](https://www.youtube.com/watch?v=Kj-tdb7w14U&t=767s)).
