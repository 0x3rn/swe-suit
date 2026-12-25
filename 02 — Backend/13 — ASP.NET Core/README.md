# 13 — ASP.NET Core

A twelve-lesson module on building and operating ASP.NET Core applications on .NET 10 (Long-Term Support, LTS)
and .NET 11. The lessons were rewritten to the documentation standard in `_PLATFORM/CONTENT_STANDARD.md`. Coverage
is scoped to the module's lesson list and does not represent every ASP.NET Core feature or every .NET workload.
The code samples are illustrative; the host used for this rewrite had no .NET SDK, so samples were not compiled or
run.

## Contents

| Path | Purpose |
| --- | --- |
| `index.html` | Module overview: purpose, prerequisites, outcomes, lesson table, practice assets, coverage notes, out of scope and document links. |
| `01 — Core Lessons/1. whatIsAspNetCoreKestrelHostingAndMiddlewarePipeline.html` | Hosting model, Kestrel, `CreateBuilder` versus `CreateSlimBuilder`, HTTP/1.1–HTTP/3, middleware order, routing. |
| `01 — Core Lessons/2. dependencyInjectionLifetimesKeyedServicesAndOptions.html` | Service lifetimes, captive dependencies, keyed services, options patterns and validation. |
| `01 — Core Lessons/3. minimalApisRouteGroupsTypedResultsAndControllers.html` | Route groups, `TypedResults` unions, endpoint filters, parameter binding, MVC controllers. |
| `01 — Core Lessons/4. validationAsyncValidationOpenApi32AndProblemDetails.html` | Built-in validation, .NET 11 async validation, OpenAPI 3.1/3.2, RFC 9457 Problem Details, exception handling. |
| `01 — Core Lessons/5. authenticationJwtOidcCookiesPasskeysAndAuthorization.html` | JWT bearer, OpenID Connect, cookies, BFF, passkeys, policies, resource authorization, CORS, CSRF. |
| `01 — Core Lessons/6. efCoreDapperIntegrationMigrationsAndScopedDbContext.html` | EF Core pooling and factories, Dapper, `NpgsqlDataSource`, migrations, interceptors, transactional outbox. |
| `01 — Core Lessons/7. hybridCacheOutputCachingRateLimitingAndResilience.html` | `HybridCache`, output caching, rate limiter algorithms, standard HTTP resilience handler. |
| `01 — Core Lessons/8. realTimeServerSentEventsSignalRAuthRefreshAndGrpc.html` | Server-sent events, SignalR scale-out and .NET 11 credential refresh, gRPC. |
| `01 — Core Lessons/9. backgroundServicesChannelsPeriodicTimerAndGracefulShutdown.html` | `IHostedService`/`BackgroundService`, channels, timers, scoped resolution, graceful shutdown. |
| `01 — Core Lessons/10. testingWebApplicationFactoryIntegrationAndTestcontainers.html` | `WebApplicationFactory`, Testcontainers PostgreSQL, Respawn, WireMock.Net, handler tests, `FakeTimeProvider`. |
| `01 — Core Lessons/11. observabilityOpenTelemetryHealthChecksAndAspire.html` | OpenTelemetry OTLP export, `[LoggerMessage]`, liveness and readiness probes, `.NET Aspire`. |
| `01 — Core Lessons/12. nativeAotMinimalApisKestrelHardeningDockerAndProductionOps.html` | Native AOT Minimal APIs, JSON source generation, Kestrel limits, forwarded headers, container images, go-live checklist. |
| `01 — Core Lessons/aspnet-styles.css` | Shared style sheet. Unchanged during the rewrite. |
| `02 — Practice & Challenges/interactive-aspnet-challenges.html` | Browser quiz, bug-hunt exercise and code generator. Existing supporting material, not rewritten. |
| `03 — Interview Prep/1. AspNetCoreBasic.js` | 100 basic questions and answers. Existing supporting material, not rewritten. |
| `03 — Interview Prep/2. AspNetCoreAdvanced.js` | 100 advanced questions and answers. Existing supporting material, not rewritten. |
| `PROJECT.md` | Module acceptance criteria, one practice brief and one capstone brief with observable criteria. |
| `AUDIT.md` | Audit record: files changed, factual corrections, verification performed, unverified items. |

## How to use the module

Open `index.html` in a browser. No build step, server, database or network connection is required to read the
lessons or use the demonstrations. The lessons expect the prerequisites listed on `index.html`: C# basics, HTTP
basics and general backend concepts. Suggested sequence:

1. Read each lesson in order and reproduce the small snippets in a development environment with the matching .NET
   SDK when one is available.
2. Use the demonstration panel at the end of the prose to check the lesson's decision rules; each panel is a fixed
   browser model, not a live service or a measurement.
3. Answer the review questions without notes, then check the referenced documentation for API signatures.
4. Use the two briefs in `PROJECT.md` for practice and consolidation, and the existing Arcade and interview banks
   for additional revision.

## Documentation checked

Reference URLs were checked for HTTP status on 2026-12-23. Documentation pages were reviewed during the rewrite
period 2026-12-18 to 2026-12-23. The versions below are the versions the lessons cite; where an ASP.NET Core page
is versioned in the URL, the `view=aspnetcore-11.0` page was consulted alongside the .NET 10 release notes.

| Source | Version or URL | Date checked |
| --- | --- | --- |
| ASP.NET Core overview, Kestrel, middleware, routing, hosting | Current `view=aspnetcore-11.0` pages — https://learn.microsoft.com/en-us/aspnet/core/introduction-to-aspnet-core?view=aspnetcore-11.0 | 2026-12-23 |
| Dependency injection and options | Current pages — https://learn.microsoft.com/en-us/aspnet/core/fundamentals/dependency-injection?view=aspnetcore-11.0 and https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options?view=aspnetcore-11.0 | 2026-12-23 |
| Minimal APIs, validation, OpenAPI and error handling | Current `view=aspnetcore-11.0` pages — https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis/overview?view=aspnetcore-11.0 | 2026-12-23 |
| Authentication, passkeys, authorization, CORS, CSRF | Current `view=aspnetcore-11.0` pages — https://learn.microsoft.com/en-us/aspnet/core/security/authentication/?view=aspnetcore-11.0 | 2026-12-23 |
| EF Core 11 documentation | Current pages — https://learn.microsoft.com/en-us/ef/core/ and https://learn.microsoft.com/en-us/ef/core/what-is-new/ef-core-11.0/whatsnew | 2026-12-23 |
| Caching, rate limiting and resilience | Current pages — https://learn.microsoft.com/en-us/aspnet/core/performance/caching/hybrid?view=aspnetcore-11.0, https://learn.microsoft.com/en-us/aspnet/core/performance/caching/output?view=aspnetcore-11.0, https://learn.microsoft.com/en-us/aspnet/core/performance/rate-limit?view=aspnetcore-11.0, https://learn.microsoft.com/en-us/dotnet/core/resilience/http-resilience | 2026-12-23 |
| SignalR, gRPC, channels and hosted services | Current pages — https://learn.microsoft.com/en-us/aspnet/core/signalr/introduction?view=aspnetcore-11.0, https://learn.microsoft.com/en-us/aspnet/core/grpc/?view=aspnetcore-11.0, https://learn.microsoft.com/en-us/dotnet/core/extensions/channels, https://learn.microsoft.com/en-us/aspnet/core/fundamentals/host/hosted-services?view=aspnetcore-11.0 | 2026-12-23 |
| Integration testing | Current pages — https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-11.0 and https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis/test-min-api?view=aspnetcore-11.0 | 2026-12-23 |
| Testing tools | Testcontainers for .NET, Respawn, WireMock.Net, xUnit.net, Npgsql basic usage — https://dotnet.testcontainers.org/, https://github.com/jbogard/Respawn, https://github.com/WireMock-Net/WireMock.Net, https://xunit.net/, https://www.npgsql.org/doc/basic-usage.html | 2026-12-23 |
| Observability and logging | OpenTelemetry .NET and OTLP — https://opentelemetry.io/docs/languages/dotnet/, https://opentelemetry.io/docs/specs/otlp/, https://learn.microsoft.com/en-us/dotnet/core/diagnostics/observability-with-otel, https://learn.microsoft.com/en-us/dotnet/core/extensions/logging | 2026-12-23 |
| Health checks, Aspire and Kubernetes probes | https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/health-checks?view=aspnetcore-11.0, https://learn.microsoft.com/en-us/dotnet/aspire/get-started/aspire-overview, https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/ | 2026-12-23 |
| Native AOT, containers, Kestrel limits and proxies | https://learn.microsoft.com/en-us/aspnet/core/fundamentals/native-aot?view=aspnetcore-11.0, https://learn.microsoft.com/en-us/dotnet/core/deploying/native-aot/, https://learn.microsoft.com/en-us/dotnet/core/docker/publish-as-container, https://learn.microsoft.com/en-us/dotnet/core/docker/container-images, https://learn.microsoft.com/en-us/aspnet/core/fundamentals/servers/kestrel/options?view=aspnetcore-11.0, https://learn.microsoft.com/en-us/aspnet/core/fundamentals/servers/kestrel/request-limits?view=aspnetcore-11.0, https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/proxy-load-balancer?view=aspnetcore-11.0 | 2026-12-23 |
| Release notes | ASP.NET Core in .NET 10 — https://learn.microsoft.com/en-us/aspnet/core/release-notes/aspnetcore-10.0?view=aspnetcore-10.0; ASP.NET Core in .NET 11 — https://learn.microsoft.com/en-us/aspnet/core/release-notes/aspnetcore-11 | 2026-12-23 |
| Specifications and standards | RFC 9110, RFC 9113, RFC 9114, RFC 7239, RFC 9457 — https://www.rfc-editor.org/rfc/rfc9110, https://www.rfc-editor.org/rfc/rfc9457; W3C Trace Context — https://www.w3.org/TR/trace-context/ | 2026-12-23 |
| OWASP guidance | Logging Cheat Sheet — https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html | 2026-12-23 |

## Coverage matrix

| Documentation area | Lesson |
| --- | --- |
| ASP.NET Core hosting model, Kestrel server, HTTP/1.1–HTTP/3, middleware pipeline, routing, `CreateBuilder` and `CreateSlimBuilder` | 1 |
| Dependency injection lifetimes, captive dependencies, keyed services, options binding and `ValidateOnStart` | 2 |
| Minimal API route groups, parameter binding, `TypedResults`, endpoint filters, MVC controllers and comparison | 3 |
| .NET 10 built-in Minimal API validation, .NET 11 asynchronous validation, OpenAPI versions and YAML, RFC 9457 Problem Details, `IExceptionHandler` | 4 |
| JWT bearer, OpenID Connect, cookie authentication, BFF pattern, .NET 10 passkeys, policies, resource-based authorization, CORS, CSRF and Fetch Metadata | 5 |
| EF Core DbContext pooling, `IDbContextFactory`, tracking, migrations, interceptors, Dapper, `NpgsqlDataSource`, transactional outbox | 6 |
| `HybridCache` tiers and invalidation, output caching, rate limiter algorithms and rejection handling, standard HTTP resilience handler | 7 |
| `.NET 10` server-sent events, SignalR scale-out with Redis backplane, `.NET 11` SignalR authentication refresh, gRPC | 8 |
| `IHostedService` and `BackgroundService`, channels, timers, scoped service resolution, graceful shutdown and timeouts | 9 |
| `WebApplicationFactory`, `TestServer`, fixture lifetimes, service overrides, Testcontainers PostgreSQL, Respawn, WireMock.Net, handler and clock testing | 10 |
| OpenTelemetry traces, metrics and logs, OTLP export, `[LoggerMessage]`, structured logging, liveness/readiness/startup probes, `.NET Aspire` | 11 |
| Native AOT Minimal APIs, JSON source generation, Kestrel limits and timeouts, `ForwardedHeaders` trust, container publishing, chiseled images, production checklist | 12 |

## Known gaps and decisions

| Gap | Decision |
| --- | --- |
| Supporting Arcade page and interview question banks retain earlier voice and simplifications | Deferred. Out of scope for this rewrite; retained as existing supporting assets and marked as not rewritten on `index.html`. Verify their claims separately before treating them as authoritative. |
| No runnable capstone project in the module | Out of scope. `PROJECT.md` provides one practice brief and one capstone brief with observable acceptance criteria mapped to lessons; no starter code or test harness ships with the module. |
| No .NET SDK on the rewrite host | The C# code and project files in the lessons are illustrative and were not compiled or executed. A learner or maintainer with the matching SDK must compile and run them, and must run the published AOT binary, to verify behavior. |
| No browser driver on the rewrite host | Demonstrations were checked by script inspection and Node.js parse of inline scripts, and by local link and identifier checks; rendering and interaction were not exercised in a real browser. |
| Version-specific claims about .NET 10/11 features | Tied to the cited release notes and documentation checked on the dates above. Features flagged as .NET 11 are preview or release-version dependent; check the target framework and package versions before use. |
| Cloud-provider, Kubernetes cluster, reverse proxy and container runtime behavior | Out of scope. Lessons describe configuration and failure modes, not cluster administration or provider setup. |
| Performance figures | Script panels and lesson examples avoid presented benchmarks. Figures that remain in inline scripts are authored illustrative assumptions and are labelled as such next to the demonstration; no throughput, latency, memory or image-size figure is verified. |
| Blazor, Razor Pages, MVC views, identity provider setup, OAuth/OIDC flow design, passkey ceremony implementation | Out of scope. The module explains how authentication and authorization middleware consume tokens or identities, not how to build an identity provider. |
| Database engine administration, migrations in production, backup and failover | Out of scope except for application-level guidance in lessons 6, 9 and 12. |

## Verification performed

- `node apply-lessons.mjs --track backend --module "13 — ASP.NET Core" --no-build --no-report` from the project root: structural validation of all twelve lessons and module documents.
- Manual inspection and Node.js syntax checks of every inline `<script>`; all preserved demonstration element identifiers exist and are unique; previous/next navigation links were checked for the full lesson chain.
- Local `href` resolution across lessons, `index.html` and this module's documents; every internal link was checked against the files on disk.
- Review of every `References` anchor for `target="_blank"` and `rel="noopener noreferrer"`.
- HTTP status pass over every unique external reference URL on 2026-12-23; broken or moved URLs were replaced with current documentation URLs.
- Direct fetch of selected Microsoft Learn and vendor documentation pages to verify specific claims about HybridCache, output caching, rate limiting, HTTP resilience, health checks, hosted services, SignalR authentication refresh, OpenAPI, Native AOT, Kestrel options, forwarded headers and container publishing.

Commands and results are recorded in `AUDIT.md`.

## Not verified

- The C#, project files, YAML and Docker-related commands in the lessons were not compiled, published or run. There was no .NET SDK, container runtime, PostgreSQL server, Redis server or Kubernetes cluster on the host.
- No browser-based rendering, layout, responsive behavior or interactive click-through was tested.
- External documentation content was fetched for specific claims, but not every line of every reference page was re-read; links were checked for reachability, not for future stability.
- The supporting Arcade HTML and interview JavaScript banks were not rewritten or audited for claim accuracy; only their existence and, for the interview banks, their item counts were checked.
- No independent human review was performed.
