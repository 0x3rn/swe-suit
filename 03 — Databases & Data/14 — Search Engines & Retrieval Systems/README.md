# 14 — Search Engines & Retrieval Systems

A complete, offline-ready engineering curriculum covering **full-text search**, **relevance ranking**, **PostgreSQL native search**, **Elasticsearch & OpenSearch**, **instant search engines**, **vector/ANN retrieval**, **hybrid search + reranking + evaluation**, and **production indexing pipelines & document-level security**.

## Module Structure

- `index.html` — Module Hub linking all 8 Core Lessons, Interactive Practice Arcade, and 200 Interview Q&As.
- `01 — Core Lessons/`
  - `search-styles.css` — Shared Search Cyan & Deep Teal theme (`#0891b2`, `#06b6d4`, `#164e63`, `#cffafe`).
  - `1. howSearchEnginesWorkInvertedIndexesAndTextAnalysisPipelines.html` — Inverted Indexes, Term Dictionaries, Postings Lists, and 3-stage Text Analysis Pipelines + Live Analyzer & Inverted Index Builder.
  - `2. relevanceRankingTfIdfBm25BoostingFreshnessAndTypoTolerance.html` — TF-IDF vs Okapi BM25 (`k1`, `b`), multi-field boosting, freshness/popularity decay, and Damerau-Levenshtein automata + Live BM25 & Typo Calculator.
  - `3. postgresNativeSearchTsvectorGinTrigramsVsDedicatedEngines.html` — `tsvector` generated columns, `GIN`, `websearch_to_tsquery`, `pg_trgm`, ParadeDB (`pg_search`), and tipping points + Postgres vs Dedicated Advisor.
  - `4. elasticsearchAndOpensearchArchitectureShardsMappingsQueryDsl.html` — Clusters, shards, Lucene immutable segments & `refresh_interval`, strict mappings (`text` vs `keyword`), Query vs Filter Context, aggregations, and `search_after` + PIT + Live DSL Builder & Auditor.
  - `5. instantSearchEnginesMeilisearchTypesenseAndAlgolia.html` — Meilisearch (Rust/LMDB), Typesense (C++/RAM/Raft), Algolia (Edge SaaS), bucketed tie-breaking, disjunctive facets, pins, and scoped keys + Instant Engine Comparator.
  - `6. vectorSearchSemanticRetrievalEmbeddingsHnswIvfAndPgvector.html` — Dense embeddings, Cosine/Dot/L2, HNSW (`m`, `ef_construction`, `ef_search`), IVFFlat, FP16/INT8/Binary/PQ quantization, `pgvector` vs Qdrant/Pinecone/Weaviate, and pre- vs post-filtering + Vector & HNSW RAM/Recall Estimator.
  - `7. hybridSearchReciprocalRankFusionRerankingAndSearchEval.html` — Hybrid BM25 + Vector retrieval, Reciprocal Rank Fusion (RRF), two-stage Cross-Encoder reranking, and Precision@K, Recall@K, MRR, NDCG@K + Live RRF & NDCG Calculator.
  - `8. searchIndexingPipelinesOutboxCdcZeroDowntimeReindexAndSecurity.html` — Eliminating dual-write ghosts via Transactional Outbox & Debezium CDC, zero-downtime Index Alias swaps, and mandatory query-time ACL security + Reindex & ACL Simulator.
- `02 — Practice & Challenges/`
  - `interactive-search-challenges.html` — 20-question Mastery Quiz, 10-level Production Search Bug Hunt, and 6-pattern Live Query & Schema Blueprint Generator.
- `03 — Interview Prep/`
  - `1. SearchRetrievalBasic.js` — 100 Core & Production Interview Q&As (Q1–Q100).
  - `2. SearchRetrievalAdvanced.js` — 100 Senior, Staff & Principal Interview Q&As (Q101–Q200).
- `AUDIT.md` — Automated self-verification log (file inventory, Q&A counts, inline JS syntax check, broken link check, raw backtick hygiene check).

## Complete Topic Checklist

- [x] Why SQL `LIKE '%term%'` causes full table scans (B-tree left-prefix constraint)
- [x] Inverted Index anatomy: Term Dictionary (FST/B-tree), Postings Lists (`docID`, `tf`, positions, skip lists, delta compression)
- [x] 3-Stage Text Analysis Pipeline: Character Filters -> Tokenizers -> Token Filters (lowercase, ASCII folding, stemming vs lemmatization, stopwords, index vs query synonyms, edge n-grams)
- [x] TF-IDF limitations vs Okapi BM25 (`k1` saturation, `b` field-length normalization, distributed shard IDF skew)
- [x] Multi-field boosting (`title^4`, `body^1`), recency decay (Gaussian/Exponential), log-dampened popularity (`log1p`), Damerau-Levenshtein & Levenshtein Automata
- [x] PostgreSQL Native Search: `GENERATED ALWAYS AS (...) STORED` `tsvector`, `GIN`, `setweight`, `websearch_to_tsquery`, `ts_rank_cd`, `pg_trgm` (`gin_trgm_ops`, `%`), ParadeDB (`pg_search` BM25)
- [x] Tipping points for adopting dedicated search engines vs staying on PostgreSQL
- [x] Elasticsearch & OpenSearch architecture: cluster/nodes, primary & replica shards, routing formula, immutable Lucene segments, translog, `refresh_interval`, segment merging & tombstones
- [x] Explicit strict Mappings (`text`, `keyword`, `flattened`), avoiding Mapping Explosion, Query Context vs Filter Context (Roaring bitsets), `bool` clauses, `doc_values` aggregations, `search_after` + PIT deep pagination
- [x] Instant Search Engines: Meilisearch (Rust/LMDB/bucketed rules), Typesense (C++/RAM-first/Raft HA), Algolia (global edge SaaS), disjunctive facets, highlighting, merchandising pins, and server-minted Scoped Search Keys / Tenant Tokens
- [x] Dense Vector Search: embeddings, Cosine vs Dot Product vs L2, exact KNN scaling failure, ANN with HNSW (`m`, `ef_construction`, `ef_search`), IVFFlat (`lists`, `probes`), FP16/INT8/Binary/PQ quantization + oversample/rescore, `pgvector` (`halfvec`, `hnsw.iterative_scan`) vs Qdrant/Pinecone/Weaviate, pre-filtering vs post-filtering starvation
- [x] Hybrid Search & Retrieval Evaluation: BM25 vs Vector blind spots, Reciprocal Rank Fusion (RRF `k=60`), two-stage retrieval + Cross-Encoder rerankers (Cohere/BGE/Jina), Precision@K, Recall@K, MRR, NDCG@K, and golden evaluation sets
- [x] Indexing Pipelines & Security: anti-dual-write rule, Transactional Outbox (`FOR UPDATE SKIP LOCKED`), Debezium CDC, bulk indexing + external version guards, 5-phase Zero-Downtime Reindexing with atomic Index Aliases, and query-time Document-Level ACLs + late-binding ReBAC checks for Search & RAG
