"""
05 — Python: Runnable Zero-Dependency Python 3.14 / 3.15 Terminal Labs
Run directly from terminal:
    python -m unittest -v "04 — Runnable Python Labs/test_python_labs.py"
"""

from __future__ import annotations

import asyncio
import contextlib
import copy
import hashlib
import hmac
import itertools
import secrets
import sqlite3
import tempfile
import unittest
from collections import Counter, defaultdict, deque
from collections.abc import Sequence
from dataclasses import dataclass, field
from datetime import datetime, timedelta, timezone
from decimal import Decimal
from enum import StrEnum
from functools import lru_cache, wraps
from pathlib import Path
from typing import Protocol
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError


class TestPythonCoreLabs(unittest.TestCase):
    def test_01_aliasing_vs_shallow_vs_deepcopy(self) -> None:
        original = [[1, 2], [3, 4]]
        alias = original
        shallow = original.copy()
        deep = copy.deepcopy(original)

        alias[0].append(99)
        self.assertEqual(original[0], [1, 2, 99])
        self.assertEqual(shallow[0], [1, 2, 99])  # Inner list was shared!
        self.assertEqual(deep[0], [1, 2])         # Deep copy completely isolated!

    def test_02_decimal_beats_float_for_money(self) -> None:
        self.assertNotEqual(0.1 + 0.2, 0.3)
        self.assertEqual(Decimal("0.10") + Decimal("0.20"), Decimal("0.30"))

    def test_03_pep750_tstring_safe_sql_parameterization(self) -> None:
        """Python 3.14+ PEP 750 Template Strings prevent SQL injection structurally!"""
        def render_safe_sql(template) -> tuple[str, tuple]:
            sql_parts: list[str] = []
            params: list[object] = []
            for idx, static_part in enumerate(template.strings):
                sql_parts.append(static_part)
                if idx < len(template.interpolations):
                    sql_parts.append("?")
                    params.append(template.interpolations[idx].value)
            return "".join(sql_parts), tuple(params)

        attacker_email = "' OR '1'='1"
        tmpl = t"SELECT id, email FROM users WHERE email = {attacker_email}"
        sql, params = render_safe_sql(tmpl)

        self.assertEqual(sql, "SELECT id, email FROM users WHERE email = ?")
        self.assertEqual(params, ("' OR '1'='1",))

    def test_04_collections_and_big_o_idioms(self) -> None:
        # O(1) FIFO deque with bounded maxlen
        window: deque[int] = deque(maxlen=3)
        for n in [10, 20, 30, 40]:
            window.append(n)
        self.assertEqual(list(window), [20, 30, 40])
        self.assertEqual(window.popleft(), 20)

        # Counter & defaultdict
        counts = Counter(["py", "go", "py", "ts", "py"])
        self.assertEqual(counts.most_common(1), [("py", 3)])

        grouped: defaultdict[str, list[str]] = defaultdict(list)
        for role, user in [("admin", "ada"), ("user", "bob"), ("admin", "grace")]:
            grouped[role].append(user)
        self.assertEqual(grouped["admin"], ["ada", "grace"])

    def test_05_match_case_structural_destructuring(self) -> None:
        def route_event(event: dict[str, object]) -> str:
            match event:
                case {"type": "payment", "amount": int(amt)} if amt > 0:
                    return f"charged:{amt}"
                case {"type": "click", "coords": [x, y]}:
                    return f"click:{x},{y}"
                case _:
                    return "ignored"

        self.assertEqual(route_event({"type": "payment", "amount": 500}), "charged:500")
        self.assertEqual(route_event({"type": "payment", "amount": -10}), "ignored")
        self.assertEqual(route_event({"type": "click", "coords": [12, 34]}), "click:12,34")

    def test_06_mutable_default_fix_and_late_binding_closure_fix(self) -> None:
        def append_clean(item: str, bucket: list[str] | None = None) -> list[str]:
            if bucket is None:
                bucket = []
            bucket.append(item)
            return bucket

        self.assertEqual(append_clean("a"), ["a"])
        self.assertEqual(append_clean("b"), ["b"])

        # Eagerly bound loop closures
        fns = [lambda i=i: i * 10 for i in range(4)]
        self.assertEqual([fn() for fn in fns], [0, 10, 20, 30])

    def test_07_generators_and_itertools_batched(self) -> None:
        def squares(limit: int):
            for i in range(limit):
                yield i * i

        gen = squares(5)
        self.assertEqual(list(gen), [0, 1, 4, 9, 16])
        self.assertEqual(list(gen), [])  # Exhausted single-pass iterator!

        batches = list(itertools.batched(range(7), 3))
        self.assertEqual(batches, [(0, 1, 2), (3, 4, 5), (6,)])

    def test_08_decorator_with_wraps_and_contextmanager(self) -> None:
        calls: list[str] = []

        def trace(fn):
            @wraps(fn)
            def wrapper(*args, **kwargs):
                calls.append(f"before:{fn.__name__}")
                res = fn(*args, **kwargs)
                calls.append(f"after:{fn.__name__}")
                return res
            return wrapper

        @trace
        def double(x: int) -> int:
            """Doubles x."""
            return x * 2

        self.assertEqual(double.__name__, "double")
        self.assertEqual(double.__doc__, "Doubles x.")
        self.assertEqual(double(21), 42)
        self.assertEqual(calls, ["before:double", "after:double"])

        state: list[str] = []

        @contextlib.contextmanager
        def managed_tx():
            state.append("enter")
            try:
                yield
                state.append("commit")
            except Exception:
                state.append("rollback")
                raise

        with self.assertRaises(RuntimeError):
            with managed_tx():
                raise RuntimeError("boom")
        self.assertEqual(state, ["enter", "rollback"])

    def test_09_dataclass_frozen_slots_strenum_and_descriptor(self) -> None:
        class Status(StrEnum):
            OPEN = "open"
            PAID = "paid"

        @dataclass(frozen=True, slots=True, kw_only=True)
        class Invoice:
            id: str
            cents: int
            status: Status = Status.OPEN
            tags: tuple[str, ...] = ()

        inv = Invoice(id="inv_1", cents=2500)
        self.assertEqual(inv.status, "open")
        self.assertIn(inv, {inv})  # Frozen dataclass is hashable!
        with self.assertRaises(AttributeError):
            inv.cents = 999  # type: ignore[misc]

        class PositiveInt:
            def __set_name__(self, owner, name: str) -> None:
                self._attr = f"_{name}"

            def __get__(self, obj, objtype=None):
                return self if obj is None else getattr(obj, self._attr)

            def __set__(self, obj, value: int) -> None:
                if not isinstance(value, int) or value <= 0:
                    raise ValueError("must be positive int")
                setattr(obj, self._attr, value)

        class StockItem:
            qty = PositiveInt()

            def __init__(self, qty: int) -> None:
                self.qty = qty

        item = StockItem(5)
        self.assertEqual(item.qty, 5)
        with self.assertRaises(ValueError):
            StockItem(-2)

    def test_10_pep695_generics_and_protocol_duck_typing(self) -> None:
        def first[T](items: Sequence[T]) -> T | None:
            return items[0] if items else None

        self.assertEqual(first([10, 20, 30]), 10)
        self.assertIsNone(first([]))

        class Charger(Protocol):
            def charge(self, cents: int) -> str: ...

        class FakeStripe:
            def charge(self, cents: int) -> str:
                return f"ch_{cents}"

        def checkout(charger: Charger, cents: int) -> str:
            return charger.charge(cents)

        self.assertEqual(checkout(FakeStripe(), 1999), "ch_1999")

    def test_11_pathlib_traversal_defense_and_utc_datetime(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp).resolve()
            safe = (root / "reports" / "q1.txt").resolve()
            self.assertTrue(safe.is_relative_to(root))

            evil = (root / ".." / ".." / ".env").resolve()
            self.assertFalse(evil.is_relative_to(root))

        now_utc = datetime.now(timezone.utc)
        self.assertIsNotNone(now_utc.tzinfo)
        utc_fixed = datetime(2026, 7, 1, 12, 0, tzinfo=timezone.utc)
        # Fixed-offset timezone works with zero external packages on every OS
        edt_fixed = utc_fixed.astimezone(timezone(timedelta(hours=-4)))
        self.assertEqual(edt_fixed.hour, 8)
        # On Linux/macOS (or Windows with `tzdata` installed), IANA ZoneInfo works natively too
        try:
            ny = utc_fixed.astimezone(ZoneInfo("America/New_York"))
            self.assertEqual(ny.hour, 8)
        except ZoneInfoNotFoundError:
            pass  # Expected on Windows when optional `tzdata` package is not installed

    def test_12_sqlite3_constraints_and_sqli_defense(self) -> None:
        with contextlib.closing(sqlite3.connect(":memory:")) as conn:
            with conn:
                conn.execute(
                    """
                    CREATE TABLE accounts (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        email TEXT UNIQUE NOT NULL,
                        cents INTEGER NOT NULL CHECK (cents >= 0)
                    )
                    """
                )
                conn.execute("INSERT INTO accounts (email, cents) VALUES (?, ?)", ("ada@example.com", 5000))

            with self.assertRaises(sqlite3.IntegrityError):
                with conn:
                    conn.execute("INSERT INTO accounts (email, cents) VALUES (?, ?)", ("ada@example.com", 100))

            with self.assertRaises(sqlite3.IntegrityError):
                with conn:
                    conn.execute("INSERT INTO accounts (email, cents) VALUES (?, ?)", ("bob@example.com", -5))

            injected = conn.execute(
                "SELECT id, email FROM accounts WHERE email = ?", ("' OR '1'='1",)
            ).fetchone()
            self.assertIsNone(injected)

    def test_13_crypto_secrets_scrypt_and_constant_time_hmac(self) -> None:
        token = secrets.token_urlsafe(32)
        self.assertGreaterEqual(len(token), 40)

        salt = secrets.token_bytes(16)
        derived = hashlib.scrypt(b"super-secret-pass", salt=salt, n=2**14, r=8, p=1, dklen=32)
        check_ok = hashlib.scrypt(b"super-secret-pass", salt=salt, n=2**14, r=8, p=1, dklen=32)
        check_bad = hashlib.scrypt(b"wrong-pass", salt=salt, n=2**14, r=8, p=1, dklen=32)
        self.assertTrue(hmac.compare_digest(derived, check_ok))
        self.assertFalse(hmac.compare_digest(derived, check_bad))

        # Bounded lru_cache verification
        @lru_cache(maxsize=16)
        def fib(n: int) -> int:
            return n if n < 2 else fib(n - 1) + fib(n - 2)

        self.assertEqual(fib(30), 832040)

    def test_14_asyncio_taskgroup_and_timeout(self) -> None:
        async def fetch_val(label: str, delay: float) -> str:
            await asyncio.sleep(delay)
            return f"ok:{label}"

        async def run_all() -> list[str]:
            async with asyncio.timeout(2.0):
                async with asyncio.TaskGroup() as tg:
                    t1 = tg.create_task(fetch_val("profile", 0.01))
                    t2 = tg.create_task(fetch_val("orders", 0.01))
            return [t1.result(), t2.result()]

        result = asyncio.run(run_all())
        self.assertEqual(result, ["ok:profile", "ok:orders"])


if __name__ == "__main__":
    unittest.main()
