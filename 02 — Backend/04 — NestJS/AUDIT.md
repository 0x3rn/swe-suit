# Audit — 04 NestJS

Audit date: 2026-12-18
Documentation facts and links checked: 2026-12-25
Auditor: agent-led documentation rebuild; no independent human review
Scope: the ten core lessons, `index.html`, `README.md`, `AUDIT.md` and `PROJECT.md` in this module directory
Standard: `_PLATFORM/CONTENT_STANDARD.md`
Out of scope: `_PLATFORM`, the platform application build and tests, `02 — Practice & Challenges`, `03 — Interview Prep`, `01 — Core Lessons/nestjs-styles.css`

This audit records what was changed, which factual claims were corrected, what was verified by execution, and what remains unverified. The audit date is the date required by the module rewrite brief. Documentation versions, URLs and API wording were checked against NestJS v12 documentation and the release list on 2026-12-25. This audit does not claim full coverage of NestJS or backend engineering.

## 1. Files reviewed and changed

| File | State | Notes |
| --- | --- | --- |
| `index.html` | Rewritten | Module overview with purpose, prerequisites, learning outcomes, lesson table, supporting assets, coverage notes versus v12 documentation, out-of-scope list and document links. The previous "NestJS v11", mastery, arcade and "New in NestJS 11" framing was replaced. |
| `01 — Core Lessons/1. nestjsArchitectureModulesAndCli.html` | Rewritten | Rebaselined to NestJS v12; added runtime requirements, module encapsulation, adapters and performance caveat. Demonstration script and identifiers preserved. |
| `01 — Core Lessons/2. controllersRoutingDtosAndDecorators.html` | Rewritten | Corrected the `@Res()` response-pipeline explanation and default status behavior. Demonstration script and identifiers preserved. |
| `01 — Core Lessons/3. providersDependencyInjectionAndScopes.html` | Rewritten | Removed invented scope statistics; added provider scopes, scope bubbling cost, dynamic module identity and `forwardRef()` mechanics. Demonstration script and identifiers preserved. |
| `01 — Core Lessons/4. requestLifecycleMiddlewareGuardsPipesInterceptors.html` | Rewritten | Expanded lifecycle order, guards-before-pipes consequences, global enhancer registration and double-applied global pipes. Demonstration script and identifiers preserved. |
| `01 — Core Lessons/5. validationPipesSerializationAndOpenApi.html` | Rewritten | Expanded `ValidationPipe` options, parsing pipes, Standard Schema validation, serialization limits and OpenAPI setup. Demonstration script and identifiers preserved. |
| `01 — Core Lessons/6. exceptionFiltersLoggingAndConfig.html` | Rewritten | Added filter logging and non-swallowing rules, `HttpAdapterHost` timing, v12 `ConsoleLogger` options and `@nestjs/config` validation details. Demonstration script and identifiers preserved. |
| `01 — Core Lessons/7. authGuardsRbacJwtAndSecurity.html` | Rewritten | Added authentication versus authorization, `401` versus `403`, global guard order, `useExisting` test wiring, resource ownership and throttler shared storage. Demonstration script and identifiers preserved. |
| `01 — Core Lessons/8. databasesTypeOrmPrismaDrizzleAndTransactions.html` | Rewritten | Added database connection lifecycle, Prisma, TypeORM and Drizzle details, transaction rules, migration safety and Terminus v12 APIs. Demonstration script and identifiers preserved. |
| `01 — Core Lessons/9. testingUnitIntegrationAndE2e.html` | Rewritten | Corrected test setup, override behavior, global enhancer handling, adapter selection and cleanup; labelled timing examples as illustrative. Demonstration script and identifiers preserved. |
| `01 — Core Lessons/10. queuesSchedulingWebSocketsMicroservicesAndProd.html` | Rewritten | Expanded BullMQ idempotency, scheduling replicas and locks, WebSocket guards and async hooks, microservice client semantics, raw-body HMAC verification, security headers, CORS, versioning and shutdown rules. Demonstration script and identifiers preserved. |
| `README.md` | Rewritten | Contents table, usage, sources checked, coverage matrix, known gaps with decisions, verification results and unverified items. |
| `AUDIT.md` | Rewritten | This file. |
| `PROJECT.md` | Added | One practice brief and one capstone brief with context, requirements, constraints and observable acceptance criteria mapped to lessons. |
| `01 — Core Lessons/nestjs-styles.css` | Unchanged | Shared visual design preserved. |
| `02 — Practice & Challenges/interactive-nestjs-challenges.html` | Unchanged | Existing supporting material; not audited for all claims and not rewritten to the documentation standard. |
| `03 — Interview Prep/1. NestJSInterviewBasic.js` | Unchanged | Existing basic interview bank; not audited for all claims and not rewritten. |
| `03 — Interview Prep/2. NestJSInterviewAdvanced.js` | Unchanged | Existing advanced interview bank; not audited for all claims and not rewritten. |

No write operation was issued outside the module directory by this rewrite.

## 2. Claims checked and corrected

The table records the main factual corrections in each lesson. A correction listed here means the previous text was inaccurate, imprecise, unsupported or version-stale, not merely reworded.

| Lesson | Previous wrong or imprecise claim | Correction and source checked |
| --- | --- | --- |
| 1 | The lesson was framed as NestJS v11, treated Express v5 and Fastify v5 as the central "NestJS 11" story, advertised Fastify at "~2–3x higher raw HTTP req/s", and omitted v12 runtime constraints and the Node adapter. | Rebaselined to NestJS v12. Added Node.js v20.19+ or v22.12+ for applications, higher CLI requirements, ESM core packages and the Node adapter. Removed the unsourced throughput figure; the NestJS comparison is described as a vendor benchmark on low-work routes and not a predictor for real applications. |
| 2 | The `@Res()` failure was described as a request that "hangs forever", without distinguishing response-pipeline behavior from a client or proxy timeout, and the default status table could imply `@HttpCode(HttpStatus.CREATED)` is needed on `POST`. | Explained that `@Res()` without `passthrough` switches the route to library-specific mode, disables standard status/header/interceptor/serialization handling, and leaves the response open until the handler ends it or the client/proxy times out. Stated that `POST` already defaults to `201`, so `@HttpCode(HttpStatus.CREATED)` is redundant, and that `DELETE` defaults to `200` unless `204` is set. |
| 3 | Claimed `Scope.DEFAULT` is used by "99% of providers" and `Scope.REQUEST` hurts throughput by "~5–15%", and presented `forwardRef()` mainly as an escape hatch without its placeholder caveat. | Removed both invented ranges. Explained singleton, request and transient scopes, scope bubbling and allocation cost. Quoted the NestJS documentation's design expectation of about a 5 percent latency increase for a properly designed request-scoped graph, labelled as an expectation rather than a guarantee. Added both-sided `forwardRef()` requirements, placeholder behavior, `ModuleRef` and extraction alternatives, dynamic module identity and v12 gateway/message scope notes. |
| 4 | The lifecycle summary treated a guard result as "403/401" without separating authentication exceptions from `false`, did not explain that guards run before pipes, and did not cover global pipes applied twice. | Stated that a guard returning `false` raises `ForbiddenException` (403), while missing or invalid credentials require `UnauthorizedException` (401). Added the security consequence that guards reading `request.body` see unvalidated input because pipes run later. Added the registration table for `app.useGlobal*` versus `APP_*`, double application when both a global and route/controller pipe run, and test visibility. |
| 5 | Treated `@Exclude()` with `ClassSerializerInterceptor` as automatically stripping properties from returned objects, framed `ParseDatePipe` as new in v11 without a v12 baseline, and omitted the Standard Schema validation path. | Clarified that `ClassSerializerInterceptor` transforms class instances; plain objects bypass it and require `instanceToPlain()` or mapping. Explained `ValidationPipe` options (`whitelist`, `forbidNonWhitelisted`, `transform`), parsing pipes, mapped types, Standard Schema validation, Swagger CLI plugin and v12 baseline behavior. |
| 6 | The filter example caught every exception and returned a generic body without logging or remapping, which hides internal failures; the logger and config sections omitted key v12 options and schema constraints. | Added non-swallowing rules: log method, path and stack for unexpected errors, preserve or map status correctly, and never expose stacks to clients. Noted `httpAdapter` is assigned at initialization, so it must be read inside `catch()`. Added v12 `ConsoleLogger` JSON defaults, `flattenParams`, `structuredParams` and option caveats; `@nestjs/config` `validationSchema` accepts any Standard Schema (Zod, Valibot, ArkType) or Joi v18+, with `validationOptions.libraryOptions`, `cache`, `isGlobal`, precedence and `getOrThrow()`. |
| 7 | The guard section did not distinguish `401` from `403`, did not cover guard registration order, implied route roles were sufficient authorization, and treated throttler Redis support as a single option without storage or proxy-trust rules. | Added authentication versus authorization, `@Public()` metadata, `Reflector.getAllAndOverride()`, `@Roles()` guard order after authentication, and resource ownership in services. Documented `APP_GUARD` ordering, `useGlobalGuards()` limitations, and `{ provide: APP_GUARD, useExisting: JwtAuthGuard }` with a normal provider entry so `overrideProvider()` works in tests. Documented in-memory throttler storage per replica, custom shared storage, `@Throttle()` and `@SkipThrottle()`, and proxy-trust behavior. |
| 8 | Terminus was described as returning `200` when healthy or `503` when degraded; Drizzle was shown only through a custom `useFactory` provider; Prisma shutdown hooks were presented without the signal-hook requirement; `synchronize: false` was not paired with the migration prerequisite. | Documented Terminus v12 `HealthIndicatorService`, `HealthCheckService`, built-in indicators and status mapping: `ok` and `degraded` return 200, `error` returns 503, and `shutting_down` appears during shutdown. Added the official `@nestjs/drizzle` module and `DrizzleModule.forRootAsync()`, retaining the manual provider only as a contrast with pool cleanup. Added `enableShutdownHooks()` requirement, shutdown hook order, Prisma `$connect`/`$disconnect`, TypeORM `forRootAsync` and `autoLoadEntities`, and the rule that disabling `synchronize` without migrations leaves no schema. Added transaction-scoped client rules and deprecated/removed Terminus APIs. |
| 9 | The lesson and demonstration claimed unit tests run in "~3 milliseconds" / "~2–5ms", set global pipes on the test application instead of showing module-level `APP_PIPE` or a shared configuration helper, and did not cover the override method table or scoped providers. | Removed the timing claim from the prose; the preserved demonstration wording is labelled illustrative and not a benchmark. Added `Test.createTestingModule()`, `TestingModule`, `get()` versus `resolve()`, `createNestApplication()` with `app.init()` and `app.close()`, adapter selection for end-to-end tests, global enhancer registration, the override method table, `useExisting` for guard replacement, and capturing loggers. |
| 10 | The lesson recommended authenticating "inside `handleConnection()`", described cron locking without a shared-store requirement or duplicate `ScheduleModule.forRoot()` rule, used `app.use(helmet())` instead of the v12.1 security-header method, treated raw-body webhook verification as sufficient without HMAC comparison and deduplication, and mentioned `SIGTERM` shutdown hooks without the Windows caveat. | Documented that async `handleConnection()` and `afterInit()` are not awaited as gates; per-handler guards or connection middleware are required. Added one `ScheduleModule.forRoot()` rule, time zones, `@OnOneInstance()` and `@WithoutOverlapping()` with a shared lock store. Added BullMQ `WorkerHost`, idempotent job handling, at-least-once delivery, `upsertJobScheduler()` and serializable payloads. Added microservice transports, handler-in-controller rule, `send()` cold Observable and timeout, `emit()` hot Observable, and transport delivery caveats. Added `useSecurityHeaders()`, raw-body parser requirement, constant-time HMAC comparison, event deduplication, CORS defaults, versioning and Windows shutdown signal limits. |

The previous module documents described the material as full mastery and full coverage. Those claims were replaced with scoped coverage statements, known gaps and an explicit unverified list.

## 3. Verification performed

### 3.1 Validator

Command run from the project root after the final edits:

```text
node apply-lessons.mjs --track backend --module "04 — NestJS" --no-build --no-report
```

Final output for this module:

```text
PASS 02 — Backend / 04 — NestJS — 10 lesson(s), 0 error(s), 0 warning(s)
```

### 3.2 Structure, scripts and local links

A temporary Node.js verification script parsed the ten lessons and `index.html`. It checked:

- each lesson's single inline script parses when extracted and passed to `node --check`;
- every `document.getElementById()` target used by an inline script exists as an `id` in the same lesson;
- every local `href` and `src` in the ten lessons and `index.html` resolves to an existing file or a matching in-page identifier;
- every lesson loads the original style sheet `nestjs-styles.css`;
- previous and next links form the expected chain from lesson 1 through lesson 10, with the hub linked from each lesson;
- `index.html` links all ten lesson files, the practice page, both interview banks, `README.md`, `AUDIT.md` and `PROJECT.md`;
- the inline demonstration scripts match the pre-rebuild scripts and the existing demonstration element identifiers are present.

Results: all ten inline scripts parse; no missing element identifiers; no unresolved local links; all ten lessons load the original style sheet; the previous/next chain is intact; the index links resolve. The temporary verification script was removed after the run.

### 3.3 Preservation and supporting material

- The shared style sheet was compared with the pre-rebuild version and is unchanged.
- The practice page and both interview JavaScript files were unchanged by this rewrite.
- The practice page contains a quiz, bug-hunt cases and a request lifecycle simulator; it was not re-audited for claim accuracy.
- The two interview files remain the earlier v11-oriented question banks; they were not re-audited line by line.

## 4. Commands used

The audit used commands equivalent to the following. The temporary verification scripts were removed after the run.

```text
node apply-lessons.mjs --track backend --module "04 — NestJS" --no-build --no-report
node --check <extracted-inline-script.js>
node <local-link-and-script-check.mjs>
git diff --check -- "02 — Backend/04 — NestJS"
```

The `git diff --check` command was used to look for whitespace errors in the changed module files. It does not verify factual accuracy.

## 5. Not verified

The following items are explicitly unverified. They should not be inferred from the checks in section 3.

| Item | Why it is unverified | What would verify it |
| --- | --- | --- |
| Compilation and execution of the NestJS code examples | No NestJS v12 workspace, dependency installation or test harness exists in this module. The examples are reference snippets checked against documentation, not compiled programs. | Create a NestJS v12 workspace, add the referenced dependencies, run TypeScript compilation and execute integration examples with real or mocked Redis, database and broker services. |
| Browser rendering and responsive layout | No browser driver or installed automation was used. The checks inspect static HTML, scripts and links only. | Open every lesson and `index.html` in Chromium, Firefox and WebKit; check layout, focus states, table overflow and control interaction at mobile and desktop widths. |
| Demonstration behavior in a browser or DOM harness | Only JavaScript syntax and `getElementById()` target presence were checked. The scripts were not executed with a simulated DOM. | Run the scripts in a browser or a DOM harness and assert the initial and changed output for each control. |
| External reference HTTP status | The external URLs were not requested across the network during this audit. | Run a link-status check against every unique `https` reference URL and recheck periodically. |
| Semantic accuracy of every cited page at audit time | Source pages were read for the documented claims, but a line-by-line re-audit of every external page after 2026-12-25 was not performed. | Re-read the cited sections against the current documentation and standards before each release of the module. |
| Conformance to the Nu HTML Checker | The custom checks look for required structure, script parsing and local links, not every HTML conformance rule. | Run the Nu HTML Checker on `index.html` and all ten lessons. |
| Claims in `02 — Practice & Challenges` and `03 — Interview Prep` | These files were deliberately left unchanged and still contain v11 framing, informal wording and simplified claims. | A separate documentation-standard pass over those files, with corrections and tests. |
| Platform content index build, platform app tests and report generation | The rewrite brief restricted work to the module and the `--no-build --no-report` validation mode. | Run the platform content-index build and platform verification after this module is accepted. |
| Independent human review | One agent performed the rewrite, corrections and checks. | A second reviewer should read each lesson against the cited documentation and the content standard. |

## 6. Known limitations and decisions

- **Supporting assets are not standards-compliant.** The practice page, interview banks and style sheet were left unchanged. The practice page still uses NestJS v11 labels and simplified claims, such as describing `AsyncLocalStorage` context as zero-overhead and the `@Res()` failure as an infinite hang. The lessons state the precise behavior.
- **Demonstrations are browser models.** They do not execute NestJS, Redis, databases, message brokers or HTTP servers. Some preserved script text is informal or simplified; the surrounding prose identifies the accurate rule and does not treat the script as a runtime output.
- **No runnable capstone.** The module has no starter repository or automated acceptance tests. `PROJECT.md` contains specifications and testable acceptance criteria for a learner-built project.
- **Version baseline is v12.** The lessons use NestJS v12 as the baseline, with Node.js runtime requirements and API details checked on 2026-12-25. The v11 line is mentioned only for migration context.
- **External links are references, not live checks.** Reference links open in new tabs and point to official documentation or standards, but their HTTP status and later content were not checked in this pass.
- **Audit date notation.** The audit date is recorded as 2026-12-18 as required by the module rewrite brief. The documentation facts and releases were checked on 2026-12-25; that later date is stated in the README and in this audit where it applies.

## 7. Sign-off

The ten lessons and the module index meet the structural, voice and local-link requirements measured by the validator and the temporary checks in section 3. The module documents record scoped coverage, known gaps and unverified items. The code examples, browser rendering, demonstration execution, external link status and supporting practice assets remain unverified or out of scope as listed in sections 5 and 6.
