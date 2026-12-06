# 05 — Python (100% Complete Plain-English Mastery Hub — Python 3.12–3.15)

A full, deep, standalone Python curriculum covering every layer of the language from memory model fundamentals through Python 3.13/3.14/3.15 innovations, complete with an Interactive Arcade, 200 Interview Q&As, and an executable `unittest` terminal lab suite.

## Contents

- **`index.html`** — Visual dashboard linking all 16 deep lessons, the arcade, 200 Q&As, and runnable labs.
- **`01 — Core Lessons/`** — **16 plain-English interactive lessons**:
  1. `1. pythonMentalModelObjectsVariablesAndMemory.html` — Objects, references, mutability, `is` vs `==`, shallow/deep copy, refcounting + cyclic GC.
  2. `2. numbersStringsFormattingAndTStrings.html` — Arbitrary-precision `int`, `Decimal` for money, Unicode vs UTF-8 `bytes`, slicing, `f-strings`, PEP 750 `t-strings`.
  3. `3. collectionsListsTuplesDictsSetsAndComplexity.html` — `list`, `tuple`, `dict`, `set`, `collections` (`Counter`, `defaultdict`, `deque`), exact Big-O costs.
  4. `4. controlFlowComprehensionsAndPatternMatching.html` — Truthiness, `enumerate`, `zip(strict=True)`, `for...else`, walrus `:=`, comprehensions, `match/case`.
  5. `5. functionsScopesClosuresAndArguments.html` — Positional/keyword-only `/`, `*`, `*args`, `**kwargs`, Mutable Default Arg bug, LEGB scope, late-binding closures.
  6. `6. iteratorsGeneratorsAndLazyPipelines.html` — Iterable vs Iterator protocol, `yield`/`yield from`, exhaustion trap, `itertools` (`islice`, `batched`, `groupby`).
  7. `7. decoratorsContextManagersAndFunctionalTools.html` — Decorators + `@functools.wraps`, `@lru_cache`, `with` context managers, `@contextmanager`, `ExitStack`.
  8. `8. exceptionsErrorHandlingAndLogging.html` — `try/except/else/finally`, why bare `except:` breaks Ctrl+C, chaining (`from`), `except*` Exception Groups, `logging`.
  9. `9. oopClassesDunderMethodsAndDataModel.html` — Classes, mutable class-attr trap, `@property`/`@classmethod`/`@staticmethod`, dunder data model, C3 MRO & `super()`.
  10. `10. dataclassesEnumsSlotsAndDescriptors.html` — `@dataclass(frozen=True, slots=True, kw_only=True)`, `StrEnum`, `__slots__` memory wins, Descriptor protocol.
  11. `11. typeHintsGenericsProtocolsAndStaticChecking.html` — Modern unions, PEP 695 generics (`def f[T]`), `Protocol` duck typing, PEP 649/749 deferred annotations, `mypy`/`pyright` vs Pydantic v2.
  12. `12. modulesPackagesImportsAndUvEcosystem.html` — `sys.path`, `if __name__ == "__main__"`, `src/` layout, `pyproject.toml`, Astral's `uv` & `Ruff`.
  13. `13. standardLibraryMasteryPathlibDatetimeJsonSqlite.html` — `pathlib.Path` traversal defense, aware UTC `datetime` + `ZoneInfo`, parameterized `sqlite3`, safe `subprocess.run`.
  14. `14. concurrencyThreadsProcessesGilFreeThreadingAndAsyncio.html` — GIL explained clearly, `ThreadPoolExecutor`, `ProcessPoolExecutor`, `asyncio.TaskGroup`, Free-Threaded Python (PEP 703/779), Subinterpreters (PEP 734).
  15. `15. testingPytestFixturesMockingAndPropertyTesting.html` — `pytest`, `yield` fixtures, `parametrize`, `monkeypatch`, "patch where looked up" rule, Hypothesis.
  16. `16. securityPerformanceProfilingAndCpythonInternals.html` — `pickle`/`yaml.load`/`eval`/`assert` security traps, `secrets`/`hmac`, `cProfile`, `tracemalloc`, bytecode `dis` & PEP 744 JIT.
- **`02 — Practice & Challenges/interactive-python-challenges.html`** — 25-Q Mastery Quiz, 12-Level Famous Python Trap & Bug Hunt, and Live Pythonic Refactoring Lab.
- **`03 — Interview Prep/`** — 200 deep Q&As (`1. PythonInterviewBasic.js` Q1–100 + `2. PythonInterviewAdvanced.js` Q101–200).
- **`04 — Runnable Python Labs/test_python_labs.py`** — Executable Python terminal test suite (`python -m unittest -v`).
