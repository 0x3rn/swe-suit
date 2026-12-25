# 03 — Express.js

A ten-lesson module on building HTTP services with Express 5 on Node.js. It was rewritten to the documentation standard in `_PLATFORM/CONTENT_STANDARD.md`; coverage is scoped to the Express 5 features and the supporting practices named in the learning outcomes, not to every package or deployment pattern an Express application can use.

## Contents

| Path | Purpose |
| --- | --- |
| `index.html` | Module overview: purpose, prerequisites, learning outcomes, lesson table, practice assets, coverage notes and scope. |
| `01 — Core Lessons/1. expressV5SetupRoutingAndPathSyntax.html` | Express 5 on Node.js, application and router setup, `mergeParams`, route order, `path-to-regexp` 8 syntax, `req.params`. |
| `01 — Core Lessons/2. requestResponseAndBodyParsing.html` | Request properties, read-only `req.query` and the `simple` parser, body-parser defaults and errors, `req.body` undefined, response methods, cookies, removed Express 4 signatures. |
| `01 — Core Lessons/3. middlewarePipelineAndExecutionOrder.html` | Middleware signature, the three outcomes, registration order, recommended production order, `res.locals`, `next('route')`. |
| `01 — Core Lessons/4. asyncErrorsAndCentralizedErrorHandling.html` | Promise rejection forwarding, failures Express does not catch, four-argument error handlers, RFC 9457 Problem Details, error classification. |
| `01 — Core Lessons/5. validationSchemasFileUploadsAndStreaming.html` | Schema validation into DTOs, mass assignment, `multer` limits and content checks, presigned upload URLs, streams, backpressure and `pipeline()`. |
| `01 — Core Lessons/6. architectureControllersServicesAndTesting.html` | Application factory versus server entry point, routers, controllers, services, repositories, dependency injection, Supertest with `node:test`. |
| `01 — Core Lessons/7. securityHelmetCorsRateLimitingAndAuth.html` | Helmet headers, CORS allowlists, `trust proxy`, `express-rate-limit` stores, JWT verification, role and ownership checks, webhook HMAC verification. |
| `01 — Core Lessons/8. databasesPrismaDrizzleTransactionsAndCaching.html` | Connection pools, `pg` versus Drizzle versus Prisma, parameterized queries, transaction boundaries, conditional updates, Redis cache-aside and invalidation. |
| `01 — Core Lessons/9. realTimeSseWebSocketsAndBackgroundJobs.html` | Server-Sent Events, stream buffers and reconnection, WebSocket upgrades on one server, BullMQ producers, workers, retries and idempotency. |
| `01 — Core Lessons/10. productionLoggingGracefulShutdownAndV4Migration.html` | `pino-http` identifiers and redaction, Node.js server timeouts, readiness and graceful shutdown, Express 4 to 5 migration table. |
| `01 — Core Lessons/express-styles.css` | Shared style sheet. Unchanged during the rebuild. |
| `02 — Practice & Challenges/interactive-express-challenges.html` | Existing practice page. Not rewritten. |
| `03 — Interview Prep/1. ExpressInterviewBasic.js` | Existing interview questions and answers. Not rewritten. |
| `03 — Interview Prep/2. ExpressInterviewAdvanced.js` | Existing interview questions and answers. Not rewritten. |
| `README.md` | This file. |
| `AUDIT.md` | Audit record, corrections, verification evidence and known limitations. |
| `PROJECT.md` | One practice brief and one capstone brief with acceptance criteria mapped to lesson numbers. |

The folder contains exactly the four markdown and HTML files listed here plus the supporting assets; `PROJECT.md` was created during the rebuild.

## How to use the module

Open `index.html` in a browser. No build step, web server, database or network connection is required. Each lesson loads `express-styles.css` from `01 — Core Lessons/`, so the files should keep their module-relative locations. The demonstrations at the end of most lessons are browser models written in plain JavaScript; they show the documented behaviour with fixed inputs and do not run Express or connect to a database.

Suggested sequence: read a lesson, run its demonstration, answer the review questions without looking back, then write or adapt the code example in a local Node.js project with `express@5` installed. Lessons 1 to 4 are assumed by the later lessons. `PROJECT.md` holds a short practice brief that follows lessons 1 to 4 and a capstone brief that uses the full module.

The practice page and the interview banks predate the rebuild. They remain available for revision but are not part of the documentation-standard rewrite and may use Express 4 phrasing or informal language. `AUDIT.md` records this as a known limitation.

## Documentation checked

The core sources below were fetched or inspected on 2026-12-25. Versions are the values published on that date, not guaranteed minimums or future versions.

| Source | Version or page checked | URL | Date |
| --- | --- | --- | --- |
| Express 5.x API — Application | 5.x current docs (`/en/5x/api/application/`) | https://expressjs.com/en/5x/api/application/ | 2026-12-25 |
| Express 5.x API — Request | 5.x current docs (`/en/5x/api/request/`) | https://expressjs.com/en/5x/api/request/ | 2026-12-25 |
| Express 5.x API — Response | 5.x current docs (`/en/5x/api/response/`) | https://expressjs.com/en/5x/api/response/ | 2026-12-25 |
| Express 5.x API — Router | 5.x current docs (`/en/5x/api/router/`) | https://expressjs.com/en/5x/api/router/ | 2026-12-25 |
| Express 5.x API — `express` | 5.x current docs (`/en/5x/api/express/`) | https://expressjs.com/en/5x/api/express/ | 2026-12-25 |
| Express guides | Routing, writing middleware, using middleware, error handling, behind proxies, moving to Express 5 | https://expressjs.com/en/guide/migrating-5.html | 2026-12-25 |
| `path-to-regexp` readme | Tag `v8.3.0` | https://raw.githubusercontent.com/pillarjs/path-to-regexp/v8.3.0/Readme.md | 2026-12-25 |
| npm registry — `express` | `5.3.0`, `engines.node >= 18`, depends on `router ^2.2.0` | https://registry.npmjs.org/express/latest | 2026-12-25 |
| npm registry — `router` | `2.3.0`, depends on `path-to-regexp ^8.0.0` | https://registry.npmjs.org/router/latest | 2026-12-25 |
| `body-parser` readme | Default repository readme (options and error types) | https://github.com/expressjs/body-parser | 2026-12-25 |
| Helmet documentation | Project readme (13 default headers) | https://helmetjs.github.io/ | 2026-12-25 |
| compression readme | Repository readme (options, flush, `no-transform`) | https://github.com/expressjs/compression | 2026-12-25 |
| Node.js HTTP documentation | Current documentation (`server.keepAliveTimeout` 5000 ms, `headersTimeout`, `requestTimeout` 300000 ms, `close`, `closeIdleConnections`, `closeAllConnections`) | https://nodejs.org/api/http.html | 2026-12-25 |
| Node.js stream documentation | Current documentation (backpressure, `write()` return value, `drain`, `pipeline`) | https://nodejs.org/api/stream.html | 2026-12-25 |
| WHATWG HTML Standard — Server-sent events | Living standard, checked 2026-12-25 | https://html.spec.whatwg.org/multipage/server-sent-events.html | 2026-12-25 |
| HTTP Semantics | RFC 9110 (June 2022) | https://www.rfc-editor.org/rfc/rfc9110 | 2026-12-25 |
| Problem Details for HTTP APIs | RFC 9457 (July 2023) | https://www.rfc-editor.org/rfc/rfc9457 | 2026-12-25 |
| The WebSocket Protocol | RFC 6455 (December 2011) | https://www.rfc-editor.org/rfc/rfc6455 | 2026-12-25 |
| JSON Web Token and best practices | RFC 7519 and RFC 8725 (May 2015, May 2020) | https://www.rfc-editor.org/rfc/rfc7519 | 2026-12-25 |
| HTTP State Management Mechanism | RFC 6265 (April 2011) | https://www.rfc-editor.org/rfc/rfc6265 | 2026-12-25 |

Additional references cited in the lessons — Zod, Multer, Supertest, `cors`, `express-rate-limit`, `ws`, BullMQ, Prisma, Drizzle, Redis, `pino-http`, `node-postgres`, OWASP cheat sheets, the OWASP API Security Top 10 (2023), AWS Application Load Balancer documentation and the Kubernetes probe documentation — were used to describe the documented behaviour of those projects. They were cited from their public documentation URLs listed in each lesson's References section; they were not all re-fetched on 2026-12-25, and the links were not individually checked for HTTP status at the end of the rebuild. See `AUDIT.md`.

## Coverage matrix

| Documentation area | Where it is covered | Lesson |
| --- | --- | --- |
| Express 5 installation and Node.js 18+ requirement; what Express adds to `node:http`; `app.listen` error callback | Lessons 1, 6, 10 | 1, 6, 10 |
| Routing, route registration order, static versus parameter routes | Lesson 1, lesson 3 | 1, 3 |
| `express.Router()` options: `caseSensitive`, `strict`, `mergeParams` (default `false`) | Lesson 1 | 1 |
| `path-to-regexp` 8 path syntax: named wildcards `*splat`, `/{*splat}`, braces for optional groups, no inline regex, reserved characters, quoted parameter names | Lesson 1, lesson 10 migration table | 1, 10 |
| `req.params`: null prototype for string paths, wildcard arrays of decoded segments, omitted absent optional parameters, `decodeURIComponent`, mutations reset | Lesson 1 | 1 |
| Request object: `req.body`, `req.query`, `req.get`, cookies, `req.ip`, `req.protocol`, `req.hostname`, `req.baseUrl`, `req.originalUrl` | Lessons 2, 3, 7 | 2, 3, 7 |
| `query parser` setting: default `"simple"`, `"extended"`, `false`, function; read-only `req.query` getter | Lesson 2, lesson 10 migration table | 2, 10 |
| `express.json()`, `express.urlencoded()`, `express.text()`, `express.raw()` defaults, limits, strict mode, inflation, error types, `verify` callback | Lesson 2 | 2 |
| Response methods and validation: `res.status()` integers 100–999, `res.send`, `res.json`, `res.sendStatus`, `res.redirect(status, path)`, `res.cookie`, `res.clearCookie`, `res.sendFile` options, `res.headersSent`, `res.locals` | Lessons 2, 3, 4, 5 | 2, 3, 4, 5 |
| Removed Express 4 signatures and aliases: `app.del`, `req.param`, `res.send(status)`, `res.send(body, status)`, `res.json(obj, status)`, `res.jsonp(obj, status)`, `res.redirect(url, status)`, `res.sendfile`, `res.redirect('back')` | Lesson 2, lesson 10 migration table | 2, 10 |
| Writing and using middleware; `next()`, `next(err)`, `next('route')`; promise handling; recommended production order | Lesson 3, lesson 4 | 3, 4 |
| Error handling: four-argument detection, rejected promise forwarding, failures not caught, final handler, `res.headersSent` | Lesson 4 | 4 |
| Express behind proxies: `trust proxy` values, `X-Forwarded-*` spoofing, hop count, IP and subnet lists | Lesson 7, lesson 10 timeouts | 7, 10 |
| Static file serving: `express.static`, `res.sendFile`/`res.download`, `dotfiles` default `"ignore"`, `root` option | Lessons 3, 5, 10 | 3, 5, 10 |
| Moving to Express 5: Node.js 18+, codemod command, breaking changes | Lesson 10 with mechanisms in lessons 1 to 5 | 10 |
| Supporting practices used with Express: schema validation, uploads, streams, layered architecture, Supertest, Helmet, CORS, rate limiting, JWT verification, HMAC webhooks, database pools, transactions, Redis caching, SSE, WebSockets, BullMQ, Pino logging, graceful shutdown | Lessons 5 to 10 | 5–10 |

## Known gaps and decisions

| Gap or topic not covered in depth | Decision |
| --- | --- |
| Template engines, `res.render`, view layout systems | Out of scope. The module targets HTTP APIs; view rendering is mentioned only where Express settings and `res.locals` interact with it. |
| `router.route()` fluent chains, `router.param(name, fn)` callbacks, `app.route()` | Deferred. Mentioned in lesson 1 only as scope limits; not required by the lesson code and not exercised by the module briefs. |
| Content negotiation helpers such as `res.format` and the `req.accepts*` family | Deferred. APIs in this module send JSON or streamed files with explicit content types. |
| Advanced `express.static` options beyond `dotfiles` and `root` | Deferred. Only the options that differ or matter in Express 5 are described. |
| OAuth 2.0 and OpenID Connect authorization flows, identity-provider integration, password storage | Out of scope; covered in the backend fundamentals and authentication material outside this module. Lesson 7 covers token verification, not issuing tokens. |
| Full TLS, certificate management and reverse-proxy configuration | Out of scope. Mentioned only as constraints on cookies, HSTS and timeouts. |
| Cloud deployment, container orchestration, infrastructure as code | Out of scope. Lesson 10 names platform defaults and the shutdown contract they impose. |
| Vendor benchmarks, throughput or latency figures | Out of scope. No performance numbers are claimed; the lessons state mechanisms and failure modes. |
| `res.sendFile` MIME mapping changes, `app.router`, `app.param(fn)`, `router.param` array rejection and other smaller migration rows | Cover now, at summary level. Lesson 10's migration table lists them; the complete list remains the official Express migration guide. |
| Rewriting `02 — Practice & Challenges/interactive-express-challenges.html` and the two `03 — Interview Prep` files | Deferred. Existing material, outside the rewrite scope; recorded as a limitation in `AUDIT.md`. |
| A runnable capstone repository | Not present. `PROJECT.md` provides two specifications with observable acceptance criteria instead. |
| Executing the lessons' code examples against a live Express server, database, Redis or queue | Not performed. Behaviour was checked against the official documentation listed above; demonstrations are browser models. See `AUDIT.md`. |
| Line-by-line verification of every external library reference URL | Not performed. Core Express, Node.js, RFC and readme sources listed above were fetched; the remaining links were checked for structure (https, `target="_blank"`, `rel="noopener noreferrer"`) only. |

## Verification performed

- Ran `node apply-lessons.mjs --track backend --module "03 — Express.js" --no-build --no-report` from the project root. Final result: 0 error(s), 0 warning(s) (recorded in `AUDIT.md`).
- Ran a temporary Node.js verification script over the ten lessons and `index.html` to check the mandatory lesson skeleton, review question counts, reference link attributes, inline-script syntax, preserved element identifiers, local link resolution, style sheet loading and previous/next chaining. The script was deleted after the run; details are in `AUDIT.md`.
- Reviewed each lesson's claims against the documentation checked table above, and listed every correction from the previous edition in `AUDIT.md`.

## Not verified

- No lesson code example was executed against a live Node.js runtime, Express server, PostgreSQL instance, Redis server or message broker.
- The browser demonstrations were not rendered in a real browser or exercised with an automated browser driver during the rebuild; their scripts were parsed and checked statically, and the preserved inline scripts are unchanged from the previous edition.
- The practice page, interview banks and style sheet were not audited for accuracy or brought to the documentation standard.
- External reference URLs other than the core sources in the table above were not individually requested; availability, redirects and content of those pages were not re-confirmed on the audit date.
- Package versions quoted for `express` and `router` reflect the npm registry on 2026-12-25; no lockfile was created and no install was performed in the module.
