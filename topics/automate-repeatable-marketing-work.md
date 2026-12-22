---
topic: automate-repeatable-marketing-work
gurus: [aleyda-solis, mike-king, neil-patel-eric-siu, kevin-indig, lily-ray]
built: 2026-12-05
---

# Automate repeatable marketing work

Use AI-assisted automation for recurring tasks that otherwise consume a small team's time. · [[cards/aleyda-solis|Aleyda Solis]] · [[cards/mike-king|Mike King]] · [[cards/neil-patel-eric-siu|Neil Patel and Eric Siu]] · [[cards/kevin-indig|Kevin Indig]] · [[cards/lily-ray|Lily Ray]]

# Automate repeatable marketing work

## In short
- **Fix the process before automating it.** Write down the manual process, remove unnecessary steps, simplify, and agree on a stable definition of a good result. Automating an unexamined workflow only bakes in its delays ([[videos/aleyda-solis/h2vwC2kvlSs|2:33]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=153s)) ([[videos/neil-patel-eric-siu/Kj-tdb7w14U|12:47]] [▶](https://www.youtube.com/watch?v=Kj-tdb7w14U&t=767s)).
- **Start small and measure errors.** Begin with narrow micro-tools or pilots instead of replacing a whole process. Track the error rate and feed failures back in before you expand ([[videos/aleyda-solis/NFYAwIYV1Ao|13:54]] [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=834s)) ([[videos/aleyda-solis/NFYAwIYV1Ao|29:47]] [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=1787s)) ([[videos/aleyda-solis/h2vwC2kvlSs|3:33]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=213s)) ([[videos/aleyda-solis/h2vwC2kvlSs|28:14]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=1694s)).
- **Prefer deterministic checks over the model.** Use AI to write code and rules for objective checks, and keep the LLM for genuinely ambiguous cases. Repeatable tools hallucinate less ([[videos/aleyda-solis/h2vwC2kvlSs|19:31]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=1171s)) ([[videos/aleyda-solis/emZDDYrdaCw|23:08]] [▶](https://www.youtube.com/watch?v=emZDDYrdaCw&t=1388s)) ([[videos/kevin-indig/EG5QcTirpNs|31:04]] [▶](https://www.youtube.com/watch?v=EG5QcTirpNs&t=1864s)).
- **Keep a human gate before anything consequential.** Have the workflow pause for approval before changes reach production or the next step runs ([[videos/aleyda-solis/NFYAwIYV1Ao|10:45]] [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=645s)) ([[videos/mike-king/hDYQ3AqMOOs|38:00]] [▶](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=2280s)).
- **Context matters more than model size.** Build a first-party context pipeline or shared knowledge vault before paying for a more expensive model. Without it, output is generic ([[videos/mike-king/8rr2IWofQ-8|28:24]] [▶](https://www.youtube.com/watch?v=8rr2IWofQ-8&t=1704s)) ([[videos/aleyda-solis/h2vwC2kvlSs|8:09]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=489s)).
- **Automate the extract-transform-publish grunt work.** Reporting, dashboards and data shuffling are the best targets, which frees people for strategy and edge cases ([[videos/aleyda-solis/NFYAwIYV1Ao|9:45]] [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=585s)) ([[videos/mike-king/8rr2IWofQ-8|36:02]] [▶](https://www.youtube.com/watch?v=8rr2IWofQ-8&t=2162s)) ([[videos/lily-ray/DKAGf2lk488|28:07]] [▶](https://www.youtube.com/watch?v=DKAGf2lk488&t=1687s)).

## By guru

### Aleyda Solis
- AI should speed up crawl analysis, reporting, implementation tickets and specs, but it cannot run SEO on its own. Survey respondents reported faster audits, yet accuracy, integration and implementation stayed bottlenecks ([[videos/aleyda-solis/NFYAwIYV1Ao|9:45]] [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=585s)).
- Require human approval before AI-generated technical changes go live, and involve the team in QA. Only 5% of surveyed respondents let AI changes ship without approval ([[videos/aleyda-solis/NFYAwIYV1Ao|10:45]] [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=645s)).
- Treat adoption as iterative. Log error rates, learn from failures, and expand automation only once it is reliable ([[videos/aleyda-solis/NFYAwIYV1Ao|13:54]] [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=834s)) ([[videos/aleyda-solis/h2vwC2kvlSs|3:33]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=213s)).
- Make outputs implementation-ready with example code, and prove value with small pilots before committing more ([[videos/aleyda-solis/NFYAwIYV1Ao|29:47]] [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=1787s)).
- **Before building (Oct 2026):**
  - Document the manual process and fix the success criteria.
  - Write instructions as if training a capable intern who is new to the field, so implicit knowledge gets written down ([[videos/aleyda-solis/h2vwC2kvlSs|2:33]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=153s)) ([[videos/aleyda-solis/h2vwC2kvlSs|15:24]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=924s)).
- **Quality control (Oct 2026):**
  - Set pass/fail acceptance criteria with examples, and use rules for objective checks.
  - Compare samples independently. The LLM should never be the only judge of its own output ([[videos/aleyda-solis/h2vwC2kvlSs|19:31]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=1171s)).
- **Build order (Oct 2026):**
  - Build the first-party context pipeline before upgrading to a pricier model.
  - Start with narrowly scoped micro-tools ([[videos/aleyda-solis/h2vwC2kvlSs|8:09]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=489s)) ([[videos/aleyda-solis/h2vwC2kvlSs|28:14]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=1694s)).
- **E-commerce checks (Oct 2026):**
  - Set quality, brand-voice and use-case criteria before bulk-automating content or citation work, because fear-driven volume produces spam.
  - Audit site, product feed and schema consistency with deterministic checks. One panelist's tool runs about 70 checks, using Python where possible ([[videos/aleyda-solis/emZDDYrdaCw|8:11]] [▶](https://www.youtube.com/watch?v=emZDDYrdaCw&t=491s)) ([[videos/aleyda-solis/emZDDYrdaCw|23:08]] [▶](https://www.youtube.com/watch?v=emZDDYrdaCw&t=1388s)).

### Mike King
- Give client-facing agents a shared knowledge vault wired to operational systems. His agency connects ClickUp and Slack so agents can surface tasks and pull details like voice and tone ([[videos/mike-king/8rr2IWofQ-8|28:24]] [▶](https://www.youtube.com/watch?v=8rr2IWofQ-8&t=1704s)).
- Much SEO reporting and implementation is ETL work (extract, transform, load) that agents can do. Humans should direct the workflows and spot the advantages tools miss ([[videos/mike-king/8rr2IWofQ-8|36:02]] [▶](https://www.youtube.com/watch?v=8rr2IWofQ-8&t=2162s)).
- Orchestrate agents with explicit sequential or parallel steps. Pass completed outputs downstream and route final results into documents or databases ([[videos/mike-king/NVcLF2reldk|44:02]] [▶](https://www.youtube.com/watch?v=NVcLF2reldk&t=2642s)).
- On very large crawls, consider local models and embeddings when API cost or privacy matters. Token charges escalate on a 10-million-page crawl; he integrates Ollama with Screaming Frog ([[videos/mike-king/hDYQ3AqMOOs|36:26]] [▶](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=2186s)).
- Insert human-in-the-loop checkpoints. For example, n8n can pause a workflow and send a Slack message, email or text for review before it continues ([[videos/mike-king/hDYQ3AqMOOs|38:00]] [▶](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=2280s)).

### Neil Patel and Eric Siu
- **Neil:** Aim review requests at the platforms where your coverage or growth is weakest. Spreading requests across relevant review sites shows momentum on the sources AI systems consult ([[videos/neil-patel-eric-siu/y67yweh1GuQ|39:45]] [▶](https://www.youtube.com/watch?v=y67yweh1GuQ&t=2385s)).
- **Eric:** Challenge, eliminate, simplify, then accelerate a workflow before automating it (his "QESA" sequence). Automating an unchanged editorial process keeps its handoffs and delays ([[videos/neil-patel-eric-siu/Kj-tdb7w14U|12:47]] [▶](https://www.youtube.com/watch?v=Kj-tdb7w14U&t=767s)).
- **Eric:** Have experienced editors turn their judgment into explicit success criteria that AI applies to every draft. This replaces repeated manual review ([[videos/neil-patel-eric-siu/Kj-tdb7w14U|13:17]] [▶](https://www.youtube.com/watch?v=Kj-tdb7w14U&t=797s)).

### Kevin Indig
- Separate the tasks shoppers want automated (shipping, returns, research) from the purchase decision itself. Shoppers still want control over buying and over preferences they find hard to articulate ([[videos/kevin-indig/z3GBpcB3YUU|37:23]] [▶](https://www.youtube.com/watch?v=z3GBpcB3YUU&t=2243s)).
- Use AI to build deterministic measurement tools rather than having the model do every analysis directly. He uses generated code for topic prioritisation and automated tests because repeatable tools are less prone to hallucination ([[videos/kevin-indig/EG5QcTirpNs|31:04]] [▶](https://www.youtube.com/watch?v=EG5QcTirpNs&t=1864s)).

### Lily Ray
- Combine search and AI-visibility data into a dashboard that updates daily. She connects Search Console and third-party SEO tools via APIs and MCPs to cut tedious reporting and flag changes quickly ([[videos/lily-ray/DKAGf2lk488|28:07]] [▶](https://www.youtube.com/watch?v=DKAGf2lk488&t=1687s)).

## Where they disagree
- **Can AI judge its own work?**
  - Eric wants editor-defined criteria that AI uses to evaluate drafts ([[videos/neil-patel-eric-siu/Kj-tdb7w14U|13:17]] [▶](https://www.youtube.com/watch?v=Kj-tdb7w14U&t=797s)).
  - Aleyda says an LLM should not be the sole judge. She wants rule-based checks and independent sample comparisons alongside it ([[videos/aleyda-solis/h2vwC2kvlSs|19:31]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=1171s)).
- **How big to start?**
  - Mike describes multi-agent orchestration with a shared vault across systems ([[videos/mike-king/8rr2IWofQ-8|28:24]] [▶](https://www.youtube.com/watch?v=8rr2IWofQ-8&t=1704s)) ([[videos/mike-king/NVcLF2reldk|44:02]] [▶](https://www.youtube.com/watch?v=NVcLF2reldk&t=2642s)).
  - Aleyda advises narrow micro-tools and small pilots first, scaling only once error rates are known ([[videos/aleyda-solis/NFYAwIYV1Ao|29:47]] [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=1787s)) ([[videos/aleyda-solis/h2vwC2kvlSs|28:14]] [▶](https://www.youtube.com/watch?v=h2vwC2kvlSs&t=1694s)).
- **How much autonomy?**
  - Mike frames much reporting and implementation as work agents can perform, though he adds approval checkpoints ([[videos/mike-king/8rr2IWofQ-8|36:02]] [▶](https://www.youtube.com/watch?v=8rr2IWofQ-8&t=2162s)) ([[videos/mike-king/hDYQ3AqMOOs|38:00]] [▶](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=2280s)).
  - Aleyda stresses that AI does not run SEO autonomously, and that accuracy and implementation remain bottlenecks ([[videos/aleyda-solis/NFYAwIYV1Ao|9:45]] [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=585s)) ([[videos/aleyda-solis/NFYAwIYV1Ao|10:45]] [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=645s)).

## Cases
- **Survey on approval:** only 5% of respondents let AI technical changes ship without human approval, and output accuracy was the top challenge ([[videos/aleyda-solis/NFYAwIYV1Ao|10:45]] [▶](https://www.youtube.com/watch?v=NFYAwIYV1Ao&t=645s)).
- **E-commerce consistency audit:** a tool runs about 70 checks across site, product feed and schema, using Python first and manual review for ambiguous issues ([[videos/aleyda-solis/emZDDYrdaCw|23:08]] [▶](https://www.youtube.com/watch?v=emZDDYrdaCw&t=1388s)).
- **Local models for scale:** Mike integrates Ollama with Screaming Frog to avoid escalating token costs on a 10-million-page crawl ([[videos/mike-king/hDYQ3AqMOOs|36:26]] [▶](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=2186s)).
- **Human-in-the-loop pause:** an n8n workflow stops and pings Slack, email or text for review before continuing ([[videos/mike-king/hDYQ3AqMOOs|38:00]] [▶](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=2280s)).
- **Agency knowledge vault:** client information is linked to ClickUp and Slack so agents surface tasks and recall voice and tone ([[videos/mike-king/8rr2IWofQ-8|28:24]] [▶](https://www.youtube.com/watch?v=8rr2IWofQ-8&t=1704s)).
- **Daily dashboard:** Lily merges Search Console and SEO-tool data via APIs and MCPs into a daily-updating view that flags shifts ([[videos/lily-ray/DKAGf2lk488|28:07]] [▶](https://www.youtube.com/watch?v=DKAGf2lk488&t=1687s)).
- **Generated code instead of direct analysis:** Kevin uses AI-written code for topic prioritisation and automated tests ([[videos/kevin-indig/EG5QcTirpNs|31:04]] [▶](https://www.youtube.com/watch?v=EG5QcTirpNs&t=1864s)).
- **Editorial streamlining:** Eric applies challenge, eliminate, simplify, accelerate to the editorial process before automating it ([[videos/neil-patel-eric-siu/Kj-tdb7w14U|12:47]] [▶](https://www.youtube.com/watch?v=Kj-tdb7w14U&t=767s)).
