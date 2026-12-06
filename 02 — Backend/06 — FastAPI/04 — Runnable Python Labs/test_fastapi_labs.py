"""
04 — Runnable Python Labs for 06 — FastAPI
Zero-dependency unittest suite proving core FastAPI / ASGI 3.0 / Pydantic / DI / Concurrency /
Security / SSE mechanics directly on Python 3.11–3.15.

Run from workspace root:
    python -m unittest -v "02 — Backend/06 — FastAPI/04 — Runnable Python Labs/test_fastapi_labs.py"
"""

from __future__ import annotations

import asyncio
import base64
import hashlib
import hmac
import inspect
import json
import time
import unittest
from dataclasses import dataclass
from typing import Annotated, Any, Callable, get_args, get_origin, get_type_hints


# ---------------------------------------------------------------------------
# Minimal educational replicas of FastAPI internals so learners can see & run
# exact mechanics locally without installing third-party packages.
# ---------------------------------------------------------------------------

@dataclass(frozen=True)
class QueryMeta:
    gt: int | None = None
    le: int | None = None


@dataclass(frozen=True)
class DependsMeta:
    call: Callable[..., Any]
    use_cache: bool = True
    scope: str = "request"  # "request" (after response) | "function" (before response)


def b64url_encode(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")


def b64url_decode(data: str) -> bytes:
    pad = "=" * (-len(data) % 4)
    return base64.urlsafe_b64decode(data + pad)


def sign_jwt_hs256(payload: dict[str, Any], secret: str) -> str:
    header = {"alg": "HS256", "typ": "JWT"}
    h_b64 = b64url_encode(json.dumps(header, separators=(",", ":")).encode())
    p_b64 = b64url_encode(json.dumps(payload, separators=(",", ":")).encode())
    signing_input = f"{h_b64}.{p_b64}".encode()
    sig = hmac.new(secret.encode(), signing_input, hashlib.sha256).digest()
    return f"{h_b64}.{p_b64}.{b64url_encode(sig)}"


def verify_jwt_hs256(token: str, secret: str, now_ts: int) -> dict[str, Any]:
    parts = token.split(".")
    if len(parts) != 3:
        raise ValueError("Malformed JWT")
    h_b64, p_b64, s_b64 = parts
    header = json.loads(b64url_decode(h_b64))
    if header.get("alg") != "HS256":
        raise ValueError("Disallowed JWT algorithm (alg confusion blocked)")
    expected_sig = hmac.new(
        secret.encode(), f"{h_b64}.{p_b64}".encode(), hashlib.sha256
    ).digest()
    if not hmac.compare_digest(b64url_encode(expected_sig), s_b64):
        raise ValueError("Invalid JWT signature")
    payload = json.loads(b64url_decode(p_b64))
    if payload.get("exp", 0) <= now_ts:
        raise ValueError("JWT expired")
    return payload


def format_sse_frame(
    data: Any,
    *,
    event: str | None = None,
    event_id: str | None = None,
    retry: int | None = None,
    comment: str | None = None,
) -> str:
    lines: list[str] = []
    if comment is not None:
        lines.append(f": {comment}")
    if event_id is not None:
        lines.append(f"id: {event_id}")
    if event is not None:
        lines.append(f"event: {event}")
    if retry is not None:
        lines.append(f"retry: {retry}")
    encoded = data if isinstance(data, str) else json.dumps(data, separators=(",", ":"))
    for line in encoded.splitlines() or [""]:
        lines.append(f"data: {line}")
    return "\n".join(lines) + "\n\n"


class TestFastApiCoreLabs(unittest.TestCase):
    # Lab 1: ASGI 3.0 protocol contract (scope, receive, send)
    def test_01_asgi3_http_contract(self) -> None:
        async def mini_asgi_app(scope: dict, receive: Callable, send: Callable) -> None:
            assert scope["type"] == "http"
            body_chunks = []
            while True:
                event = await receive()
                body_chunks.append(event.get("body", b""))
                if not event.get("more_body", False):
                    break
            payload = json.loads(b"".join(body_chunks))
            out = json.dumps({"echo": payload["msg"], "path": scope["path"]}).encode()
            await send(
                {
                    "type": "http.response.start",
                    "status": 200,
                    "headers": [(b"content-type", b"application/json")],
                }
            )
            await send({"type": "http.response.body", "body": out, "more_body": False})

        sent: list[dict] = []
        incoming = iter([{"type": "http.request", "body": b'{"msg":"hi"}', "more_body": False}])

        async def receive() -> dict:
            return next(incoming)

        async def send(msg: dict) -> None:
            sent.append(msg)

        asyncio.run(mini_asgi_app({"type": "http", "path": "/ping"}, receive, send))
        self.assertEqual(sent[0]["status"], 200)
        self.assertEqual(json.loads(sent[1]["body"]), {"echo": "hi", "path": "/ping"})

    # Lab 2: Route precedence (/users/me before /users/{user_id})
    def test_02_route_precedence(self) -> None:
        routes = [
            ("/users/me", "static_me"),
            ("/users/{user_id}", "dynamic_user"),
        ]

        def resolve(path: str) -> tuple[str, dict[str, Any]]:
            for pattern, name in routes:
                if pattern == path:
                    return name, {}
                if pattern == "/users/{user_id}" and path.startswith("/users/"):
                    raw = path.removeprefix("/users/")
                    return name, {"user_id": int(raw)}
            raise KeyError("404")

        self.assertEqual(resolve("/users/me"), ("static_me", {}))
        self.assertEqual(resolve("/users/42"), ("dynamic_user", {"user_id": 42}))
        with self.assertRaises(ValueError):
            resolve("/users/not-an-int")

    # Lab 3: typing.Annotated metadata inspection & 422 validation
    # Note: FastAPI uses get_type_hints(..., include_extras=True) so `from __future__ import annotations` works!
    def test_03_annotated_query_validation(self) -> None:
        def list_items(limit: Annotated[int, QueryMeta(gt=0, le=100)] = 20) -> int:
            return limit

        hints = get_type_hints(list_items, localns=locals(), include_extras=True)
        ann = hints["limit"]
        self.assertIs(get_origin(ann), Annotated)
        base_type, meta = get_args(ann)
        self.assertIs(base_type, int)
        self.assertEqual((meta.gt, meta.le), (0, 100))

        def validate_limit(raw: str) -> int:
            val = base_type(raw)
            if meta.gt is not None and val <= meta.gt:
                raise ValueError("422: must be > 0")
            if meta.le is not None and val > meta.le:
                raise ValueError("422: must be <= 100")
            return val

        self.assertEqual(validate_limit("50"), 50)
        with self.assertRaises(ValueError):
            validate_limit("500")
        with self.assertRaises(ValueError):
            validate_limit("0")

    # Lab 4: Response model filtering prevents secret leaks
    def test_04_response_model_strips_secrets(self) -> None:
        db_user = {
            "id": 1,
            "email": "ada@example.com",
            "hashed_password": "$argon2id$SECRET_HASH",
            "internal_flags": ["vip"],
        }
        public_fields = ("id", "email")
        wire = {k: db_user[k] for k in public_fields}
        self.assertEqual(wire, {"id": 1, "email": "ada@example.com"})
        self.assertNotIn("hashed_password", wire)
        self.assertNotIn("internal_flags", wire)

    # Lab 5: Dependency Injection caching (use_cache=True vs False) & dependency_overrides
    def test_05_di_caching_and_overrides(self) -> None:
        calls = 0

        def get_db() -> str:
            nonlocal calls
            calls += 1
            return f"prod-session-{calls}"

        overrides: dict[Callable, Callable] = {}

        def resolve_dep(dep: DependsMeta, cache: dict[Callable, Any]) -> Any:
            target = overrides.get(dep.call, dep.call)
            if dep.use_cache and target in cache:
                return cache[target]
            val = target()
            if dep.use_cache:
                cache[target] = val
            return val

        # Cached within a single request
        req_cache: dict[Callable, Any] = {}
        s1 = resolve_dep(DependsMeta(get_db, use_cache=True), req_cache)
        s2 = resolve_dep(DependsMeta(get_db, use_cache=True), req_cache)
        self.assertEqual(s1, s2)
        self.assertEqual(calls, 1)

        # Uncached creates a second session
        s3 = resolve_dep(DependsMeta(get_db, use_cache=False), req_cache)
        self.assertNotEqual(s1, s3)
        self.assertEqual(calls, 2)

        # dependency_overrides swaps prod DB for test double cleanly
        overrides[get_db] = lambda: "sqlite-memory-test-session"
        try:
            self.assertEqual(resolve_dep(DependsMeta(get_db), {}), "sqlite-memory-test-session")
        finally:
            overrides.clear()

    # Lab 6: yield dependency teardown ordering (scope="function" vs scope="request")
    def test_06_yield_dependency_scopes(self) -> None:
        def run_request(scope: str) -> list[str]:
            events: list[str] = []

            def dep_gen():
                events.append("dep:enter")
                try:
                    yield "db"
                finally:
                    events.append(f"dep:exit({scope})")

            gen = dep_gen()
            next(gen)
            events.append("endpoint:run")
            if scope == "function":
                gen.close()  # Exit BEFORE response is sent
                events.append("http:send_response")
            else:
                events.append("http:send_response")
                gen.close()  # Exit AFTER response is sent
            return events

        self.assertEqual(
            run_request("function"),
            ["dep:enter", "endpoint:run", "dep:exit(function)", "http:send_response"],
        )
        self.assertEqual(
            run_request("request"),
            ["dep:enter", "endpoint:run", "http:send_response", "dep:exit(request)"],
        )

    # Lab 7: Blocking inside async def vs asyncio.to_thread offloading (deterministic + timing)
    def test_07_blocking_event_loop_vs_threadpool(self) -> None:
        def blocking_io() -> str:
            time.sleep(0.08)
            return "ok"

        async def measure() -> tuple[list[str], list[str], float, float]:
            # Warm up the default threadpool once (as AnyIO's pool is warm in a live server)
            await asyncio.to_thread(lambda: None)

            # 1) Bad: blocking inside async def prevents a concurrent health check from running until done
            bad_order: list[str] = []

            async def bad_route() -> str:
                res = blocking_io()
                bad_order.append("slow_done")
                return res

            async def health_ping(log: list[str]) -> None:
                await asyncio.sleep(0.01)
                log.append("health_ok")

            t0 = time.perf_counter()
            await asyncio.gather(bad_route(), bad_route(), health_ping(bad_order))
            bad_elapsed = time.perf_counter() - t0

            # 2) Good: asyncio.to_thread lets health_ok return immediately & runs slow calls concurrently
            good_order: list[str] = []

            async def good_route() -> str:
                res = await asyncio.to_thread(blocking_io)
                good_order.append("slow_done")
                return res

            t1 = time.perf_counter()
            await asyncio.gather(good_route(), good_route(), health_ping(good_order))
            good_elapsed = time.perf_counter() - t1

            return bad_order, good_order, bad_elapsed, good_elapsed

        bad_order, good_order, bad_s, good_s = asyncio.run(measure())
        # In bad_order, BOTH blocking routes starve the event loop before health_ok can finish!
        self.assertEqual(bad_order, ["slow_done", "slow_done", "health_ok"])
        # In good_order, health_ok completes FIRST while blocking I/O runs in worker threads!
        self.assertEqual(good_order[0], "health_ok")
        self.assertLess(good_s, bad_s * 0.85)

    # Lab 8: JWT HS256 signing, expiry enforcement, tampering & alg:none rejection
    def test_08_jwt_security_and_tamper_rejection(self) -> None:
        secret = "super-secret-signing-key-32-bytes"
        now = 1_750_000_000
        tok = sign_jwt_hs256({"sub": "user-42", "role": "admin", "exp": now + 900}, secret)

        decoded = verify_jwt_hs256(tok, secret, now_ts=now)
        self.assertEqual(decoded["sub"], "user-42")
        self.assertEqual(decoded["role"], "admin")

        # Expired token must fail
        with self.assertRaisesRegex(ValueError, "expired"):
            verify_jwt_hs256(tok, secret, now_ts=now + 1000)

        # Tampered payload must fail signature check
        h, p, s = tok.split(".")
        tampered_p = b64url_encode(b'{"sub":"user-1","role":"superadmin","exp":9999999999}')
        with self.assertRaisesRegex(ValueError, "signature"):
            verify_jwt_hs256(f"{h}.{tampered_p}.{s}", secret, now_ts=now)

        # alg:none forgery must fail
        none_h = b64url_encode(b'{"alg":"none","typ":"JWT"}')
        with self.assertRaisesRegex(ValueError, "algorithm"):
            verify_jwt_hs256(f"{none_h}.{p}.", secret, now_ts=now)

    # Lab 9: Native FastAPI SSE wire framing (ServerSentEvent)
    def test_09_sse_wire_framing(self) -> None:
        frame = format_sse_frame(
            {"text": "Hello"},
            event="token",
            event_id="7",
            retry=3000,
            comment="keep-alive",
        )
        expected = (
            ": keep-alive\n"
            "id: 7\n"
            "event: token\n"
            "retry: 3000\n"
            'data: {"text":"Hello"}\n\n'
        )
        self.assertEqual(frame, expected)

    # Lab 10: Request body size limit guard (HTTP 413 Content Too Large)
    def test_10_request_body_size_limit_413(self) -> None:
        max_bytes = 1024

        def enforce_body_limit(chunks: list[bytes]) -> int:
            total = 0
            for c in chunks:
                total += len(c)
                if total > max_bytes:
                    return 413
            return 200

        self.assertEqual(enforce_body_limit([b"a" * 512, b"b" * 512]), 200)
        self.assertEqual(enforce_body_limit([b"a" * 600, b"b" * 600]), 413)


if __name__ == "__main__":
    unittest.main()
