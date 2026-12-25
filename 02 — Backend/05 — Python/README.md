# 05 — Python

A sixteen-lesson module on Python language semantics and backend-relevant runtime behavior, from object references and numeric types through packaging, the standard library, concurrency, testing, security, profiling, and selected CPython internals. Coverage is scoped to this module's lesson list; the module does not claim coverage of every section of the Python documentation. Lessons were rebuilt in December 2026 to the structure in `_PLATFORM/CONTENT_STANDARD.md`.

## Contents

| Path | Purpose |
| --- | --- |
| `index.html` | Module overview: purpose, prerequisites, learning outcomes, lesson table, practice and supporting assets, coverage notes, out-of-scope topics, and links to module documents. |
| `01 — Core Lessons/1. pythonMentalModelObjectsVariablesAndMemory.html` | Names and objects, identity versus equality, mutability, copies, reference counting, cyclic garbage collection. |
| `01 — Core Lessons/2. numbersStringsFormattingAndTStrings.html` | Integer and floating-point types, `Decimal`, `Fraction`, Unicode text and bytes, slicing, f-strings, template strings (3.14+). |
| `01 — Core Lessons/3. collectionsListsTuplesDictsSetsAndComplexity.html` | Lists, tuples, dictionaries, sets, hashability, `collections` helpers, cost model, mutation during iteration. |
| `01 — Core Lessons/4. controlFlowComprehensionsAndPatternMatching.html` | Truth testing, loops, comprehensions, assignment expressions, structural pattern matching (PEP 634). |
| `01 — Core Lessons/5. functionsScopesClosuresAndArguments.html` | Parameter kinds, default evaluation, mutable defaults, LEGB scope, closures, late binding, `functools.partial`. |
| `01 — Core Lessons/6. iteratorsGeneratorsAndLazyPipelines.html` | Iterable and iterator protocols, generators, `yield from`, lazy pipelines, `itertools`, resource cleanup. |
| `01 — Core Lessons/7. decoratorsContextManagersAndFunctionalTools.html` | Decorator wrapping and order, `functools.wraps`, caching, context manager protocol, `contextlib`, `ExitStack`. |
| `01 — Core Lessons/8. exceptionsErrorHandlingAndLogging.html` | `try` statement clauses, exception hierarchy, chaining, EAFP/LBYL, exception groups, `logging`. |
| `01 — Core Lessons/9. oopClassesDunderMethodsAndDataModel.html` | Classes and instances, class attributes, method kinds, special methods, equality and hashing, C3 MRO, `super()`, composition. |
| `01 — Core Lessons/10. dataclassesEnumsSlotsAndDescriptors.html` | Dataclass options, `default_factory`, `__post_init__`, enumerations, `__slots__`, descriptor protocol. |
| `01 — Core Lessons/11. typeHintsGenericsProtocolsAndStaticChecking.html` | Runtime annotations, modern generics and unions, PEP 695 syntax, `Protocol`, deferred annotations (PEP 649/749), static checkers versus validators. |
| `01 — Core Lessons/12. modulesPackagesImportsAndUvEcosystem.html` | Modules, packages, import system, `src` layout, virtual environments, `pyproject.toml`, wheels and sdists, lock files, `uv` and Ruff. |
| `01 — Core Lessons/13. standardLibraryMasteryPathlibDatetimeJsonSqlite.html` | `pathlib`, aware UTC `datetime`, `zoneinfo`, `json`, `re`, parameterized `sqlite3`, `subprocess`. |
| `01 — Core Lessons/14. concurrencyThreadsProcessesGilFreeThreadingAndAsyncio.html` | Concurrency and parallelism, the GIL, threads, processes, `asyncio`, task groups, timeouts, cancellation, free-threaded CPython, subinterpreters. |
| `01 — Core Lessons/15. testingPytestFixturesMockingAndPropertyTesting.html` | `pytest` discovery, assertions, parametrization, fixtures, `monkeypatch`, `unittest.mock`, lookup targets, dependency injection, Hypothesis, `unittest`. |
| `01 — Core Lessons/16. securityPerformanceProfilingAndCpythonInternals.html` | Unsafe deserialization, secret generation, assertions under `-O`, `cProfile`, `timeit`, `tracemalloc`, bytecode and experimental JIT. |
| `01 — Core Lessons/python-styles.css` | Shared style sheet. Unchanged during the rebuild. |
| `02 — Practice & Challenges/interactive-python-challenges.html` | Existing browser practice page. Not rewritten or audited for claims. |
| `03 — Interview Prep/1. PythonInterviewBasic.js` | Existing basic interview question bank. Not rewritten or audited for claims. |
| `03 — Interview Prep/2. PythonInterviewAdvanced.js` | Existing advanced interview question bank. Not rewritten or audited for claims. |
| `04 — Runnable Python Labs/test_python_labs.py` | Existing `unittest` terminal lab suite. Not rewritten or audited for claims. |
| `README.md` | This file: contents, usage, sources checked, coverage matrix, gaps, verification. |
| `AUDIT.md` | Audit record, files reviewed, corrections, verification performed, and items not verified. |
| `PROJECT.md` | Practice brief and capstone brief with constraints and acceptance criteria mapped to lessons. |

## How to use the module

Open `index.html` in a browser. No build step, server, database, or network connection is required for the lesson pages or demonstrations. The lessons link `python-styles.css` with a relative path, so the files should stay in their module directories. Each lesson is self-contained and ends with review questions; the demonstrations are browser models implemented in fixed page scripts, not live Python execution or performance measurements.

Suggested sequence: read a lesson, run its code examples on a local CPython 3.12 or later interpreter, exercise its demonstration, answer the review questions without notes, then attempt the related practice material. Install `pytest`, Hypothesis, and PyYAML in a project virtual environment as described in lesson 12 before lessons 15 and 16. The existing practice, interview, and lab files are supporting material and retain their earlier wording; where they conflict with a lesson, the lesson and its cited documentation take precedence.

## Documentation checked

The coverage matrix was checked on 19 December 2026 against the sources below. Local code outputs were produced on CPython 3.15.2 (Windows, standard GIL-enabled build). The documentation site `https://docs.python.org/3/` served Python 3.15.3 documentation with a page update date of 18 December 2026.

| Source | Version or edition checked | URL |
| --- | --- | --- |
| Python documentation | 3.15.3, served at `/3/`; checked 2026-12-19 | https://docs.python.org/3/ |
| Local CPython runtime | 3.15.2 on Windows; checked with `python --version` | https://www.python.org/ |
| Python Enhancement Proposals | Current PEP index entries for PEP 255, 380, 405, 427, 440, 479, 484, 544, 557, 585, 604, 621, 634, 649, 654, 668, 681, 695, 696, 703, 734, 744, 749, 779 | https://peps.python.org/ |
| Python Packaging User Guide | Current guides for virtual environments, `pyproject.toml`, version specifiers, and installation; checked 2026-12-19 | https://packaging.python.org/ |
| pytest documentation | pytest 9.2.0 installed in a temporary virtual environment for verification; current documentation checked | https://docs.pytest.org/ |
| Hypothesis documentation | Hypothesis 6.177.1 installed in a temporary virtual environment for verification; current documentation checked | https://hypothesis.readthedocs.io/ |
| PyYAML documentation | PyYAML 6.0.5 installed in a temporary virtual environment for the `yaml.safe_load` example; current documentation checked | https://pyyaml.org/wiki/PyYAMLDocumentation |
| uv documentation | Current project, lock, and sync guides; commands not executed; checked 2026-12-19 | https://docs.astral.sh/uv/ |
| Ruff documentation | Current linter and formatter pages; commands not executed; checked 2026-12-19 | https://docs.astral.sh/ruff/ |

All 137 unique external `https` URLs linked from the sixteen lessons returned HTTP status 200 on 19 December 2026. Status checks confirm reachability, not the current accuracy of every page; reference content was read during the rebuild rather than re-read in full after the final edit.

## Coverage matrix

| Documentation area | Lesson(s) | Coverage in this module |
| --- | --- | --- |
| Execution model, objects, values, types, reference counts, cyclic GC | 1 | Names as references, `is` versus `==`, shallow/deep copies, reference counting, generational cycle collector, `weakref`. |
| Built-in numeric types, `decimal`, `fractions`, text versus binary sequences, formatting and template strings | 2 | Integer precision, float representation, `Decimal` and `Fraction`, Unicode code points and UTF-8, `str`/`bytes` methods, slicing, f-strings, PEP 750 `t-strings` (3.14+). |
| Built-in containers, `collections`, hashing and complexity | 3 | Lists, tuples, dictionaries, sets, `Counter`, `defaultdict`, `deque`, hashability requirements, amortized cost table, aliasing, mutation during iteration. |
| Expressions, simple statements, compound statements, pattern matching | 4 | Truthiness, conditionals, `enumerate`, `zip(strict=True)`, `for`–`else`, comprehensions, walrus operator, `match`/`case` (PEP 634). |
| Function definitions, scopes, closures, arguments | 5 | Positional-only and keyword-only parameters, defaults evaluated at definition time, mutable default defect, LEGB, closures, late binding, `partial`. |
| Iterator and generator protocols, `itertools` | 6 | `__iter__`/`__next__`, `StopIteration`, generator functions and expressions, `yield from`, exhaustion, lazy pipelines, `islice`, `batched`, `chain`, `groupby`, `zip_longest`, generator `close()`. |
| Decorators, `functools`, `with` statement, `contextlib` | 7 | Definition-time and call-time order, `wraps`, caching, context manager protocol, exception suppression, `@contextmanager`, `ExitStack`. |
| Exceptions, chaining, exception groups, `logging` | 8 | `try`/`except`/`else`/`finally`, `BaseException` versus `Exception`, bare `except`, explicit and implicit chaining, `CancelledError`, EAFP/LBYL, `except*` (PEP 654), logger configuration, lazy formatting. |
| Data model, classes, inheritance, special methods | 9 | Class versus instance attributes, `@classmethod`, `@staticmethod`, `@property`, special methods for representation, equality, hashing, length, indexing, calls, C3 MRO, cooperative `super()`, composition. |
| `dataclasses`, `enum`, `__slots__`, descriptors | 10 | Dataclass options including `frozen`, `slots`, `kw_only`, `default_factory`, `__post_init__`, `StrEnum`, slot storage, descriptor protocol, `__set_name__`. |
| `typing`, `collections.abc`, `annotationlib`, generic syntax | 11 | Runtime annotations not enforced, built-in generics, unions, PEP 695 type parameters and aliases, type parameter defaults, `Protocol` and `runtime_checkable`, PEP 649/749 deferred annotations (3.14+), static checking versus runtime validation. |
| Import system, modules, packages, `venv`, packaging metadata and tools | 12 | `sys.modules`, `sys.path`, packages, `__name__ == "__main__"`, `src` layout, virtual environments, `pyproject.toml` (PEP 621), build-system table, wheels (PEP 427) and sdists, version specifiers (PEP 440), lock files and reproducibility limits, `uv` and Ruff documented workflows. |
| `pathlib`, `datetime`, `zoneinfo`, `json`, `re`, `sqlite3`, `subprocess` | 13 | Path containment with `resolve()` and `is_relative_to()`, aware UTC datetimes and deprecated naive UTC methods, IANA zones and `tzdata`, JSON parsing and precision, regular expressions, parameterized SQL and transaction scope, argument-list subprocess calls with timeouts. |
| GIL, threading, multiprocessing, `asyncio`, free-threaded CPython, subinterpreters | 14 | Concurrency versus parallelism, GIL scope and release during blocking calls, locks, thread and process pools, Windows spawn guard, coroutines, event loop, `TaskGroup`, `timeout`, cancellation, `to_thread`, PEP 703/779 status, PEP 734 `concurrent.interpreters`. |
| `unittest`, `unittest.mock`, `pytest`, Hypothesis | 15 | Test discovery, assertions, parametrization, `raises`, fixtures and cleanup, `tmp_path`, `monkeypatch`, patch lookup targets, `autospec`, dependency injection, property-based tests, unittest comparison. |
| Security, profiling, `dis`, CPython execution | 16 | `pickle` and YAML deserialization safety, `ast.literal_eval`, `eval`/`exec`, `secrets`, `hmac.compare_digest`, `assert` under `-O`, `cProfile`/`pstats`, `timeit`, `tracemalloc`, bytecode, adaptive specialization, experimental PEP 744 JIT. |

## Known gaps and decisions

| Gap | Decision |
| --- | --- |
| Practice page, interview banks, and terminal lab suite retain earlier voice and wording | Deferred. They are existing supporting assets and were not rewritten in this rebuild; `index.html`, `README.md`, and `AUDIT.md` state that they are not claimed to meet the lesson documentation standard. |
| Web frameworks and application architecture (Django, FastAPI, Flask), ORM design, template engines | Out of scope. Covered by later modules in the backend track. |
| Data science, numerical libraries, pandas, machine learning tooling | Out of scope. |
| CPython C API extension authoring, embedding Python, interpreter source development | Out of scope. Lesson 16 explains bytecode as a runtime detail without teaching C extension development. |
| Static type checking runs with mypy or pyright | Deferred. Lesson 11 teaches annotation semantics and defines static checking; checker binaries were not installed or run, so no diagnostics are claimed. |
| Running `uv`, Ruff, or packaging commands against a package index | Deferred. Commands in lesson 12 follow documented syntax and were not executed; lesson text repeats no vendor benchmark numbers. |
| Free-threaded CPython runtime behavior | Deferred. Verification ran on a standard GIL-enabled CPython 3.15.2 build; free-threaded behavior is described from documentation and PEPs, not measured. |
| Experimental JIT behavior and performance | Deferred. No benchmark numbers are claimed; lesson 16 states that the JIT is experimental and build-dependent. |
| Real-browser visual layout, responsive behavior, and demonstration interactions | Deferred. Structure, local links, script syntax, and element identifiers were checked with Node.js; no browser driver was run. |
| Re-execution of every example in lesson 2 during this pass | Deferred. Lesson 2 was retained as already structured; its links and script were checked, but its examples were not rerun during the rewrite of lessons 3&ndash;16. |
| Third-party packages required for lessons 15 and 16 | Documented prerequisite. Verification used a temporary virtual environment containing pytest 9.2.0, Hypothesis 6.177.1, and PyYAML 6.0.5; these are not part of the Python standard library. |

## Verification performed

- `node apply-lessons.mjs --track backend --module "05 — Python" --no-build --no-report` reported 0 errors and 0 warnings for the module's sixteen lessons and three module documents.
- A temporary Node.js audit script parsed all sixteen lessons and `index.html`: every local `href` resolves to an existing file, all sixteen inline scripts parse with the JavaScript function constructor, every `getElementById` target exists in its page, and the lesson sequence links lesson 1 through lesson 16 in order with lesson 16 pointing to the practice page.
- The same audit requested all 137 unique external `https` URLs linked from the lessons on 2026-12-19; all returned HTTP 200. This checks reachability, not page content.
- Runnable Python examples in lessons 3 through 16 were executed on CPython 3.15.2 and their recorded outputs pasted into the lessons. Lesson 1's repaired reference-count example was executed on CPython 3.15.2 and prints `2` at module level. The `pytest` examples were executed with pytest 9.2.0 and Hypothesis 6.177.1 in a temporary virtual environment; the `yaml.safe_load` example was executed with PyYAML 6.0.5; the lesson 13 timezone example was executed on Windows without `tzdata`, producing the documented `ZoneInfoNotFoundError`.
- Lesson text was checked for prohibited claims and voice patterns: no coverage-percentage claims, no exclamation marks in prose, no "let's", no marketing adjectives, and no second-person narration outside demonstration option labels and review questions. Demonstrations in each lesson identify their figures as fixed model values rather than measurements where applicable.
- Temporary verification scripts, the temporary virtual environment, and generated reports outside the module directory were removed after verification.

## Not verified

- Rendering, layout, focus behavior, responsive tables, and demonstration interactions in Chromium, Firefox, or WebKit; no browser automation was run.
- Outputs of lesson 2 examples during this pass; the lesson was only checked structurally and for links.
- Current content accuracy of all 137 external pages beyond HTTP status and the passages consulted during the rewrite.
- Behavior under free-threaded CPython builds, alternative Python implementations, older Python versions (3.12, 3.13, 3.14), or platforms other than Windows; only CPython 3.15.2 on Windows was executed.
- Behavior and diagnostics of external static type checkers (`mypy`, `pyright`) and runtime validation libraries beyond what the lessons state.
- Execution of `uv` and Ruff commands against a package index, and lock-file resolution across platforms.
- Claims, question counts, and examples in the practice page, interview banks, and terminal lab suite; these files were not audited for correctness.
- Internal accuracy of every reference page after the check date; references are versioned and can change.
