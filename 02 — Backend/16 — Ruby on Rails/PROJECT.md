# 16 — Ruby on Rails: Project Briefs

This file contains one practice brief for guided application work and one capstone brief for an integrated
application. Both briefs target Rails 8.1.4.1 and use only APIs documented in the module's references. Each
acceptance criterion is observable through automated tests, command output, database inspection, or an HTTP response.

## Practice brief: support request inbox

### Context

A small team receives support requests through a web form and by email. The application must let signed-in staff
view only their own organization's tickets, attach screenshots to tickets, send an acknowledgement email after a
ticket is saved, and process email replies as ticket comments. The application is a new Rails 8.1 application
using the default generated stack: Propshaft, Solid Queue, Solid Cache, and Solid Cable with the default database
configuration.

### Functional requirements

1. A `Ticket` model belongs to an organization and a creator, has a subject, body, status, and optional deadline.
   Status is restricted to a fixed set of values.
2. Ticket routes use RESTful `resources` for index, show, new, create, edit, update, and destroy, plus a member
   route to close a ticket.
3. A `Ticket` accepts at most one screenshot through Active Storage and validates its byte size and content type.
4. Signed-in users are created through the Rails authentication generator. Staff can access a ticket only when the
   ticket belongs to their organization.
5. Creating a ticket persists the ticket and its initial audit event in one transaction, then enqueues an
   acknowledgement email after the transaction commits.
6. A background job marks expired tickets as overdue and uses a concurrency limit keyed by organization.
7. Inbound email matching the reply address creates a comment on the matching ticket through Action Mailbox.
8. A staff member can request a ticket list as JSON, and the list endpoint avoids N+1 queries for organization and
   attachments.

### Constraints

- Use Rails 8.1.4.1 APIs and the `bin/rails` generators and commands.
- Use Minitest and the generated test layout. Add system or integration coverage for the HTTP flows described.
- Use `params.expect` for controller parameters and do not use `permit!`.
- Enqueue the acknowledgement email only after commit, either from `after_commit` or by enabling
  `enqueue_after_transaction_commit` on the job class.
- Use Solid Queue for background jobs. Do not add Redis, Sidekiq, or an external queue service.
- Store organization scoping in a reusable controller or model method; do not rely on client-supplied organization
  IDs for authorization.
- Declare Local CI steps in `config/ci.rb` and run them with `bin/ci`.

### Acceptance criteria

| ID | Observable, testable criterion | Supporting lessons |
| --- | --- | --- |
| PB1 | `bin/rails routes` lists the seven RESTful ticket actions and the close member route; an integration test confirms invalid ticket parameters return HTTP 422 with error messages. | 02, 03 |
| PB2 | A model test and a database-level test confirm that a ticket without a subject, a ticket with an invalid status, and a duplicate ticket number for the same organization are rejected; direct SQL insertion of an invalid status violates a database constraint. | 03 |
| PB3 | An integration test signed in as a user from organization A requests a ticket from organization B and receives HTTP 404; the ticket's attributes are unchanged afterward. | 02, 05, 06 |
| PB4 | A request spec or integration test posts ticket attributes including an unpermitted `organization_id`; the created ticket keeps the signed-in user's organization, and a request containing an unknown top-level or nested parameter is rejected. | 02, 06 |
| PB5 | A test that creates a ticket and checks `ActiveJob::TestHelper` assertions shows the acknowledgement email is enqueued only after the database transaction commits; when the transaction rolls back, no email is enqueued. | 05, 08, 10 |
| PB6 | A system or request test lists 20 tickets with organizations and screenshots and asserts that the number of SQL queries does not grow with the number of tickets; a model test using `strict_loading` raises `ActiveRecord::StrictLoadingViolationError` when an unloaded association is accessed. | 04 |
| PB7 | A test uploads a PNG under the size limit and confirms an attachment with `blob.content_type` and `blob.byte_size`; a second test uploads a file over the limit and receives a validation error. Analysis metadata is checked only after the analysis job has run, not during validation. | 10 |
| PB8 | A test enqueues the overdue job for two tickets in the same organization and confirms the configured concurrency limit prevents simultaneous execution; a test with a failing job confirms the declared retry or discard behavior. | 08 |
| PB9 | A feature or model test confirms an inbound email with a matching reply address creates a comment on the expected ticket, while an unrelated recipient address is not routed to the comment mailbox. | 10 |
| PB10 | `bin/rails test` passes, `bin/ci` runs the configured steps and exits successfully, and the test suite includes at least one assertion that the JSON ticket list excludes another organization's tickets. | 06, 11 |

## Capstone brief: multi-tenant invoice approval service

### Context

An accounts-payable team needs an internal application for submitting, approving, and paying invoices across
multiple organizations. Invoice submissions may include a PDF attachment and rich-text notes. Large imports must
resume after a worker restart. Approvers need live status updates without full-page reloads, expensive dashboard
fragments should be cached, and sensitive vendor tax identifiers must be encrypted at rest. The application runs as
a container deployed with the generated Kamal 2 configuration and reports approval events through Rails' structured
event reporter.

### Functional requirements

1. Organization-scoped `Invoice`, `Approval`, `Vendor`, and `Comment` models with validations, database constraints,
   and associations. Invoices include an amount in minor units, a status, and a vendor reference.
2. RESTful routes and controllers for invoices, approvals, and comments. Invoice transitions use a member route and
   enforce allowed status transitions.
3. Authentication through the Rails authentication generator and authorization rules based on organization
   membership and role. Attempts to read or change another organization's invoice fail without disclosing whether
   the record exists.
4. Invoice attachments support one PDF, a named thumbnail variant, and validation of content type and byte size.
   Comments use Action Text, and rendered rich text is sanitized.
5. Submitting an invoice writes the invoice and its first approval record in one transaction, then emits a
   `Rails.event` notification and enqueues an acknowledgement email after commit.
6. An approval update enqueues a background broadcast that appends a status message to open invoice pages through
   Turbo Streams and Action Cable backed by Solid Cable.
7. Bulk import jobs process a CSV file with Active Job Continuations, saving progress with `step.advance!` so an
   interrupted job resumes from the last completed row.
8. A `TaxIdentifier` value on vendors is encrypted with Active Record Encryption. Deterministic encryption is used
   only where equality lookup is required, and the reason is documented in the model.
9. A dashboard page caches an organization summary fragment and uses `fresh_when` or `stale?` so unchanged
   requests receive HTTP 304 Not Modified.
10. The production deployment configuration uses the generated Kamal 2, Thruster, and Puma templates, sets the
    database pool to at least the Puma thread count, and reads deployment secrets from encrypted credentials or
    the environment.
11. Local CI runs the application's tests, style check, Brakeman, bundler-audit, and an importmap audit where
    applicable.

### Constraints

- Target Rails 8.1.4.1 and standard SQLite or PostgreSQL adapters. Do not rely on an in-memory cache or job backend
  for behavior checked by acceptance tests.
- Use `params.expect` in controllers and never `permit!`. Never mark user-supplied HTML safe with `raw` or
  `html_safe`.
- Keep secrets out of source control. Use `bin/rails credentials:edit` for encrypted credentials and do not commit
  the master key.
- Job side effects that call external services or send email run only after transaction commit.
- Use documented Rails 8.1 APIs only. Do not use options or objects not documented in Rails Guides or API v8.1.4.1,
  such as a `Rails.app` object, `has_json`, or pre-validation Active Storage analysis.
- Tests are written with Minitest and run through `bin/rails test`, `bin/rails test:system`, or `bin/rails test:all`
  as appropriate. Local CI steps are declared in `config/ci.rb` and run with `bin/ci`.

### Acceptance criteria

| ID | Observable, testable criterion | Supporting lessons |
| --- | --- | --- |
| CB1 | `bin/rails routes` shows RESTful routes for invoices, approvals, and comments plus the transition member route; an integration test checks each route and HTTP method, and an invalid transition returns HTTP 422 without changing the invoice status. | 01, 02 |
| CB2 | Model and database tests confirm required fields, amount format and positivity, status inclusion, and uniqueness of invoice number per organization; a SQL insert that violates a foreign key or uniqueness rule raises a database error. | 03 |
| CB3 | Integration tests signed in as users from organization A verify that GET, PATCH, and DELETE requests for organization B's invoice return HTTP 404, that approval records cannot be created across organizations, and that authorization checks run for every invoice action. | 02, 05, 06 |
| CB4 | A test submits an invoice with a crafted parameter hash containing `status`, `organization_id`, and a nested unknown key; the response rejects the unknown parameter and the created invoice receives only server-allowed values. | 02, 06 |
| CB5 | A transaction test forces a failure after invoice creation and confirms neither the invoice nor its first approval row exists and no acknowledgement email or event was queued. A successful submission enqueues the email and records a `Rails.event.notify` event only after commit, verified with `assert_enqueued_with` and an event subscriber test double. | 05, 08, 10, 12 |
| CB6 | A bulk import test interrupts after the second row, restarts the job, and confirms rows are not reprocessed; a completed run reports all rows processed. The job class includes `ActiveJob::Continuable` and uses a `step` cursor. | 08 |
| CB7 | A test loads 25 invoices with vendors in a list endpoint and asserts the query count stays constant; a request to an association without preloading under `strict_loading` raises `ActiveRecord::StrictLoadingViolationError`. | 04 |
| CB8 | A test uploads valid and oversized PDFs and verifies attachment presence, byte size, content type, and validation errors; a variant test confirms the thumbnail variant can be generated after the attachment is saved. Rich-text tests confirm sanitized HTML is rendered and plain text is not marked HTML safe. | 10 |
| CB9 | A test confirms the vendor tax identifier is stored as ciphertext in the database, decrypts on read, and supports equality lookup only for the deterministic field. A test with `support_unencrypted_data` confirms migration compatibility behavior when enabled. | 12 |
| CB10 | A cache test fetches a dashboard fragment, changes an invoice field marked with `touch: true`, and confirms the cache key changes and a fresh fragment is rendered; a request test with `If-None-Match` or `If-Modified-Since` returns HTTP 304 when content is unchanged. | 09 |
| CB11 | A channel or broadcast test confirms that updating an invoice enqueues a broadcast job and that a subscribed client receives an appended Turbo Stream; production configuration sets `connects_to` for Solid Cable and uses Solid Cache. | 07, 09 |
| CB12 | A configuration test parses the generated deployment template and confirms the web entry starts with Thruster in front of Puma, the job server command is `bin/jobs`, the database `pool` is at least `RAILS_MAX_THREADS`, and `RAILS_MASTER_KEY` is sourced from a secret rather than committed. | 12 |
| CB13 | `bin/rails test` and `bin/rails test:system` pass, `bin/ci` completes the declared steps successfully, and the CI declaration includes test, style, and security checks. A deliberately unfixed security or Zeitwerk defect causes the corresponding step to fail. | 01, 11, 12 |

## Suggested sequence

1. Read Lessons 01 to 06 before starting the practice brief.
2. Complete the practice brief after Lesson 11, adding Lesson 10 and Lesson 08 where the brief requires attachments,
   email, and background jobs.
3. Start the capstone brief after Lesson 12. Build it in increments: data model and authorization, transaction and
   job behavior, Hotwire and caching, security and encryption, then deployment and Local CI.
