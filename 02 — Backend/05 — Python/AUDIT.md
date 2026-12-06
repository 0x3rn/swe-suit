# Audit & 100% Coverage Matrix — 05 Python (3.12 / 3.13 / 3.14 / 3.15)

Verified against official Python documentation (`docs.python.org`) and PEPs:
- Core Data Model, Reference Counting & Cyclic GC, Slicing, `Decimal`, Unicode/UTF-8, PEP 750 Template Strings (`t-strings` — Python 3.14+)
- Built-in Collections (`list`, `tuple`, `dict`, `set`, `frozenset`) & `collections` (`Counter`, `defaultdict`, `deque`), Structural Pattern Matching (PEP 634), Walrus Operator (PEP 572)
- Functions, LEGB Scopes, Closures, Iterators, Generators (`yield` / `yield from`), `itertools`, Decorators (`@functools.wraps`, `@lru_cache`), Context Managers (`contextlib`), Exception Groups (`except*`, PEP 654), `logging`
- OOP, C3 MRO & `super()`, Dataclasses (`frozen`, `slots`, `kw_only`), `StrEnum`, Descriptors
- Modern Typing: PEP 604 unions, PEP 695 Generics, Type Parameter Defaults (3.13), `Protocol`, PEP 649/749 Deferred Annotations (3.14+), `mypy`/`pyright` & Pydantic v2
- Packaging & Tooling: `pyproject.toml` (PEP 621), `src/` layout, Astral's `uv` & `Ruff`
- Standard Library: `pathlib`, `datetime` + `zoneinfo`, `sqlite3`, `subprocess`, `re`, `secrets`, `hmac`, `hashlib.scrypt`
- Concurrency: GIL, `threading`, `multiprocessing`, `asyncio.TaskGroup` & `asyncio.timeout`, Free-Threaded CPython (PEP 703 / PEP 779), Subinterpreters (`concurrent.interpreters`, PEP 734)
- Testing (`pytest`, fixtures, `parametrize`, `monkeypatch`, `unittest.mock`, Hypothesis), Security (`pickle`/`yaml`/`assert` pitfalls), Profiling (`cProfile`, `tracemalloc`) & CPython Bytecode / PEP 744 JIT

## Coverage Matrix

| Domain | Lesson(s) | Interactive / Live Lab | Interview Prep |
| :--- | :--- | :--- | :--- |
| Objects, References, Mutability, Copy & GC | Lesson 1 | Quiz + Bug Hunt + `test_python_labs.py` | Basic Q1–14, Adv Q101–110 |
| Numbers, `Decimal`, Strings, Bytes, `f-strings`, `t-strings` | Lesson 2 | Quiz + Bug Hunt + `test_python_labs.py` | Basic Q15–26, Adv Q111–120 |
| Collections (`list`/`tuple`/`dict`/`set`/`collections`) & Big-O | Lesson 3 | Quiz + Bug Hunt + `test_python_labs.py` | Basic Q27–38, Adv Q121–130 |
| Control Flow, Comprehensions, Walrus & `match/case` | Lesson 4 | Quiz + Refactor Lab + `test_python_labs.py` | Basic Q39–48, Adv Q131–138 |
| Functions, `*args`/`**kwargs`, LEGB, Closures & Traps | Lesson 5 | Quiz + Bug Hunt + `test_python_labs.py` | Basic Q49–60, Adv Q139–146 |
| Iterators, Generators, `yield` & `itertools` | Lesson 6 | Quiz + Bug Hunt + `test_python_labs.py` | Basic Q61–70, Adv Q147–154 |
| Decorators, `@wraps`, Context Managers (`with`) | Lesson 7 | Quiz + Bug Hunt + `test_python_labs.py` | Basic Q71–80, Adv Q155–162 |
| Exceptions, Chaining, `except*` & `logging` | Lesson 8 | Quiz + Bug Hunt | Basic Q81–88, Adv Q163–168 |
| OOP, Data Model Dunders, MRO, Dataclasses, Slots, Descriptors | Lessons 9–10 | Quiz + Bug Hunt + `test_python_labs.py` | Basic Q89–100, Adv Q169–178 |
| Typing (PEP 695/649), `Protocol`, `uv`, `Ruff`, Stdlib | Lessons 11–13 | Quiz + Bug Hunt + `test_python_labs.py` | Adv Q179–186 |
| Concurrency (GIL, `asyncio`, Free-Threading, Subinterpreters) | Lesson 14 | Quiz + Bug Hunt + `test_python_labs.py` | Adv Q187–192 |
| `pytest`, Mocking, Security (`pickle`/`secrets`), Profiling & JIT | Lessons 15–16 | Quiz + Bug Hunt + `test_python_labs.py` | Adv Q193–200 |
