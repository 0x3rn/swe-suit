# Content and coverage audit — Frontend Performance

Audit date: 2026-12-07. Scope: `index.html`, the ten lessons in `01 — Core Lessons/`, `README.md`, and `PROJECT.md`. The practice file and the two interview banks are outside this audit and are not described as verified content.

## 1. Structure and voice

Every lesson follows the same skeleton: title, scope, numbered sections and subsections, a failure-modes section, references, review questions, and previous/next navigation. Every lesson keeps the shared style sheet and the original element identifiers.

| Lesson | Numbered sections | Subsections | References | Review questions | Failure modes |
|---|---:|---:|---:|---:|---|
| 1. Core Web Vitals and measuring performance | 8 | 9 | 9 | 8 | Yes |
| 2. The critical rendering path and the network | 8 | 11 | 9 | 8 | Yes |
| 3. Largest Contentful Paint and its subparts | 7 | 9 | 8 | 8 | Yes |
| 4. Interaction to Next Paint and main-thread work | 10 | 11 | 8 | 8 | Yes |
| 5. Cumulative Layout Shift and visual stability | 8 | 17 | 8 | 8 | Yes |
| 6. JavaScript bundle size, code splitting, and tree shaking | 8 | 19 | 9 | 8 | Yes |
| 7. Images, fonts, video, and static assets | 7 | 13 | 9 | 8 | Yes |
| 8. React and Next.js rendering performance | 9 | 17 | 9 | 8 | Yes |
| 9. HTTP caching, CDNs, and offline behaviour | 8 | 16 | 9 | 8 | Yes |
| 10. Profiling, memory leaks, RUM, and performance budgets | 8 | 22 | 9 | 8 | Yes |
| **Total** | **81** | **144** | **87** | **80** | **10/10** |

The overview links to all ten lessons, the practice file, and both interview banks. It states prerequisites, learning outcomes, a consolidation exercise with acceptance criteria, a coverage table, and the out-of-scope topics.

Voice checks, applied to prose with code and preformatted blocks excluded:

- 0 exclamation marks.
- 0 occurrences of the contracted first-person hortative.
- 0 occurrences of the banned marketing adjectives listed in `CONTENT_STANDARD.md`.
- No rhetorical questions in lesson prose; questions appear only in the review sections.
- No analogies and no first-person narration.
- Code examples state their effect, and the three scripted demonstrations were executed to confirm the output text.

## 2. Coverage matrix

Status values: **Covered** means the lesson teaches the mechanism and its failure modes; **Covered in part** means the mechanism is taught but an adjacent area is deliberately excluded; **Out of scope** means the topic is excluded and named in the overview.

| Documentation area | Authoritative source | Lesson | Status |
|---|---|---|---|
| Web Vitals definitions, thresholds, lifecycle, 75th percentile | web.dev Web Vitals | 1 | Covered |
| CrUX, RUM, lab tools, field and lab differences | web.dev, Chrome UX Report docs | 1, 10 | Covered |
| LCP definition, candidate elements, size rules | web.dev LCP, W3C LCP | 3 | Covered |
| LCP subparts and optimisation order | web.dev Optimize LCP | 3 | Covered |
| INP, interaction phases, thresholds | web.dev INP, W3C Event Timing | 4 | Covered |
| Long tasks, yielding, scheduling APIs | web.dev, MDN `Scheduler.yield` | 4 | Covered |
| Long Animation Frames attribution | Chrome for Developers | 4 | Covered in part (Chromium only) |
| CLS scoring, session windows, expected shifts | web.dev CLS, WICG Layout Instability | 5 | Covered |
| Font and media space reservation | web.dev, MDN | 5, 7 | Covered |
| Critical rendering path and render blocking | MDN, Lighthouse docs | 2 | Covered |
| Resource hints, fetch priority, speculation rules | web.dev, MDN | 2 | Covered |
| HTTP/2, HTTP/3, QUIC, compression | RFC 9113, RFC 9114, RFC 9000, RFC 7932, RFC 8878 | 2 | Covered in part (no server configuration) |
| JavaScript cost, code splitting, tree shaking | web.dev, webpack, React, Next.js | 6 | Covered |
| Bundle measurement and CI size limits | webpack, size-limit, Lighthouse CI | 6, 10 | Covered |
| Image formats, responsive images, lazy loading | MDN, web.dev | 7 | Covered in part (no image pipeline implementation) |
| Web font loading and metric matching | web.dev, MDN | 7 | Covered |
| Video versus animated GIF, captions | MDN | 7 | Covered in part (no encoding pipeline) |
| `content-visibility`, containment, compositing hints | MDN | 7 | Covered |
| React render and commit, hydration | React documentation | 8 | Covered |
| Server Components, client boundaries, serialisation | React documentation | 8 | Covered |
| Data-fetching waterfalls, streaming, prefetching | React, Next.js documentation | 8 | Covered |
| Re-renders, memoisation, React Compiler, transitions | React documentation | 8 | Covered in part (no compiler migration guide) |
| Virtualisation and accessible long lists | React documentation, library docs | 8 | Covered in part (libraries named, not configured) |
| HTTP caching, validators, directives | RFC 9111, RFC 5861, MDN | 9 | Covered |
| CDN behaviour, cache keys, purging | MDN, web.dev | 9 | Covered in part (no vendor configuration) |
| Back/forward cache eligibility and measurement | web.dev, Chrome for Developers | 9 | Covered |
| Service worker lifecycle and caching strategies | MDN, web.dev | 9 | Covered in part (Workbox excluded) |
| Performance panel, trace reading, throttling | Chrome DevTools docs | 10 | Covered |
| Heap snapshots, detached nodes, leak patterns | Chrome DevTools docs | 10 | Covered |
| RUM collection, attribution, percentiles | web.dev, web-vitals library | 1, 10 | Covered |
| Lighthouse CI and size budgets | Lighthouse CI, size-limit, web.dev | 10 | Covered |

Deliberately out of scope, as stated in `index.html`: backend and database optimisation beyond TTFB, native and desktop application performance, WebGL and WebGPU, WebAssembly performance, media streaming protocols and DRM, vendor-specific RUM and experimentation configuration, Workbox APIs, and general CSS architecture.

## 3. Claim verification

Thresholds and definitions were checked against the cited sources on 2026-12-07. The lessons avoid benchmark numbers that depend on a particular device, network, or codebase.

| Claim | Value stated in the lessons | Source |
|---|---|---|
| LCP good, needs improvement, poor | ≤ 2.5 s, 2.5–4.0 s, > 4.0 s | [web.dev LCP](https://web.dev/articles/lcp), [Web Vitals](https://web.dev/articles/vitals) |
| INP good, needs improvement, poor | ≤ 200 ms, 200–500 ms, > 500 ms | [web.dev INP](https://web.dev/articles/inp) |
| CLS good, needs improvement, poor | ≤ 0.1, 0.1–0.25, > 0.25 | [web.dev CLS](https://web.dev/articles/cls) |
| Percentile and segmentation | 75th percentile of page loads, mobile and desktop | [web.dev Web Vitals](https://web.dev/articles/vitals) |
| TTFB guidance | good ≤ 0.8 s, poor > 1.8 s, not a Core Web Vital | [web.dev TTFB](https://web.dev/articles/ttfb) |
| FCP guidance | good ≤ 1.8 s, poor > 3.0 s | [web.dev FCP](https://web.dev/articles/fcp) |
| INP replaced FID | 12 March 2024 | [web.dev INP](https://web.dev/articles/inp) |
| INP outlier rule | one highest interaction ignored per 50 interactions | [web.dev INP](https://web.dev/articles/inp) |
| LCP subpart shares | TTFB ~40%, load delay <10%, load duration ~40%, render delay <10% | [web.dev Optimize LCP](https://web.dev/articles/optimize-lcp) |
| LCP subparts are additive | no gaps or overlap; sum equals LCP | [web.dev Optimize LCP](https://web.dev/articles/optimize-lcp) |
| CLS session window | maximum 5 s, gaps under 1 s | [web.dev CLS](https://web.dev/articles/cls) |
| Recent-input exclusion | 500 ms after discrete input; continuous gestures do not qualify | [web.dev CLS](https://web.dev/articles/cls) |
| Layout shift score | impact fraction × distance fraction | [web.dev CLS](https://web.dev/articles/cls) |
| Long task threshold | 50 ms | [web.dev Long tasks](https://web.dev/articles/long-tasks-devtools) |
| LoAF support | Chromium 123+; check Firefox and Safari support at implementation time | [Chrome LoAF](https://developer.chrome.com/docs/web-platform/long-animation-frames) |
| `scheduler.yield()` support | limited availability, not Baseline | [MDN Scheduler.yield](https://developer.mozilla.org/en-US/docs/Web/API/Scheduler/yield) |
| Lighthouse DOM thresholds | warning above ~800 body nodes, error above ~1,400 | [Lighthouse DOM size](https://developer.chrome.com/docs/lighthouse/performance/dom-size) |
| bfcache blockers | `unload` listener, `Cache-Control: no-store`, open connections | [web.dev bfcache](https://web.dev/articles/bfcache) |
| Speculation Rules support | Chromium only, not Baseline | [MDN Speculation Rules API](https://developer.mozilla.org/en-US/docs/Web/API/Speculation_Rules_API) |
| `fetchpriority` support | Baseline October 2024 | [MDN fetchpriority](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/fetchpriority) |
| `content-visibility` support | Baseline September 2024 | [MDN content-visibility](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/content-visibility) |
| AVIF support | current Chrome, Edge, Firefox, Opera, Safari; fallback still recommended | [MDN image formats](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types) |
| React 19 stable | 5 December 2024 | [React 19 release](https://react.dev/blog/2024/12/05/react-19) |
| React Compiler 1.0 | 16 October 2025 | [React Conf 2025 recap](https://react.dev/blog/2025/10/16/react-conf-2025-recap) |
| Next.js documentation version | 16.5.0 at audit time | [Next.js App Router docs](https://nextjs.org/docs/app) |
| CrUX window | 28-day rolling window | [Chrome UX Report](https://developer.chrome.com/docs/crux) |
| HTTP caching and stale extensions | RFC 9111 and RFC 5861 | [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html), [RFC 5861](https://www.rfc-editor.org/rfc/rfc5861.html) |

The Lighthouse CI configuration in lesson 10 is labelled as an example. Its numeric limits are illustrative and are not presented as recommendations for every site.

## 4. Reference link check

`node verify-content.mjs --links` checks every external `<a>` in the overview and the ten lessons. On 2026-12-07, 75 of 75 URLs returned an HTTP status in the 2xx or 3xx range after redirects. Reachability does not prove that a page still contains the cited statement; the statements above were checked against the page content during the same pass.

## 5. Known gaps and decisions

| Gap | Decision | Reason |
|---|---|---|
| Practice quiz, bug hunt, telemetry inspector, and interview banks contain legacy voice and unverified claims | Defer; label them as supporting material | Rewriting them is outside this pass and would expand the audit to files the task did not assign |
| No `04 — Runnable Capstone` directory | Defer; provide a consolidation exercise in `index.html` | A runnable capstone needs starter files and executable acceptance tests, which are a separate deliverable |
| Interactive demonstrations were rendered in headless Chrome, but clicks and focus were not scripted | Manual browser, keyboard, and accessibility check required before release | The layout and initial output were inspected in Chrome 158; the interaction logic was executed with a DOM stub. Focus order and screen-reader behaviour were not tested |
| Browser support statements are date-sensitive | Recheck at implementation time | Support changes faster than the audit cycle; each lesson links to compatibility documentation |
| No automated accessibility audit of the lesson pages | Not run | The pages use semantic headings, tables, labels, a skip link, and `aria-live` outputs, but no axe or manual screen-reader pass was performed |
| No visual regression or pixel comparison | Not run | The style sheet and structure were preserved, but the rewrite was not compared screenshot by screenshot |
| Platform content-index rebuild, platform `verify`, and platform application tests | Not run, by instruction | They are outside this module and were explicitly excluded from the task |
| Field data for a specific site not collected | Not applicable | The module teaches the methodology; no site was supplied for a CrUX or RUM measurement |
| No framework coverage other than React and Next.js | Out of scope | The module title and lesson 8 scope name React and Next.js; Vue, Angular, and Svelte are not covered |
| Image and video encoding pipelines not implemented | Out of scope | The lessons describe format selection and delivery; an encoder/CDN pipeline is infrastructure work |

## 6. Changes in this pass

- Rewrote `index.html` as a module overview with purpose, prerequisites, outcomes, lesson table, supporting assets, a consolidation exercise, a coverage table, out-of-scope notes, and demonstration notes. All original lesson, practice, and interview links are retained.
- Rewrote all ten lessons to the documentation standard: numbered sections and subsections, neutral voice, definitions, tables, code examples, failure modes, authoritative references, and eight review questions each.
- Preserved all original demonstration identifiers (`lcpIn`, `inpIn`, `clsIn`, `cwvOut`, `s1`–`s4`, `lcpOut`, `blockBtn`, `yieldBtn`, `tapBtn`, `inpOut`), the inline scripts, and the previous/next navigation.
- Preserved the shared style sheet's layout, components, and variables. Changed the link colour from the legacy bright green to the theme accent so that links meet contrast on white, and added a lesson-scoped `pre code` colour rule so that code remains readable on the dark preformatted background. Corrected the demonstration buttons' text colours so that every label is visible.
- Reworked the demonstration output text to remove exclamations and grading symbols while keeping the threshold logic and the blocking/yielding comparison.
- Corrected claims that were not supported by the current documentation or that used unverified ratios and counts, including the LCP subpart percentages, the INP outlier rule, the bfcache blockers, the LoAF and scheduler support status, and the bundle and image size claims.
- Replaced the previous full-coverage claim in the README and audit with a scoped coverage matrix and a gaps table.
- Added `PROJECT.md` and `verify-content.mjs`.
