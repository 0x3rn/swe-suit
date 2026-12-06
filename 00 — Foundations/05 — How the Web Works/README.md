# Module 05 — How the Web Works

A 100% plain-English, zero-setup, offline-ready learning hub covering everything that happens between pressing **Enter** in a browser and rendering pixels on screen — grounded in official RFCs, browser security specifications, and real production debugging workflows.

---

## Quick Start (Zero Setup)

1. Open **`index.html`** directly in Chrome, Firefox, Edge, or Safari (no build tools, no npm install, no server required).
2. Work through **Lessons 1–10** in sequence — every lesson includes clear analogies, diagrams, comparison tables, production pitfalls, and an interactive browser simulator.
3. Test yourself in **`02 — Practice & Challenges/interactive-web-challenges.html`** (20-Question Mastery Quiz, 10-Level Bug Hunt, and Live HTTP Header Generator).
4. Review the **200 structured Interview Prep Q&As** in `03 — Interview Prep/`.

---

## Module Map

### `01 — Core Lessons/`
1. **`1. whatHappensWhenYouTypeAUrlEndToEnd.html`** — Complete 8-stage URL-to-pixels walkthrough (URL parsing, HSTS preload, DNS, TCP/QUIC, TLS 1.3, HTTP, Critical Rendering Path) + *End-to-End URL Journey Stepper*.
2. **`2. dnsDomainsRecordsCachingAndPropagation.html`** — Recursive -> Root -> TLD -> Authoritative NS, `A`/`AAAA`/`CNAME`/`MX`/`TXT`/`NS`/`SRV`/`CAA`, TTL caching & propagation myth, Anycast, DoH/DoT, DNSSEC + *DNS Resolution & Record Explorer*.
3. **`3. urlsUrisSchemesOriginsAndPercentEncoding.html`** — RFC 3986 URL anatomy, why `#fragment` never hits the server, **Origin** vs **Site** (`eTLD+1` & Public Suffix List), percent-encoding + *URL Anatomy & Origin Comparator*.
4. **`4. httpMethodsStatusCodesHeadersAndContentNegotiation.html`** — Safe vs idempotent methods, `1xx`–`5xx` nuances (`301/302/307/308`, `401 vs 403`, `409`, `422`, `429`, `502/503/504`), Content Negotiation, gzip/Brotli/zstd + *HTTP Status Code & Method Advisor*.
5. **`5. http11Http2AndHttp3QuicEvolution.html`** — HTTP/1.1 keep-alive & HOL blocking, HTTP/2 multiplexing & HPACK (and TCP HOL blocking), HTTP/3 QUIC over UDP, 0-RTT/1-RTT, connection migration + *HTTP/1.1 vs 2 vs 3 Latency Visualizer*.
6. **`6. httpsTls13CertificatesAndPublicKeyInfrastructure.html`** — Symmetric vs asymmetric crypto, TLS 1.3 1-RTT & ECDHE forward secrecy, X.509 chains, Let's Encrypt / ACME, SNI, CT, HSTS + *TLS 1.3 Handshake Stepper*.
7. **`7. cookiesSessionsStorageAndSameSiteModel.html`** — Stateless HTTP + cookies, `Set-Cookie` attributes (`HttpOnly`, `Secure`, `SameSite=Strict|Lax|None`, `Path`, `Domain`, `Max-Age`, `__Host-`, `Partitioned`), Cookies vs `localStorage` vs `sessionStorage` vs `IndexedDB` + *`Set-Cookie` Header Builder & Auditor*.
8. **`8. sameOriginPolicyCorsPreflightAndWebSecurityHeaders.html`** — Same-Origin Policy, CORS simple vs preflight `OPTIONS`, wildcard `*` + credentials rule, CSP, `nosniff`, `Referrer-Policy`, `COOP`/`COEP` + *CORS Preflight Simulator*.
9. **`9. cachingCdnsEtagsRevalidationAndReverseProxies.html`** — Browser cache vs CDN edge vs reverse proxy, `Cache-Control` (`max-age`, `s-maxage`, `no-cache` vs `no-store`, `immutable`, `stale-while-revalidate`), `ETag`/`304`, `Vary`, cache busting + *`Cache-Control` & `304` Simulator*.
10. **`10. browserRenderingPipelineRealTimeProtocolsAndDevtools.html`** — DOM + CSSOM -> Render Tree -> Layout -> Paint -> Composite, render-blocking CSS/JS (`defer`/`async`), WebSockets vs SSE vs Long Polling vs WebRTC, DevTools Network waterfall + *Rendering & Protocol Picker*.

### `02 — Practice & Challenges/`
- **`interactive-web-challenges.html`** — Offline 3-tab Arcade:
  - Tab 1: **20-Question Mastery Quiz**
  - Tab 2: **10-Level Web/HTTP/CORS/Cache Bug Hunt**
  - Tab 3: **Live `Cache-Control` + `Set-Cookie` + CORS Header Generator & Auditor**

### `03 — Interview Prep/`
- **`1. HowTheWebWorksBasic.js`** — 100 foundational Q&As (`id: 1..100`)
- **`2. HowTheWebWorksAdvanced.js`** — 100 senior/staff-level Q&As (`id: 101..200`)

---

## Suggested Study Pace

- **Day 1:** Lessons 1–3 (URL Journey, DNS, URLs & Origins) + Basic Q1–Q30
- **Day 2:** Lessons 4–5 (HTTP Semantics, HTTP/1.1/2/3 QUIC) + Basic Q31–Q50
- **Day 3:** Lessons 6–8 (TLS 1.3, Cookies/SameSite, SOP/CORS/Security Headers) + Basic Q51–Q80
- **Day 4:** Lessons 9–10 (Caching/CDNs/ETags, Rendering/Real-Time/DevTools) + Basic Q81–Q100
- **Day 5:** Complete all 3 Arcade tabs + drill Advanced Q101–Q200

---

## Using the Interview Q&As from Node.js

From PowerShell inside this module folder:

```powershell
node -e "const q = require('./03 \u2014 Interview Prep/1. HowTheWebWorksBasic.js'); console.log(q.length, q[0]);"
```
