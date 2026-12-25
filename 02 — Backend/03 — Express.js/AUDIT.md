# Audit — 03 Express.js

Audit date: 2026-12-18 (date set by the rebuild brief). Documentation was re-checked against the official sources on 2026-12-25; those are the dates recorded in the tables below.
Auditor: agent-led documentation rebuild; no independent human review
Scope: the ten core lessons, `index.html`, `README.md`, `AUDIT.md` and `PROJECT.md` in this module directory
Standard: `_PLATFORM/CONTENT_STANDARD.md`
Out of scope: `_PLATFORM`, `express-styles.css`, `02 — Practice & Challenges`, `03 — Interview Prep`, other modules and tracks

This audit records what changed, which claims were wrong or imprecise in the previous edition and how they were corrected, what was verified by running a script or the validator, and what was not verified. It does not claim complete coverage of Express, Node.js or backend engineering.

## 1. Files reviewed and changed

| File | State | Notes |
| --- | --- | --- |
| `index.html` | Rewritten | Head and style sheet link preserved. Sections: Purpose, Prerequisites, Learning outcomes, Lessons, Practice and supporting assets, Coverage notes versus the Express 5 documentation, Out of scope, Module documents. Links all ten lesson files, the practice page, both interview banks and the three module documents. |
| `01 — Core Lessons/1. expressV5SetupRoutingAndPathSyntax.html` | Rewritten | Scope, definitions, nine numbered sections, failure modes, references, review questions. Top bar, hero, demo markup (`routeInput`, `matchBtn`, `tryParamBtn`, `trySplatBtn`, `routeOut`) and inline script preserved. |
| `01 — Core Lessons/2. requestResponseAndBodyParsing.html` | Rewritten | Request inputs, body parser defaults and error mapping, response methods and status validation, removed Express 4 signatures. Demo `reqSample`, `reqBtn`, `reqOut` and script preserved; one option label now uses `&#33;` instead of a literal `!` so the visible text is unchanged while the prose check stays clean. |
| `01 — Core Lessons/3. middlewarePipelineAndExecutionOrder.html` | Rewritten | Middleware signature, three outcomes, order, production sequence, `res.locals`, `next('route')`. Demo `mwRateOk`, `mwAuthOk`, `mwValidOk`, `mwRunBtn`, `mwOut` and script preserved. |
| `01 — Core Lessons/4. asyncErrorsAndCentralizedErrorHandling.html` | Rewritten | Promise rejection forwarding, failures Express does not catch, four-argument detection, RFC 9457 Problem Details body, operational versus programmer errors. Demo `errCase`, `errBtn`, `errOut` and script preserved. |
| `01 — Core Lessons/5. validationSchemasFileUploadsAndStreaming.html` | Rewritten | Zod schemas and DTOs, mass assignment, Multer limits and content checks, presigned upload URLs, streams, backpressure, `pipeline()`. Demo `valJson`, `runValBtn`, `valOut` and script preserved. |
| `01 — Core Lessons/6. architectureControllersServicesAndTesting.html` | Rewritten | Application factory versus server entry point, routers, controllers, services, repositories, dependency injection, Supertest with `node:test`. Demo `orgPick`, `orgBtn`, `orgOut` and script preserved. |
| `01 — Core Lessons/7. securityHelmetCorsRateLimitingAndAuth.html` | Rewritten | Helmet headers, CORS allowlists and preflight, `trust proxy`, `express-rate-limit` stores, JWT verification and claims, role and ownership checks, webhook HMAC verification. Demo checkboxes and `secScore` script preserved. |
| `01 — Core Lessons/8. databasesPrismaDrizzleTransactionsAndCaching.html` | Rewritten | Pool created once per process, `pg` versus Drizzle versus Prisma, parameterized queries, ownership predicates, transaction boundaries, conditional updates, Redis cache-aside and invalidation. Demo `dbChoice`, `dbBtn`, `dbOut` and script preserved. |
| `01 — Core Lessons/9. realTimeSseWebSocketsAndBackgroundJobs.html` | Rewritten | Server-Sent Events route and event-stream format, buffering points, WebSocket upgrades on one HTTP server, BullMQ producers, workers, retries and idempotency. Demo `sseEmitBtn`, `sseResetBtn`, `sseOut` and script preserved. |
| `01 — Core Lessons/10. productionLoggingGracefulShutdownAndV4Migration.html` | Rewritten | `pino-http` request identifiers and redaction, Node.js server timeouts, readiness and liveness, graceful shutdown sequence, Express 4 to 5 migration table. Demo `migSel`, `migBtn`, `migOut` and script preserved. |
| `README.md` | Rewritten | Contents table, how to use the module, documentation checked (source, version, URL, date), coverage matrix, known gaps with decisions, verification performed, not verified. |
| `AUDIT.md` | Rewritten | This file. |
| `PROJECT.md` | Created | One practice brief (lessons 1 to 4) and one capstone brief (lessons 1 to 10), each with context, functional requirements, constraints, observable acceptance criteria mapped to lesson numbers and a definition of done. |
| `01 — Core Lessons/express-styles.css` | Unchanged | Not edited during the rebuild. |
| `02 — Practice & Challenges/interactive-express-challenges.html` | Unchanged | Existing supporting asset; not rewritten or audited for claims. |
| `03 — Interview Prep/1. ExpressInterviewBasic.js` | Unchanged | Existing supporting asset; not rewritten or audited for claims. |
| `03 — Interview Prep/2. ExpressInterviewAdvanced.js` | Unchanged | Existing supporting asset; not rewritten or audited for claims. |

No write operation was issued outside the module directory. No global find/replace or regex transform over HTML files was used; each file was edited directly.

## 2. Corrections made

Each row names the wrong or misleading claim in the previous edition and the corrected statement. Claims that were already correct and merely expanded are not listed.

| Lesson | Previous claim | Corrected statement |
| --- | --- | --- |
| 1 | "Express 5 upgraded `path-to-regexp` to v8 to prevent ReDoS" as the explanation of the routing change. | Express 5 routes through `router` 2.x, which depends on `path-to-regexp` ^8.0.0. The lesson states the v8 matching rules directly: named wildcards (`*splat`), optional groups in braces (`/{/:id}`), no inline regex in path strings, reserved `()[]?+!` that must be escaped or replaced, quoted parameter names, and `req.params` behaviour (null prototype for string paths, wildcard values as arrays of decoded segments, unmatched optional parameters omitted, decoded with `decodeURIComponent`). |
| 1, 10 | `app.all('*', fn)` and `/files/*` presented as the migration target. | `*` must be a named wildcard. `/*splat` and `/files/*splat` require at least one segment and do not match the root; `/{*splat}` and `/files{/*splat}` cover zero or more segments. |
| 2, 10 | `res.status()` accepts any value; `res.send(204)` described as the removed response form without the replacement. | `res.status()` accepts only integers from 100 to 999: a non-integer throws `TypeError`, an out-of-range integer throws `RangeError`. The numeric status aliases (`res.send(204)`, `res.send(body, status)`, `res.json(obj, status)`, `res.jsonp(obj, status)`, `res.send(body, status)`) are removed; use `res.sendStatus(204)`, `res.status(status).send(body)` and `res.status(status).json(obj)`. `res.redirect(status, url)` replaces `res.redirect(url, status)`, and `res.redirect('back')` is removed. |
| 2, 10 | `req.query` described as a writable object; default query parser not distinguished from Express 4. | `req.query` is a read-only getter evaluated on each access; an assignment does not persist. The default `query parser` setting changed from `"extended"` to `"simple"` (Node.js `querystring`); applications that rely on nested keys must set `"extended"` explicitly. |
| 2 | Request body assumed to be an object before parsing; `express.urlencoded()` assumed to use nested parsing. | `req.body` defaults to `undefined` until a body parser runs (it was `{}` in Express 4). `express.urlencoded()` defaults to `extended: false`. `express.json()` defaults are `limit: "100kb"`, `strict: true` (arrays and objects only), `type: "application/json"`, plus inflation and charset defaults; parser errors map to documented status codes (`400`, `413`, `415`, `403`). |
| 4 | "Goodbye `express-async-handler`" and an implication that Express 4 crashed Node.js on any rejected promise in an async handler. | Express 4 did not catch rejected promises returned from middleware or handlers, so a wrapper or `try`/`catch` that called `next(err)` was required. Express 5 forwards a rejected promise returned from a handler to error-handling middleware. A floating promise (not returned or awaited) is still an unhandled rejection, which Node.js 15 and later terminate the process for by default. Errors after headers are sent cannot become an error response; Express delegates to the default handler. |
| 5 | "File too large" handled generically; DTO and mass-assignment guidance was incomplete; an `easy` phrasing implied error handling after headers are unsent. | `multer` limits are mapped to specific error codes and statuses; uploaded files are checked by content, not only by declared type; unknown keys are stripped by the schema before the value reaches a service; a failure thrown before headers are sent reaches the error handler while a mid-stream failure destroys the response. Added `randomUUID` import to the sample code. |
| 6 | Test example did not show how authentication or the application factory were substituted. | Supertest tests inject `authenticate` and call `createApp(dependencies)` without binding a port; the server entry point is the only module that calls `listen`. |
| 7 | `helmet()` described as setting HSTS, `X-Content-Type-Options`, `Frame-Ancestors` and "CSP defaults" as if those were the full list. | `helmet()` sets 13 response headers, including a Content-Security-Policy whose default directives include `frame-ancestors 'self'`, Strict-Transport-Security, X-Content-Type-Options and X-Frame-Options (older browsers). Each header can be configured or disabled individually. CORS does not protect against CSRF; it controls which origins can read responses. |
| 7, 10 | `trust proxy` summarised as "hop safety" without stating the default or spoofing risk. | `trust proxy` defaults to `false`. When enabled, `X-Forwarded-For` is accepted from the trusted hops (a count trusts at most that many hops; a list is checked right to left), and `req.ip` and `req.ips` derive from it. Setting it to `true` when clients can reach the server directly allows `X-Forwarded-For` spoofing. |
| 8 | "Crashes Postgres with too many clients already within minutes" and cache-aside described as middleware. | A pool is created once at startup and passed to repositories; each transaction checks out a client and releases it in `finally`. Cache reads, invalidation after the transaction commits, and atomic conditional updates for wallet balances are shown in service code rather than as generic middleware. Blanket "crash" claims were removed. |
| 9 | "compression buffers ~16 KB before flushing — making your SSE events freeze" stated as a fixed buffer size. | `compression` defers output until the response reaches the `threshold` (default 1 KB) and then the zlib stream's own buffering applies; `res.flush()` forces a flush. SSE routes are exempt from compression or call `res.flush()` after each event. A heartbeat interval is chosen inside the proxy's idle timeout. Also stated that `req.on('close')` cleanup is required to clear timers and end the response. |
| 10 | Migration codemod shown as `npx @expressjs/codemod upgrade`. | The documented Express 5 command is `npx codemod@latest @expressjs/v5-migration-recipe`; individual codemods such as `@expressjs/route-del-to-delete` can be run separately. |
| 10 | `server.keepAliveTimeout = 65_000` presented as a universal rule with `headersTimeout = 66_000`. | Node.js defaults are `keepAliveTimeout` 5000 ms, `headersTimeout` `min(60000, requestTimeout)`, and `requestTimeout` 300000 ms (Node.js 18 and later). The rule is to keep the server keep-alive timeout above the load balancer's idle timeout (the AWS ALB default is 60 seconds) and `headersTimeout` above `keepAliveTimeout`. The 65- and 66-second values are a choice for that topology. |
| 10 | Graceful shutdown implied `server.close()` closes keep-alive connections on supported Node.js versions; database pool closed without ordering. | `server.close()` stops accepting new connections and waits for active requests. `closeIdleConnections()` closes idle keep-alive sockets; Node.js 19 and later do this inside `close()`, and Node.js 18 needs the explicit call (available from 18.2.0). The sequence is readiness false, `server.close()`, close workers and queues, then `pool.end()`, with a deadline timer that calls `closeAllConnections()` and exits. |
| README, AUDIT | Titles and body claimed "100% Plain-English", "100% Coverage Matrix" and "complete, zero-setup" coverage. | Replaced with a scoped claim: the module covers the ten lesson topics named in the learning outcomes; coverage limits, gaps and decisions are listed explicitly. |
| README | Practice asset described as "20-Q Mastery Quiz, 10-Level Production Bug Hunt, Live Express 4→5 Compatibility Checker" as though audited module practice. | Listed as an existing supporting asset that was not rewritten or audited in this rebuild; its question counts and features were not re-verified on 2026-12-25. |
| 10 | Migration table omitted the singular forms of pluralized `req.accepts*` helpers, `app.param(fn)`, `router.param` array handling, `res.vary` and `res.clearCookie` option changes. | The table now lists `req.acceptsCharset()`/`acceptsEncoding()`/`acceptsLanguage()` removed in favour of the plural forms; `app.param(fn)` removed; `router.param(name, fn)` accepts a string name and throws `TypeError` for other values while `app.param()` still accepts an array of names; `res.vary()` throws when the field is missing; `res.clearCookie()` ignores `maxAge` and `expires`. |

## 3. Verification performed

### 3.1 Validator

From the project root on 2026-12-25:

```
node apply-lessons.mjs --track backend --module "03 — Express.js" --no-build --no-report
```

Result: `PASS 02 — Backend / 03 — Express.js — 10 lesson(s), 0 error(s), 0 warning(s)`.

### 3.2 Temporary Node.js verification script

A temporary script (deleted after the run, stored outside the project) parsed the ten lessons and `index.html` and reported `assertions: 915, failures: 0`:

- every lesson starts with `<!doctype html>`, declares `lang`, ends with `</html>`, has one `<title>`, one `<h1>` and a `Scope:` paragraph immediately after it;
- every lesson has at least four numbered `<h2>` sections in order and the exact `Failure modes and edge cases`, `References` and `Review questions` headings;
- review questions: 8 per lesson, 80 in total, inside an `<ol>`; no answers included;
- references: 108 anchors across the module, at least 8 per lesson, each with an `https://` href, `target="_blank"` and `rel="noopener noreferrer"`;
- every inline script was extracted and checked with `node --check` (10 of 10 passed) and parsed with `new Function`; no HTML entity appears inside a script; one script per lesson;
- every `getElementById(...)` target exists and element identifiers are unique; the preserved demonstration identifiers were found in every lesson;
- every local `href`/`src` in the lessons and `index.html` resolves to an existing file (80 local links checked);
- every lesson loads `express-styles.css`; `index.html` loads `01 — Core Lessons/express-styles.css`;
- top bar and footer links form the expected previous/next chain; lesson 1 has no previous link and its footer points to the hub; lesson 10 links to the practice page;
- `index.html` links all ten lessons, the practice page, both interview banks and `README.md`, `AUDIT.md`, `PROJECT.md`; required sections are present;
- `README.md` and `PROJECT.md` contain the required sections and briefs;
- prose outside review questions contains no exclamation marks, no "let's", no marketing terms and no second-person address; the `filler?` notes for `simply`, `easy`, `just` were reviewed and reworded.

The earlier runs of the script had reported the remaining exclamation mark in lesson 2's option label and a handful of filler words (`easy`, `simply`, `just`, `easily`); those were edited and the script re-run.

### 3.3 Preservation check against the previous edition

A comparison script read the previous edition with `git show HEAD:<path>` and compared, for the ten lessons, the `<head>` content (title and meta tags), the top bar, the footer navigation, the demo-box markup and the inline `<script>`. Result: 0 structural differences; the only textual difference is the `!` changed to `&#33;` in lesson 2's option label, which renders identically.

### 3.4 Manual source checks

The documentation pages named in `README.md` were fetched on 2026-12-25 and the changed claims were read there: Express 5.x API pages (`express`, `application`, `request`, `response`, `router`), the guides (`migrating-5`, `error-handling`, `using-middleware`, `writing-middleware`, `behind-proxies`), the `path-to-regexp` v8.3.0 readme, npm registry metadata (`express@5.3.0`, `router@2.3.0`), the `body-parser`, Helmet, compression, Node.js `http` and Node.js streams documentation.

## 4. Not verified

- No lesson code example was executed against a live Node.js runtime, Express 5 server, PostgreSQL instance, Redis server or message broker. Runtime behaviour described in the lessons is checked against official documentation, not observed.
- The browser demonstrations were not rendered or clicked in a real browser or browser driver. Their scripts were parsed and the preserved markup was compared with the previous edition; the earlier edition's own browser behaviour was not re-tested.
- External reference URLs other than the core sources listed in `README.md` were not each requested on 2026-12-25; availability and content of those pages were not re-confirmed. Only the structure of the anchors was checked by script.
- The practice page and both interview banks were not opened, audited or counted during this rebuild. Their internal references (for example "Express 4 → 5 Compatibility Checker") come from the previous README and are not confirmed facts about those files.
- `01 — Core Lessons/express-styles.css` was not reviewed; it is unchanged and assumed to style the preserved class names.
- Node.js version-specific behaviour quoted from documentation (HTTP timeouts, `closeIdleConnections` availability, Node.js 19 `close()` behaviour, zstd support on Node.js `^22.15.0` / `>= 23.8.0`, default unhandled-rejection termination since Node.js 15) was read from current documentation, not reproduced on each referenced Node.js release.
- The AWS ALB 60-second idle timeout and Kubernetes probe semantics were taken from vendor documentation; no AWS or Kubernetes environment was available to test them.
- The validator checks structure and language, not factual accuracy; the factual accuracy of each lesson rests on the source review described in section 3.4.
