# Audit & Verification Log — `17 — Polyglot Backend Comparison & Capstone`

## Official Cross-Stack Standards Verified

1. **RFC 9457 (Problem Details for HTTP APIs, July 2023 — obsoletes RFC 7807):**
   - `Content-Type: application/problem+json`
   - Standard members: `type`, `title`, `status`, `detail`, `instance` + safe extension members (`traceId`, `errors`).
2. **W3C Trace Context & OpenTelemetry (CNCF):**
   - `traceparent` header format: `00-<32-hex-trace-id>-<16-hex-parent-id>-<2-hex-flags>`
   - Propagated across polyglot service hops and echoed into RFC 9457 error responses for rapid incident correlation without leaking stack traces.
3. **OWASP API Security Top 10 (2023):**
   - `API1:2023` Broken Object Level Authorization (BOLA / IDOR)
   - `API2:2023` Broken Authentication
   - `API3:2023` Broken Object Property Level Authorization (Mass Assignment / Excessive Data Exposure)
   - `API4:2023` Unrestricted Resource Consumption (Rate Limiting / Pagination Bounds)
   - `API5:2023` Broken Function Level Authorization
   - `API6:2023` Unrestricted Access to Sensitive Business Flows
   - `API7:2023` Server-Side Request Forgery (SSRF)
   - `API8:2023` Security Misconfiguration
   - `API9:2023` Improper Inventory Management
   - `API10:2023` Unsafe Consumption of APIs
4. **Seven Modern Backend Ecosystems Synthesized (Cross-Checked in Modules 02–16):**
   - Node.js 22/24/26 + Express 5 / NestJS 11
   - Python 3.13/3.14 (Free-Threaded) + FastAPI / Django 5.2+
   - PHP 8.4/8.5 + Laravel 12/13
   - Java 21/25 LTS + Spring Boot 3.5/4.0/4.1
   - C# 12–15 / .NET 8–11 + ASP.NET Core 9/10/11
   - Go 1.24–1.27 (`net/http`, `pgx`, `sqlc`)
   - Ruby 3.3–4.0 + Ruby on Rails 8.0–8.2 (Solid Trifecta, Kamal 2, Thruster)

## Automated Verification Suites

1. **Static & Content Verification (Node):**
   - 14 HTML files (`index.html`, 12 Core Lessons, Arcade), 1 CSS stylesheet, 13 inline scripts compiled via `new Function()`, all relative links resolved, 200 Q&As loaded via `require()`.
2. **Live Dual-Runtime Polyglot Capstone Execution (Node + Python):**
   - `node "04 — Runnable Capstone/verify-polyglot-capstone.mjs"` boots BOTH `node-service/server.mjs` and `python-service/server.py` on live ephemeral `127.0.0.1` ports and verifies 12 identical HTTP contract & security test scenarios against each runtime (24 live tests total):
     1. Health check (`GET /health`) + W3C `traceparent` echo
     2. Unauthenticated rejection (`401` RFC 9457 `application/problem+json`)
     3. Invalid input validation (`422` RFC 9457 with field errors)
     4. Account creation & integer-cents balance initialization
     5. Tenant isolation / BOLA defense (`404` when Tenant B requests Tenant A's account)
     6. Mass-assignment protection (ignores injected `role`/`tenantId` fields)
     7. Atomic transfer between two same-tenant accounts
     8. Overdraft / insufficient funds rejection (`409` RFC 9457, balances untouched)
     9. `Idempotency-Key` replay returns cached `201` result WITHOUT double-debiting
     10. `Idempotency-Key` conflict with mismatched body returns `409` RFC 9457
     11. Signed HMAC-SHA256 webhook verification (valid signature `200`, tampered signature `401`)
     12. Built-in per-tenant rate limiting (`429 Too Many Requests` RFC 9457)
