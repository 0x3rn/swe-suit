import assert from "node:assert/strict";
import crypto from "node:crypto";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEBHOOK_SECRET = "polyglot-capstone-webhook-secret";
const RATE_LIMIT_MAX = 14;

function signWebhook(rawBody) {
  return "sha256=" + crypto.createHmac("sha256", WEBHOOK_SECRET).update(rawBody).digest("hex");
}

function startServer(cmd, args, env) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { env: { ...process.env, ...env }, stdio: ["ignore", "pipe", "pipe"] });
    let stdoutBuf = "";
    let stderrBuf = "";
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`Timeout waiting for ${cmd} ${args.join(" ")} to become ready. stderr: ${stderrBuf}`));
    }, 8000);

    child.stdout.on("data", (chunk) => {
      stdoutBuf += chunk.toString("utf8");
      const nl = stdoutBuf.indexOf("\n");
      if (nl !== -1) {
        const line = stdoutBuf.slice(0, nl).trim();
        try {
          const info = JSON.parse(line);
          if (info.ready && info.port) {
            clearTimeout(timer);
            resolve({ child, port: info.port, runtime: info.runtime });
          }
        } catch {
          // wait for JSON ready line
        }
      }
    });

    child.stderr.on("data", (chunk) => {
      stderrBuf += chunk.toString("utf8");
    });

    child.on("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`Process exited early (${code}). stderr: ${stderrBuf}`));
    });
  });
}

async function stopServer(child) {
  if (!child || child.killed) return;
  await new Promise((resolve) => {
    child.once("exit", () => resolve());
    child.kill();
    setTimeout(() => {
      try { child.kill("SIGKILL"); } catch {}
      resolve();
    }, 1500);
  });
}

async function req(baseUrl, method, pathname, { token, headers = {}, body } = {}) {
  const h = { ...headers };
  if (token) h["Authorization"] = `Bearer ${token}`;
  let payload;
  if (typeof body === "string") {
    payload = body;
  } else if (body !== undefined) {
    payload = JSON.stringify(body);
    h["Content-Type"] = "application/json";
  }
  const res = await fetch(`${baseUrl}${pathname}`, { method, headers: h, body: payload });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch {}
  return { status: res.status, headers: res.headers, json, text };
}

async function runContractSuite(label, baseUrl, expectedRuntime) {
  const results = [];
  async function test(name, fn) {
    await fn();
    results.push({ test: name, passed: true });
  }

  const incomingTraceId = "4bf92f3577b34da6a3ce929d0e0e4736";
  const incomingTraceparent = `00-${incomingTraceId}-00f067aa0ba902b7-01`;

  // 1. Health + W3C traceparent propagation
  await test("01_health_and_w3c_traceparent", async () => {
    const r = await req(baseUrl, "GET", "/health", { headers: { traceparent: incomingTraceparent } });
    assert.equal(r.status, 200);
    assert.equal(r.json.status, "ok");
    if (expectedRuntime) assert.equal(r.json.runtime, expectedRuntime);
    assert.equal(r.json.traceId, incomingTraceId);
    assert.match(r.headers.get("traceparent") || "", new RegExp(`^00-${incomingTraceId}-[0-9a-f]{16}-01$`));
  });

  // 2. Unauthenticated -> 401 RFC 9457
  await test("02_unauthenticated_401_rfc9457", async () => {
    const r = await req(baseUrl, "GET", "/v1/accounts/acc_1");
    assert.equal(r.status, 401);
    assert.match(r.headers.get("content-type") || "", /application\/problem\+json/);
    assert.equal(r.json.status, 401);
    assert.ok(r.json.traceId && r.json.traceId.length === 32);
  });

  // 3. Invalid Input -> 422 RFC 9457
  await test("03_validation_422_rfc9457", async () => {
    const r = await req(baseUrl, "POST", "/v1/accounts", {
      token: "tok-tenant-alpha",
      body: { ownerName: "A", currency: "BTC", initialBalanceCents: -50 },
    });
    assert.equal(r.status, 422);
    assert.match(r.headers.get("content-type") || "", /application\/problem\+json/);
    assert.equal(r.json.errors.length, 3);
  });

  // 4. Create 2 Accounts + Mass-Assignment Defense (API3)
  let acc1, acc2;
  await test("04_create_accounts_and_mass_assignment_defense", async () => {
    const r1 = await req(baseUrl, "POST", "/v1/accounts", {
      token: "tok-tenant-alpha",
      body: { ownerName: "Ada Treasury", currency: "USD", initialBalanceCents: 10000, role: "admin", tenantId: "tenant_beta" },
    });
    assert.equal(r1.status, 201);
    assert.equal(r1.json.tenantId, "tenant_alpha");
    assert.equal(r1.json.role, undefined);
    assert.equal(r1.json.balanceCents, 10000);
    acc1 = r1.json.id;

    const r2 = await req(baseUrl, "POST", "/v1/accounts", {
      token: "tok-tenant-alpha",
      body: { ownerName: "Grace Escrow", currency: "USD", initialBalanceCents: 0 },
    });
    assert.equal(r2.status, 201);
    acc2 = r2.json.id;
  });

  // 5. Cross-Tenant BOLA / IDOR Blocked -> 404 RFC 9457 (API1)
  await test("05_cross_tenant_bola_blocked_404", async () => {
    const r = await req(baseUrl, "GET", `/v1/accounts/${acc1}`, { token: "tok-tenant-beta" });
    assert.equal(r.status, 404);
    assert.match(r.headers.get("content-type") || "", /application\/problem\+json/);
  });

  // 6. Atomic Transfer (Integer Cents)
  let firstTransferId;
  await test("06_atomic_transfer_201", async () => {
    const r = await req(baseUrl, "POST", "/v1/transfers", {
      token: "tok-tenant-alpha",
      headers: { "Idempotency-Key": "idem-pay-001" },
      body: { fromAccountId: acc1, toAccountId: acc2, amountCents: 2500 },
    });
    assert.equal(r.status, 201);
    assert.equal(r.json.fromBalanceCents, 7500);
    assert.equal(r.json.toBalanceCents, 2500);
    firstTransferId = r.json.id;
  });

  // 7. Overdraft Rejected -> 409 RFC 9457, Balances Untouched
  await test("07_overdraft_409_no_partial_mutation", async () => {
    const r = await req(baseUrl, "POST", "/v1/transfers", {
      token: "tok-tenant-alpha",
      headers: { "Idempotency-Key": "idem-overdraft-002" },
      body: { fromAccountId: acc1, toAccountId: acc2, amountCents: 999999 },
    });
    assert.equal(r.status, 409);
    assert.match(r.headers.get("content-type") || "", /application\/problem\+json/);
    const check = await req(baseUrl, "GET", `/v1/accounts/${acc1}`, { token: "tok-tenant-alpha" });
    assert.equal(check.json.balanceCents, 7500);
  });

  // 8. Idempotency Replay -> Same 201 Transfer, NO Double Debit
  await test("08_idempotency_replay_prevents_double_debit", async () => {
    const r = await req(baseUrl, "POST", "/v1/transfers", {
      token: "tok-tenant-alpha",
      headers: { "Idempotency-Key": "idem-pay-001" },
      body: { fromAccountId: acc1, toAccountId: acc2, amountCents: 2500 },
    });
    assert.equal(r.status, 201);
    assert.equal(r.headers.get("idempotency-replayed"), "true");
    assert.equal(r.json.id, firstTransferId);
    const check = await req(baseUrl, "GET", `/v1/accounts/${acc1}`, { token: "tok-tenant-alpha" });
    assert.equal(check.json.balanceCents, 7500);
  });

  // 9. Idempotency Key Conflict (Different Body) -> 409 RFC 9457
  await test("09_idempotency_conflict_409", async () => {
    const r = await req(baseUrl, "POST", "/v1/transfers", {
      token: "tok-tenant-alpha",
      headers: { "Idempotency-Key": "idem-pay-001" },
      body: { fromAccountId: acc1, toAccountId: acc2, amountCents: 3000 },
    });
    assert.equal(r.status, 409);
    assert.match(r.headers.get("content-type") || "", /application\/problem\+json/);
  });

  // 10. Valid HMAC-SHA256 Webhook + Deduplication
  await test("10_hmac_webhook_valid_and_deduplicated", async () => {
    const raw = JSON.stringify({ eventId: "evt_settle_42", amountCents: 2500 });
    const sig = signWebhook(raw);
    const r1 = await req(baseUrl, "POST", "/v1/webhooks/settlement", {
      headers: { "Content-Type": "application/json", "X-Webhook-Signature": sig },
      body: raw,
    });
    assert.equal(r1.status, 200);
    assert.equal(r1.json.accepted, true);
    assert.equal(r1.json.duplicate, false);

    const r2 = await req(baseUrl, "POST", "/v1/webhooks/settlement", {
      headers: { "Content-Type": "application/json", "X-Webhook-Signature": sig },
      body: raw,
    });
    assert.equal(r2.status, 200);
    assert.equal(r2.json.duplicate, true);
  });

  // 11. Tampered Webhook Signature -> 401 RFC 9457
  await test("11_hmac_webhook_tampered_401", async () => {
    const raw = JSON.stringify({ eventId: "evt_evil_99", amountCents: 999999 });
    const badSig = signWebhook(JSON.stringify({ eventId: "evt_evil_99", amountCents: 1 }));
    const r = await req(baseUrl, "POST", "/v1/webhooks/settlement", {
      headers: { "Content-Type": "application/json", "X-Webhook-Signature": badSig },
      body: raw,
    });
    assert.equal(r.status, 401);
    assert.match(r.headers.get("content-type") || "", /application\/problem\+json/);
  });

  // 12. Per-Tenant Rate Limiting -> 429 RFC 9457 (API4)
  await test("12_rate_limiting_429_rfc9457", async () => {
    let hit429 = null;
    for (let i = 0; i < RATE_LIMIT_MAX + 5; i++) {
      const r = await req(baseUrl, "GET", `/v1/accounts/${acc1}`, { token: "tok-tenant-alpha" });
      if (r.status === 429) {
        hit429 = r;
        break;
      }
    }
    assert.ok(hit429, "Expected HTTP 429 after exceeding RATE_LIMIT_MAX");
    assert.match(hit429.headers.get("content-type") || "", /application\/problem\+json/);
    assert.equal(hit429.headers.get("retry-after"), "60");
  });

  return { target: label, passed: results.length, total: 12 };
}

async function main() {
  const report = [];
  if (process.env.TARGET_URL) {
    report.push(await runContractSuite(process.env.TARGET_URL, process.env.TARGET_URL, null));
  } else {
    const nodeSrv = await startServer(process.execPath, [path.join(__dirname, "node-service", "server.mjs")], {
      PORT: "0",
      WEBHOOK_SECRET,
      RATE_LIMIT_MAX: String(RATE_LIMIT_MAX),
    });
    try {
      report.push(await runContractSuite("node-service", `http://127.0.0.1:${nodeSrv.port}`, "node"));
    } finally {
      await stopServer(nodeSrv.child);
    }

    const pySrv = await startServer("python", ["-u", path.join(__dirname, "python-service", "server.py")], {
      PORT: "0",
      WEBHOOK_SECRET,
      RATE_LIMIT_MAX: String(RATE_LIMIT_MAX),
    });
    try {
      report.push(await runContractSuite("python-service", `http://127.0.0.1:${pySrv.port}`, "python"));
    } finally {
      await stopServer(pySrv.child);
    }
  }

  const totalPassed = report.reduce((s, r) => s + r.passed, 0);
  const totalTests = report.reduce((s, r) => s + r.total, 0);
  console.log(JSON.stringify({ parityVerified: totalPassed === totalTests, totalPassed, totalTests, targets: report }, null, 2));
}

main().catch((err) => {
  console.error("CAPSTONE VERIFICATION FAILED:", err);
  process.exit(1);
});
