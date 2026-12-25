# PROJECT — 11 Spring Boot

This document defines two exercises for the module: a practice brief that covers the core request, persistence, security and messaging path, and a capstone brief that adds the operational, AI-assisted and packaging concerns from the later lessons. Both are specifications for a learner implementation. The module does not ship starter code for either brief, and the static lessons do not satisfy these criteria by themselves.

Each acceptance criterion is written as an observable behaviour that can be checked with HTTP requests, database queries, test output, container commands or log inspection.

## Practice brief: Order service with secure persistence and reliable events

### Context

A team is extracting an order service from a monolith. The service owns orders and order lines in PostgreSQL, exposes a versioned HTTP API to internal clients, authenticates callers with OAuth 2.0 access tokens, and publishes an `OrderPlaced` event to Apache Kafka for downstream billing and notification consumers. The implementation must be readable by new team members, fail safely under retries and concurrent updates, and be testable without a shared staging environment.

### Functional requirements

- FR-P1: Expose create, read, list and cancel operations for orders under `/api/orders` using a documented API version header or path strategy. Every error response uses the problem details structure with a stable type and status.
- FR-P2: Bind environment-specific settings (database URL, Kafka bootstrap servers, issuer URI for tokens, feature limits) through validated typed configuration records and profiles. No credential is committed to source control or baked into an artifact.
- FR-P3: Store orders, order lines and outbox events in PostgreSQL. Schema changes are applied by a versioned migration tool; the application validates the schema at startup and does not create or modify tables automatically.
- FR-P4: Enforce request validation at the boundary and return `400` for malformed input and `422` for semantic business rule violations, with field-level details.
- FR-P5: Authenticate callers as a stateless JWT resource server, authorize by role and ownership, and keep health endpoints reachable only as required by the deployment.
- FR-P6: Persist an order change and its outbox event in one database transaction. A relay publishes committed outbox events to Kafka, marks them sent, and tolerates duplicate publication.
- FR-P7: Make order cancellation idempotent and reject concurrent conflicting state changes with `409`. Detect concurrent updates with optimistic locking.
- FR-P8: Cache product reference data used when reading orders; a cache entry must not cross tenant boundaries, must have a bounded lifetime and size, and must be invalidated or tolerated when stale.
- FR-P9: Provide automated tests for domain rules, web validation and security, PostgreSQL persistence with Flyway, outbox relay behavior and one end-to-end HTTP flow.
- FR-P10: Configure Actuator so only health, info and metrics are reachable on a private management port, with liveness and readiness health groups and no unauthenticated exposure of environment, heap dump or logging controls.

### Constraints

- Use Spring Boot 4.2 with Spring Framework 7.1, Spring Security 7.2, Spring Data JPA and Spring Kafka as documented for this module. Version choices must be explicit in the build file.
- Use constructor injection for required collaborators and keep domain objects free of transport and persistence annotations where practical.
- Configure `spring.jpa.open-in-view=false`; responses are mapped from explicit DTOs or projections, never from entities directly.
- Use `spring.jpa.hibernate.ddl-auto=validate` and Flyway or an equivalent migration tool. Automatic schema update is prohibited in every environment that stores data that must survive a restart.
- The cache must not use the unbounded default cache manager in the deployed configuration.
- Kafka consumers must tolerate at-least-once delivery; the project must state how duplicates are detected.
- Tests that require PostgreSQL or Kafka must provision them through Testcontainers or equivalent isolated infrastructure; the test command and prerequisites must be documented.
- The project must not log access tokens, passwords, connection strings or full request bodies containing personal data.

### Acceptance criteria and lesson mapping

| ID | Observable acceptance criterion | Supporting lessons |
| --- | --- | --- |
| P-AC1 | A request to create an order with a missing field returns `400` with a problem details body; a request whose quantity violates a business rule returns `422` with a field-level error. | 3, 10 |
| P-AC2 | A unit test instantiates the pricing or cancellation domain class without a Spring context, and the test fails when the rule is deliberately removed. | 1, 10 |
| P-AC3 | Starting the application with a missing required configuration property fails fast with a validation message naming the property. | 1, 2 |
| P-AC4 | A request without a token returns `401`; a valid token for a non-owner requesting or cancelling another customer's order returns `403` or `404` according to the documented policy, and the order state is unchanged. | 6, 10 |
| P-AC5 | A query log or test assertion shows that reading a single order does not issue one query per order line, and that serializing the response does not open a session after the transaction ends. | 5 |
| P-AC6 | Two concurrent cancellation requests for the same order produce exactly one `200` and one `409`; the database shows the order cancelled once. | 5, 7 |
| P-AC7 | An update based on a stale version returns `409` and does not overwrite the newer row. | 5 |
| P-AC8 | Stopping the database after startup leaves the liveness health group successful while the readiness health group reports not ready. | 11 |
| P-AC9 | A forced failure after the outbox insert but before Kafka publication leaves the order and outbox row committed; after the relay restarts, the event is published and the row is marked sent. | 8 |
| P-AC10 | Delivering the same outbox event twice to the consumer results in one effective side effect, demonstrated by a test or a unique constraint. | 8 |
| P-AC11 | A cache entry for tenant A is never returned for tenant B; changing the cached reference data for tenant A is reflected within the documented bound. | 8 |
| P-AC12 | A raw request to the management port for an unexposed Actuator endpoint returns `404` or is unreachable, and `/actuator/health/readiness` and `/actuator/health/liveness` return the expected states. | 11, 6 |
| P-AC13 | The documented test command runs unit, slice and integration tests from a clean checkout with only the documented container runtime prerequisite. | 10 |
| P-AC14 | Removing the ownership predicate from the read query causes at least one test to fail, demonstrating that the authorization test is effective. | 6, 10 |

## Capstone brief: Multi-tenant support desk with an AI triage assistant

### Context

A business operates a support desk for several tenant organizations. Agents authenticate through an identity provider, customers submit tickets through an API, and an AI triage assistant suggests a category, priority and reply using an internal knowledge base. The service must remain available during dependency outages and deployments, keep tenants isolated, publish durable domain events for analytics, and export telemetry to a collector. The capstone consolidates the module and must be delivered as a runnable service with a container image and an operations note.

### Functional requirements

- FR-C1: Support tenant-scoped ticket creation, retrieval, update, listing and closure. Every repository query and cache key includes the tenant identifier, and callers cannot read or modify another tenant's ticket.
- FR-C2: Provide a Spring AI `ChatClient` endpoint that classifies a ticket into a validated record shape, returns suggested priority and category, and handles malformed model output, timeouts and provider errors without corrupting the ticket.
- FR-C3: Expose tool-calling functions for reading the authenticated caller's own tickets and tenant knowledge articles. Tool implementations derive identity and tenant from the security context, not from model-supplied identifiers, and mutating tools are not exposed to the model.
- FR-C4: Answer agent questions from a vector store containing tenant knowledge articles. Retrieval filters by tenant before prompt construction, and the response records which documents were used.
- FR-C5: Record model calls, token usage when the provider reports it, tool calls and HTTP requests with Micrometer observations; export traces, metrics and logs over OTLP to a collector when configured.
- FR-C6: Publish `TicketCreated` and `TicketClosed` events through the transactional outbox to Kafka with idempotent consumers, retry and dead-letter handling for malformed records.
- FR-C7: Limit the blast radius of slow dependencies with timeouts, bounded retry on idempotent operations only, per-instance concurrency limits and a documented limit on concurrent model calls.
- FR-C8: Validate all configuration at startup, supply all secrets at runtime, and use profiles for local and deployed environments without maintaining divergent bean definitions.
- FR-C9: Expose liveness, readiness and startup probes on the main port or a protected management port according to a documented decision, and enable graceful shutdown with a timeout shorter than the orchestrator grace period.
- FR-C10: Package the service as a layered OCI image that runs as a non-root user, and provide a measured decision for JVM with an AOT cache versus GraalVM Native Image.
- FR-C11: Produce structured logs without credentials, tokens, prompt contents containing personal data or full retrieved documents.
- FR-C12: Supply automated tests for tenant isolation, authorization, transactions, outbox delivery, AI response validation, tool authorization and retrieval filtering, plus one full integration test with real PostgreSQL and Kafka containers.

### Constraints

- Use supported releases from the module: Spring Boot 4.2, Spring Framework 7.1, Spring Security 7.2, Spring Data JPA 4.2 and Spring AI 2.1. The build must pin versions and record them in the project README.
- PostgreSQL is the system of record. Schema changes are applied by Flyway or an equivalent tool; `ddl-auto=update` is prohibited.
- The AI provider is configurable and is not assumed to support prompt caching, schema guarantees or identical retry behavior. The application must not require provider-specific features for its core ticket workflow; when the model provider is unavailable, ticket creation and manual triage must still work.
- No PII or credentials may be placed in container layers, source control, log messages or URLs. Tool and retrieval authorization must be enforced outside the model.
- The model must be treated as untrusted input: every tool argument and every model response is validated at the application boundary.
- Spring AOT, CDS or an AOT cache may be used only with the extracted application layout and documented commands for the chosen Java version.
- The container image must include a health check or documented probe configuration, a non-root user, pinned base image references and an SBOM produced by Buildpacks or the build tooling.
- The project must include an operations note listing configuration properties, required secrets, metrics and alerts, backup and migration steps, and the documented rollback procedure for a schema change.

### Acceptance criteria and lesson mapping

| ID | Observable acceptance criterion | Supporting lessons |
| --- | --- | --- |
| C-AC1 | A request authenticated as tenant A for a ticket in tenant B receives `403` or `404`; direct queries and cache reads with tenant A's context return no tenant B data. | 1, 5, 6, 8 |
| C-AC2 | A valid ticket submission returns `201` with a `Location` header; an invalid body returns `400`; a stale-version update returns `409`; an unexpected exception returns a problem details response without a stack trace. | 3, 5 |
| C-AC3 | With the model provider unreachable or returning malformed output, ticket creation still succeeds, the ticket is saved without an AI suggestion, and the failure is observable through metrics or logs. | 4, 7, 9 |
| C-AC4 | A model response that violates the expected schema triggers a bounded recovery attempt and, if still invalid, a controlled error response rather than an unvalidated record persisted to the database. | 9 |
| C-AC5 | A support agent asks the assistant to look up a ticket belonging to another tenant; no cross-tenant data appears in the tool result, and an audit record shows the denial. | 6, 9 |
| C-AC6 | A knowledge question returns an answer with citations limited to the caller's tenant; removing the tenant filter from retrieval causes the tenant-isolation test to fail. | 9, 10 |
| C-AC7 | Model-call metrics include operation count and token usage only when the provider reports usage; the dashboard documentation lists which metrics are guaranteed and which are provider-dependent. | 9, 11 |
| C-AC8 | The outbox relay is stopped, a ticket is created, and the row is later published after the relay restarts; delivering the event twice produces one downstream effect. | 8 |
| C-AC9 | A malformed Kafka record is routed to a dead-letter topic after the configured retries and does not block other records indefinitely. | 8 |
| C-AC10 | Stopping PostgreSQL after startup leaves liveness successful and readiness not ready; stopping the main application port is detected by the documented probe configuration. | 11, 12 |
| C-AC11 | Sending `SIGTERM` to the container while a long request is in flight allows the request to finish within the configured timeout, and the timeout is shorter than the orchestrator grace period. | 7, 12 |
| C-AC12 | `docker inspect` shows a non-root user and an image history with separate dependency and application layers; replacing only application code and rebuilding produces a cached dependency layer. | 12 |
| C-AC13 | The project README records startup and memory measurements for the JVM packaging and, if built, the native image, and justifies the chosen deployment mode with those measurements rather than a general claim. | 12 |
| C-AC14 | A collector receives traces, metrics and structured logs with a correlation identifier for one end-to-end request, and OTLP export failure is visible to operators without stopping HTTP traffic. | 11 |
| C-AC15 | The documented test command passes on a machine with a container runtime; removing the tenant predicate from the retrieval filter or the tool authorization check causes at least one test to fail. | 6, 9, 10 |
| C-AC16 | The operations note lists every required environment variable or secret, the migration command, the rollback procedure and the alert conditions for readiness failure, outbox lag and collector outage. | 2, 8, 11, 12 |

## Out of scope for both briefs

- Building a frontend application or a public identity provider.
- Deploying to a managed cloud cluster; a local container runtime is sufficient for the observable criteria.
- Load testing beyond the concurrency cases stated in the acceptance criteria.
- Building a provider-specific fine-tuned model or evaluating model quality with a labelled benchmark.
- Replacing PostgreSQL, Kafka or the container runtime with a different product unless the learner documents equivalent behavior.
