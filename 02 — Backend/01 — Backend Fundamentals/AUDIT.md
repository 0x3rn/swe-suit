# Audit & 100% Coverage Matrix — 01 Backend Fundamentals

Verified against core web & backend engineering RFCs and standards:
- HTTP Semantics (RFC 9110), HTTP/2 (RFC 9113), HTTP/3 / QUIC (RFC 9114), Problem Details for HTTP APIs (RFC 9457)
- OWASP API Security Top 10 & Password Storage Cheat Sheet (Argon2id/scrypt, Parameterized SQL, BOLA/IDOR, SSRF, Mass Assignment)
- PostgreSQL ACID / MVCC / Indexing & Connection Pooling fundamentals
- 12-Factor App, OpenTelemetry Observability, RED Metrics, and Expand-Contract Zero-Downtime Migrations

## Coverage Matrix

| Domain | Lesson(s) | Interactive Practice | Interview Prep |
| :--- | :--- | :--- | :--- |
| Client-Server, DNS, TCP/TLS, Reverse Proxies, Stateless Scaling | Lesson 1 | Quiz + Bug Hunt | Basic Q1–14, Adv Q101–110 |
| HTTP/1.1, HTTP/2, HTTP/3, Methods, Safe/Idempotent, Status Codes | Lesson 2 | Quiz + Bug Hunt + Lab | Basic Q15–32, Adv Q111–120 |
| REST Resource URLs, Offset vs. Cursor Pagination, RFC 9457, Versioning | Lesson 3 | Quiz + Bug Hunt | Basic Q33–48, Adv Q121–132 |
| Layered Architecture (Controller/Service/Repo), DI, Middleware | Lesson 4 | Quiz + Bug Hunt | Basic Q49–60, Adv Q133–142 |
| Validation, Allowlisting, Errors, Backoff+Jitter, Idempotency Keys | Lesson 5 | Quiz + Bug Hunt + Lab | Basic Q61–74, Adv Q143–152 |
| SQL/NoSQL, ACID, Constraints, B-Tree Indexes, Pooling, N+1 | Lesson 6 | Quiz + Bug Hunt | Basic Q75–88, Adv Q153–164 |
| HTTP & Redis Caching, Stampedes, Token Bucket Rate Limiting, Queues | Lesson 7 | Quiz + Bug Hunt | Basic Q89–100, Adv Q165–174 |
| AuthN/AuthZ, Argon2id, Sessions vs. JWT, OWASP (SQLi, IDOR, SSRF) | Lesson 8 | Quiz + Bug Hunt | Adv Q175–184 |
| Concurrency, TOCTOU Double-Spend, Locking, Timeouts, Circuit Breakers, SIGTERM | Lesson 9 | Quiz + Bug Hunt | Adv Q185–192 |
| Structured Logs, RED Metrics, Tracing, Health Probes, Expand-Contract | Lesson 10 | Quiz + Bug Hunt | Adv Q193–200 |
