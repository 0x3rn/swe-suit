# Audit — 16 — Ruby on Rails

- Audit date: 2026-12-18
- Documentation baseline checked: 2026-12-24, Rails 8.1.4.1 (the stable release published at rubyonrails.org on that date)

This audit records the state of the module after the documentation rewrite. It lists the files reviewed, the files
changed, the factual corrections, the checks performed, and what could not be verified.

## Files reviewed

- `index.html`
- `README.md`
- `AUDIT.md`
- `01 — Core Lessons/1. whatIsModernRails8NoPaasSolidTrifectaAndReleaseMap.html`
- `01 — Core Lessons/2. routingControllersParamsExpectRateLimitAndHttpLifecycle.html`
- `01 — Core Lessons/3. activeRecordModelsMigrationsNormalizesHasJsonAndValidations.html`
- `01 — Core Lessons/4. activeRecordAssociationsNPlusOneStrictLoadingAndQueryMastery.html`
- `01 — Core Lessons/5. transactionsLockingCallbacksConcernsAndServiceObjects.html`
- `01 — Core Lessons/6. authenticationGeneratorArgon2SessionsPunditAndAuthorization.html`
- `01 — Core Lessons/7. hotwireTurbo8MorphingStimulusPropshaftAndMarkdownViews.html`
- `01 — Core Lessons/8. solidQueueActiveJobContinuationsAndBackgroundProcessing.html`
- `01 — Core Lessons/9. solidCacheSolidCableActionCableAndRealTimePerformance.html`
- `01 — Core Lessons/10. activeStorageActionTextActionMailerAndActionMailbox.html`
- `01 — Core Lessons/11. testingMinitestSystemTestsParallelWorkersFixturesAndLocalCi.html`
- `01 — Core Lessons/12. securityEncryptionBrakemanKamal2ThrusterStructuredEventsAndOps.html`
- `01 — Core Lessons/rails-styles.css` (read and linked, not modified)
- `02 — Practice & Challenges/interactive-rails-challenges.html` (existence and link target checked, not modified)
- `03 — Interview Prep/1. RailsBasic.js` and `2. RailsAdvanced.js` (existence and link targets checked, not modified)

## Files changed

- Rewrote all 12 lesson HTML files listed above.
- Rewrote `index.html`.
- Rewrote `README.md`.
- Rewrote `AUDIT.md`.
- Created `PROJECT.md`.
- No other file was created, edited, renamed, or deleted. The stylesheet, practice page, and interview question
  banks were left untouched.

## Corrections made

| Earlier claim or pattern | Corrected treatment |
| --- | --- |
| References to a "Rails 8.2" release and its features throughout lessons, `index.html`, `README.md`, and `AUDIT.md`. | No stable Rails 8.2 release exists in the documentation checked on 2026-12-24; the current release line is Rails 8.1, documented as 8.1.4.1. All 8.2 references were removed from lesson prose, headings, badges, and module documents, and the lessons now describe Rails 8.1.4.1 APIs. |
| `Rails.app`, `Rails.app.revision`, `Rails.app.creds.require`, and `Rails.app.creds.option`. | These objects and methods have no hits in the Rails 8.1.4.1 Guides or API reference. Lessons 01, 06, and 12 use `Rails.application.credentials`, `ENV`, and the documented credentials commands instead. `Rails.event` is described only as documented in the Rails 8.1 release notes. |
| `has_json` and `has_delegated_json` model macros attributed to Rails 8.2, with schema-enforced JSON validation. | Neither macro appears in the Rails 8.1 documentation. Lesson 03 now covers standard JSON and JSONB columns through migrations (`t.json` and `t.jsonb`), standard validations, `normalizes`, and documented `delegated_type`. |
| `has_secure_password algorithm: :argon2` and `ActiveModel::SecurePassword.register_algorithm`, with Argon2 as a Rails 8.2 hashing algorithm. | The Rails 8.1.4.1 API documents `has_secure_password` using BCrypt by default, with no Argon2 option in the checked guides or API. Lesson 06 describes BCrypt password hashing, `XXX_digest`, password length limits, `authenticate`, `authenticate_by`, and `generates_token_for`. The file name keeps `Argon2` because file names were not changed. |
| Active Storage `analyze: :immediately`, `analyze: :later`, and `process: :immediately`, and the claim that image dimensions are validated before model validations run. | The Rails 8.1.4.1 Active Storage Guide states that files are analyzed after upload by queuing an Active Job, with metadata including `analyzed: true`. Lesson 10 describes post-upload analysis, `blob.analyzed?`, metadata availability after analysis, named variants declared in the `has_one_attached` block, and `preprocessed: true`. The lesson explicitly marks the earlier pre-validation analysis claims as unsupported. |
| `config.active_job.enqueue_after_transaction_commit = true` described as enabled by default in Rails 8. | Rails 8.1 documentation does not enable this by default. Lessons 05 and 08 describe the documented opt-in per job or on `ApplicationJob` (`self.enqueue_after_transaction_commit = true`), and the alternative of enqueueing from `after_commit`. |
| Local CI invoked with `bin/rails ci`. | The Rails 8.1 release notes and Local CI declaration example use `bin/ci`, declared in `config/ci.rb` with `CI.run do step ... end`. Lesson 11 and `index.html` now use `bin/ci`. The preserved lab script in Lesson 11 still prints the legacy label `bin/rails ci`; the lesson labels that output as a preserved illustrative artifact and explains the correct command. |
| Kamal job command given as `bundle exec rake solid_queue:start`. | The generated Rails 8.1 `config/deploy.yml` template uses `cmd: bin/jobs` for the optional job server and supports `SOLID_QUEUE_IN_PUMA: true`. Lesson 12 uses the template command. |
| Claims that the Rails Dockerfile enables YJIT through `RUBY_YJIT_ENABLE`, that Puma defaults to five threads, and that fixed RAM estimates or tail-latency percentages follow from worker and thread counts. | The generated Rails 8.1 Dockerfile preconfigures jemalloc but does not set `RUBY_YJIT_ENABLE`; the Puma template defaults to 3 threads and 1 worker, with `WEB_CONCURRENCY` set for two or more workers or `auto`. Lesson 12 states the documented defaults and the documented connection-pool rule (`pool` at least the thread count), and labels the lab's memory and latency messages as fixed illustrative strings rather than measurements. |
| Simulator and lab outputs presented as verified benchmarks, framework behavior, or API results, including fixed parallel-test speedup figures and fixed database connection and memory estimates. | Each lab is labeled as an illustrative simulation with fixed inputs. The lesson prose explains what the documented Rails behavior is, and Lesson 11 notes that its printed timings and speedup are not measured from a test suite. |
| The earlier text described Brakeman and bundler-audit as tools bundled by Rails. | The rewrite treats Brakeman and bundler-audit as separate development and CI tools invoked by commands such as `bin/brakeman` and `bin/bundler-audit`, as shown in the Rails 8.1 Local CI example, without claiming they are part of Rails core. |
| Broad claims about Pundit and Mission Control: Jobs interfaces. | Pundit-specific APIs are not documented in Rails guides; Lesson 06 describes policy-object authorization as a pattern instead. Lesson 08 notes Mission Control: Jobs exists as a separate dashboard gem without asserting unverified interface details. |
| Analogies, second-person narration, exclamation marks, rhetorical questions, and value judgments such as "powerhouse" or "magic". | Lesson prose was rewritten in neutral third-person instructional voice. Exclamation marks, analogies, and marketing language were removed from prose, headings, and tables. Preserved interactive lab scripts retain some legacy output strings, which the surrounding lesson text marks as preserved and illustrative. |
| Unclear scope and structure: lessons lacked a `Scope:` paragraph, had inconsistent heading numbering, or did not end with the required sections. | Every lesson now has one sentence-case `<h1>`, a `Scope:` paragraph immediately after it, at least four numbered `<h2>` sections beginning with definitions or specifications, a `Failure modes and edge cases` section, a `References` section with authoritative links using `target="_blank" rel="noopener noreferrer"`, and a `Review questions` section with 5 to 8 unanswered questions. |
| Percentage claims and unsupported completeness statements in module documents. | Removed. `README.md` and `index.html` state the documentation baseline, coverage matrix, known gaps, and verification limits without coverage percentages or completeness claims. |

## Verification performed

- Ran the project validator: `node apply-lessons.mjs --track backend --module "16 — Ruby on Rails" --no-build --no-report`. Result: 0 errors and 0 warnings.
- Extracted every inline `<script>` block from the 12 lessons and checked each with `node --check`.
- Checked every `document.getElementById` and `document.querySelector` reference against element IDs present in the same file, and confirmed that IDs are unique within each file.
- Checked every local `href` and `src` in `index.html` and the 12 lessons. All local targets resolve to existing files in the module; external references use absolute `https://` URLs.
- Confirmed that each lesson keeps its stylesheet link to `rails-styles.css`, the shared top bar and stylesheet, element IDs, and preserved inline scripts.
- Confirmed that previous and next links chain in order through Lessons 01 to 12, with hub and supporting asset links resolving.
- Checked that preserved lab controls and outputs still match the IDs used in their inline scripts.
- Cross-checked the major factual claims against the Rails Guides, Rails API reference, release notes, Solid Queue, Solid Cache, and Solid Cable README files, and the Rails v8.1.4.1 application and authentication generator templates.
- Checked the rewritten prose for prohibited phrases, marketing adjectives, exclamation marks in prose, second-person narration, and leftover claims from the earlier version.

## Not verified

- No Ruby or Rails runtime was installed in the rewrite environment. No lesson example, migration, model, controller, route, callback, job, cache call, WebSocket connection, upload, email delivery, test, or deployment command was executed.
- Database-specific behavior was not tested. Locking behavior, `FOR UPDATE SKIP LOCKED` availability, connection pools, constraint errors, and transaction semantics depend on the database engine and adapter and were taken from the documentation only.
- Browser behavior of the interactive labs was not exercised. The scripts were checked for syntax and element references only, and the outputs shown in the lessons are fixed illustrative data.
- The untouched files under `02 — Practice & Challenges` and `03 — Interview Prep` were not content-audited and may still repeat claims corrected in the lessons, including version references and features not present in Rails 8.1.4.1.
- The documentation snapshot is dated 2026-12-24 and reflects the official sources listed in `README.md`. Any later Rails release may change the APIs described.
- Solid Queue, Solid Cache, and Solid Cable details were checked against their README files as linked from the Rails 8.1 documentation set on 2026-12-24; their exact released gem versions were not installed or tested.
