# Module 05 — Coverage and Verification Audit

This audit records what the module covers, which sources the claims were checked against, what was
changed in the rewrite, and what was verified. It replaces the previous audit, which claimed complete
alignment and full automated verification without recording the checks.

## 1. Scope

The module covers the path from a submitted URL to a rendered page at an explanatory level: URL
parsing and origins, DNS, TCP and TLS, HTTP semantics and versions, cookies and browser storage,
cross-origin policy, caching, and the rendering pipeline. It is teaching material, not a protocol
implementation. Coverage is scoped to the module title and is not a claim of complete coverage of any
specification.

Out of scope: operating DNS servers, zone provisioning, cryptographic design and key management,
QUIC congestion-control algorithms, WebRTC signaling and codec selection, and framework-specific
behavior.

## 2. Sources checked

| Area | Sources |
| :--- | :--- |
| HTTP semantics and message syntax | RFC 9110, RFC 9111, RFC 9112, RFC 9113, RFC 9114 |
| URL syntax and browser URL parsing | WHATWG URL Standard, RFC 3986, RFC 3987, UTS #46 |
| DNS | RFC 1034, RFC 1035, RFC 2181, RFC 2308, RFC 4035, RFC 6891, RFC 8484, RFC 8659 |
| TLS, certificates, and policy | RFC 8446, RFC 5280, RFC 8555, RFC 6797, RFC 6962, RFC 6066, RFC 9001 |
| Cookies and storage | RFC 6265, RFC 6265bis, HTML Living Standard (Web Storage), CHIPS material |
| Browser origin and CORS | HTML Living Standard (origin, site), WHATWG Fetch Standard, W3C CSP3, Fetch Metadata |
| Caching | RFC 9111, RFC 5861, RFC 8246, RFC 9110 (conditional requests) |
| Rendering and real-time | HTML Living Standard, CSSOM, RFC 6455, RFC 8825, RFC 8445, web.dev performance material |
| Browser platform behavior | MDN Web Docs pages listed in each lesson's References section |

Living standards (WHATWG, W3C drafts, MDN) do not carry a fixed version. They were checked at the
time of the rewrite; behavior that changes with browser policy is described as policy rather than as
a permanent rule.

## 3. Coverage matrix

| Topic | Coverage | Lesson |
| :--- | :--- | :--- |
| Navigation sequence, round-trip accounting | Stage table, TLS 1.3 RTT, 0-RTT replay caveat, connection reuse | 1 |
| HSTS, preload, first-visit limitation | Definition, header example, edge cases | 1, 6 |
| DNS actors and referral chain | Stub, recursive, root, TLD, authoritative | 2 |
| DNS records and zone rules | A, AAAA, CNAME, MX, TXT, NS, SOA, SRV, CAA, HTTPS; CNAME at apex; MX and CNAME | 2 |
| TTL, caching, propagation, negative caching | TTL semantics, RFC 2308, &quot;propagation&quot; as cache expiry | 2 |
| DNSSEC, anycast, DoT, DoH | Integrity vs confidentiality, AD flag, port 853 and 443 | 2 |
| URL, URI, URN, relative resolution | Definitions, WHATWG URL, URL API | 3 |
| Request target, fragment, userinfo | Origin-form, fragment not sent, credentials in URL deprecated | 3 |
| Percent-encoding and IDNA | UTF-8 bytes, reserved characters, `+` in form encoding, A-labels | 3 |
| Origin and site | Tuple, default ports, opaque origin, eTLD+1, Public Suffix List | 3 |
| Methods, safe and idempotent | Table and retry implications | 4 |
| Status codes | 1xx to 5xx, redirect method preservation, 401/403, 409/422, 429, 502/503/504 | 4 |
| Header fields, negotiation, compression | Host, Vary, Accept quality values, gzip/br/zstd | 4 |
| HTTP/1.1 | Persistent connections, pipelining, connection limits, framing | 5 |
| HTTP/2 | Frames, streams, HPACK, ALPN, removed push, TCP HOL | 5 |
| HTTP/3 and QUIC | Streams, QPACK, TLS integration, 0-RTT, migration, Alt-Svc | 5 |
| TLS 1.3 handshake | Message order, encrypted certificate, forward secrecy | 6 |
| PKI and certificates | SAN, chain, revocation limits, ACME, CT, wildcard, mTLS | 6 |
| Cookies | Attributes, scope, port independence, prefixes, partitioning | 7 |
| SameSite and CSRF | Strict, Lax, None; browser defaults; CSRF limits | 7 |
| Storage APIs | Cookie, localStorage, sessionStorage, IndexedDB; XSS and CSRF tradeoffs | 7 |
| Same-origin policy | Reads, embeds, windows, storage, form submissions | 8 |
| CORS | Simple and preflighted requests, credentials, wildcards, Vary | 8 |
| Security headers | CSP, nosniff, Referrer-Policy, COOP, COEP, CORP | 8 |
| Caching | Freshness, Age, Cache-Control directives, request directives | 9 |
| Validation | ETag strong/weak, If-None-Match, Last-Modified, 304, Vary | 9 |
| CDNs and proxies | Cache keys, request collapsing, stampede, poisoning, purging | 9 |
| Rendering pipeline | DOM, CSSOM, layout, paint, compositing, layout tree caveat | 1, 10 |
| Script loading | Parser-blocking, async, defer, modules, preload scanner | 10 |
| Performance metrics | FCP, LCP, CLS, INP, TBT, field vs lab data | 10 |
| Real-time protocols | Polling, SSE, WebSocket, WebRTC, WebTransport | 10 |
| DevTools waterfall | Phase definitions, throttling, Server-Timing, HAR | 10 |

## 4. Corrections applied

The rewrite corrected or qualified claims that are common in summaries of this material:

- A new HTTPS connection over TCP needs two round trips (TCP plus TLS 1.3) before the request; only a
  resumed session or QUIC reaches one RTT, and 0-RTT data carries a replay risk.
- HTTP/2 removes HTTP-level head-of-line blocking but keeps TCP-level blocking; HTTP/3 removes the
  transport-level blocking between streams.
- `no-cache` permits storage with mandatory validation; `no-store` forbids storage. `s-maxage`
  applies to shared caches and implies revalidation semantics there.
- Cookies are not scoped by port, and `Path` is not a security boundary. `SameSite=None` requires
  `Secure`, and `Lax` is the browser default when the attribute is omitted.
- CORS does not prevent a simple cross-origin request from reaching the server; it controls whether
  script can read the response. `Access-Control-Allow-Origin: *` is invalid with credentials.
- A CNAME cannot coexist with the mandatory NS and SOA records at a zone apex; flattening is a
  provider feature.
- DNSSEC signs data and does not encrypt queries; DoH hides the query from the network path.
- TLS 1.3 encrypts the certificate; SNI remains visible in the ClientHello unless Encrypted Client
  Hello is in use. HSTS does not protect the first request unless the host is preloaded.
- 301 and 302 may change a POST to GET when followed; 307 and 308 must preserve the method.
- 422 is defined by WebDAV (RFC 4918), not by RFC 9110 as a general validation code.
- `github.io` is a public suffix, so two `github.io` subdomains are not the same site.
- LCP stops updating after the first user input, and INP replaced First Input Delay in March 2024.

## 5. Deliverable status

| Item | Status | Notes |
| :--- | :--- | :--- |
| `index.html` | Rewritten | Neutral overview, coverage notes, links preserved, project card added |
| Lessons 1 to 10 | Rewritten | Numbered sections, failure modes, references, 7 to 8 review questions each, lab preserved |
| `README.md` | Rewritten | Purpose, prerequisites, contents, study sequence, verification status |
| `AUDIT.md` | Rewritten | This document |
| `PROJECT.md` | Added | Project brief and acceptance criteria |
| `01 — Core Lessons/web-styles.css` | Unchanged | Existing shared stylesheet used by the lessons |
| `02 — Practice & Challenges/` | Unchanged | 20 quiz questions, 10 bug-hunt cases, header builder not rewritten in this pass |
| `03 — Interview Prep/` | Unchanged | Two 100-question banks, not rewritten in this pass |
| `04 — Runnable Capstone/` | Absent | The project is specified in `PROJECT.md`; there is no starter code or runnable test suite |

## 6. Verification performed

The following checks were run from PowerShell on the lesson files after the rewrite:

1. Document structure: each of the 10 lessons starts with `<!DOCTYPE html>`, contains a `lang`
   attribute, `<meta charset="UTF-8">`, a `<title>`, the shared stylesheet link, and ends with
   `</html>` after trimming whitespace. Result: 10 of 10 passed.
2. Element balance: opening and closing `<section>` counts match in every lesson; `<script>` and
   `</script>` counts match in every lesson. Result: balanced in all 10.
3. Inline script syntax: each lesson's single inline `<script>` block was extracted and checked with
   `node --check`. Result: exit code 0 for all 10.
4. Lab wiring: duplicate `id` values were counted, and every `document.getElementById("...")`
   reference was compared with the declared IDs. Result: no duplicate IDs and no unresolved
   references in any lesson.
5. Interview banks: loaded with Node.js `require`. Result: basic bank length 100 with IDs 1 to 100;
   advanced bank length 100 with IDs 101 to 200.
6. Local link targets: every relative `href` in `index.html` and in the lesson top and bottom
   navigation was URL-decoded, resolved against its file location, and tested for existence. Result:
   all targets existed, including the 10 lessons, the practice file, the two interview banks, and the
   three Markdown documents.

Example commands (the extraction scripts are omitted; these are the essential checks):

```powershell
node --check <extracted-inline-script.js>
node -e "const a=require('./03 — Interview Prep/1. HowTheWebWorksBasic.js'); console.log(a.length, a[0].id, a.at(-1).id);"
```

## 7. Not verified

- The platform content index, platform build, platform verification command, and platform tests were
  not run; the module was scoped out of platform work.
- No browser run or screenshot inspection was performed. The labs were not exercised interactively,
  so their rendered behavior is inferred from the preserved markup and a syntax check of the script.
- No link sweep or HTTP status check was performed for the external references; the URLs were
  transcribed from the cited specifications and MDN.
- No automated accessibility audit, print-layout check, or responsive-breakpoint check was performed.
- The lesson review questions have no answer key; the graded practice questions live in the practice
  arcade, which was not modified.
- The practice arcade and interview banks were not checked against the rewritten lessons; their
  content may disagree with a corrected statement until they are revised in a separate pass.

## 8. Known gaps and decisions

| Gap | Decision |
| :--- | :--- |
| No runnable capstone directory with starter code and tests | Deferred. `PROJECT.md` defines the brief and acceptance criteria; a starter project and test harness would be a new deliverable. |
| Practice arcade and interview banks not rewritten | Deferred. The brief scoped the rewrite to lessons and module documentation. |
| Real-time protocol coverage is comparative, not implementation-level | Deferred. WebRTC signaling and codec details belong to a dedicated module. |
| No coverage of HTTP/2 or HTTP/3 server configuration | Out of scope. The lessons explain behavior, not vendor configuration. |
| Browser-policy statements change over time | Documented as policy and dated context where relevant; recheck MDN and browser release notes before relying on a default. |
