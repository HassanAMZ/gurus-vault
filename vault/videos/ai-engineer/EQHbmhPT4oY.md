---
guru: ai-engineer
id: EQHbmhPT4oY
title: "From Filesystems to Databases — Joe Zein, Soal Labs"
date: 20261203
kind: video
format: teaching
value: high
channel: @aiDotEngineer
duration: 26:34
url: https://www.youtube.com/watch?v=EQHbmhPT4oY
transcript: youtube-captions
tags: [strategy, enterprise, context-management, architecture, mcp, agent-memory, model-cost, infrastructure, verification, open-source, customer-trust, agent-skills, security]
---

# From Filesystems to Databases — Joe Zein, Soal Labs

[AI Engineer (@aiDotEngineer)](../../cards/ai-engineer.md) · video · 20261203 · 26:34 · [watch](https://www.youtube.com/watch?v=EQHbmhPT4oY)

Joe Zein, co-founder of Soal Labs, lays out a production 8-stage pipeline for converting decades of messy enterprise filesystems into a clean Postgres system of record that AI agents can reliably query via thin MCP tools. He explains why proprietary institutional context is the only uncommoditized moat and details exact open-source tools, cost cascades, statistical entity resolution, and human-in-the-loop confidence routing used across $20B–$100B+ private capital firms.

## Lessons

- [2:09](https://www.youtube.com/watch?v=EQHbmhPT4oY&t=129s) Proprietary institutional context is the only durable AI moat because harnesses, frontier models, MCP tools, and even skills are rented or commoditized. Why: A cold-start frontier LLM immediately reproduced a veteran credit MD's core thesis ('customer concentration'), and skills are thin playbooks that skills can now generate—leaving historical records, relationships, and past decision rationale as the only non-rentable edge. #strategy #enterprise #context-management
- [4:11](https://www.youtube.com/watch?v=EQHbmhPT4oY&t=251s) RAG, raw MCP, context graphs, personal second brains, and generic harnesses all fail in messy enterprises without a unified system of record (*Vertical harness over System of Record*). Why: RAG returns inconsistent top-K chunks and cannot aggregate across 1,000 files; MCP over half-empty CRMs forces slow token-burning runtime joins; context graphs lack historical backfill; markdown second brains lack permissions and shared truth. #architecture #mcp #context-management
- [8:49](https://www.youtube.com/watch?v=EQHbmhPT4oY&t=529s) Model institutional context in three traceable tiers: Raw Evidence, System of Record, and Derived Knowledge (*Three-tier institutional context*). Why: Extracting resolved entities/relationships (people, accounts, deals, industry, metrics) from raw files into Postgres, and layering partner theses, explicit rules, and evidence-graded learnings on top, ensures every insight traces back to source documents. #architecture #agent-memory #enterprise
- [10:53](https://www.youtube.com/watch?v=EQHbmhPT4oY&t=653s) Mine rejected deals, model revision histories, and outcome reports to capture real institutional judgment. Why: Screening notes and rejection emails record why the firm said no (the most underused signal in archives), spreadsheet version diffs show which assumptions moved, and board packs grade original theses against actual outcomes. #enterprise #agent-memory #strategy
- [11:56](https://www.youtube.com/watch?v=EQHbmhPT4oY&t=716s) Build document ingestion as an 8-stage cost cascade—crawl, dedupe, classify, parse, extract, resolve, load, serve—escalating to LLMs only when cheaper methods fail (*8-stage ingestion pipeline*). Why: Running deterministic rules, hashing, and CPU NLP first keeps terabyte-scale backfills affordable and deterministic, with a human review screen under every stage. #architecture #model-cost #infrastructure
- [12:59](https://www.youtube.com/watch?v=EQHbmhPT4oY&t=779s) Cut 50% to 75% of an archive with zero LLM calls via metadata inspection, SHA-256 hashing, and MinHash LSH near-deduplication. Why: `libmagic` verifies real file types, SHA-256 (`hashlib`) eliminates 25–35% exact duplicates, and 5-word-shingle MinHash + LSH (`datasketch`) orders another 25–40% near-duplicates into version chains. #infrastructure #model-cost #architecture
- [14:00](https://www.youtube.com/watch?v=EQHbmhPT4oY&t=840s) Classify documents into ~10 mutually exclusive classes using deterministic path/filename rules first so LLMs never see junk and schemas match document origin. Why: 10 crisp classes outperform 50–100 fuzzy ones; rules exclude binaries/logos/VDR dumps, send leftovers to a 1-page cheap model (e.g., Haiku), and route 1,000 received CIMs (deal flow) to financial schemas versus 10 internal IC decks (expertise) to judgment schemas. #context-management #model-cost #architecture
- [15:00](https://www.youtube.com/watch?v=EQHbmhPT4oY&t=900s) Triage PDFs page-by-page before spending VLM tokens so only tables and charts hit frontier vision models. Why: PyMuPDF/pdfplumber read native text layers free; a tiny VLM (SmolVLM) labels page thumbnails to skip boilerplate; scans go to Tesseract/PaddleOCR; only tables/charts go to Claude/Qwen as markdown; Excel files bypass parsing via `openpyxl` preserving formulas. #model-cost #infrastructure #architecture
- [16:01](https://www.youtube.com/watch?v=EQHbmhPT4oY&t=961s) Cascade field extraction from structured APIs -> CPU NER -> zero-shot NER -> Pydantic tool-call LLMs, enforcing NOT NULL document provenance. Why: Pull CRM/iLevel/DealCloud fields via API, split long text into 4,000-char chunks (10% overlap), tag standard entities with CPU `spaCy` and custom labels with zero-shot `GLiNER`, and invoke Claude with a forced Pydantic JSON tool only for empty fields—saving rows into relational join tables with foreign-key source provenance. #architecture #model-cost #verification
- [18:34](https://www.youtube.com/watch?v=EQHbmhPT4oY&t=1114s) Combine coreference, normalization, blocking, co-occurrence graphs, and unsupervised Fellegi-Sunter matching to resolve 20 years of messy entity mentions (*Splink / Fellegi-Sunter record linkage*). Why: Run `coreferee`/`fastcoref`, normalize (`cleanco`, `nameparser`, `libpostal`), block with exact keys/LEI + `pg_trgm` + `pgvector`, compute NetworkX Jaccard/Adamic-Adar neighborhood overlap, score with `Splink` (EM on DuckDB/Spark) + `RapidFuzz`/Jaro-Winkler, split chained clusters via Leiden, and apply reversible survivorship rules. #architecture #open-source #enterprise
- [21:38](https://www.youtube.com/watch?v=EQHbmhPT4oY&t=1298s) Gate entity merges and ongoing agent writes with explicit confidence bands and human review (*Confidence router*). Why: Auto-merge above 0.95 (with spot checks), route 0.50–0.95 to humans, and keep <0.50 separate—because any enterprise write tool that is right only 70% of the time quickly gets 0% adoption. #customer-trust #verification #enterprise
- [22:15](https://www.youtube.com/watch?v=EQHbmhPT4oY&t=1335s) Keep the system of record in Postgres and treat graphs as transient compute projections rather than a second database. Why: Postgres provides ACID transactions, row-level security, BI/dbt integration, recursive CTEs for 2-hop traversals, and LLMs write SQL far more fluently than Cypher; project into NetworkX/igraph only when running graph algorithms like Leiden and write results back as rows. #architecture #infrastructure #agent-memory
- [23:46](https://www.youtube.com/watch?v=EQHbmhPT4oY&t=1426s) Keep MCP servers and skills thin, permission-scoped, and backed by typed SQL queries returning compact cited rows. Why: Splitting MCP servers by permission boundary (deals, people, portfolio, documents) keeps tool menus small, prevents context flooding, returns deterministic cited answers, and stays fresh via 50%-cheaper nightly batch APIs, intake UIs, and reviewed harness writes. #mcp #agent-skills #security #context-management

## Cases

- [0:37](https://www.youtube.com/watch?v=EQHbmhPT4oY&t=37s) **Soal Labs (Private Capital FDE Clients, $20B–$100B+ AUM)**: Private equity, credit, VC, and real estate funds had 20+ years of terabytes of duplicated files, emails, and half-empty CRMs that broke RAG and live MCP agents. → Deployed an 8-stage cost-cascaded ingestion and Splink/NetworkX entity-resolution pipeline into Postgres with row-level security, exposed via thin permission-scoped MCP SQL tools and kept fresh via nightly batch APIs and intake UIs. #enterprise #architecture #mcp #infrastructure
- [21:08](https://www.youtube.com/watch?v=EQHbmhPT4oY&t=1268s) **UK Ministry of Justice (Splink)**: Resolving millions of noisy entity records without hand-labeled training datasets. → Open-sourced Splink implementing the 1969 Fellegi-Sunter statistical model with expectation maximization on DuckDB or Spark, allowing teams like Soal Labs to learn field match probabilities directly from unlabeled enterprise archives. #open-source #architecture

## Quotes

- [3:41](https://www.youtube.com/watch?v=EQHbmhPT4oY&t=221s) "Reasoning is commoditized."
- [22:45](https://www.youtube.com/watch?v=EQHbmhPT4oY&t=1365s) "Models write SQL far more fluently than they write Cypher."
- [25:49](https://www.youtube.com/watch?v=EQHbmhPT4oY&t=1549s) "Over time, the work shifts from extracting documents to capturing the data at the source."
