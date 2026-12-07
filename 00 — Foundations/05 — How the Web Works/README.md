# Module 05 — How the Web Works

This module explains the protocols and browser mechanisms between submitting a URL and seeing a
rendered page. It is part of the Foundations track (00) and is written as sequential study material:
each lesson defines its terms, cites the sources for its claims, and ends with review questions.

## Prerequisites

- Basic HTML, CSS, and JavaScript syntax.
- Familiarity with browser developer tools (opening the Network and Console panels).
- No prior networking knowledge is assumed. Every protocol and acronym that the lessons rely on is
  defined on first use.

## How to use the module

1. Open `index.html` in a current browser. The lessons are static HTML files; no build step or server
   is required.
2. Read Lessons 1 to 10 in order. Lesson 1 is the overview; each later lesson examines one layer.
3. Complete the interactive lab in each lesson. The labs are self-contained simulations and do not
   send network requests.
4. Use `02 — Practice & Challenges/interactive-web-challenges.html` for a 20-question quiz, a
   10-level bug hunt, and a Cache-Control / Set-Cookie / CORS header builder.
5. Use `03 — Interview Prep/` for two 100-question banks. The files are CommonJS modules; each can be
   loaded with Node.js or read as source.

## Contents

### `01 — Core Lessons/`

| File | Topic |
| :--- | :--- |
| `1. whatHappensWhenYouTypeAUrlEndToEnd.html` | Navigation overview: URL parsing and HSTS, DNS, TCP and QUIC, TLS 1.3, HTTP exchange, parsing and rendering |
| `2. dnsDomainsRecordsCachingAndPropagation.html` | Resolver chain, record types and zone rules, TTL and negative caching, anycast, DNSSEC, DoT and DoH |
| `3. urlsUrisSchemesOriginsAndPercentEncoding.html` | URL and URI syntax, request targets, percent-encoding and IDNA, origins, sites, and the Public Suffix List |
| `4. httpMethodsStatusCodesHeadersAndContentNegotiation.html` | Methods and their properties, status codes, header fields, content negotiation, and compression |
| `5. http11Http2AndHttp3QuicEvolution.html` | HTTP/1.1 pipelining, HTTP/2 multiplexing and HPACK, TCP head-of-line blocking, QUIC, QPACK, and migration |
| `6. httpsTls13CertificatesAndPublicKeyInfrastructure.html` | HTTPS properties, TLS 1.3 handshake, forward secrecy, X.509 validation, ACME, CT, and HSTS |
| `7. cookiesSessionsStorageAndSameSiteModel.html` | Cookie attributes and scope, prefixes, SameSite and CSRF, sessions, and browser storage APIs |
| `8. sameOriginPolicyCorsPreflightAndWebSecurityHeaders.html` | Same-origin policy, simple and preflighted CORS, credentials and wildcards, and response security headers |
| `9. cachingCdnsEtagsRevalidationAndReverseProxies.html` | Freshness, Cache-Control, validators, Vary, CDN cache keys, purging, and deployment |
| `10. browserRenderingPipelineRealTimeProtocolsAndDevtools.html` | Style, layout, paint, and compositing; script loading; performance metrics; SSE, WebSocket, WebRTC; DevTools waterfall |

### `02 — Practice & Challenges/`

`interactive-web-challenges.html` contains three independent tabs:

- a 20-question multiple-choice quiz with explanations;
- a 10-level bug hunt;
- a header builder that generates and audits `Cache-Control`, `Set-Cookie`, and CORS output.

### `03 — Interview Prep/`

- `1. HowTheWebWorksBasic.js`: 100 questions, identifiers 1 to 100.
- `2. HowTheWebWorksAdvanced.js`: 100 questions, identifiers 101 to 200.

Both files export an array of objects with `id`, `topic`, `question`, and `answer` fields.

## Study sequence

| Session | Lessons | Interview bank |
| :--- | :--- | :--- |
| 1 | 1 to 3 | Basic questions 1 to 30 |
| 2 | 4 and 5 | Basic questions 31 to 50 |
| 3 | 6 to 8 | Basic questions 51 to 80 |
| 4 | 9 and 10 | Basic questions 81 to 100 |
| 5 | Practice arcade | Advanced questions 101 to 200 |

The sequence is a suggestion. The lessons state their own prerequisites in the scope paragraph at the
top of each page.

## Project

`PROJECT.md` contains the module project: a diagnostic report on one real page load, with functional
requirements, constraints, and acceptance criteria.

## Sources and coverage

Each lesson lists its sources in a References section. The primary sources across the module are
RFC 9110, RFC 9111, RFC 9112, RFC 9113, and RFC 9114 for HTTP; RFC 8446, RFC 5280, RFC 8555, and
RFC 6797 for TLS and certificates; RFC 1034, RFC 1035, RFC 2308, and RFC 8484 for DNS; RFC 6265 and
its revision for cookies; and the WHATWG URL, Fetch, and HTML Living Standards for URL parsing,
CORS, origins, storage, and server-sent events.

`AUDIT.md` records the coverage matrix, the known gaps, and the checks performed on this pass.

## Verification status

The lesson pages were checked for the following on this pass:

- valid document structure: doctype, `lang`, charset, title, stylesheet link, and a single closing
  `</html>` per file;
- balanced `<section>` and `<script>` elements;
- inline lab scripts parse with `node --check`;
- every `getElementById` call in a lab script has a matching element ID, with no duplicate IDs.

The platform content index, platform verification command, and automated test suite were not run for
this module. Browser-based link checking and visual inspection were not performed. See `AUDIT.md`
for the exact commands and results.
