# 10 — Supabase (Complete Production Curriculum)

A production-grade, 100% offline-capable curriculum inside `03 — Databases & Data` covering the full open-source **Supabase** PostgreSQL stack — from PostgREST, high-performance Row Level Security (RLS), and `@supabase/ssr` authentication to scalable Elixir Realtime, Storage RLS & TUS uploads, Deno Edge Functions, `pg_cron`, `pgmq`, `pgvector`, local CLI migrations, and Supavisor production hardening.

## Module Contents

- **Hub Page**: `index.html`
- **Theme Stylesheet**: `01 — Core Lessons/supabase-styles.css` (Supabase Emerald & Pine palette)
- **01 — Core Lessons (8 Interactive Lessons)**:
  1. `1. supabasePlatformArchitecturePostgresPostgrestAuthRealtimeStorage.html` — Open-source Postgres stack (Postgres, PostgREST, GoTrue Auth, Elixir Realtime, Storage, Supavisor, Deno Edge Functions), Kong routing, publishable/anon vs secret/`service_role` security boundaries + **Interactive Component Mapper**.
  2. `2. postgrestSdkFilteringJoinsRpcsAndGeneratedTypescriptTypes.html` — `@supabase/supabase-js` queries, embedded resource joins (`!inner` vs left join, FK disambiguation), filtering (`.eq`, `.in`, `.or`, `.ilike`), `.range()` vs cursor pagination, `.single()` vs `.maybeSingle()`, atomic `.rpc()` functions, and `supabase gen types typescript` + **Interactive PostgREST Query Builder**.
  3. `3. rowLevelSecurityRlsPoliciesPerformanceIndexesAndPitfalls.html` — Default-deny RLS, `USING` vs `WITH CHECK`, `PERMISSIVE` vs `RESTRICTIVE`, `TO authenticated`, `(select auth.uid())` InitPlan optimization, indexing RLS columns, `SECURITY DEFINER SET search_path = ''` recursion helpers, `security_invoker` views, multi-tenant org policies, and `SET LOCAL role` testing + **Interactive RLS Policy Simulator & Performance Auditor**.
  4. `4. supabaseAuthProfilesTriggerSsrCookiesAndCustomJwtClaims.html` — `auth.users` → `public.profiles` `AFTER INSERT` trigger, OAuth/Magic Link/PKCE `/auth/callback`, `@supabase/ssr` cookie refresh middleware, `getUser()` / `getClaims()` vs spoofable `getSession()` on the server, and Custom Access Token Hooks + **Interactive SSR Auth Flow Checker**.
  5. `5. supabaseRealtimePostgresChangesBroadcastPresenceAndScale.html` — Broadcast (ephemeral + DB-triggered `realtime.broadcast_changes` & private channel `realtime.messages` RLS), CRDT Presence, and Postgres Changes WAL logical replication (plus single-threaded RLS fanout limits & `REPLICA IDENTITY FULL` caveats) + **Interactive Realtime Mode Chooser**.
  6. `6. supabaseStorageBucketsRlsPoliciesSignedUrlsAndTusUploads.html` — Public vs Private buckets, `storage.objects` folder RLS (`(storage.foldername(name))[1] = (select auth.uid())::text`), short-lived `createSignedUrl` & `createSignedUploadUrl`, on-the-fly Image Transformations, Smart CDN cache hygiene, and TUS resumable uploads (> 6 MB) + **Interactive Storage RLS Policy Builder**.
  7. `7. edgeFunctionsDatabaseWebhooksPgCronPgmqAndPgvector.html` — Deno Edge Functions (JWT verification vs `--no-verify-jwt` + Stripe HMAC), Database Webhooks (`pg_net`), `pg_cron` + Vault secrets, `pgmq` durable Postgres transactional queues + DLQs, and `pgvector` HNSW `match_documents` semantic search RPCs + **Interactive Backend Extension Selector**.
  8. `8. localCliMigrationsBranchingSupavisorAndProductionHardening.html` — Local Docker CLI workflow (`init`, `start`, `db diff`, `db reset`, `migration up`, `db push`), Git branching previews, Supavisor Transaction Mode (6543) vs Session Mode (5432) vs Direct IPv6, and Security Advisor & Performance Advisor checklists + **Interactive Supavisor Connection Mode Advisor**.
- **02 — Practice & Challenges**:
  - `interactive-supabase-challenges.html` — 4-mode offline arcade: 20-question Mastery Quiz, 10-level Production Bug Hunt, 6-stage Query & RLS Challenge Arena, and Live Supabase SQL & SDK Generator.
- **03 — Interview Prep (200 Q&As)**:
  - `1. SupabaseBasic.js` — 100 Basic & Core production Q&As (`id: 1–100`).
  - `2. SupabaseAdvanced.js` — 100 Senior & Staff architecture Q&As (`id: 101–200`).
- **Verification Log**: `AUDIT.md`

## Complete Topic Coverage Checklist

- [x] Full open-source Postgres stack (Postgres, PostgREST, GoTrue Auth, Realtime Elixir, Storage, Supavisor, Deno Edge Functions)
- [x] Publishable/anon key vs secret/`service_role` key & `BYPASSRLS` boundary
- [x] `@supabase/supabase-js` `.select()`, embedded FK joins (`!inner`), `.eq`/`.in`/`.or`, `.range()`, `.single()` vs `.maybeSingle()`
- [x] Transactional Postgres `.rpc()` functions & `supabase gen types typescript`
- [x] `ALTER TABLE ... ENABLE ROW LEVEL SECURITY`, `USING` vs `WITH CHECK`, `(select auth.uid())` InitPlan, RLS column indexes
- [x] `SECURITY DEFINER SET search_path = ''` recursion helpers, multi-tenant org/role policies, `SET LOCAL role authenticated` + `request.jwt.claims` testing
- [x] `auth.users` → `public.profiles` `AFTER INSERT` trigger, OAuth/Magic Link/PKCE, `@supabase/ssr`, `getUser()`/`getClaims()` vs `getSession()`, Custom Access Token Hooks
- [x] Realtime Broadcast (`realtime.broadcast_changes` + private channel RLS), Presence (CRDT), Postgres Changes (WAL logical replication & single-threaded RLS fanout bottleneck)
- [x] Storage Public vs Private buckets, `storage.objects` folder RLS, `createSignedUrl` & `createSignedUploadUrl`, Image Transforms, TUS resumable uploads
- [x] Deno Edge Functions (JWT vs Stripe HMAC webhooks), `pg_net` Database Webhooks, `pg_cron`, `pgmq` durable queues, `pgvector` HNSW `match_documents` RPCs
- [x] Local CLI Docker workflow, migrations, Git preview branches, Supavisor Transaction (6543) vs Session (5432) vs Direct IPv6 pooling, Security & Performance Advisors
