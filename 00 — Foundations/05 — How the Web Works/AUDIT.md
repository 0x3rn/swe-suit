# Syllabus Coverage Audit — Module 05: How the Web Works

This audit verifies 100% alignment between Module 05 deliverables and modern web protocol standards (RFC 9110/9111/9112/9113/9114, RFC 9000 QUIC, RFC 8446 TLS 1.3, RFC 3986 URLs, RFC 6265bis Cookies, WHATWG Fetch/CORS, and modern Browser Rendering/DevTools diagnostics).

---

## 1. Deliverable Inventory

| Category | File Path | Status | Verification |
| :--- | :--- | :--- | :--- |
| Hub Dashboard | `index.html` | Complete | Links all 10 lessons, Arcade, both Interview files, `README.md`, `AUDIT.md` |
| Study Guide | `README.md` | Complete | Plain-English overview, 5-day study plan, offline instructions |
| Syllabus Audit | `AUDIT.md` | Complete | Full domain coverage matrix |
| Shared Stylesheet | `01 — Core Lessons/web-styles.css` | Complete | Ocean Blue / Sky Teal theme (`#0c4a6e`, `#0284c7`, `#0369a1`), responsive, balanced `{}` |
| Lesson 01 | `01 — Core Lessons/1. whatHappensWhenYouTypeAUrlEndToEnd.html` | Complete | Includes Interactive End-to-End URL Journey Stepper |
| Lesson 02 | `01 — Core Lessons/2. dnsDomainsRecordsCachingAndPropagation.html` | Complete | Includes Interactive DNS Resolution & Record Explorer |
| Lesson 03 | `01 — Core Lessons/3. urlsUrisSchemesOriginsAndPercentEncoding.html` | Complete | Includes Interactive URL Anatomy & Origin Comparator |
| Lesson 04 | `01 — Core Lessons/4. httpMethodsStatusCodesHeadersAndContentNegotiation.html` | Complete | Includes Interactive HTTP Status Code & Method Advisor |
| Lesson 05 | `01 — Core Lessons/5. http11Http2AndHttp3QuicEvolution.html` | Complete | Includes Interactive HTTP/1.1 vs 2 vs 3 Latency Visualizer |
| Lesson 06 | `01 — Core Lessons/6. httpsTls13CertificatesAndPublicKeyInfrastructure.html` | Complete | Includes Interactive TLS 1.3 Handshake Stepper |
| Lesson 07 | `01 — Core Lessons/7. cookiesSessionsStorageAndSameSiteModel.html` | Complete | Includes Interactive `Set-Cookie` Header Builder & Security Auditor |
| Lesson 08 | `01 — Core Lessons/8. sameOriginPolicyCorsPreflightAndWebSecurityHeaders.html` | Complete | Includes Interactive CORS Preflight & Decision Simulator |
| Lesson 09 | `01 — Core Lessons/9. cachingCdnsEtagsRevalidationAndReverseProxies.html` | Complete | Includes Interactive `Cache-Control` & `304` Simulator |
| Lesson 10 | `01 — Core Lessons/10. browserRenderingPipelineRealTimeProtocolsAndDevtools.html` | Complete | Includes Interactive Browser Rendering Cost & Real-Time Protocol Picker |
| Practice Arcade | `02 — Practice & Challenges/interactive-web-challenges.html` | Complete | 20-Q Mastery Quiz + 10-Level Bug Hunt + Live Header Generator |
| Interview Basic | `03 — Interview Prep/1. HowTheWebWorksBasic.js` | Complete | 100 Q&As (`id: 1..100`), `module.exports` verified |
| Interview Advanced | `03 — Interview Prep/2. HowTheWebWorksAdvanced.js` | Complete | 100 Q&As (`id: 101..200`), `module.exports` verified |

---

## 2. Domain Coverage Matrix

| Domain | Required Sub-Topics | Covered In |
| :--- | :--- | :--- |
| **1. End-to-End URL Journey** | URL parsing, Punycode/IDN, HSTS preload (`307 Internal Redirect`), DNS, TCP 3-way vs QUIC, TLS 1.3, HTTP streaming, Preload Scanner, Happy Eyeballs, Connection Coalescing, `103 Early Hints` | Lesson 1, Arcade Quiz #1–2, Basic Q1–10, Advanced Q101–110 |
| **2. DNS & Domains** | Recursive vs Root vs TLD vs Authoritative NS, `A`/`AAAA`/`CNAME` (apex rule + flattening)/`MX`/`TXT`/`NS`/`SRV`/`CAA`/`HTTPS`, TTL caching, propagation myth, negative caching (`SOA`), Anycast, DoH/DoT, DNSSEC, Glue Records, DNS Rebinding | Lesson 2, Arcade Quiz #3–5, Bug #10, Basic Q11–20, Advanced Q111–120 |
| **3. URLs, Origins & Encoding** | RFC 3986 (scheme, userinfo, host, port, path, query, `#fragment` never sent), URI vs URL vs URN, Origin `(scheme, host, port)` vs Schemeful Site `(scheme, eTLD+1)` & PSL (`github.io`), percent-encoding (`encodeURIComponent` vs `encodeURI`, `%20` vs `+`), opaque `null` origins, HPP | Lesson 3, Arcade Quiz #6–7, Bug #6, Basic Q21–30, Advanced Q121–130 |
| **4. HTTP Semantics** | Safe vs idempotent (`GET`, `HEAD`, `POST`, `PUT`, `PATCH`, `DELETE`, `OPTIONS`), `1xx`–`5xx`, `301/302/303/307/308`, `401 vs 403`, `409`, `412`, `422`, `429`, `502/503/504`, `Idempotency-Key`, Content Negotiation, `gzip`/`br`/`zstd`, BREACH, HTTP Smuggling | Lesson 4, Arcade Quiz #8–10, Bugs #5 & #8, Basic Q31–40, Advanced Q131–140 |
| **5. HTTP/1.1, 2 & 3 (QUIC)** | Keep-alive, 6-connection limit, HTTP HOL blocking, HTTP/2 binary frames, multiplexing, HPACK, TCP HOL blocking, HTTP/3 QUIC over UDP, TLS 1.3 1-RTT/0-RTT replay risk, QPACK, Connection Migration (Wi-Fi/5G), `Alt-Svc`, Rapid Reset | Lesson 5, Arcade Quiz #11–12, Basic Q41–50, Advanced Q141–150 |
| **6. HTTPS, TLS 1.3 & PKI** | Confidentiality/Integrity/Authentication, Symmetric (AES-GCM/ChaCha20) vs Asymmetric (ECDHE/ECDSA), TLS 1.3 1-RTT, Perfect Forward Secrecy, X.509 chain (Root/Intermediate/Leaf + SAN), Let's Encrypt ACME (`HTTP-01`/`DNS-01`), SNI/ECH, CT, HSTS, mTLS, Post-Quantum hybrid | Lesson 6, Arcade Quiz #13–14, Basic Q51–60, Advanced Q151–160 |
| **7. Cookies, Sessions & Storage** | Stateless HTTP + cookies, `HttpOnly`, `Secure`, `SameSite=Strict|Lax|None`, `Path`, host-only vs `Domain`, `Max-Age`/`Expires`, `__Host-`/`__Secure-` prefixes, CHIPS `Partitioned`, cookies vs `localStorage` vs `sessionStorage` vs `IndexedDB`, Cookie Tossing, Session Fixation, BFF | Lesson 7, Arcade Quiz #15–16, Bugs #3–4, Builder Tab 3, Basic Q61–70, Advanced Q161–170 |
| **8. SOP, CORS & Security Headers** | Same-Origin Policy (embeds/writes vs reads), CORS simple vs `OPTIONS` preflight, wildcard `*` + credentials failure, `Vary: Origin`, `Access-Control-Expose-Headers`, `Access-Control-Max-Age`, CSP (nonces + `frame-ancestors`), `nosniff`, `Referrer-Policy`, `COOP`/`COEP`/`CORP`, `Sec-Fetch-Site` | Lesson 8, Arcade Quiz #17, Bugs #1 & #9, Builder Tab 3, Basic Q71–80, Advanced Q171–180 |
| **9. Caching, CDNs & Proxies** | Browser vs CDN edge vs Reverse Proxy (Nginx/Cloudflare), `public`/`private`, `max-age`/`s-maxage`, `no-cache` vs `no-store`, `immutable`, `stale-while-revalidate`, `stale-if-error`, `ETag` (Strong vs Weak) + `If-None-Match` (`304`), `Vary`, content-hash busting, Cache Poisoning/Stampede/Deception | Lesson 9, Arcade Quiz #18, Bugs #2 & #7, Builder Tab 3, Basic Q81–90, Advanced Q181–190 |
| **10. Rendering, Real-Time & DevTools** | DOM + CSSOM -> Render Tree -> Layout -> Paint -> Composite, `transform`/`opacity` GPU compositing, render-blocking CSS/JS (`defer`/`async`), Core Web Vitals (`LCP`/`INP`/`CLS`), Short/Long Polling vs SSE vs WebSockets vs WebRTC vs WebTransport, DevTools Network Waterfall & `Server-Timing` | Lesson 10, Arcade Quiz #19–20, Basic Q91–100, Advanced Q191–200 |

---

## 3. Quality & Automated Verification Checklist

- Zero broken relative `<a href>` or `<link href>` targets across all 12 HTML files.
- All 12 HTML files pass structural checks (`<!DOCTYPE html>`, `<html lang="en">`, `<meta charset="UTF-8"`, `<title>`, balanced `<style>` braces).
- `web-styles.css` verified with balanced `{}` braces.
- All 11 inline `<script>` blocks (10 lessons + Arcade) compile cleanly via `new Function(...)`.
- Both Interview Prep modules load via Node `require(...)` with exact sequential IDs `1..100` and `101..200` and non-empty `topic`, `question`, and `answer` fields (`qaTotal === 200`).
