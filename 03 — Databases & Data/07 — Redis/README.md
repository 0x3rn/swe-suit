# 07 — Redis (Redis 8 & Valkey 8 Production Curriculum)

Complete production engineering module covering Redis 8 and Valkey 8 internals, core data structures, high-scale caching, rate limiting, Streams, atomic Lua scripting, distributed locking, persistence, memory forensics, and clustered high availability.

## Module Structure
- `index.html` — Module Learning Hub
- `01 — Core Lessons/` — Shared stylesheet (`redis-styles.css`) + 8 deep-dive interactive HTML lessons
- `02 — Practice & Challenges/interactive-redis-challenges.html` — Multi-mode offline Practice Arcade
- `03 — Interview Prep/` — `1. RedisBasic.js` (100 Q&As) + `2. RedisAdvanced.js` (100 Q&As)
- `AUDIT.md` — Automated verification log

## Topic Coverage Checklist
- [x] Lesson 1: Single-threaded event loop, I/O multiplexing, RESP2/RESP3, Redis 8 vs Valkey 8
- [x] Lesson 2: Strings, Hashes, Lists, Sets, Sorted Sets (`ZSET`), Bitmaps, HyperLogLog, Geospatial, Bloom Filters
- [x] Lesson 3: Cache-Aside, Read/Write-Through, Write-Behind, Penetration/Avalanche/Stampede, TTL jitter, eviction policies
- [x] Lesson 4: Fixed Window, Sliding Window Log/Counter, Token Bucket, Idempotency keys, Session & token revocation stores
- [x] Lesson 5: Pub/Sub vs durable Redis Streams (`XADD`, `XREADGROUP`, `XPENDING`, `XACK`, `XAUTOCLAIM`)
- [x] Lesson 6: Pipelining, `MULTI`/`EXEC`/`WATCH`, Lua (`EVALSHA`), `SET NX PX` locks, Redlock & fencing tokens
- [x] Lesson 7: `RDB`, `AOF`, hybrid persistence, `SCAN` vs `KEYS *`, `UNLINK` vs `DEL`, big-key & hot-key forensics
- [x] Lesson 8: Replication, Sentinel, Redis Cluster (16,384 hash slots, `{hash_tags}`, `CROSSSLOT`), TLS & ACL security
- [x] Practice Arcade & 200 Core + Senior Interview Q&As
