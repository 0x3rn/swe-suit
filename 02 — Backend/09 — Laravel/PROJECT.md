# PROJECT — 09 Laravel

Status: documentation rebuild complete. Verification is manual until a module harness is added.

## Purpose

This document contains two build briefs for learners working in a Laravel 13 project on PHP 8.3–8.6: a focused practice brief that exercises a single request path end to end, and a capstone brief that combines all twelve lessons. Both briefs state context, functional requirements, constraints and observable acceptance criteria. The acceptance criteria are written as behaviours or command outputs that can be checked; they are not satisfied by reading the lessons or running the browser labs.

## Practice brief — Support ticket API

### Context

A small internal support application needs a JSON API for support tickets and comments. Tickets belong to an organisation and a requester; agents can be assigned to a ticket. The application already uses Laravel 13 with a working authentication setup and a database connection. The goal is to implement one complete vertical slice with explicit validation, authorization, transaction boundaries, a queued notification and tests that would fail if a security check were removed.

### Functional requirements

1. A ticket has an organisation, a requester, an optional assigned agent, a subject, a status (`open`, `pending`, `resolved`), a priority (`low`, `normal`, `high`) and timestamps. Comments belong to a ticket and an author.
2. Authenticated users can create tickets in their organisation, list only tickets in their organisation, view a ticket in their organisation, assign an agent, change status and add comments.
3. Creating or updating a ticket validates input through a form request. Fields outside the validated set, such as `organisation_id` or `requester_id` supplied by the client, must be ignored unless the form request explicitly authorizes and includes them.
4. A policy controls viewing, updating and assigning a ticket. A member of another organisation receives HTTP 403. A guest receives HTTP 401. A missing ticket identifier in the route receives HTTP 404 through route model binding.
5. Changing a ticket's status from `open` to `resolved` records a resolution timestamp once, inside a database transaction, and dispatches a `TicketResolved` event after the transaction commits. A queued listener sends a notification through a first-party fakeable channel and must be safe if the job runs more than once.
6. A cached summary key holds the count of open tickets for an organisation. It is invalidated when a ticket is created, changes status or is deleted through an Eloquent model. A Query Builder bulk update must explicitly invalidate the same key.
7. A `GET /api/tickets` response uses an API resource with a fixed field shape. `requester`, `assignee` and `comments` appear only when the corresponding relation is loaded, and the endpoint avoids N+1 queries.
8. Database migrations can be rolled back on a fresh database with `php artisan migrate:rollback` after `php artisan migrate`. `migrate:fresh` is used only in the local and test environments.
9. The test suite includes feature tests for the owner, another authenticated user in the same organisation, a user in another organisation and a guest. Tests use `RefreshDatabase`, model factories and `Queue::fake()` or `Event::fake()` where the side effect is not the subject under test.
10. The lesson 12 release checklist is applied in the project README: `APP_DEBUG=false` in production configuration, no `env()` calls outside `config/*.php`, and a documented release sequence using `php artisan optimize` and `php artisan migrate --force`.

### Constraints

- Use Laravel 13 and PHP 8.3–8.6 syntax. Do not depend on a specific frontend framework.
- Use Sanctum or the application's existing session authentication. Do not add Passport unless OAuth 2.0 is required.
- All state-changing web routes remain behind CSRF protection; JSON API tests must account for the framework disabling CSRF checks during tests and the CSRF middleware must remain enabled in routes.
- No secrets in the repository. Configuration reads environment values only inside `config/*.php`.
- Use the `database` queue connection or a local queue driver in development; the queued listener must not require an external paid service to pass the test suite.
- Do not edit the module's style sheet or supporting practice and interview files.

### Observable acceptance criteria

| ID | Given | When | Then | Supported by lesson |
| --- | --- | --- | --- | --- |
| PB-1 | A clean local database | `php artisan migrate` then `php artisan migrate:rollback` is run | All ticket and comment tables are created and then removed without an error; a second `migrate` succeeds. | 6 |
| PB-2 | A validated create request from an authenticated user | The ticket is created | The response is HTTP 201 with the documented resource fields; the database contains the ticket with the authenticated user as requester. | 3, 4, 5 |
| PB-3 | A create request that includes `organisation_id` for another organisation | The request is submitted | The field is not written from the request payload; the ticket is created in the authenticated user's organisation. | 4, 5 |
| PB-4 | A ticket owned by organisation A | A user from organisation B requests `GET /api/tickets/{ticket}` | The response is HTTP 403 and no ticket data is returned. | 3, 7 |
| PB-5 | No authenticated session or token | A request is made to `GET /api/tickets/{ticket}` | The response is HTTP 401. | 7 |
| PB-6 | An authenticated user | A request is made to `/api/tickets/999999` | The response is HTTP 404. | 3 |
| PB-7 | A ticket in `open` state | Two resolve requests are sent concurrently or replayed | Exactly one resolution timestamp is recorded; the status change and timestamp are committed together; a second resolve does not create a second notification job for an already resolved ticket. | 6, 9 |
| PB-8 | The queued listener runs twice for the same ticket | The listener executes with the same payload | The notification is recorded once, using an idempotency key or unique constraint; no duplicate side effect is observable. | 9 |
| PB-9 | A transaction that updates a ticket and throws before commit | The exception is caught by the caller | The ticket update is rolled back and the queued listener is not dispatched. | 6, 9 |
| PB-10 | A cached open-ticket count for an organisation | A ticket is created, resolved or deleted through Eloquent, then the summary endpoint is requested | The summary reflects the new count on the next request without a stale value. | 10 |
| PB-11 | A list request with ten tickets and their requesters | `GET /api/tickets` is called and the query log is inspected | The number of queries is bounded and does not grow with the number of tickets; the response includes requester data only because the relation was loaded. | 4, 5 |
| PB-12 | The test suite | `php artisan test` is run | All feature and unit tests pass; removing the policy check or the organisation scope causes at least one test to fail. | 11 |
| PB-13 | The project's production configuration | `php artisan config:cache` is run and the application is booted | No controller or service calls `env()` directly; configuration values are read with `config()`. | 12 |
| PB-14 | A ticket resource request from an authenticated user | The response headers are inspected | The response is JSON with the documented content type; no unvalidated request field appears in the response. | 4 |

## Capstone brief — Order fulfillment service

### Context

A small commerce team operates a Laravel 13 application that accepts orders, charges a payment provider, notifies customers and provides an agent dashboard. The current prototype is a single controller with inline validation, no authorization checks, synchronous external calls and no tests. The capstone replaces the prototype with a structured service that covers all twelve lessons: application structure, container bindings, routes and middleware, validation and resources, Eloquent and migrations, authentication and authorization, Blade or Livewire views, queues and scheduling, cache, events, broadcasting, AI integration, tests and production deployment.

### Functional requirements

1. **Application structure.** The project uses Laravel 13 with the streamlined `bootstrap/app.php` configuration. A health route is available at `/up` and dispatches a listener that checks the database connection.
2. **Service layer and container.** Order pricing and payment gateway access are defined behind interfaces bound in a service provider. Request-scoped state is registered with `scoped()` rather than `singleton()`. A facade or service is resolved from the container and can be replaced with a fake in tests.
3. **HTTP layer.** The API exposes:
   - `POST /api/orders` to create an order;
   - `GET /api/orders/{order}` to read an order;
   - `GET /api/orders` to list the authenticated customer's orders;
   - `POST /api/orders/{order}/cancel` to cancel an order;
   - `POST /api/orders/{order}/payment` to record a payment result from the provider callback.
   Routes use controllers and route model binding. A scoped binding ensures an order identifier only resolves within the authenticated customer's records or a policy returns HTTP 403; a missing identifier returns HTTP 404. Rate limits apply to create and payment routes and return HTTP 429 with `Retry-After`.
4. **Validation and resources.** Create and cancel requests use form requests. `validated()` is used for persistence; `all()` is not. Responses use API resources with a stable shape, and relationships appear only when loaded. The JSON:API resource option is used for at least the order resource, or the plain resource shape is documented with a reason in the project README.
5. **Persistence.** Eloquent models define `$fillable` or `$guarded` correctly, casts and relationships. Lazy loading is prevented in non-production environments. Migrations cover orders, order items, payments and an idempotency table; every migration rolls back. Creating an order and its items happens inside one database transaction. Cancelling an order uses a row lock or conditional update so two concurrent cancellations cannot both succeed. Side effects use `afterCommit` or a queued listener after commit.
6. **Authentication and authorization.** Sanctum provides token authentication for the API and, if a browser dashboard is included, cookie authentication for stateful requests. Policies authorize view, cancel and pay actions. Payment callback routes verify a signature or shared secret and reject unsigned requests. State-changing web forms use `@csrf` and rely on the framework's request forgery protection; CSRF middleware is not disabled outside tests. Password hashing uses the framework default.
7. **Frontend.** The agent dashboard is implemented in Blade with at least one class-based or anonymous component, or in Livewire with a component that lists orders and updates status. Output is escaped with `{{ }}` unless a value is explicitly marked safe. The choice between Blade, Livewire and Inertia is recorded in the project README with the team constraint that drove it.
8. **Queues and scheduling.** Creating an order dispatches a `ProcessOrder` job and a `SendOrderConfirmation` job. Jobs implement `ShouldQueue`, define retry limits and backoff, and are idempotent: reprocessing the same order does not create a second charge or a second confirmation. A batch or chain is used where order steps depend on each other. A scheduled task prunes stale idempotency records or expired carts with `withoutOverlapping()` and `onOneServer()`. Failed jobs record their exception and can be retried with `php artisan queue:retry`.
9. **Cache, events and real-time updates.** The order summary is cached with `Cache::remember()` or `Cache::flexible()`, keys include the customer or organisation identifier and cached data is invalidated by an observer or after write. An atomic lock prevents duplicate payment reconciliation across workers. `OrderStatusChanged` is broadcast on a private channel after commit; the channel callback authorizes the subscriber against the order policy. An optional AI agent summarizes order notes or classifies cancellation reasons; the agent is behind an interface, uses `fake()` in tests, sends no unnecessary personal data and handles provider errors without blocking the order flow.
10. **Testing.** Pest or PHPUnit feature tests cover the owner, another customer, an agent, an administrator and a guest for every protected endpoint. Factories generate orders, items and payments. Queue, event, mail, notification, storage and HTTP fakes replace external effects. Time travel tests verify expiry or cancellation windows. At least one Pest architecture test enforces strict types and bans debug functions. The suite runs with `php artisan test` against a dedicated test database.
11. **Production deployment.** The project includes a release script or documented sequence that installs production dependencies, runs `php artisan migrate --force`, runs `php artisan optimize` and reloads services with `php artisan reload` or the documented individual commands. `APP_DEBUG=false` is set for production and no code outside `config/*.php` calls `env()`. An Octane configuration documents the `--max-requests` worker recycle option and `max_execution_time`; long-running workers are supervised.

### Constraints

- Laravel 13 and PHP 8.3–8.6 only. Earlier Laravel major versions are not the target.
- The project must run and pass its tests without a paid third-party account; provider calls are replaced with fakes in tests and documented in the README.
- No secret values in committed files. Configuration is read through `config()` outside configuration files.
- `php artisan migrate:fresh` is not part of the production release procedure and must not be run against the production database.
- The implementation uses the framework's documented behavior. Any use of an undocumented environment variable or internal class must be justified in the README and verified against the installed framework source.
- The application must remain correct under classic PHP-FPM per-request handling and under Octane, with no request state stored in static properties or unflushed singletons.
- The module's supporting assets (`02 — Practice & Challenges`, `03 — Interview Prep`, style sheet) are not modified.

### Observable acceptance criteria

| ID | Given | When | Then | Supported by lessons |
| --- | --- | --- | --- | --- |
| CB-1 | A clean checkout | `php artisan test` is run with the documented test command | The suite exits with status 0; the reported test count is greater than zero; unit, feature and architecture tests are included. | 11 |
| CB-2 | A fresh database | `php artisan migrate` then `php artisan migrate:rollback` is run | All migrations apply and roll back without error; running `migrate` again succeeds. | 6 |
| CB-3 | A valid order create request from an authenticated customer | `POST /api/orders` is sent twice with the same idempotency key and body | Exactly one order and one set of order items exist; both responses return the same order identifier; the second request does not duplicate the payment authorization. | 4, 6, 9 |
| CB-4 | An order owned by customer A | Customer B sends `GET /api/orders/{order}` and `POST /api/orders/{order}/cancel` | Both responses are HTTP 403; the order state is unchanged; no order data appears in the body. | 3, 7 |
| CB-5 | No token or session | `GET /api/orders/{order}` is requested | The response is HTTP 401. | 7 |
| CB-6 | An authenticated customer | A request is sent for a nonexistent order identifier | The response is HTTP 404. | 3 |
| CB-7 | An order in `pending` state | Two cancel requests are sent concurrently | Exactly one succeeds; the other returns HTTP 409 or a documented conflict response; the final state is `cancelled` and only one cancellation event is recorded. | 6, 9 |
| CB-8 | An order whose confirmation job runs twice after a worker retry | The job executes with the same order payload | Exactly one confirmation notification is observable; the payment provider receives at most one charge for the idempotency key. | 9, 10 |
| CB-9 | A database transaction that creates an order and then throws | The exception is caught | No order row exists and no queued job or broadcast event for that order is dispatched. | 6, 9, 10 |
| CB-10 | A list of 25 orders with customers and items | `GET /api/orders` is requested with query logging enabled | The query count does not grow linearly with the number of orders; each relation used in the response is eager-loaded; the response shape matches the API resource. | 4, 5 |
| CB-11 | A request containing HTML or script markup in a field rendered by the dashboard | The dashboard page is loaded | The markup appears as escaped text, not as executable HTML; no unescaped `{!! !!}` output is used for request data. | 8 |
| CB-12 | A form or state-changing dashboard route | The route middleware stack is inspected and a form is submitted without a token outside the test environment | The request forgery middleware is present in the `web` group; a missing or invalid token returns HTTP 419. | 7 |
| CB-13 | An order summary cached for customer A | Customer B requests the summary and customer A later changes an order status | Customer B never receives customer A's cached summary; customer A's next request reflects the updated status. | 10 |
| CB-14 | Two workers attempt to reconcile the same payment simultaneously | Both call the reconciliation operation | The lock allows one worker to perform the side effect; the second either skips or waits and observes the recorded result; no duplicate ledger row exists. | 10 |
| CB-15 | A private order channel and an authenticated customer who does not own the order | The customer attempts to subscribe to the channel | The channel authorization callback returns false and the subscription is rejected; the owner's subscription succeeds. | 10 |
| CB-16 | A configured AI agent test double | The order note summary endpoint is called in the test environment | The agent fake returns the fixed response; no outbound provider request is made; an error from the provider returns a documented failure response without changing order state. | 10, 11 |
| CB-17 | A production configuration with `config:cache` enabled and `APP_DEBUG=false` | The application boots and a controller compares its value with the configuration value | Controllers and services read `config()`; no direct `env()` call exists outside `config/*.php`; debug mode is off. | 12 |
| CB-18 | A running Octane worker | The documented `--max-requests` option and `max_execution_time` config are inspected, and two sequential requests are sent by different customers | Each request uses isolated request state; no singleton holds one customer's data for the next request. | 2, 12 |
| CB-19 | A configured queue worker and scheduled command | The scheduler is listed with `php artisan schedule:list` and the job is dispatched | The scheduled task appears with its overlap and single-server settings; the job is processed by a worker and failed jobs appear in `failed_jobs`. | 9 |
| CB-20 | A production-like release | The documented release sequence is run against a staging database | Dependencies install without dev packages, `migrate --force` applies pending migrations, `optimize` caches configuration/routes/events/views, and the reload command restarts the documented long-running services. | 12 |

## Definition of done

A learner submission is complete when all practice brief criteria (PB-1 to PB-14) pass for the practice project, or all capstone criteria (CB-1 to CB-20) pass for the capstone project. Evidence for each criterion is a command output, HTTP exchange, database assertion or test result recorded in the project README. The module's own static pages do not satisfy these criteria.

## Out of scope

- Frontend implementation beyond the dashboard required by the selected brief.
- Production infrastructure provisioning, DNS, TLS certificates, managed databases, Redis operations and container orchestration configuration.
- OAuth 2.0 server design, OpenID Connect integration, payment provider account setup and AI provider account billing.
- Load testing beyond the concurrency cases named in the acceptance criteria.
- A bundled starter repository or prewritten solution.

## Change log

- 2026-12-22: Created the practice brief and capstone brief with lesson mappings and observable acceptance criteria.
