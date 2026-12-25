# 16 — Ruby on Rails

This module contains 12 lessons, an index page, three module documents, and untouched supporting assets on Ruby on
Rails 8.1. All lesson content was rewritten against the official Rails documentation for version 8.1.4.1, checked
on 2026-12-24.

## Contents

| File or folder | Purpose |
| --- | --- |
| `index.html` | Hub page with purpose, prerequisites, learning outcomes, the lesson table, practice assets, coverage notes, and out-of-scope list. |
| `01 — Core Lessons/1. whatIsModernRails8NoPaasSolidTrifectaAndReleaseMap.html` | Lesson 01: Rails application architecture and release map. |
| `01 — Core Lessons/2. routingControllersParamsExpectRateLimitAndHttpLifecycle.html` | Lesson 02: Routing, controllers, strong parameters, and rate limiting. |
| `01 — Core Lessons/3. activeRecordModelsMigrationsNormalizesHasJsonAndValidations.html` | Lesson 03: Active Record models, migrations, normalization, and validations. |
| `01 — Core Lessons/4. activeRecordAssociationsNPlusOneStrictLoadingAndQueryMastery.html` | Lesson 04: Active Record associations, N+1 queries, and query loading. |
| `01 — Core Lessons/5. transactionsLockingCallbacksConcernsAndServiceObjects.html` | Lesson 05: Transactions, locking, callbacks, and service objects. |
| `01 — Core Lessons/6. authenticationGeneratorArgon2SessionsPunditAndAuthorization.html` | Lesson 06: Authentication generator, password hashing, signed tokens, and authorization. |
| `01 — Core Lessons/7. hotwireTurbo8MorphingStimulusPropshaftAndMarkdownViews.html` | Lesson 07: Hotwire, Turbo, Stimulus, Propshaft, and Markdown views. |
| `01 — Core Lessons/8. solidQueueActiveJobContinuationsAndBackgroundProcessing.html` | Lesson 08: Solid Queue, concurrency controls, and Active Job Continuations. |
| `01 — Core Lessons/9. solidCacheSolidCableActionCableAndRealTimePerformance.html` | Lesson 09: Solid Cache, fragment caching, conditional GETs, and Solid Cable. |
| `01 — Core Lessons/10. activeStorageActionTextActionMailerAndActionMailbox.html` | Lesson 10: Active Storage, Action Text, Action Mailer, and Action Mailbox. |
| `01 — Core Lessons/11. testingMinitestSystemTestsParallelWorkersFixturesAndLocalCi.html` | Lesson 11: Minitest, parallel tests, fixtures, time helpers, and Local CI. |
| `01 — Core Lessons/12. securityEncryptionBrakemanKamal2ThrusterStructuredEventsAndOps.html` | Lesson 12: Rails security, Active Record Encryption, `Rails.event`, and Kamal 2 deployment. |
| `01 — Core Lessons/rails-styles.css` | Shared stylesheet, unchanged. |
| `02 — Practice & Challenges/interactive-rails-challenges.html` | Supporting practice page, unchanged and outside the rewrite. |
| `03 — Interview Prep/1. RailsBasic.js` | Supporting question bank, unchanged and outside the rewrite. |
| `03 — Interview Prep/2. RailsAdvanced.js` | Supporting question bank, unchanged and outside the rewrite. |
| `README.md` | This file. |
| `AUDIT.md` | Corrections made during the rewrite and what was and was not verified. |
| `PROJECT.md` | One practice brief and one capstone brief with testable acceptance criteria. |

The lesson file names are unchanged from the original module. Some names mention terms that are corrected inside
the lessons, such as `Argon2` in Lesson 06 and `HasJson` in Lesson 03.

## How to use the module

1. Start with `index.html` for the sequence, prerequisites, and coverage map.
2. Read the lessons in numeric order. Each lesson begins with a `Scope:` paragraph followed by numbered sections. Each
   section starts with a definition or specification statement, and the lesson ends with `Failure modes and edge
   cases`, `References`, and `Review questions`.
3. Run the code examples in a local Rails 8.1 application where possible. The examples target Rails 8.1.4.1 APIs and
   state their expected output or effect.
4. Answer the review questions before reading the next lesson. The module does not include answer keys.
5. Use the interactive lab at the end of each lesson as an illustration. The labs are preserved browser simulations
   with fixed inputs; they do not execute Rails, a database, or a browser test suite, and some preserved script
   output uses legacy labels that the lesson prose corrects.
6. Apply the material with the briefs in `PROJECT.md` and consult `AUDIT.md` for the limits of verification.

## Documentation checked

All sources were checked on 2026-12-24. The stable Rails version published on rubyonrails.org on that date is
8.1.4.1, and no stable Rails 8.2 release is listed.

| Source | Version | URL |
| --- | --- | --- |
| Rails Guides index | Rails 8.1.4.1 | https://guides.rubyonrails.org/ |
| Rails API reference | v8.1.4.1 | https://api.rubyonrails.org/ |
| Rails 8.0 Release Notes | Rails 8.0 | https://guides.rubyonrails.org/8_0_release_notes.html |
| Rails 8.1 Release Notes | Rails 8.1 | https://guides.rubyonrails.org/8_1_release_notes.html |
| Getting Started with Rails | Rails 8.1.4.1 | https://guides.rubyonrails.org/getting_started.html |
| Rails Routing from the Outside In | Rails 8.1.4.1 | https://guides.rubyonrails.org/routing.html |
| Action Controller Overview | Rails 8.1.4.1 | https://guides.rubyonrails.org/action_controller_overview.html |
| Action Controller Advanced Topics | Rails 8.1.4.1 | https://guides.rubyonrails.org/action_controller_advanced_topics.html |
| Rails on Rack | Rails 8.1.4.1 | https://guides.rubyonrails.org/rails_on_rack.html |
| The Rails Command Line | Rails 8.1.4.1 | https://guides.rubyonrails.org/command_line.html |
| Configuring Rails Applications | Rails 8.1.4.1 | https://guides.rubyonrails.org/configuring.html |
| Active Record Basics | Rails 8.1.4.1 | https://guides.rubyonrails.org/active_record_basics.html |
| Active Record Migrations | Rails 8.1.4.1 | https://guides.rubyonrails.org/active_record_migrations.html |
| Active Record Validations | Rails 8.1.4.1 | https://guides.rubyonrails.org/active_record_validations.html |
| Active Record Callbacks | Rails 8.1.4.1 | https://guides.rubyonrails.org/active_record_callbacks.html |
| Active Record Associations | Rails 8.1.4.1 | https://guides.rubyonrails.org/association_basics.html |
| Active Record Querying | Rails 8.1.4.1 | https://guides.rubyonrails.org/active_record_querying.html |
| Active Record Transactions and Locking | Rails 8.1.4.1 | https://guides.rubyonrails.org/active_record_transactions.html |
| Composite Primary Keys | Rails 8.1.4.1 | https://guides.rubyonrails.org/composite_primary_keys.html |
| Active Record Encryption | Rails 8.1.4.1 | https://guides.rubyonrails.org/active_record_encryption.html |
| Active Job Basics | Rails 8.1.4.1 | https://guides.rubyonrails.org/active_job_basics.html |
| Caching with Rails | Rails 8.1.4.1 | https://guides.rubyonrails.org/caching_with_rails.html |
| Active Storage Overview | Rails 8.1.4.1 | https://guides.rubyonrails.org/active_storage_overview.html |
| Action Text Overview | Rails 8.1.4.1 | https://guides.rubyonrails.org/action_text_overview.html |
| Action Mailer Basics | Rails 8.1.4.1 | https://guides.rubyonrails.org/action_mailer_basics.html |
| Action Mailbox Basics | Rails 8.1.4.1 | https://guides.rubyonrails.org/action_mailbox_basics.html |
| Testing Rails Applications | Rails 8.1.4.1 | https://guides.rubyonrails.org/testing.html |
| Securing Rails Applications | Rails 8.1.4.1 | https://guides.rubyonrails.org/security.html |
| Tuning Performance for Deployment | Rails 8.1.4.1 | https://guides.rubyonrails.org/tuning_performance_for_deployment.html |
| API: `ActionController::Parameters` | v8.1.4.1 | https://api.rubyonrails.org/v8.1.4.1/classes/ActionController/Parameters.html |
| API: `ActionController::RateLimiting` | v8.1.4.1 | https://api.rubyonrails.org/v8.1.4.1/classes/ActionController/RateLimiting.html |
| API: `ActiveRecord::TokenFor` | v8.1.4.1 | https://api.rubyonrails.org/v8.1.4.1/classes/ActiveRecord/TokenFor.html |
| API: `ActiveStorage::Attached::Model` | v8.1.4.1 | https://api.rubyonrails.org/v8.1.4.1/classes/ActiveStorage/Attached/Model.html |
| API: `ActiveSupport::TestCase` | v8.1.4.1 | https://api.rubyonrails.org/v8.1.4.1/classes/ActiveSupport/TestCase.html |
| API: `ActiveSupport::Testing::TimeHelpers` | v8.1.4.1 | https://api.rubyonrails.org/v8.1.4.1/classes/ActiveSupport/Testing/TimeHelpers.html |
| API: `ActionDispatch::SystemTestCase` | v8.1.4.1 | https://api.rubyonrails.org/v8.1.4.1/classes/ActionDispatch/SystemTestCase.html |
| Solid Queue README | Main branch as linked from Rails 8.1 guides | https://github.com/rails/solid_queue |
| Solid Cache README | Main branch as linked from Rails 8.1 guides | https://github.com/rails/solid_cache |
| Solid Cable README | Main branch as linked from Rails 8.1 guides | https://github.com/rails/solid_cable |
| Rails v8.1.4.1 application templates and authentication generator templates | v8.1.4.1 tag | https://github.com/rails/rails/tree/v8.1.4.1/railties/lib/rails/generators/rails/app/templates |
| Turbo documentation | Current documentation checked 2026-12-24 | https://turbo.hotwired.dev/ |
| Stimulus documentation | Current documentation checked 2026-12-24 | https://stimulus.hotwired.dev/ |

## Coverage matrix

| Official documentation section | Covered in lesson |
| --- | --- |
| Getting Started: MVC, conventions, folder structure | 01 |
| Rails on Rack: middleware stack and router | 01, 02 |
| Rails 8.0 and 8.1 Release Notes: feature map, Propshaft, Kamal 2, Thruster, Solid Queue/Cache/Cable, authentication generator, `params.expect`, `rate_limit`, Active Job Continuations, `Rails.event`, Local CI, credentials fetch, Markdown rendering, deprecated associations | 01, 02, 05, 06, 07, 08, 09, 11, 12 |
| Routing: RESTful routes, resources, nested and member routes | 02 |
| Action Controller: `before_action`, `around_action`, `after_action`, rendering, redirects, strong parameters, `params.expect`, `rate_limit`, `CurrentAttributes`, API-only controllers | 02 |
| Active Record Basics and Migrations: models, schema, migration commands, `db:migrate`, `db:prepare`, `db:reset`, `db:schema:load`, `disable_ddl_transaction!` | 03, 12 |
| Validations, `normalizes`, JSON/JSONB columns, delegated types, database constraints | 03 |
| Associations, N+1 queries, `includes`, `preload`, `eager_load`, `joins`, `strict_loading`, `find_each`, composite primary keys | 04 |
| Transactions, callback order and transaction timing, `after_commit` variants, optimistic and pessimistic locking, methods that skip validations, concerns, service objects | 05 |
| Authentication generator, `has_secure_password`, `authenticate_by`, `generates_token_for`, `authenticate_by`, policy-object authorization | 06 |
| Asset pipeline with Propshaft, import maps and bundlers, Turbo Drive, Frames, Streams, page refresh, Stimulus, Markdown rendering | 07 |
| Active Job Basics, Solid Queue installation and configuration, retry and discard rules, concurrency controls, Active Job Continuations | 08 |
| Solid Cache configuration and expiry, fragment and collection caching, `touch: true`, `fresh_when` and `stale?`, conditional GET headers, Action Cable and Solid Cable | 09 |
| Active Storage attachments, post-upload analysis, variants, direct uploads, validation, `with_attached_*`, Action Text, Action Mailer, Action Mailbox | 10 |
| Testing: Minitest layers, system tests, parallel testing, fixtures, transactions, time helpers, job and mailer assertions, Local CI with `bin/ci` | 11 |
| Security: CSRF, XSS, mass assignment, parameter filtering, CSP, SSL settings; Active Record Encryption; encrypted credentials; `Rails.event`; Puma, Thruster, Kamal 2, and deployment templates | 12 |

## Known gaps and decisions

| Gap or limit | Decision |
| --- | --- |
| Rails 8.2 APIs previously described in the module: `Rails.app`, `has_json`, `has_delegated_json`, Argon2 password hashing, `analyze: :immediately`, `process: :immediately` | Out of scope because the checked documentation lists no stable Rails 8.2 release and these APIs have no hits in the Rails 8.1.4.1 documentation. Claims were removed and replaced with documented Rails 8.1.4.1 APIs. |
| Third-party authorization gem APIs, including Pundit-specific methods | Deferred to the gems' own documentation. Lesson 06 describes policy-object authorization as a pattern. |
| Mission Control: Jobs dashboard specifics | Out of scope; Lesson 08 notes the gem exists without documenting its interface. |
| Hosted continuous integration services and the optional `gh signoff` extension | Out of scope. Lesson 11 covers Local CI through `bin/ci` and notes the prerequisite tooling for signoff. |
| Production database engine differences for locks, `FOR UPDATE SKIP LOCKED`, and connection pooling | Deferred; lessons state documented Rails behavior and the conditions under which each feature applies. |
| Performance figures such as memory use per worker, tail latency, or measured parallel test speedup | Out of scope; no benchmarks are asserted. Interactive labs are labeled illustrative. |
| Practice challenges and interview question banks | Out of scope for this rewrite. The files are unchanged and may contain claims that conflict with the corrected lessons. |
| Runtime execution of lesson code, Rails tests, migrations, background jobs, email delivery, and deployment commands | Not verified; no Ruby or Rails runtime was available in the rewrite environment. See `AUDIT.md`. |

## Verification performed

- Ran the project lesson validator with `node apply-lessons.mjs --track backend --module "16 — Ruby on Rails" --no-build --no-report` and reached 0 errors and 0 warnings.
- Parsed every inline `<script>` block with `node --check`.
- Checked that every element ID referenced by `getElementById` exists in the same lesson file and that IDs are unique.
- Checked that local `href` and `src` targets resolve to files in the module.
- Checked that every lesson loads `rails-styles.css` and that previous and next links chain through lessons 01 to 12.
- Checked that the rewritten files contain no leftover "Rails 8.2" claims, fabricated APIs, or prohibited voice patterns in prose.

## What was not verified

- No lesson example was executed in a Rails 8.1.4.1 application, because Ruby and Rails were not installed in the rewrite environment.
- No migration, database constraint, transaction, lock, callback, job, cache, WebSocket, file upload, email, or deployment command was run against a live server or database.
- The interactive labs were checked only for script syntax and DOM element references; their browser behavior was not exercised.
- The untouched files under `02 — Practice & Challenges` and `03 — Interview Prep` were not content-reviewed or corrected.
- Documentation URLs and versions were checked on 2026-12-24; later releases may change the APIs described.
