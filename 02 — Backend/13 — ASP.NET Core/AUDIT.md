# Audit — 13 ASP.NET Core

Audit date: 2026-12-23 (lesson and index rewrite), 2026-12-24 (module document completion)
Auditor: agent-led documentation rebuild; no independent human review
Scope: the twelve core lessons, `index.html`, `README.md`, `AUDIT.md` and `PROJECT.md`
Standard: `_PLATFORM/CONTENT_STANDARD.md`
Out of scope: `_PLATFORM`, the platform build and tests, `02 — Practice & Challenges`,
`03 — Interview Prep`, `01 — Core Lessons/aspnet-styles.css`

## 1. Files reviewed and changed

| File | State | Notes |
| --- | --- | --- |
| `01 — Core Lessons/1`–`12` (twelve HTML files) | Rewritten | Documentation skeleton; element IDs, demo markup, inline scripts, stylesheet and previous/next links preserved byte-for-byte. |
| `index.html` | Rewritten | Purpose, prerequisites, outcomes, lesson table, practice assets, coverage notes, out-of-scope list, document links. |
| `README.md` | Rewritten | Contents, usage, documentation checked with versions and dates, coverage matrix, gaps and decisions, verification, not verified. |
| `AUDIT.md` | Rewritten | This file. The previous version opened with "Official Documentation Verification Scope" and an automated checklist without a coverage matrix, gap decisions or an unverified list. |
| `PROJECT.md` | Added | Practice brief and capstone brief with observable acceptance criteria mapped to lessons. |
| `aspnet-styles.css` | Unchanged | Visual design preserved. |
| `02 — Practice & Challenges/`, `03 — Interview Prep/` | Unchanged | Existing supporting assets; not rewritten. |

## 2. Corrections made

| Area | Previous state | Correction |
| --- | --- | --- |
| Coverage claim | The old audit listed versions without scoping coverage or recording gaps. | Replaced with a coverage matrix scoped to the twelve lessons and an explicit gap list with decisions. |
| Version framing | Lessons mixed ASP.NET Core 10 and 11 features without marking which release introduced them. | Every feature is attributed to .NET 10 LTS or .NET 11, with the release-note reference. .NET 11 items are identified as such. |
| Middleware order | Order presented as a list to memorise. | Lesson 1 explains the order as a consequence of each component's dependency on the previous one (exception handling, HSTS, HTTPS redirection, routing, CORS, authentication, authorization, endpoints). |
| Service lifetimes | Captive dependencies described loosely. | Lesson 2 defines a captive dependency (a singleton holding a scoped service), and why validation on build and `ValidateScopes` catch it in Development only. |
| `DbContext` concurrency | Implied a `DbContext` could be shared. | Lesson 6 states that `DbContext` is not thread-safe and must not be used concurrently; `IDbContextFactory` is named for parallel work. |
| Validation | Built-in minimal API validation described as automatic for every case. | Lesson 4 distinguishes .NET 10 built-in validation, .NET 11 asynchronous validation, and what still requires an explicit call. |
| Authentication | JWT bearer presented as the only scheme. | Lesson 5 distinguishes cookie authentication, bearer tokens, OpenID Connect, the BFF pattern and passkeys, and states that antiforgery applies to cookie-authenticated state changes. |
| Failure modes | Missing. | Each lesson lists concrete defects: production exception page, `EnsureCreated` instead of migrations, overposting, missing endpoint authorization, CORS misconfiguration, hosted-service crash stopping the host. |
| Voice | Second-person narration, exclamation marks and marketing adjectives in the old lessons. | Neutral instructional voice; terms and acronyms expanded on first use; review questions in place of rhetorical prompts. |

## 3. Verification performed

The lesson rewrite pass reported and the integrator relied on:

- All twelve inline scripts parse with Node.js and still reference the element identifiers present
  in each page; demonstration identifiers are unique.
- Every local `href` in the lessons, `index.html` and the module documents resolves on disk, and the
  previous/next chain runs through lessons 1 to 12.
- Every `References` anchor carries `target="_blank"` and `rel="noopener noreferrer"`.
- External reference URLs were requested on 2026-12-23; dead or moved URLs were replaced.
- Selected Microsoft Learn pages were read to confirm claims about `HybridCache`, output caching,
  rate limiting, HTTP resilience, health checks, hosted services, SignalR authentication refresh,
  OpenAPI, Native AOT, Kestrel options, forwarded headers and container publishing.

The integrator re-ran:

- `node apply-lessons.mjs --track backend --module "13 — ASP.NET Core" --no-build --no-report`:
  **0 errors, 0 warnings**.
- A preservation comparison with git `HEAD`: all twelve lessons kept their element IDs,
  stylesheet link, demo classes and inline script text (0 structural changes).

## 4. Not verified

| Item | Why unverified | What would verify it |
| --- | --- | --- |
| Compilation and execution of every C# snippet, project file, migration and Docker command | No .NET SDK, container runtime, PostgreSQL or Redis was available on the authoring host. | Build and run the samples with the .NET 10 and .NET 11 SDKs; run migrations against PostgreSQL. |
| Native AOT publish output and JSON source-generation behaviour | Requires the SDK and a runtime identifier target. | Publish with `dotnet publish -c Release -r linux-x64`, run the binary, and compare responses. |
| Runtime behaviour of passkeys, SignalR credential refresh and async validation | .NET 10/11 runtime features with client or browser components. | Exercise them in a sample application against the documented APIs. |
| Browser rendering and demonstration interaction | Only script syntax and identifier checks were run. | Open the lessons in Chromium, Firefox and WebKit and exercise each control. |
| External reference content | Status and selected pages were checked; not every page was re-read in full. | Re-read the cited sections against the recorded versions. |
| Practice arcade and interview banks | Not rewritten; they retain earlier wording and simplified claims. | A separate documentation-standard pass. |
| W3C HTML conformance and independent review | Not run. | Run the Nu HTML Checker and have a second reviewer read each lesson. |

## 5. Known limitations

- The module teaches ASP.NET Core as an application framework. It does not teach Blazor, Razor
  Pages, MVC views, identity-provider construction or OAuth/OIDC flow design.
- Performance figures in inline demonstration scripts are authored illustrative values and are
  labelled as assumptions next to the demonstration; no throughput or latency figure is verified.
- The module documents were completed by the integrator from the rewrite pass's recorded README
  and from checks that could be re-run. Where the lesson pass may have made a correction that was
  not recorded here, the lesson text and its cited documentation take precedence.
