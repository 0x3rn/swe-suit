# Audit — 11 Spring Boot

Audit date: 2026-12-22 (lessons and index), 2026-12-23 (module documents)
Auditor: agent-led documentation rebuild; no independent human review
Scope: the twelve core lessons, `index.html`, `README.md`, `AUDIT.md` and `PROJECT.md`
Standard: `_PLATFORM/CONTENT_STANDARD.md`
Out of scope: `_PLATFORM`, the platform build and tests, `02 — Practice & Challenges`,
`03 — Interview Prep`, `01 — Core Lessons/spring-styles.css`

## 1. Files reviewed and changed

| File | State | Notes |
| --- | --- | --- |
| `01 — Core Lessons/1`–`12` (twelve HTML files) | Rewritten | Moved to the documentation skeleton; demo markup, IDs, stylesheet and previous/next links preserved. |
| `index.html` | Rewritten | Purpose, prerequisites, outcomes, lesson table, coverage notes, out-of-scope list, document links. |
| `README.md` | Rewritten | Contents, usage, documentation checked, coverage matrix, gaps, verification, unverified items. |
| `AUDIT.md` | Rewritten | This file. |
| `PROJECT.md` | Added | Practice brief and capstone brief with acceptance criteria and lesson mapping. |
| `spring-styles.css` | Unchanged | Visual design preserved. |
| `02 — Practice & Challenges/`, `03 — Interview Prep/` | Unchanged | Out of scope; retain earlier version labels and wording. |

## 2. Corrections made

| Area | Previous state | Correction |
| --- | --- | --- |
| Coverage claim | The old `AUDIT.md` presented a verification scope without an explicit coverage matrix or gaps, and the old `README.md` described the module as "zero-setup" and "100% offline" and "analogy-driven". | Rewritten as a scoped coverage matrix with gaps and decisions. Marketing phrasing and the analogy-led framing were removed from the module overview. |
| Framework versions | The old overview named Spring Boot 3.5, 4.0 and 4.1. | Lessons and index are dated to the 2026-12-22 documentation: Spring Boot 4.2.0, Framework 7.1, Security 7.2, Data JPA 4.2, Spring AI 2.1. Earlier releases appear only as historical context. |
| Voice and definitions | Lessons used second-person narration, exclamation marks and unresolved acronyms. | Neutral instructional voice; every term and acronym is expanded on first use; a `Scope:` paragraph opens each lesson. |
| Marketing and absolute claims | Slide-style claims without a source or measurement. | Removed or replaced with the documented rule and its condition. Where a figure is a model value in a demonstration, the lesson says so. |
| Transaction boundaries | Self-invocation and proxy limits were understated. | Lesson 5 states that `@Transactional` is applied by a proxy, so self-invocation, private and final methods bypass it. |
| Lazy loading and `open-in-view` | Not treated as a failure mode. | Lesson 5 lists lazy loading outside a transaction, N+1 queries, and entity exposure as failure modes. |
| Security defaults | Filter order and default-deny rules were simplified. | Lesson 6 describes the `SecurityFilterChain` order, default-deny, JWT verification, CORS and CSRF interaction. |
| `ddl-auto` and Actuator exposure | Presented as configuration options. | Lessons 5 and 11 name `ddl-auto=update` in production and publicly exposed Actuator endpoints as failure modes. |
| Virtual threads | "Virtual threads make all I/O non-blocking". | Lesson 7 states that virtual threads remove thread-per-request cost, not blocking itself, and that carrier-thread pinning can still occur for native and class-loading frames. |
| Structured documentation | The module had no `PROJECT.md` and no review questions. | `PROJECT.md` added; each lesson has a failure-modes section, references and 5–8 review questions. |

## 3. Verification performed

- `node apply-lessons.mjs --track backend --module "11 — Spring Boot" --no-build --no-report`
  reports **0 errors and 0 warnings** for the module.
- A preservation check against git `HEAD`: all twelve lessons keep every element ID, the stylesheet
  link, and the interactive demo classes; each inline script still calls `getElementById` on the
  same identifiers and registers the same event types. Script message text was edited where it
  contained promotional wording. Result: 0 structural problems.
- Local links: every lesson-to-lesson and lesson-to-index link in the previous/next chain resolves,
  and the twelve lesson links in `index.html` resolve.
- The twelve inline scripts parse, and every `getElementById` target exists in its page.
- External documentation pages were accessed during the rewrite on 2026-12-22 (listed in
  `README.md`); the integrator did not repeat a URL status sweep.

## 4. Not verified

| Item | Why unverified | What would verify it |
| --- | --- | --- |
| Compilation of the Java examples | No JDK, Maven or Gradle was installed on the authoring host. | Build the snippets with JDK 25 and Spring Boot 4.2.0 BOM. |
| Runtime behaviour of persistence, security, messaging, Spring AI and Testcontainers examples | No database, broker, identity provider or container runtime was available. | Run the examples against the documented services and record outputs. |
| Demonstration behaviour in a browser | Only static checks of script syntax and element identifiers were run. | Open each lesson in Chromium, Firefox and WebKit and exercise the controls. |
| Reference page content after the rewrite date | Documentation pages change; only status and consulted passages were checked. | Re-read the cited sections against the cited versions. |
| Practice arcade and interview banks | Out of scope by instruction; they retain older version labels and simplified claims. | A separate documentation-standard pass. |
| W3C HTML conformance | Not run. | Run the Nu HTML Checker on every file. |
| Independent review | One agent wrote the lessons; the integrator wrote the module documents. | A second reviewer reads each lesson against the cited reference. |

## 5. Known limitations

- The lessons summarize framework behavior at the depth needed to read and review a service. They do
  not replace the reference documentation for a specific version.
- Spring AI and virtual threads move quickly; both are pinned to the versions named above and the
  lessons label experimental or preview behavior where it applies.
- The module documents were completed after the lesson pass. Where a detail of the rewrite process
  was not recorded by the lesson pass, this audit states only what could be re-checked.
