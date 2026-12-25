# Audit — 05 Python

Audit date: 2026-12-19 (lessons 3–16 and module documents), 2026-12-20 (final documentation pass)
Auditor: agent-led documentation rebuild; no independent human review
Scope: the sixteen core lessons, `index.html`, `README.md`, `AUDIT.md` and `PROJECT.md`
Standard: `_PLATFORM/CONTENT_STANDARD.md`
Out of scope: `_PLATFORM`, the platform build and tests, `02 — Practice & Challenges`,
`03 — Interview Prep`, `04 — Runnable Python Labs`, `python-styles.css`

This audit records what changed, which claims were corrected, what was executed, and what remains
unverified. It makes no claim of complete coverage of the Python language or its documentation.

## 1. Files reviewed and changed

| File | State | Notes |
| --- | --- | --- |
| `index.html` | Rewritten | Purpose, prerequisites, outcomes, 16-lesson table, coverage notes, out-of-scope list, document links. |
| `01 — Core Lessons/1. pythonMentalModelObjectsVariablesAndMemory.html` | Rewritten | Object model; the original "name-tag" analogy removed. |
| `01 — Core Lessons/2. numbersStringsFormattingAndTStrings.html` | Rewritten | Numeric types, text and bytes, formatting, template strings. |
| `01 — Core Lessons/3. collectionsListsTuplesDictsSetsAndComplexity.html` | Rewritten | Containers, hashing, cost model, mutation during iteration. |
| `01 — Core Lessons/4. controlFlowComprehensionsAndPatternMatching.html` | Rewritten | Truth testing, comprehensions, assignment expressions, `match`. |
| `01 — Core Lessons/5. functionsScopesClosuresAndArguments.html` | Rewritten | Parameter kinds, default evaluation, LEGB, late binding. |
| `01 — Core Lessons/6. iteratorsGeneratorsAndLazyPipelines.html` | Rewritten | Iterator protocol, generators, `yield from`, `itertools`. |
| `01 — Core Lessons/7. decoratorsContextManagersAndFunctionalTools.html` | Rewritten | Decorator order, `wraps`, context managers, `ExitStack`. |
| `01 — Core Lessons/8. exceptionsErrorHandlingAndLogging.html` | Rewritten | Exception hierarchy, chaining, exception groups, `logging`. |
| `01 — Core Lessons/9. oopClassesDunderMethodsAndDataModel.html` | Rewritten | Classes, special methods, equality and hashing, C3 MRO. |
| `01 — Core Lessons/10. dataclassesEnumsSlotsAndDescriptors.html` | Rewritten | Dataclass options, enumerations, slots, descriptors. |
| `01 — Core Lessons/11. typeHintsGenericsProtocolsAndStaticChecking.html` | Rewritten | Annotations, PEP 695 syntax, `Protocol`, deferred annotations. |
| `01 — Core Lessons/12. modulesPackagesImportsAndUvEcosystem.html` | Rewritten | Import system, `src` layout, packaging, lock files, `uv` and Ruff. |
| `01 — Core Lessons/13. standardLibraryMasteryPathlibDatetimeJsonSqlite.html` | Rewritten | `pathlib`, aware datetimes, `json`, `sqlite3`, `subprocess`. |
| `01 — Core Lessons/14. concurrencyThreadsProcessesGilFreeThreadingAndAsyncio.html` | Rewritten | GIL, threads, processes, `asyncio`, free-threaded builds. |
| `01 — Core Lessons/15. testingPytestFixturesMockingAndPropertyTesting.html` | Rewritten | `pytest`, fixtures, mocking targets, Hypothesis. |
| `01 — Core Lessons/16. securityPerformanceProfilingAndCpythonInternals.html` | Rewritten | Deserialization safety, secrets, profiling, bytecode. |
| `README.md` | Rewritten | Sources and versions, coverage matrix, gaps with decisions, verification, not verified. |
| `AUDIT.md` | Rewritten | This file. The previous document was titled "Audit & 100% Coverage Matrix" and made an unsupported coverage claim. |
| `PROJECT.md` | Added | Practice brief and capstone brief with acceptance criteria. |
| `01 — Core Lessons/python-styles.css` | Unchanged | Visual design preserved. |
| `02 — Practice & Challenges/`, `03 — Interview Prep/`, `04 — Runnable Python Labs/` | Unchanged | Supporting material; not audited for claims. |

## 2. Corrections made

| Area | Previous claim or defect | Correction |
| --- | --- | --- |
| Module documents | `AUDIT.md` carried a "100% coverage" claim in its title and implied complete coverage. | The claim was false; it was removed. Coverage is scoped to the lesson list and recorded as a matrix with explicit gaps. |
| Voice | Lessons used second-person narration, exclamation marks, extended analogies ("sticky name-tags", "suitcase"), and marketing adjectives. | Rewritten in neutral instructional voice; analogies removed; terms defined before use. |
| GIL | "Python is single-threaded" style statements. | The GIL is a lock in CPython that prevents simultaneous execution of Python bytecode in more than one thread; it is released around blocking I/O and in C extensions, and free-threaded builds (PEP 703, accepted; PEP 779 status) change the picture. Stated with those qualifications. |
| Lock files | Packaging text implied that a lock file guarantees identical installs. | A lock file pins versions, artifacts and hashes; it does not guarantee bit-for-bit reproducibility across platforms, interpreters or build toolchains. |
| `assert` | `assert` presented as input validation. | `assert` statements are removed when CPython runs with `-O`; they are for internal invariants, not validation of untrusted input. |
| Mutable defaults | Explained as "a quirk". | Defaults are evaluated once at function definition time and stored on the function object; the defect and the `None` sentinel pattern are stated as a rule. |
| Cancellation | `except Exception` shown around coroutine code. | `asyncio.CancelledError` derives from `BaseException` in current Python; catching `Exception` does not suppress it, and catching `BaseException` does. |
| Deserialization | `pickle` and `yaml.load` presented without a security boundary. | `pickle` can execute arbitrary code during unpickling; untrusted input requires a data-only format, and YAML requires `safe_load`. |
| Dataclass `frozen` | Described as making instances immutable. | `frozen=True` blocks attribute assignment on the instance; referenced mutable objects can still change. |
| Type hints | Implied that annotations enforce types at runtime. | Annotations are stored and are not enforced at runtime; enforcement requires a static checker or a runtime validation library. |

## 3. Verification performed

- `node apply-lessons.mjs --track backend --module "05 — Python" --no-build --no-report` reports
  **0 errors and 0 warnings** for the sixteen lessons and the three module documents.
- A preservation check compared every lesson with the version in git `HEAD`. All sixteen files kept
  their element IDs, stylesheet link, inline script text and demo classes; **0 structural changes**.
- The sixteen inline scripts were parsed and every `getElementById` target was confirmed present.
- Local links in `index.html` and in the previous/next chain were checked to resolve.
- The rewriting pass reports executing the runnable examples on CPython 3.15.2, with pytest 9.2.0,
  Hypothesis 6.177.1 and PyYAML 6.0.5 in a temporary virtual environment, and reports all 137 unique
  external URLs returning HTTP 200 on 2026-12-19. The integrator re-ran the lesson 1 object-model
  example on CPython 3.15.2 and confirmed the recorded output.
- Prohibited-language scan: no exclamation marks in prose, no "let's", no marketing adjectives, no
  coverage-percentage claims, no second-person narration outside review questions.

## 4. Not verified

| Item | Why unverified | What would verify it |
| --- | --- | --- |
| Re-execution of every example in lessons 2–16 during the final pass | The examples were executed during the rewrite of each lesson; the integrator re-ran only lesson 1. | Run every code block on the documented CPython version and diff against the stated output. |
| Free-threaded CPython, subinterpreters, and the experimental JIT | Only a standard GIL-enabled CPython 3.15.2 build was available. | Install a free-threaded build, run the concurrency examples, and record results. |
| `uv`, Ruff and package-index operations | Not executed; commands follow documented syntax. | Run the documented workflows in a clean environment and compare. |
| Static type checker diagnostics | `mypy` and `pyright` were not installed. | Run both against the lesson 11 examples and record diagnostics. |
| Browser rendering, layout and demonstration interaction | No browser driver was run. | Open each lesson in Chromium, Firefox and WebKit. |
| Current content of the 137 external references | Only HTTP status was checked. | Re-read the cited sections; references are versioned and change. |
| Practice page, interview banks, terminal lab suite | Out of scope by instruction. | A separate documentation-standard pass. |
| Independent review | One agent performed the rewrite and the checks. | A second reviewer reads each lesson against the cited documentation. |

## 5. Known limitations

- The module teaches language semantics and runtime behavior. Web frameworks, ORM design and
  application architecture are covered by later backend modules.
- Version-sensitive statements are dated to 2026-12-19 and name the Python version they apply to.
  Python 3.14 added template strings and deferred annotations; the lessons state the version gate
  rather than presenting those features as universally available.
- Demonstrations are browser models of language behavior, not a Python runtime. Each lesson states
  where a figure is a fixed model value rather than a measurement.
