# 15 — Ruby

A twelve-lesson module on modern Ruby for backend production. The material targets CRuby 4.0 and notes where features first appeared in Ruby 3.2, 3.3 and 3.4. It covers how Ruby code is parsed and executed, the object model, blocks and collections, classes and modules, pattern matching, metaprogramming, exceptions, concurrency, file and HTTP input/output, Rack, dependency management and gradual typing, testing, and security and runtime operations. The lessons were rebuilt in December 2026 to the documentation standard in `_PLATFORM/CONTENT_STANDARD.md`; coverage is scoped to the module title, not to every Ruby library or framework.

## Contents

| Path | Purpose |
| --- | --- |
| [`index.html`](index.html) | Module overview: purpose, prerequisites, learning outcomes, lesson table, practice assets, coverage notes and out-of-scope list. |
| `01 — Core Lessons/1. whatIsModernRubyCrVmPrismYjitZjitAndReleaseMap.html` | CRuby pipeline, Prism, YJIT versus ZJIT, and the Ruby 3.3–4.0 release map. |
| `01 — Core Lessons/2. objectsSymbolsFrozenStringsBigDecimalAndCoreSet.html` | Object model, truthiness, equality and hashing, symbols versus strings, frozen literals, shared defaults, `BigDecimal` and core `Set`. |
| `01 — Core Lessons/3. blocksProcsLambdasItParamAndEnumerableMastery.html` | Blocks and `yield`, proc and lambda semantics, the Ruby 3.4 `it` parameter, `Enumerable`, `Enumerator` and lazy pipelines. |
| `01 — Core Lessons/4. classesModulesMixinsMethodLookupAndDataDefine.html` | Classes, single inheritance, `include`/`prepend`/`extend`, ancestor lookup, `super`, `Data.define` and `Struct`. |
| `01 — Core Lessons/5. patternMatchingCaseInDeconstructAndModernSyntax.html` | Pattern matching with `case ... in`, pin operator, `deconstruct` hooks, one-line matching and Ruby 4.0 leading logical operators. |
| `01 — Core Lessons/6. metaprogrammingEigenclassesDefineMethodRefinementsAndRubyBox.html` | Singleton classes, `define_method`, `method_missing`/`respond_to_missing?`, open classes, refinements and experimental `Ruby::Box`. |
| `01 — Core Lessons/7. exceptionsRescueEnsureRetryAndResultObjects.html` | Exception hierarchy, `rescue`/`else`/`ensure`, method-level rescue, bounded `retry`, and result objects with `Data.define`. |
| `01 — Core Lessons/8. concurrencyGvlThreadsFiberSchedulerAndRactorPort.html` | GVL limits, threads, `Mutex`, `Queue`, `SizedQueue`, fibers, `Fiber::Scheduler`, Ractors and `Ractor::Port`. |
| `01 — Core Lessons/9. filesPathnameJsonNetHttpAndRackProtocol.html` | Core `Pathname`, block-scoped file I/O, `JSON.parse` limits, `Net::HTTP` timeouts and the Rack 3 request/response contract. |
| `01 — Core Lessons/10. typingRbsSteepSorbetAndBundlerGems.html` | Gems, RubyGems, Bundler constraints and deployment mode, RVM/rbenv, RBS with Steep, Sorbet with Tapioca, and RuboCop. |
| `01 — Core Lessons/11. testingRspecMinitestDoublesWebMockAndTimeTravel.html` | RSpec and Minitest workflow, verified doubles, WebMock network blocking, deterministic clocks and test isolation. |
| `01 — Core Lessons/12. securityCryptoGcTuningYjitMemoryAndProductionOps.html` | `SecureRandom`, HMAC and constant-time comparison, password hashing, unsafe deserialization and shell calls, GC and compaction, `jemalloc`, YJIT flags and a production container. |
| `01 — Core Lessons/ruby-styles.css` | Shared style sheet. Unchanged during the rebuild. |
| `02 — Practice & Challenges/interactive-ruby-challenges.html` | Existing offline arcade (quiz, bug-hunt activity and code generator). Retained unchanged and not rewritten or audited for claims. |
| `03 — Interview Prep/1. RubyBasic.js` | 100 core interview entries. Retained unchanged and not audited for claims. |
| `03 — Interview Prep/2. RubyAdvanced.js` | 100 advanced interview entries. Retained unchanged and not audited for claims. |
| [`PROJECT.md`](PROJECT.md) | One practice brief and one capstone brief with context, requirements, constraints and acceptance criteria mapped to lessons. |
| [`AUDIT.md`](AUDIT.md) | Audit record: files reviewed, factual corrections, verification performed and what was not verified. |

## How to use the module

Open [`index.html`](index.html) in a browser. No build step, server or network connection is required to read the lessons or operate their demonstrations. Each lesson is standalone and loads the shared style sheet from `01 — Core Lessons/ruby-styles.css`, so the files need to stay in their module-relative locations.

Suggested sequence: read a lesson from section 1 onward, use its demonstration to test the stated rule, answer the review questions without notes, then use the matching section of the practice brief in [`PROJECT.md`](PROJECT.md). If a Ruby 4.0 interpreter is available, run the code blocks and compare the results shown. The demonstrations are fixed browser models, not a Ruby interpreter, Bundler run or network client.

## Documentation-standard rebuild

The twelve lessons and `index.html` were rewritten to the structure required by `_PLATFORM/CONTENT_STANDARD.md`: one sentence-case `<h1>`, a `Scope:` paragraph, numbered sections that begin with a definition or specification, comparison tables, code blocks with stated effects, a failure-modes section, authoritative references, and review questions (7 or 8 per lesson). Head metadata, the style-sheet link, top bar and hero markup, demonstration identifiers and previous/next links were preserved. Demonstration messages and a few examples were corrected where the old text contradicted the documentation (the specific corrections are listed in [`AUDIT.md`](AUDIT.md)).

The following files were **not** rewritten and are not claimed to meet the standard:

- `02 — Practice & Challenges/interactive-ruby-challenges.html`
- `03 — Interview Prep/1. RubyBasic.js`
- `03 — Interview Prep/2. RubyAdvanced.js`
- `01 — Core Lessons/ruby-styles.css`

The supporting files retain the earlier voice and some claims that the lessons now correct or qualify, such as fixed YJIT speedup ranges, allocator memory reductions and simplified statements about exceptions and falsehoods. They are supporting material only; where they differ from a lesson, the lesson and its cited documentation take precedence.

## Documentation checked

The documentation baseline is Ruby 4.0 at `docs.ruby-lang.org/en/4.0/`, with version context from the official release notes. On 2026-12-24 the current stable line was Ruby 4.0 with 4.0.10 as the latest patch release (18 November 2026); Ruby 3.4.13 and Ruby 3.3.14 were the latest patches on the 3.4 and 3.3 lines, and Ruby 4.1 existed only as preview releases (4.1.0-preview2, 8 December 2026). All sources below were checked on 2026-12-24.

| Source | Version and URL checked | Used for |
| --- | --- | --- |
| Ruby reference documentation | Ruby 4.0: `https://docs.ruby-lang.org/en/4.0/` | All lessons; specific class and module pages are linked in each lesson's References section. |
| Ruby release announcements | Ruby 4.0.0 (2025-12-25): `https://www.ruby-lang.org/en/news/2025/12/25/ruby-4-0-0-released/`; Ruby 3.4.0 (2024-12-25): `https://www.ruby-lang.org/en/news/2024/12/25/ruby-3-4-0-released/`; Ruby 3.3.0 (2023-12-25): `https://www.ruby-lang.org/en/news/2023/12/25/ruby-3-3-0-released/`; Ruby 4.1.0-preview2 (2026-12-08): `https://www.ruby-lang.org/en/news/2026/12/08/ruby-4-1-0-preview2-released/` | Release map, feature ownership, removed APIs, bundled gem versions. |
| Ruby news index | `https://www.ruby-lang.org/en/news/` | Patch release dates for 4.0.10, 3.4.13 and 3.3.14. |
| Ruby development documentation | `https://docs.ruby-lang.org/en/master/GC.html` | `GC.compact`, which is not listed as a method on the Ruby 4.0 `GC` page. |
| RSpec documentation | RSpec 3.13: `https://rspec.info/features/3-13/rspec-mocks/`, `https://rspec.info/features/3-13/rspec-mocks/verifying-doubles/`, `https://rspec.info/documentation/` | Test structure, verified doubles, partial-double verification configuration. |
| Minitest | Repository README: `https://github.com/minitest/minitest`; bundled gem version 6.0.0 listed in the Ruby 4.0.0 release notes | Minitest structure, assertions, bundled status. |
| WebMock | Repository README and Net::HTTP adapter source: `https://github.com/bblimke/webmock` | `webmock/rspec`, `disable_net_connect!`, `to_timeout` behaviour in the Net::HTTP adapter. |
| Rails API documentation | `ActiveSupport::Testing::TimeHelpers`: `https://api.rubyonrails.org/classes/ActiveSupport/Testing/TimeHelpers.html` | `travel_to`, `freeze_time`, `travel` scope and stubbed methods. |
| RubyGems Guides | `https://guides.rubygems.org/what-is-a-gem/`, `https://guides.rubygems.org/patterns/`, `https://guides.rubygems.org/rubygems-basics/` | Gems, RubyGems, pessimistic version constraints. |
| Bundler documentation | `https://bundler.io/guides/gemfile.html`, `https://bundler.io/guides/deploying.html`, `https://bundler.io/man/bundle-config.1.html` | Gemfile, lockfile, deployment mode, path setting, `bundle exec` scope. |
| RBS, Steep, Sorbet, RuboCop | `https://github.com/ruby/rbs`, `https://github.com/soutaro/steep`, `https://sorbet.org/docs/overview`, `https://github.com/rubocop/rubocop` | Ownership and workflow of the RBS/Steep and Sorbet ecosystems; RuboCop scope. Tapioca is named through the Sorbet overview. |
| Ruby version managers | `https://rvm.io/`, `https://github.com/rbenv/rbenv` | RVM and rbenv responsibilities and limits. |
| Puma configuration | `https://puma.io/puma/Puma/Configuration.html` | Worker, thread and `preload_app!` configuration context for lesson 8. |
| Rack specification and lint | Rack `main`: `https://github.com/rack/rack/blob/main/SPEC.rdoc`, `https://github.com/rack/rack/blob/main/lib/rack/lint.rb` | Rack 3 response tuple rules and status/header/body validation. |
| OWASP Password Storage Cheat Sheet | `https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html` | Password hashing algorithm and parameter guidance. |
| `bcrypt-ruby` source | `https://github.com/bcrypt-ruby/bcrypt-ruby` (README, `lib/bcrypt/password.rb`, `lib/bcrypt/engine.rb`) | Default cost 12, `$2a$` hash prefix and constant-time comparison in `BCrypt::Password#==`. |
| Ruby security guides | Ruby 4.0 security and command-injection pages, `Marshal`, `Psych`, `SecureRandom`, `OpenSSL`, `OpenSSL::HMAC` pages at `docs.ruby-lang.org/en/4.0/` | Security claims in lesson 12, including `Marshal.load` warnings and YAML defaults. |
| YJIT, ZJIT and GC documentation | Ruby 4.0 pages `RubyVM/YJIT.html`, `jit/yjit_md.html`, `jit/zjit_md.html`, `GC.html` | YJIT enablement, memory flags, defaults and experimental ZJIT status. |
| Dependency and static-analysis scanners | `https://github.com/rubysec/bundler-audit`, `https://github.com/presidentbeef/brakeman` | Tool roles in lesson 12. |

## Coverage matrix

| Documentation area | Lesson | What the lesson covers |
| --- | --- | --- |
| Releases, Prism, YARV, YJIT and ZJIT | 1, 12 | Release map for 3.3–4.0; parser change in 3.4; JIT compiler models and enablement; Ruby 4.0 removals and compatibility changes; YJIT flags and runtime statistics. |
| Objects, literals, equality, strings, numbers, collections | 2 | Everything-is-an-object except syntax; truthiness; `==`, `eql?`, `equal?`, `hash`; symbols versus strings; frozen string literals; mutable/shared defaults; `BigDecimal`; core `Set`; `Array#rfind`; `dup`/`clone`; `to_s`/`inspect`. |
| Blocks and enumerable pipelines | 3 | Blocks, `yield`, `block_given?`, closure capture; Ruby 3.4 `it`; proc versus lambda arguments and return; `Enumerator` and lazy evaluation. |
| Classes, modules and value objects | 4 | Single inheritance; `include`, `prepend`, `extend`; ancestor chain and `super`; singleton classes; `Data.define` versus `Struct`; shallow immutability. |
| Pattern matching and modern syntax | 5 | `case ... in`; one-line patterns; pin operator; `deconstruct` and `deconstruct_keys`; `NoMatchingPatternError`; leading logical operators in Ruby 4.0. |
| Metaprogramming and isolation | 6 | Singleton classes; `define_method`; `method_missing` and `respond_to_missing?`; open classes; `send` versus `public_send`; refinements and `using`; experimental `Ruby::Box` and its documented limits. |
| Exceptions and result values | 7 | Exception hierarchy; `StandardError` versus `Exception`; `begin`/`rescue`/`else`/`ensure`; method-level rescue; `retry` and `redo`; `ensure` return-value pitfalls; `Data.define` result objects. |
| Concurrency | 8 | Concurrency versus parallelism; GVL behaviour and limits; `Thread`, `Mutex`, `Thread::Queue`, `SizedQueue`; `Fiber` and `Fiber::Scheduler`; Ractors and `Ractor::Port` in Ruby 4.0; Puma worker/thread model. |
| Files, JSON, HTTP and Rack | 9 | Core `Pathname`; block-scoped `File.open`; lexical path checks and their limits; `JSON.parse` options and nesting limits; `Net::HTTP` timeouts, retries and redirects; Rack 3 request/response rules and `Rack::Lint`. |
| Dependencies and static typing | 10 | Gems and RubyGems; Bundler resolution, pessimistic constraints, `Gemfile.lock` scope, deployment mode, `bundle exec`; RVM versus rbenv; RBS/Steep, Sorbet/Tapioca; RuboCop. |
| Automated testing | 11 | Minitest versus RSpec; verified `instance_double` versus unverified `double`; partial-double verification; WebMock network blocking and stubs; deterministic clocks and block-scoped time helpers; test isolation. |
| Security, GC and production operations | 12 | `SecureRandom` versus `rand`; HMAC verification and constant-time comparison; password hashing with bcrypt/Argon2; unsafe `eval`, `send`, `Marshal.load`, `YAML.unsafe_load` and shell interpolation; `GC.stat`, compaction and allocator choices; YJIT/ZJIT status; container image with Bundler deployment, non-root user and allocator preload. |

## Known gaps and decisions

| Gap | Decision |
| --- | --- |
| Complete Ruby language and standard-library instruction | Out of scope. The module assumes basic Ruby syntax and covers the production-oriented topics named in the lessons. |
| JRuby, TruffleRuby, alternative garbage collectors such as MMTk, and CRuby C/Rust internals | Out of scope. The lessons state that execution and GC behavior described are CRuby-specific. |
| Full Rails, Active Record and Action Pack | Out of scope. Rails appears only through `ActiveSupport::Testing::TimeHelpers` in lesson 11; framework documentation remains the authority. |
| Production use of `Ruby::Box`, Ractors and ZJIT | Deferred by upstream status. These features are experimental in Ruby 4.0; the lessons document their existence, documented limits and release-note guidance without presenting them as production defaults. |
| Ractor API beyond `Ractor::Port`, Ractor performance tuning, and full Puma tuning | Out of scope. Lesson 8 covers the communication model and Puma worker/thread context only. |
| Modular GC internals and allocator tuning methodology | Out of scope beyond the overview. Lesson 1 notes the modular GC build option; lesson 12 treats `jemalloc` and compaction as measure-first changes and gives no fixed memory-reduction figures. |
| Full configuration of RBS, Steep, Sorbet, Tapioca and RuboCop | Deferred to each tool's documentation. Lesson 10 compares ownership, workflow and scope. |
| Full RSpec and Minitest matcher, mocking and plugin APIs | Deferred to tool documentation. Lesson 11 covers framework structure, verified doubles, HTTP stubbing and time control. |
| Cryptographic primitive design, key management, TLS/PKI hardening and secret stores | Out of scope. Lesson 12 covers application-level rules and references OWASP and Ruby/OpenSSL documentation. |
| Container orchestration, image distribution and production infrastructure | Out of scope. Lesson 12 includes one illustrative multi-stage image; it was not built in this audit. |
| Practice arcade and interview banks written to the documentation standard | Not rewritten in this pass. They are retained as supporting material and flagged in `index.html`, this README and `AUDIT.md`. |
| Runnable capstone starter code and automated acceptance tests | Not present. [`PROJECT.md`](PROJECT.md) provides two briefs with testable acceptance criteria; executing them requires a Ruby 4.0 environment or lab container. |
| Execution of the Ruby examples against Ruby 4.0 | Not verified. No Ruby interpreter, container runtime or Linux shell was available in the audit environment; see Verification below and `AUDIT.md`. |

## Verification performed

- **Repository validator.** From the project root: `node apply-lessons.mjs --track backend --module "15 — Ruby" --no-build --no-report`. Final result for this module: 0 errors, 0 warnings. It checked lesson structure (`doctype`, `lang`, one `<h1>`, numbered `<h2>` sections, `Failure modes and edge cases`, `References`, 7–8 review questions), absence of `let's`, prohibited percentage claims, marketing terms and exclamation marks in prose, and presence of `README.md`, `AUDIT.md` and `PROJECT.md`.
- **Manual script checks.** All 13 inline `<script>` blocks (one per lesson plus the arcade file) were extracted and syntax-checked with `node --check`. For the 12 lesson scripts, every `document.getElementById` target was confirmed to exist in the same file, and each script was executed against a minimal DOM stub. Initialization, the run button and 52 select-option changes across all 12 panels rendered non-empty output without `undefined` or `NaN`. Event-listener registrations in the 12 lesson scripts were compared with the earlier versions and are unchanged. These checks cover script logic, not browser layout.
- **Local links and navigation.** Every local `href` and `src` in the twelve lessons, `index.html`, the arcade file, `README.md`, `AUDIT.md` and `PROJECT.md` was resolved against disk (122 HTML references and 10 Markdown links), including the arcade and interview files, the style sheet and the three module documents. Every lesson still links `ruby-styles.css`, the index style-sheet link is unchanged, and previous/next links were checked in order: lesson 1 → 2 → … → 12, with lesson 1 linking back to the hub and lesson 12 linking to the practice arcade. Top-bar and footer link targets were also compared with the earlier versions and are unchanged.
- **Preserved markup.** Element identifiers and `getElementById` reference sets in the twelve lessons were compared with the earlier versions and are unchanged; event-listener registrations match as recorded above. The style-sheet links and top-bar/footer link targets were preserved. Other edits are copy, headings, tables, code examples and comments, and corrected demonstration message strings.
- **Reference URLs.** All 109 external reference anchors in the lessons (89 unique URLs) were requested on 2026-12-24; all 89 returned HTTP 200 in a complete pass. During repeat concurrent checks, GitHub intermittently returned HTTP 429 for one Rack URL at a time; an earlier 429 on the Rack specification URL cleared when requested individually with `curl`. An HTTP status check does not verify page content.
- **Supporting assets inspected.** The arcade file exists, loads offline and has one inline script that passes `node --check`; its interactive logic and factual claims were not executed in the DOM stub or audited. The two interview files were loaded with Node and each contains 100 entries (200 total) with `id`, `question` and `answer` fields. Their factual claims were not audited.
- **Index checks.** `index.html` links all 12 lessons by their exact encoded file names, the practice arcade, both interview banks, `README.md`, `AUDIT.md` and `PROJECT.md`; all anchors and local links resolve.

## What was not verified

- **Ruby code execution.** No Ruby interpreter was available on the audit host (Windows), and no working WSL distribution, Docker runtime or Bash shell was available. Therefore none of the Ruby code blocks, `# =>` outputs, Bundler commands, RSpec/Minitest runs, Rack lint checks, RBS/Steep/Sorbet checks, RuboCop runs, Puma boots or Docker builds were executed. They were written from the documentation sources listed above and checked by reading, not by running. Outputs that depend on environment or implementation (for example `SecureRandom` values, GC statistics and filesystem messages) are stated as examples or derived from the documented API.
- **Browser rendering and interaction.** The inline scripts were executed in a DOM stub only. Layout, responsive table scrolling, focus states and real-browser event behaviour were not tested with a browser automation driver.
- **Content of external pages beyond cited sections.** Only HTTP status was checked for the reference links. The cited pages can change after 2026-12-24.
- **HTML conformance.** The validator and manual checks do not replace the Nu HTML Checker or a full accessibility audit.
- **Platform build and content index.** `--no-build --no-report` was required; the platform application build, content-index regeneration and `npm run verify` were not run, and `_PLATFORM` was not modified.
- **Practice arcade and interview banks.** Their wording, quiz counts and factual claims were not audited or brought to the documentation standard.
- **Independent review.** A single agent performed the rewrite and verification; no second reviewer checked the lessons against the cited documentation.
