# 04 — NestJS

A ten-lesson module on NestJS v12. The lessons cover application structure, dependency injection, the request lifecycle, validation, error handling, configuration, authentication, databases, testing, background work, real-time transports and production startup. The material was rebuilt to the documentation standard in `_PLATFORM/CONTENT_STANDARD.md`; coverage is scoped to the lesson topics listed below, not to every part of NestJS or backend engineering.

## Contents

| Path | Purpose |
| --- | --- |
| `index.html` | Module overview: purpose, prerequisites, learning outcomes, lesson table, supporting assets, coverage notes, out-of-scope topics and document links. |
| `01 — Core Lessons/1. nestjsArchitectureModulesAndCli.html` | NestJS architecture, runtime requirements, modules and encapsulation, platform adapters. |
| `01 — Core Lessons/2. controllersRoutingDtosAndDecorators.html` | Controllers, routing, parameter decorators, data transfer objects, `@Res()` and custom parameter decorators. |
| `01 — Core Lessons/3. providersDependencyInjectionAndScopes.html` | Providers, custom providers, singleton, request and transient scopes, dynamic modules and circular dependencies with `forwardRef()`. |
| `01 — Core Lessons/4. requestLifecycleMiddlewareGuardsPipesInterceptors.html` | Request lifecycle order, stage responsibilities, guards before pipes, observable streams and global enhancer binding. |
| `01 — Core Lessons/5. validationPipesSerializationAndOpenApi.html` | `ValidationPipe`, parsing pipes, mapped types, Standard Schema validation, response serialization and OpenAPI. |
| `01 — Core Lessons/6. exceptionFiltersLoggingAndConfig.html` | HTTP exceptions, custom exception filters, `APP_FILTER`, JSON `ConsoleLogger` and `@nestjs/config`. |
| `01 — Core Lessons/7. authGuardsRbacJwtAndSecurity.html` | Guard-based JWT authentication, `@Public()`, roles with `Reflector`, guard ordering, ownership checks and rate limiting. |
| `01 — Core Lessons/8. databasesTypeOrmPrismaDrizzleAndTransactions.html` | Prisma, TypeORM and Drizzle integration, connection lifecycle, transactions, migrations and Terminus health checks. |
| `01 — Core Lessons/9. testingUnitIntegrationAndE2e.html` | `Test.createTestingModule()`, overrides, request-scoped resolution, end-to-end tests, Supertest and Fastify injection. |
| `01 — Core Lessons/10. queuesSchedulingWebSocketsMicroservicesAndProd.html` | BullMQ queues, `@nestjs/schedule`, distributed locks, WebSocket gateways, microservices and production bootstrap. |
| `01 — Core Lessons/nestjs-styles.css` | Shared style sheet. Unchanged during the rebuild. |
| `02 — Practice & Challenges/interactive-nestjs-challenges.html` | Existing quiz, bug-hunt and lifecycle-simulator page. Not rewritten to the documentation standard. |
| `03 — Interview Prep/1. NestJSInterviewBasic.js` | Existing basic interview question bank. Not rewritten to the documentation standard. |
| `03 — Interview Prep/2. NestJSInterviewAdvanced.js` | Existing advanced interview question bank. Not rewritten to the documentation standard. |
| `PROJECT.md` | One practice brief and one capstone brief with observable acceptance criteria mapped to lessons. |
| `AUDIT.md` | Audit record, corrections, verification evidence and explicit unverified items. |

## How to use the module

Open `index.html` in a browser. No build step, server, database, Redis instance or network connection is required to read the lessons. Each lesson loads the shared style sheet from `01 — Core Lessons/nestjs-styles.css`, so the files must stay in their module-relative locations.

The suggested sequence is to read a lesson, use its browser demonstration model, answer the review questions without looking at the lesson, and then attempt the matching practice material. The demonstrations are browser models, not running NestJS applications; their scripts were preserved from the earlier module and do not execute framework code. The interview banks are revision material and were not rewritten.

Code blocks in the lessons are reference examples. Running them requires a separate NestJS v12 workspace, Node.js v20.19 or later (or v22.12 or later on the 22.x line), and the services named by the example, such as Redis, a database or a message broker. The module does not include a `package.json`, starter repository or automated test harness. `PROJECT.md` contains project specifications that a learner can implement in a separate workspace.

## Documentation-standard rebuild

The ten lessons and `index.html` were rewritten in December 2026 to the structure required by `_PLATFORM/CONTENT_STANDARD.md`: one sentence-case `<h1>` per lesson, a `Scope:` paragraph, numbered sections with definitions first, tables for comparisons and rules, reference code blocks with stated effects, a `Failure modes and edge cases` section, a `References` section with external links opening in a new tab, and a `Review questions` section with 5–8 questions and no answers. Stylesheet links, top-bar and hero structure, demonstration markup, element identifiers and previous/next links were preserved. Inline demonstration scripts were kept verbatim.

The following files were **not** rewritten and are not claimed to meet the documentation standard:

- `02 — Practice & Challenges/interactive-nestjs-challenges.html`
- `03 — Interview Prep/1. NestJSInterviewBasic.js`
- `03 — Interview Prep/2. NestJSInterviewAdvanced.js`
- `01 — Core Lessons/nestjs-styles.css`

The practice and interview assets retain earlier wording, NestJS v11 framing and simplified claims. For example, the practice page uses NestJS v11 labels, calls `AsyncLocalStorage` context "zero-overhead" in one explanation, and describes the `@Res()` failure as a request that hangs forever. The lessons state the precise version: v12 is the baseline, per-request context still allocates and has a cost, and `@Res()` without `passthrough` disables NestJS's automatic response pipeline rather than guaranteeing an infinite hang. `AUDIT.md` records this limitation.

## Documentation checked

The coverage matrix was checked on 2026-12-25 against the sources below. The NestJS documentation site served v12 at that time. The v11 line was cross-checked only for migration context and version status.

| Source | Version or scope checked | URL | Date checked |
| --- | --- | --- | --- |
| NestJS documentation | v12 current documentation: fundamentals, techniques, security, data, reliability, HTTP, WebSockets and microservices pages listed in the coverage matrix | https://docs.nestjs.com/ | 2026-12-25 |
| NestJS migration guide | Migration from v11 to v12 | https://docs.nestjs.com/migration-guide | 2026-12-25 |
| NestJS documentation source pages | v12 Markdown sources under `content/` for the covered pages, used to read exact wording and API names | https://raw.githubusercontent.com/nestjs/docs.nestjs.com/master/content/ | 2026-12-25 |
| NestJS releases | Latest release checked: v12.7.6 (2026-12-22); v11 maintenance release checked: v11.2.15 (2026-12-22) | https://github.com/nestjs/nest/releases | 2026-12-25 |
| BullMQ documentation | Current documentation, including the idempotent-jobs pattern | https://docs.bullmq.io/ | 2026-12-25 |

No throughput benchmark or performance percentage supplied by a vendor was adopted as a module claim. Lesson 3 quotes the NestJS documentation's labelled design expectation for request-scoped providers and marks it as an expectation rather than a guarantee. Other numeric examples are illustrative code inputs or protocol constants, not benchmarks.

## Coverage matrix

| Official documentation area | Lesson | What the module covers |
| --- | --- | --- |
| Overview, first steps, CLI and application context | 1 | NestJS role, Node.js runtime requirements, ESM core packages, CLI project formats and upgrade command. |
| Modules, encapsulation, global modules and dynamic module identity | 1, 3 | Module metadata, encapsulation, `@Global()`, imports and exports, dynamic module reference identity. |
| Platform adapters: Express, Fastify and Node | 1 | Adapter comparison, request and response differences, raw-body and middleware implications. |
| Controllers, routing, route parameters and request binding | 2 | Route decorators, parameter decorators, data transfer objects, status codes and declarative responses. |
| Library-specific response handling and custom decorators | 2 | The `@Res()` response-pipeline rule, `@Res({ passthrough: true })`, `createParamDecorator()` and `ExecutionContext`. |
| Providers, custom providers and dependency injection | 3 | `useClass`, `useValue`, `useFactory`, `useExisting`, provider tokens and injection scopes. |
| Injection scopes, scope bubbling and durable providers | 3 | Singleton, request and transient scope, performance implications of request scope, `REQUEST` token and durable-provider caveat. |
| Circular dependencies and module reference | 3 | Provider and module cycles, `forwardRef()`, `ModuleRef`, escaping circular references through a third module or events. |
| Middleware, guards, interceptors, pipes and exception filters | 4 | Lifecycle order, stage inputs and outputs, guards before pipes, RxJS observable streams, filter boundaries. |
| Global and module-scoped enhancers | 4, 7, 9 | `useGlobalGuards()`, `useGlobalPipes()` and `APP_GUARD`/`APP_PIPE`/`APP_FILTER` registration, DI participation, ordering and test visibility. |
| Validation | 5 | `ValidationPipe` with `class-validator`, `whitelist`, `forbidNonWhitelisted`, `transform`, built-in parsing pipes, mapped types and Standard Schema validation. |
| Serialization | 5 | `@Exclude()`, `ClassSerializerInterceptor`, plain object limits and explicit `instanceToPlain()`. |
| OpenAPI | 5 | `@nestjs/swagger` document setup, decorators and Swagger CLI plugin. |
| Exception filters | 6 | HTTP exception classes, `@Catch()`, `HttpAdapterHost`, `APP_FILTER`, logging and error mapping without swallowing errors. |
| Logger | 6 | `ConsoleLogger` options, JSON output, `flattenParams`, `structuredParams` and log levels. |
| Configuration | 6 | `ConfigModule.forRoot()`, `isGlobal`, `cache`, Standard Schema or Joi validation, `validationOptions`, custom loaders and `getOrThrow()`. |
| Authentication and authorization | 7 | JWT verification with guards, `@Public()` metadata, `@Roles()` and `Reflector`, authentication versus authorization, ownership checks. |
| Rate limiting | 7 | `@nestjs/throttler`, route limits, `@SkipThrottle()`, shared `ThrottlerStorage`, proxy-trust caveat. |
| Database integration | 8 | Database clients as providers, connection lifecycle, Prisma, TypeORM and Drizzle configuration. |
| Transactions | 8 | Prisma `$transaction`, Drizzle `db.transaction`, TypeORM `dataSource.transaction` and the transaction-scoped client rule. |
| Migrations and schema safety | 8 | TypeORM `synchronize: false`, migration files and the production danger of `synchronize: true`. |
| Health checks | 8 | Terminus v12 `HealthIndicatorService`, `HealthCheckService`, built-in indicators, liveness versus readiness and status-code behavior. |
| Unit testing | 9 | `Test.createTestingModule()`, `TestingModule`, `get()` and `resolve()`, provider stubs and overrides. |
| End-to-end testing | 9 | `createNestApplication()`, `app.init()`, `app.close()`, Supertest with Express, Fastify `inject()`, Node adapter injection, global enhancers in tests. |
| Test overrides and log assertions | 9 | `overrideProvider`, `overrideGuard`, `overrideInterceptor`, `overridePipe`, `overrideFilter`, `overrideModule`, `useMocker`, capturing loggers. |
| Queues | 10 | `@nestjs/bullmq`, queue registration, job options, `@Processor()` and `WorkerHost`, retries, idempotency and worker separation. |
| Task scheduling and distributed locks | 10 | `ScheduleModule.forRoot()`, `@Cron()`, `@Interval()`, `@Timeout()`, `CronExpression`, `waitForCompletion`, `@nestjs/locks`, `@OnOneInstance()` and `@WithoutOverlapping()`. |
| WebSocket gateways | 10 | `@WebSocketGateway()`, `@SubscribeMessage()`, message and connection decorators, guards, lifecycle hooks, gateway scope and multi-instance caveats. |
| Microservices | 10 | `createMicroservice()`, transports, `@MessagePattern()`, `@EventPattern()`, `@Payload()`, `@Ctx()`, `ClientsModule`, `ClientProxy`, `send()` and `emit()`. |
| Raw request bodies and webhooks | 10 | `rawBody: true`, `RawBodyRequest`, body-parser requirement, Hash-based Message Authentication Code (HMAC) verification, constant-time comparison and event deduplication. |
| Lifecycle events and shutdown | 10 | `enableShutdownHooks()`, shutdown hook order, signal behavior and explicit `app.close()` in tests. |
| Security headers, CORS, versioning and listening | 10 | `useSecurityHeaders()`, CORS origin and method rules, URI versioning and binding on all interfaces. |
| Migration guide v11 to v12 | 1, 6, 8, 9, 10 | ESM core packages, Node.js requirements, Vitest and Jest defaults, JSON logger options, Terminus v12 API, BullMQ scheduler and production startup details. |

## Known gaps and decisions

| Gap | Decision | Detail |
| --- | --- | --- |
| GraphQL, server-sent events, HTTP client module, REPL, CLI project scaffolding and monorepo workflows | Out of scope | The module is an application-architecture and production-basics module. GraphQL and CLI scaffolding are not taught. |
| OAuth 2.0, OpenID Connect, Passport strategies and external identity providers | Out of scope | Lesson 7 verifies JWTs and enforces route and resource authorization; identity-provider protocol design is delegated to a dedicated authentication module. |
| Broker and transport administration for Redis, RabbitMQ, Kafka, NATS and gRPC | Out of scope | Lesson 10 explains NestJS transports, message patterns, client proxies and delivery caveats. Schema authoring, broker clustering and production tuning are not covered. |
| WebSocket Redis adapter, sticky sessions and load-balancer configuration | Cover now at rule level; full deployment out of scope | Lesson 10 states the multi-instance requirements. Adapter implementation and infrastructure setup are not built. |
| Durable providers and custom `ContextIdStrategy` | Defer | Lesson 3 mentions the feature and its cost. A worked implementation is deferred. |
| Request-scoped provider behavior for gateways and microservice messages | Cover now at rule level | Lesson 3 notes the v12 gateway and message scope behavior; lesson 10 gives the per-connection gateway cost. No executable example is included. |
| Third-party Terminus indicators and custom health-check transports | Out of scope | Lesson 8 covers the v12 health-indicator API, database and memory indicators, and liveness versus readiness. Custom vendor indicators are not covered. |
| Practice page and interview banks rewritten to the documentation standard | Deferred | The files are retained as supporting assets. They were not rewritten in this pass and are not claimed to meet the standard. |
| Runnable capstone repository and acceptance-test harness | Not present | `PROJECT.md` supplies practice and capstone briefs with observable criteria. No starter files, package manifest or test runner are shipped. |
| Automated browser testing of demonstration models | Deferred | Demonstration scripts were checked for JavaScript syntax and element identifiers. They were not opened in an automated browser driver. |
| Full HTTP status check of every external reference URL | Deferred | References point to official documentation and standards pages. Link status was not checked across the network in this audit. |
| Independent human review | Deferred | The rewrite and checks were performed by one agent. |

## Verification performed

Verification was run from the project root and the module directory after the final content edits:

- `node apply-lessons.mjs --track backend --module "04 — NestJS" --no-build --no-report` reported `PASS 02 — Backend / 04 — NestJS — 10 lesson(s), 0 error(s), 0 warning(s)`.
- Each lesson's inline `<script>` was extracted and parsed with `node --check`; all ten scripts parse.
- Every `getElementById()` target referenced by an inline script exists in the same lesson.
- Every local `href` and `src` in the ten lessons and `index.html` resolves to an existing file; every lesson loads `nestjs-styles.css`; the previous/next lesson chain matches lesson order 1 through 10.
- `index.html` links all ten lesson files, the practice page, both interview banks, `README.md`, `AUDIT.md` and `PROJECT.md`.
- The inline demonstration scripts are unchanged from the pre-rebuild files, and the known demonstration element identifiers are preserved. Supporting practice and interview files and the style sheet are unchanged.
- `AUDIT.md` records the detailed results, exceptions and unverified items.

## What was not verified

- The NestJS code examples were not installed, compiled, type-checked or executed against NestJS v12 packages, a database, Redis, a message broker or a browser.
- External reference URLs were not status-checked over the network.
- The browser demonstrations were not exercised in a real browser or an automated DOM harness; only script syntax and identifier presence were checked.
- HTML rendering, responsive layout, accessibility and conformance to the Nu HTML Checker were not checked.
- Claims in the practice page and interview banks were not audited line by line; those files were deliberately left unchanged.
- No platform content index rebuild, platform test run or independent human review was performed. `AUDIT.md` contains the complete list.
