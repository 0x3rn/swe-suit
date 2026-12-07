# Module 05 Project — Page-load diagnostic report

## 1. Context

A browser navigation crosses URL parsing, DNS, transport, TLS, HTTP, caching, and rendering. When a
page is slow or fails, the cause is often in a layer that the application code does not control. This
project asks for a diagnostic report on one real page load, based on evidence from browser developer
tools rather than on assumptions about the network.

The report is a written document with captured evidence. No application server, build step, or
account is required. Any public HTTPS page can be used, provided it does not require credentials or
personal data. A page that fails (for example, an expired certificate or a blocked CORS request) is
also acceptable and may produce a stronger report.

## 2. Functional requirements

The report must contain the following sections.

1. **Target and method.** The URL, the date and time of the capture, the browser and version, the
   operating system, the network type, and whether the cache was disabled and throttling applied.
2. **Navigation sequence.** The stages observed for this page: URL and HSTS behavior, DNS, connection
   type and protocol, TLS result, HTTP version, redirects, status code, and the final response.
3. **Network waterfall.** A table or screenshot-derived table of the five largest requests with the
   phases defined in Lesson 10: queueing or stalled, DNS, initial connection, SSL, waiting (TTFB), and
   content download. Identify the request that most affects the largest content.
4. **Caching analysis.** For the HTML document and at least two subresources, record the
   `Cache-Control`, `ETag`, `Last-Modified`, `Age`, and `Vary` fields, and classify each response as
   fresh, stale with revalidation, `no-store`, or not cached.
5. **Security and policy observations.** Record the presence or absence of
   `Strict-Transport-Security`, `Content-Security-Policy`, `X-Content-Type-Options`,
   `Referrer-Policy`, and `Cross-Origin-Opener-Policy` / `Cross-Origin-Embedder-Policy` on the
   document. State the certificate issuer and validity period from the browser's certificate viewer.
6. **One improvement.** Propose one change that would reduce a measured cost or remove a risk. The
   proposal must name the lesson and the specification or documentation that supports it, state the
   expected effect, and state how the effect would be measured.
7. **Limitations.** State what the capture does not show: for example, a single run, a warm cache, a
   corporate proxy, a CDN edge close to the tester, or a browser extension that altered the response.

## 3. Constraints

- Use a public URL. Do not publish data from an authenticated session, and redact cookies, tokens,
  and personal identifiers from screenshots or exported files.
- Capture at least two runs: one with the cache disabled (cold) and one with the cache enabled (warm).
  Report which run each observation comes from.
- Do not invent measurements. If a phase is not visible in the tool, write that it is not visible and
  explain why.
- The report must be reproducible from the recorded browser, network, and cache settings.

## 4. Deliverables

- `report.md` (or an equivalent document) containing the seven required sections.
- A HAR file or the DevTools export that supports the waterfall claims. If the HAR contains
  sensitive headers, remove them before submitting.
- An optional one-page summary of the improvement proposal.

## 5. Acceptance criteria

Each criterion is a check that a reviewer can perform against the deliverables.

- [ ] **AC1 — Identity.** The report names the URL, date and time with time zone, browser and version,
      operating system, network type, cache state, and throttling settings.
- [ ] **AC2 — Sequence.** The report lists the stages in the order of Lesson 1 and states the DNS
      result, the transport protocol (TCP or QUIC), the negotiated HTTP version, and the final status
      code. An unknown value is marked as unknown rather than guessed.
- [ ] **AC3 — Waterfall evidence.** At least five requests are reported with TTFB and content-download
      values, and the request most associated with the largest content is identified. The values
      match the supplied HAR export.
- [ ] **AC4 — Caching classification.** For the document and two subresources, the recorded fields are
      consistent with the classification: `no-store` is not classified as revalidation,
      `no-cache` is not classified as &quot;do not store&quot;, and a 304 is identified as a
      revalidation result rather than a fresh full response.
- [ ] **AC5 — Security headers.** The report distinguishes present from absent headers and does not
      claim that a missing CORS header is a defect for a top-level document navigation. The
      certificate issuer and validity dates are recorded from the certificate viewer.
- [ ] **AC6 — Improvement.** The proposal names a measurable cost, cites the lesson and a source, and
      describes a before-and-after measurement. A proposal that cannot be measured is marked as a
      hypothesis.
- [ ] **AC7 — Limitations.** The report states at least two limits of the capture, such as a single
      sample, a nearby CDN edge, a warm cache, or a proxy.
- [ ] **AC8 — Redaction and honesty.** No cookies, tokens, or personal data appear in the report or
      the export. Every measurement is traceable to the export or to a named tool panel; no value is
      invented.
- [ ] **AC9 — Reproducibility.** A reviewer can repeat the capture using the recorded settings and
      obtain the same protocol, status, and cache classifications.

## 6. Suggested method

1. Open DevTools, select the Network panel, and enable &quot;Disable cache&quot;.
2. Apply a throttling profile that matches the intended audience, and record it.
3. Navigate to the URL, wait for the load event, and export a HAR file.
4. In the same session, open the Security panel and inspect the certificate chain and validity.
5. Disable throttling, clear the cache setting, reload, and record the warm behavior for the document
   and one subresource.
6. Record the request waterfall for the largest requests and identify the phase that dominates.
7. Write the report and check each acceptance criterion before submission.

## 7. Rubric

| Criterion | Weight | Coaching point | Lesson |
| :--- | :--- | :--- | :--- |
| AC1 Identity | 5 | A report without environment details cannot be reproduced. | 1 |
| AC2 Sequence | 15 | Distinguish what was observed from what was inferred. | 1, 2, 5, 6 |
| AC3 Waterfall | 20 | Use TTFB and content download separately; connection setup is not TTFB. | 10 |
| AC4 Caching | 20 | `no-cache` requires validation; `no-store` forbids storage. | 9 |
| AC5 Security | 15 | Evaluate each header against the resource it protects. | 6, 8 |
| AC6 Improvement | 15 | A change needs a measurement plan, not only a recommendation. | 9, 10 |
| AC7 to AC9 | 10 | Limitations, redaction, and reproducibility are part of the evidence. | All |

A passing report meets AC1 to AC7 and AC9. AC8 is mandatory: fabricated or unredacted evidence fails
the project regardless of the other scores.
