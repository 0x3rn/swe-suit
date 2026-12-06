"""
04 — Runnable Python Labs for 07 — Django (Django 5.1 / 5.2 LTS / 6.0 / 6.1)
Zero-dependency unittest suite proving core Django MVT, ORM, Security, Tasks,
Partials, CSP, CSRF, and Production Check mechanics directly on Python 3.12–3.15.

Run from workspace root:
    python -m unittest -v "02 — Backend/07 — Django/04 — Runnable Python Labs/test_django_labs.py"
"""

from __future__ import annotations

import hmac
import html
import re
import secrets
import unittest
from dataclasses import dataclass, field
from typing import Any, Callable


class FieldFetchBlocked(RuntimeError):
    """Mirrors Django 6.1's exception when QuerySet.fetch_mode(FETCH_RAISE) blocks N+1."""


class ImproperlyConfigured(Exception):
    """Mirrors django.core.exceptions.ImproperlyConfigured."""


class TestDjangoCoreLabs(unittest.TestCase):
    # Lab 1: Declarative URL converters (<int:pk>, <slug:code>) & reverse() lookup
    def test_01_url_dispatcher_and_reverse(self) -> None:
        patterns = [
            ("orders:detail", r"^/orders/(?P<pk>\d+)/$", "/orders/{pk}/", {"pk": int}),
            ("orders:by-code", r"^/orders/code/(?P<code>[-a-zA-Z0-9_]+)/$", "/orders/code/{code}/", {"code": str}),
        ]

        def resolve(path: str) -> tuple[str, dict[str, Any]]:
            for name, regex, _tpl, casters in patterns:
                m = re.match(regex, path)
                if m:
                    return name, {k: casters[k](v) for k, v in m.groupdict().items()}
            raise LookupError("404 Not Found")

        def reverse(name: str, **kwargs: Any) -> str:
            for pname, _regex, tpl, _casters in patterns:
                if pname == name:
                    return tpl.format(**kwargs)
            raise LookupError(f"NoReverseMatch: {name}")

        self.assertEqual(resolve("/orders/42/"), ("orders:detail", {"pk": 42}))
        self.assertEqual(resolve("/orders/code/INV-2026/"), ("orders:by-code", {"code": "INV-2026"}))
        self.assertEqual(reverse("orders:detail", pk=42), "/orders/42/")
        with self.assertRaises(LookupError):
            resolve("/orders/not-an-int/")

    # Lab 2: Middleware onion order + Django 5.1 LoginRequiredMiddleware & @login_not_required
    def test_02_login_required_middleware_and_opt_out(self) -> None:
        def login_not_required(fn: Callable) -> Callable:
            fn.login_required = False
            return fn

        @login_not_required
        def public_health(request: dict) -> tuple[int, str]:
            return 200, "ok"

        def private_dashboard(request: dict) -> tuple[int, str]:
            return 200, f"welcome {request['user']}"

        def login_required_middleware(view_fn: Callable, request: dict) -> tuple[int, str]:
            requires_login = getattr(view_fn, "login_required", True)
            if requires_login and not request.get("is_authenticated", False):
                return 302, f"/accounts/login/?next={request['path']}"
            return view_fn(request)

        anon = {"is_authenticated": False, "user": None, "path": "/dashboard/"}
        authed = {"is_authenticated": True, "user": "ada", "path": "/dashboard/"}

        self.assertEqual(login_required_middleware(public_health, anon), (200, "ok"))
        self.assertEqual(
            login_required_middleware(private_dashboard, anon),
            (302, "/accounts/login/?next=/dashboard/"),
        )
        self.assertEqual(login_required_middleware(private_dashboard, authed), (200, "welcome ada"))

    # Lab 3: Django 6.1 Model Field Fetch Modes (FETCH_ONE vs FETCH_PEERS vs FETCH_RAISE)
    def test_03_django_61_fetch_modes_vs_n_plus_1(self) -> None:
        customers_table = {1: "ada@ex.com", 2: "bob@ex.com", 3: "cy@ex.com"}
        orders_rows = [{"id": 10, "cid": 1}, {"id": 11, "cid": 2}, {"id": 12, "cid": 3}]

        def simulate(mode: str) -> tuple[list[str], int]:
            sql_count = 1  # Initial SELECT * FROM orders
            cache: dict[int, str] = {}
            emails: list[str] = []

            for row in orders_rows:
                cid = row["cid"]
                if cid not in cache:
                    if mode == "FETCH_RAISE":
                        raise FieldFetchBlocked("Implicit N+1 fetch blocked! Use select_related('customer').")
                    elif mode == "FETCH_PEERS":
                        sql_count += 1  # Single batched WHERE id IN (1, 2, 3)
                        for peer in orders_rows:
                            cache[peer["cid"]] = customers_table[peer["cid"]]
                    else:  # FETCH_ONE (classic N+1)
                        sql_count += 1
                        cache[cid] = customers_table[cid]
                emails.append(cache[cid])
            return emails, sql_count

        emails_one, q_one = simulate("FETCH_ONE")
        emails_peers, q_peers = simulate("FETCH_PEERS")
        self.assertEqual(emails_one, emails_peers)
        self.assertEqual(q_one, 4)     # 1 + 3 N+1 queries!
        self.assertEqual(q_peers, 2)   # 1 + 1 batched peer query!
        with self.assertRaises(FieldFetchBlocked):
            simulate("FETCH_RAISE")

    # Lab 4: Atomic F() SQL update vs read-modify-write lost update bug
    def test_04_atomic_f_expression_prevents_oversell(self) -> None:
        db = {"stock": 1}

        def atomic_decrement(qty: int) -> bool:
            # Mirrors: Product.objects.filter(pk=1, stock__gte=qty).update(stock=F("stock") - qty)
            if db["stock"] >= qty:
                db["stock"] -= qty
                return True
            return False

        self.assertTrue(atomic_decrement(1))
        self.assertFalse(atomic_decrement(1))  # Second concurrent buyer cleanly rejected!
        self.assertEqual(db["stock"], 0)

    # Lab 5: transaction.atomic() rollback + transaction.on_commit() deferred task enqueuing
    def test_05_atomic_and_on_commit_safety(self) -> None:
        committed_rows: list[str] = []
        sent_emails: list[str] = []

        class MiniAtomic:
            def __init__(self) -> None:
                self.pending_rows: list[str] = []
                self.on_commit_hooks: list[Callable[[], None]] = []

            def __enter__(self) -> MiniAtomic:
                return self

            def __exit__(self, exc_type, exc, tb) -> bool:
                if exc_type is None:
                    committed_rows.extend(self.pending_rows)
                    for hook in self.on_commit_hooks:
                        hook()
                # On exception: discard pending_rows AND never run on_commit_hooks!
                return False

        # Rollback scenario: payment fails -> NO row committed, NO email sent!
        with self.assertRaises(RuntimeError):
            with MiniAtomic() as tx:
                tx.pending_rows.append("order-1")
                tx.on_commit_hooks.append(lambda: sent_emails.append("receipt-order-1"))
                raise RuntimeError("CardDeclined")
        self.assertEqual(committed_rows, [])
        self.assertEqual(sent_emails, [])

        # Success scenario: commit succeeds -> row committed AND email enqueued!
        with MiniAtomic() as tx:
            tx.pending_rows.append("order-2")
            tx.on_commit_hooks.append(lambda: sent_emails.append("receipt-order-2"))
        self.assertEqual(committed_rows, ["order-2"])
        self.assertEqual(sent_emails, ["receipt-order-2"])

    # Lab 6: Django 6.0 Template Partial extraction (template.html#name) + XSS auto-escaping
    def test_06_django_60_template_partials_and_autoescape(self) -> None:
        template_src = (
            "<table>"
            "{% partialdef user_row inline %}"
            "<tr><td>{{ name }}</td></tr>"
            "{% endpartialdef %}"
            "</table>"
        )

        def render_template(target: str, context: dict[str, str]) -> str:
            if "#" in target:
                _, partial_name = target.split("#", 1)
                m = re.search(
                    rf"\{{% partialdef {re.escape(partial_name)}(?: inline)? %\}}(.*?)\{{% endpartialdef %\}}",
                    template_src,
                    flags=re.S,
                )
                if not m:
                    raise LookupError(f"Partial {partial_name} not found")
                tpl = m.group(1)
            else:
                tpl = re.sub(r"\{% (?:partialdef [^%]+|endpartialdef) %\}", "", template_src)
            for k, v in context.items():
                tpl = tpl.replace("{{ " + k + " }}", html.escape(v, quote=True))
            return tpl

        xss_payload = '<script>alert("pwn")</script>'
        partial_html = render_template("users/list.html#user_row", {"name": xss_payload})
        self.assertEqual(partial_html, "<tr><td>&lt;script&gt;alert(&quot;pwn&quot;)&lt;/script&gt;</td></tr>")
        self.assertNotIn("<script>", partial_html)
        self.assertNotIn("<table>", partial_html)

    # Lab 7: Django 6.0 Native CSP header serialization (SECURE_CSP + CSP.NONCE)
    def test_07_django_60_native_csp_header_builder(self) -> None:
        CSP_SELF = "'self'"
        CSP_NONE = "'none'"
        CSP_NONCE = "<NONCE>"

        def build_csp_header(policy: dict[str, list[str]], nonce: str) -> str:
            parts = []
            for directive, sources in policy.items():
                resolved = [f"'nonce-{nonce}'" if s == CSP_NONCE else s for s in sources]
                parts.append(f"{directive} {' '.join(resolved)}")
            return "; ".join(parts)

        header = build_csp_header(
            {
                "default-src": [CSP_SELF],
                "script-src": [CSP_SELF, CSP_NONCE],
                "object-src": [CSP_NONE],
            },
            nonce="abc123xyz",
        )
        self.assertEqual(header, "default-src 'self'; script-src 'self' 'nonce-abc123xyz'; object-src 'none'")

    # Lab 8: CSRF constant-time verification
    def test_08_csrf_constant_time_verification(self) -> None:
        cookie_token = secrets.token_urlsafe(32)
        self.assertTrue(hmac.compare_digest(cookie_token, cookie_token))
        self.assertFalse(hmac.compare_digest(cookie_token, "forged-token"))

    # Lab 9: Django 6.0 django.tasks (@task + .enqueue() with Immediate vs Dummy backend)
    def test_09_django_60_tasks_immediate_and_dummy_backends(self) -> None:
        @dataclass
        class TaskResult:
            status: str
            return_value: Any = None

        @dataclass
        class TaskWrapper:
            fn: Callable[..., Any]
            backend: str = "immediate"
            enqueued: list[tuple[tuple, dict]] = field(default_factory=list)

            def enqueue(self, *args: Any, **kwargs: Any) -> TaskResult:
                if self.backend == "dummy":
                    self.enqueued.append((args, kwargs))
                    return TaskResult(status="READY")
                val = self.fn(*args, **kwargs)
                return TaskResult(status="SUCCESSFUL", return_value=val)

        def double_value(x: int) -> int:
            return x * 2

        imm = TaskWrapper(double_value, backend="immediate")
        res_imm = imm.enqueue(21)
        self.assertEqual((res_imm.status, res_imm.return_value), ("SUCCESSFUL", 42))

        dummy = TaskWrapper(double_value, backend="dummy")
        res_dum = dummy.enqueue(21)
        self.assertEqual(res_dum.status, "READY")
        self.assertEqual(dummy.enqueued, [((21,), {})])

    # Lab 10: manage.py check --deploy & psycopg pool conflict audit
    def test_10_check_deploy_and_psycopg_pool_audit(self) -> None:
        def audit_settings(cfg: dict[str, Any]) -> list[str]:
            warnings: list[str] = []
            if cfg.get("DB_POOL") and cfg.get("CONN_MAX_AGE", 0) > 0:
                raise ImproperlyConfigured("CONN_MAX_AGE must be 0 when psycopg pool is enabled")
            if cfg.get("DEBUG"):
                warnings.append("security.W018: DEBUG=True in production")
            if "*" in cfg.get("ALLOWED_HOSTS", []):
                warnings.append("security.W020: wildcard ALLOWED_HOSTS")
            if not cfg.get("SESSION_COOKIE_SECURE"):
                warnings.append("security.W012: SESSION_COOKIE_SECURE is False")
            if not cfg.get("CSRF_COOKIE_SECURE"):
                warnings.append("security.W016: CSRF_COOKIE_SECURE is False")
            return warnings

        # Invalid pool + CONN_MAX_AGE combination raises immediately
        with self.assertRaises(ImproperlyConfigured):
            audit_settings({"DB_POOL": True, "CONN_MAX_AGE": 60})

        # Insecure settings produce warnings
        bad = audit_settings({"DEBUG": True, "ALLOWED_HOSTS": ["*"], "SESSION_COOKIE_SECURE": False, "CSRF_COOKIE_SECURE": False})
        self.assertEqual(len(bad), 4)

        # Hardened production settings pass with 0 warnings
        good = audit_settings({
            "DEBUG": False,
            "ALLOWED_HOSTS": ["app.example.com"],
            "SESSION_COOKIE_SECURE": True,
            "CSRF_COOKIE_SECURE": True,
            "DB_POOL": True,
            "CONN_MAX_AGE": 0,
        })
        self.assertEqual(good, [])


if __name__ == "__main__":
    unittest.main()
