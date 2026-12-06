import hashlib
import hmac
import json
import os
import re
import secrets
import signal
import sys
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

PORT = int(os.environ.get("PORT", "0"))
WEBHOOK_SECRET = os.environ.get("WEBHOOK_SECRET", "polyglot-capstone-webhook-secret").encode("utf-8")
RATE_LIMIT_MAX = int(os.environ.get("RATE_LIMIT_MAX", "25"))
MAX_BODY_BYTES = 64 * 1024

TOKENS = {
    "tok-tenant-alpha": {"tenantId": "tenant_alpha", "actor": "alice"},
    "tok-tenant-beta": {"tenantId": "tenant_beta", "actor": "bob"},
}

TRACEPARENT_RE = re.compile(r"^00-([0-9a-f]{32})-([0-9a-f]{16})-([0-9a-f]{2})$")
ACCOUNT_PATH_RE = re.compile(r"^/v1/accounts/([a-zA-Z0-9_-]+)$")

state_lock = threading.Lock()
accounts = {}
idempotency_store = {}
processed_webhooks = set()
rate_buckets = {}
acc_seq = 0
tx_seq = 0


def parse_traceparent(header_val):
    if isinstance(header_val, str):
        m = TRACEPARENT_RE.match(header_val.strip())
        if m and set(m.group(1)) != {"0"} and set(m.group(2)) != {"0"}:
            trace_id = m.group(1)
            span_id = secrets.token_hex(8)
            return trace_id, f"00-{trace_id}-{span_id}-01"
    trace_id = secrets.token_hex(16)
    span_id = secrets.token_hex(8)
    return trace_id, f"00-{trace_id}-{span_id}-01"


def canonical_hash(obj):
    encoded = json.dumps(obj, sort_keys=True, separators=(",", ":")).encode("utf-8")
    return hashlib.sha256(encoded).hexdigest()


def verify_webhook_signature(raw_bytes, sig_header):
    if not isinstance(sig_header, str) or not sig_header.startswith("sha256="):
        return False
    provided_hex = sig_header[7:].strip().lower()
    if len(provided_hex) != 64 or not all(c in "0123456789abcdef" for c in provided_hex):
        return False
    expected_hex = hmac.new(WEBHOOK_SECRET, raw_bytes, hashlib.sha256).hexdigest()
    return hmac.compare_digest(provided_hex, expected_hex)


def check_rate_limit(tenant_id):
    now = time.monotonic()
    bucket = rate_buckets.get(tenant_id)
    if not bucket or now - bucket["start"] >= 60.0:
        bucket = {"start": now, "count": 0}
        rate_buckets[tenant_id] = bucket
    bucket["count"] += 1
    return bucket["count"] <= RATE_LIMIT_MAX


def is_exact_int(val):
    return isinstance(val, int) and not isinstance(val, bool)


class CapstoneHandler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, format, *args):
        return

    def _send_bytes(self, status, content_type, data_bytes, traceparent, extra_headers=None):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data_bytes)))
        self.send_header("traceparent", traceparent)
        self.send_header("Cache-Control", "no-store")
        if extra_headers:
            for k, v in extra_headers.items():
                self.send_header(k, v)
        self.end_headers()
        self.wfile.write(data_bytes)

    def _send_json(self, status, payload, traceparent, extra_headers=None):
        raw = json.dumps(payload).encode("utf-8")
        self._send_bytes(status, "application/json; charset=utf-8", raw, traceparent, extra_headers)

    def _send_problem(self, status, slug, title, detail, instance, trace_id, traceparent, errors=None, extra_headers=None):
        payload = {
            "type": f"https://api.example.com/problems/{slug}",
            "title": title,
            "status": status,
            "detail": detail,
            "instance": instance,
            "traceId": trace_id,
        }
        if errors is not None:
            payload["errors"] = errors
        raw = json.dumps(payload).encode("utf-8")
        self._send_bytes(status, "application/problem+json; charset=utf-8", raw, traceparent, extra_headers)

    def _read_raw_body(self):
        length = int(self.headers.get("Content-Length", "0"))
        if length > MAX_BODY_BYTES:
            return None
        return self.rfile.read(length) if length > 0 else b""

    def _authenticate(self):
        auth = self.headers.get("Authorization", "")
        if not auth.startswith("Bearer "):
            return None
        return TOKENS.get(auth[7:].strip())

    def do_GET(self):
        self._dispatch("GET")

    def do_POST(self):
        self._dispatch("POST")

    def _dispatch(self, method):
        global acc_seq, tx_seq
        trace_id, traceparent = parse_traceparent(self.headers.get("traceparent"))
        path = urlparse(self.path).path

        # 1. Public Health Check
        if method == "GET" and path == "/health":
            return self._send_json(200, {"status": "ok", "runtime": "python", "traceId": trace_id}, traceparent)

        # 2. Signed HMAC-SHA256 Webhook Endpoint
        if method == "POST" and path == "/v1/webhooks/settlement":
            raw = self._read_raw_body()
            if raw is None:
                return self._send_problem(413, "payload-too-large", "Payload Too Large",
                                          "Request body exceeds 64 KB limit.", path, trace_id, traceparent)
            if not verify_webhook_signature(raw, self.headers.get("X-Webhook-Signature")):
                return self._send_problem(401, "invalid-webhook-signature", "Invalid Webhook Signature",
                                          "HMAC-SHA256 signature verification failed.", path, trace_id, traceparent)
            try:
                payload = json.loads(raw.decode("utf-8"))
            except Exception:
                return self._send_problem(400, "invalid-json", "Invalid JSON", "Malformed JSON body.", path, trace_id, traceparent)
            if not isinstance(payload, dict) or not isinstance(payload.get("eventId"), str) or not payload["eventId"].strip():
                return self._send_problem(422, "validation-error", "Validation Failed",
                                          "Webhook payload requires a non-empty eventId.", path, trace_id, traceparent,
                                          errors=[{"field": "eventId", "message": "is required"}])
            event_id = payload["eventId"]
            with state_lock:
                duplicate = event_id in processed_webhooks
                processed_webhooks.add(event_id)
            return self._send_json(200, {"accepted": True, "eventId": event_id, "duplicate": duplicate, "traceId": trace_id}, traceparent)

        # Authenticated /v1/* routes
        principal = self._authenticate()
        if not principal:
            return self._send_problem(401, "unauthorized", "Unauthorized",
                                      "Missing or invalid Bearer authentication token.", path, trace_id, traceparent)

        with state_lock:
            allowed = check_rate_limit(principal["tenantId"])
        if not allowed:
            return self._send_problem(429, "rate-limit-exceeded", "Too Many Requests",
                                      "Tenant rate limit exceeded.", path, trace_id, traceparent,
                                      extra_headers={"Retry-After": "60"})

        # 3. Create Account
        if method == "POST" and path == "/v1/accounts":
            raw = self._read_raw_body()
            if raw is None:
                return self._send_problem(413, "payload-too-large", "Payload Too Large",
                                          "Request body exceeds 64 KB limit.", path, trace_id, traceparent)
            try:
                body = json.loads(raw.decode("utf-8"))
            except Exception:
                return self._send_problem(400, "invalid-json", "Invalid JSON", "Malformed JSON body.", path, trace_id, traceparent)

            errs = []
            if not isinstance(body, dict) or not isinstance(body.get("ownerName"), str) or len(body["ownerName"].strip()) < 2:
                errs.append({"field": "ownerName", "message": "must be at least 2 characters"})
            if not isinstance(body, dict) or body.get("currency") not in ("USD", "EUR"):
                errs.append({"field": "currency", "message": "must be USD or EUR"})
            if not isinstance(body, dict) or not is_exact_int(body.get("initialBalanceCents")) or body["initialBalanceCents"] < 0:
                errs.append({"field": "initialBalanceCents", "message": "must be a non-negative integer"})
            if errs:
                return self._send_problem(422, "validation-error", "Validation Failed",
                                          "One or more fields failed validation.", path, trace_id, traceparent, errors=errs)

            with state_lock:
                acc_seq += 1
                account = {
                    "id": f"acc_{acc_seq}",
                    "tenantId": principal["tenantId"],
                    "ownerName": body["ownerName"].strip(),
                    "currency": body["currency"],
                    "balanceCents": body["initialBalanceCents"],
                }
                accounts[account["id"]] = account
            return self._send_json(201, account, traceparent)

        # 4. Get Account (Tenant-Scoped BOLA Defense)
        m = ACCOUNT_PATH_RE.match(path) if method == "GET" else None
        if m:
            acc_id = m.group(1)
            with state_lock:
                account = accounts.get(acc_id)
                result = dict(account) if (account and account["tenantId"] == principal["tenantId"]) else None
            if not result:
                return self._send_problem(404, "not-found", "Resource Not Found",
                                          "Account not found within your tenant scope.", path, trace_id, traceparent)
            return self._send_json(200, result, traceparent)

        # 5. Atomic Idempotent Transfer
        if method == "POST" and path == "/v1/transfers":
            idem_key = (self.headers.get("Idempotency-Key") or "").strip()
            if not idem_key:
                return self._send_problem(400, "missing-idempotency-key", "Missing Idempotency-Key",
                                          "Header Idempotency-Key is required for transfers.", path, trace_id, traceparent)
            raw = self._read_raw_body()
            if raw is None:
                return self._send_problem(413, "payload-too-large", "Payload Too Large",
                                          "Request body exceeds 64 KB limit.", path, trace_id, traceparent)
            try:
                body = json.loads(raw.decode("utf-8"))
            except Exception:
                return self._send_problem(400, "invalid-json", "Invalid JSON", "Malformed JSON body.", path, trace_id, traceparent)

            normalized = {
                "fromAccountId": body.get("fromAccountId") if isinstance(body, dict) else None,
                "toAccountId": body.get("toAccountId") if isinstance(body, dict) else None,
                "amountCents": body.get("amountCents") if isinstance(body, dict) else None,
            }
            errs = []
            if not isinstance(normalized["fromAccountId"], str) or not normalized["fromAccountId"]:
                errs.append({"field": "fromAccountId", "message": "is required"})
            if not isinstance(normalized["toAccountId"], str) or not normalized["toAccountId"]:
                errs.append({"field": "toAccountId", "message": "is required"})
            if normalized["fromAccountId"] and normalized["fromAccountId"] == normalized["toAccountId"]:
                errs.append({"field": "toAccountId", "message": "must differ from fromAccountId"})
            if not is_exact_int(normalized["amountCents"]) or normalized["amountCents"] <= 0:
                errs.append({"field": "amountCents", "message": "must be a positive integer"})
            if errs:
                return self._send_problem(422, "validation-error", "Validation Failed",
                                          "Transfer validation failed.", path, trace_id, traceparent, errors=errs)

            store_key = f"{principal['tenantId']}:{idem_key}"
            body_hash = canonical_hash(normalized)

            with state_lock:
                existing = idempotency_store.get(store_key)
                if existing:
                    if existing["bodyHash"] != body_hash:
                        return self._send_problem(409, "idempotency-conflict", "Idempotency Conflict",
                                                  "This Idempotency-Key was already used with a different transfer payload.",
                                                  path, trace_id, traceparent)
                    return self._send_json(existing["status"], existing["payload"], traceparent,
                                           extra_headers={"Idempotency-Replayed": "true"})

                sender = accounts.get(normalized["fromAccountId"])
                receiver = accounts.get(normalized["toAccountId"])
                if (not sender or sender["tenantId"] != principal["tenantId"] or
                        not receiver or receiver["tenantId"] != principal["tenantId"]):
                    return self._send_problem(404, "not-found", "Resource Not Found",
                                              "One or both accounts were not found within your tenant scope.",
                                              path, trace_id, traceparent)
                if sender["currency"] != receiver["currency"]:
                    return self._send_problem(422, "currency-mismatch", "Currency Mismatch",
                                              "Transfers require matching account currencies.", path, trace_id, traceparent)
                if sender["balanceCents"] < normalized["amountCents"]:
                    return self._send_problem(409, "insufficient-funds", "Insufficient Funds",
                                              "Sender account has insufficient balance for this transfer.", path, trace_id, traceparent)

                sender["balanceCents"] -= normalized["amountCents"]
                receiver["balanceCents"] += normalized["amountCents"]
                tx_seq += 1
                transfer = {
                    "id": f"tx_{tx_seq}",
                    "tenantId": principal["tenantId"],
                    "fromAccountId": sender["id"],
                    "toAccountId": receiver["id"],
                    "amountCents": normalized["amountCents"],
                    "currency": sender["currency"],
                    "fromBalanceCents": sender["balanceCents"],
                    "toBalanceCents": receiver["balanceCents"],
                }
                idempotency_store[store_key] = {"bodyHash": body_hash, "status": 201, "payload": transfer}
            return self._send_json(201, transfer, traceparent)

        return self._send_problem(404, "route-not-found", "Not Found", "Endpoint does not exist.", path, trace_id, traceparent)


class FastThreadingHTTPServer(ThreadingHTTPServer):
    def server_bind(self):
        # Skip socket.getfqdn() reverse-DNS lookup which stalls on Windows localhost
        self.socket.setsockopt(1, 2, 1) if hasattr(self.socket, "setsockopt") and os.name != "nt" else None
        self.socket.bind(self.server_address)
        self.server_address = self.socket.getsockname()
        self.server_name = "127.0.0.1"
        self.server_port = self.server_address[1]


def main():
    httpd = FastThreadingHTTPServer(("127.0.0.1", PORT), CapstoneHandler)
    actual_port = httpd.server_address[1]
    sys.stdout.write(json.dumps({"ready": True, "port": actual_port, "runtime": "python"}) + "\n")
    sys.stdout.flush()

    def handle_sig(signum, frame):
        threading.Thread(target=httpd.shutdown, daemon=True).start()

    signal.signal(signal.SIGTERM, handle_sig)
    signal.signal(signal.SIGINT, handle_sig)
    try:
        httpd.serve_forever()
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
