import http from "node:http";
import crypto from "node:crypto";

const PORT = Number(process.env.PORT ?? 0);
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET || "polyglot-capstone-webhook-secret";
const RATE_LIMIT_MAX = Number(process.env.RATE_LIMIT_MAX ?? 25);
const MAX_BODY_BYTES = 64 * 1024;

const TOKENS = new Map([
  ["tok-tenant-alpha", { tenantId: "tenant_alpha", actor: "alice" }],
  ["tok-tenant-beta", { tenantId: "tenant_beta", actor: "bob" }],
]);

const accounts = new Map();
const idempotencyStore = new Map();
const processedWebhooks = new Set();
const rateBuckets = new Map();
let accSeq = 0;
let txSeq = 0;

function parseTraceparent(header) {
  const m = typeof header === "string"
    ? header.trim().match(/^00-([0-9a-f]{32})-([0-9a-f]{16})-([0-9a-f]{2})$/)
    : null;
  const traceId = (m && !/^0+$/.test(m[1]) && !/^0+$/.test(m[2]))
    ? m[1]
    : crypto.randomBytes(16).toString("hex");
  const spanId = crypto.randomBytes(8).toString("hex");
  return { traceId, traceparent: `00-${traceId}-${spanId}-01` };
}

function sendJson(res, status, payload, traceparent, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "traceparent": traceparent,
    "Cache-Control": "no-store",
    ...extraHeaders,
  });
  res.end(body);
}

function sendProblem(res, status, slug, title, detail, instance, trace, errors = null, extraHeaders = {}) {
  const payload = {
    type: `https://api.example.com/problems/${slug}`,
    title,
    status,
    detail,
    instance,
    traceId: trace.traceId,
  };
  if (errors) payload.errors = errors;
  res.writeHead(status, {
    "Content-Type": "application/problem+json; charset=utf-8",
    "traceparent": trace.traceparent,
    "Cache-Control": "no-store",
    ...extraHeaders,
  });
  res.end(JSON.stringify(payload));
}

function readRawBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(Object.assign(new Error("Payload too large"), { code: "TOO_LARGE" }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function authenticate(req) {
  const auth = req.headers["authorization"] || "";
  if (!auth.startsWith("Bearer ")) return null;
  const token = auth.slice(7).trim();
  return TOKENS.get(token) || null;
}

function checkRateLimit(tenantId) {
  const now = Date.now();
  const windowMs = 60_000;
  let bucket = rateBuckets.get(tenantId);
  if (!bucket || now - bucket.start >= windowMs) {
    bucket = { start: now, count: 0 };
    rateBuckets.set(tenantId, bucket);
  }
  bucket.count += 1;
  return bucket.count <= RATE_LIMIT_MAX;
}

function canonicalHash(obj) {
  const sorted = Object.keys(obj).sort().reduce((acc, k) => {
    acc[k] = obj[k];
    return acc;
  }, {});
  return crypto.createHash("sha256").update(JSON.stringify(sorted)).digest("hex");
}

function verifyWebhookSignature(rawBuf, sigHeader) {
  if (typeof sigHeader !== "string" || !sigHeader.startsWith("sha256=")) return false;
  const providedHex = sigHeader.slice(7).trim();
  if (!/^[0-9a-f]{64}$/i.test(providedHex)) return false;
  const expectedHex = crypto.createHmac("sha256", WEBHOOK_SECRET).update(rawBuf).digest("hex");
  return crypto.timingSafeEqual(Buffer.from(providedHex, "hex"), Buffer.from(expectedHex, "hex"));
}

const server = http.createServer(async (req, res) => {
  const trace = parseTraceparent(req.headers["traceparent"]);
  const url = new URL(req.url || "/", "http://127.0.0.1");
  const path = url.pathname;
  const method = req.method || "GET";

  try {
    // 1. Public Health Endpoint
    if (method === "GET" && path === "/health") {
      return sendJson(res, 200, { status: "ok", runtime: "node", traceId: trace.traceId }, trace.traceparent);
    }

    // 2. Signed HMAC Webhook Endpoint (no Bearer token, verified by HMAC-SHA256)
    if (method === "POST" && path === "/v1/webhooks/settlement") {
      const rawBuf = await readRawBody(req);
      if (!verifyWebhookSignature(rawBuf, req.headers["x-webhook-signature"])) {
        return sendProblem(res, 401, "invalid-webhook-signature", "Invalid Webhook Signature",
          "HMAC-SHA256 signature verification failed.", path, trace);
      }
      let payload;
      try {
        payload = JSON.parse(rawBuf.toString("utf8"));
      } catch {
        return sendProblem(res, 400, "invalid-json", "Invalid JSON", "Malformed JSON body.", path, trace);
      }
      if (!payload || typeof payload.eventId !== "string" || !payload.eventId.trim()) {
        return sendProblem(res, 422, "validation-error", "Validation Failed",
          "Webhook payload requires a non-empty eventId.", path, trace, [{ field: "eventId", message: "is required" }]);
      }
      const duplicate = processedWebhooks.has(payload.eventId);
      processedWebhooks.add(payload.eventId);
      return sendJson(res, 200, { accepted: true, eventId: payload.eventId, duplicate, traceId: trace.traceId }, trace.traceparent);
    }

    // All /v1/* endpoints below require Bearer Authentication + Per-Tenant Rate Limiting
    const principal = authenticate(req);
    if (!principal) {
      return sendProblem(res, 401, "unauthorized", "Unauthorized",
        "Missing or invalid Bearer authentication token.", path, trace);
    }
    if (!checkRateLimit(principal.tenantId)) {
      return sendProblem(res, 429, "rate-limit-exceeded", "Too Many Requests",
        "Tenant rate limit exceeded.", path, trace, null, { "Retry-After": "60" });
    }

    // 3. Create Account (Strict allowlist -> OWASP API3 mass-assignment defense)
    if (method === "POST" && path === "/v1/accounts") {
      const rawBuf = await readRawBody(req);
      let body;
      try {
        body = JSON.parse(rawBuf.toString("utf8"));
      } catch {
        return sendProblem(res, 400, "invalid-json", "Invalid JSON", "Malformed JSON body.", path, trace);
      }
      const errs = [];
      if (!body || typeof body.ownerName !== "string" || body.ownerName.trim().length < 2) {
        errs.push({ field: "ownerName", message: "must be at least 2 characters" });
      }
      if (!body || !["USD", "EUR"].includes(body.currency)) {
        errs.push({ field: "currency", message: "must be USD or EUR" });
      }
      if (!body || !Number.isInteger(body.initialBalanceCents) || body.initialBalanceCents < 0) {
        errs.push({ field: "initialBalanceCents", message: "must be a non-negative integer" });
      }
      if (errs.length > 0) {
        return sendProblem(res, 422, "validation-error", "Validation Failed",
          "One or more fields failed validation.", path, trace, errs);
      }
      accSeq += 1;
      const account = {
        id: `acc_${accSeq}`,
        tenantId: principal.tenantId,
        ownerName: body.ownerName.trim(),
        currency: body.currency,
        balanceCents: body.initialBalanceCents,
      };
      accounts.set(account.id, account);
      return sendJson(res, 201, account, trace.traceparent);
    }

    // 4. Get Account (Tenant-scoped -> OWASP API1 BOLA defense)
    const accMatch = method === "GET" && path.match(/^\/v1\/accounts\/([a-zA-Z0-9_-]+)$/);
    if (accMatch) {
      const account = accounts.get(accMatch[1]);
      if (!account || account.tenantId !== principal.tenantId) {
        return sendProblem(res, 404, "not-found", "Resource Not Found",
          "Account not found within your tenant scope.", path, trace);
      }
      return sendJson(res, 200, account, trace.traceparent);
    }

    // 5. Atomic Idempotent Transfer
    if (method === "POST" && path === "/v1/transfers") {
      const idemKey = (req.headers["idempotency-key"] || "").toString().trim();
      if (!idemKey) {
        return sendProblem(res, 400, "missing-idempotency-key", "Missing Idempotency-Key",
          "Header Idempotency-Key is required for transfers.", path, trace);
      }
      const rawBuf = await readRawBody(req);
      let body;
      try {
        body = JSON.parse(rawBuf.toString("utf8"));
      } catch {
        return sendProblem(res, 400, "invalid-json", "Invalid JSON", "Malformed JSON body.", path, trace);
      }
      const normalized = {
        fromAccountId: body?.fromAccountId,
        toAccountId: body?.toAccountId,
        amountCents: body?.amountCents,
      };
      const errs = [];
      if (typeof normalized.fromAccountId !== "string" || !normalized.fromAccountId) {
        errs.push({ field: "fromAccountId", message: "is required" });
      }
      if (typeof normalized.toAccountId !== "string" || !normalized.toAccountId) {
        errs.push({ field: "toAccountId", message: "is required" });
      }
      if (normalized.fromAccountId && normalized.fromAccountId === normalized.toAccountId) {
        errs.push({ field: "toAccountId", message: "must differ from fromAccountId" });
      }
      if (!Number.isInteger(normalized.amountCents) || normalized.amountCents <= 0) {
        errs.push({ field: "amountCents", message: "must be a positive integer" });
      }
      if (errs.length > 0) {
        return sendProblem(res, 422, "validation-error", "Validation Failed",
          "Transfer validation failed.", path, trace, errs);
      }

      const storeKey = `${principal.tenantId}:${idemKey}`;
      const bodyHash = canonicalHash(normalized);
      const existing = idempotencyStore.get(storeKey);
      if (existing) {
        if (existing.bodyHash !== bodyHash) {
          return sendProblem(res, 409, "idempotency-conflict", "Idempotency Conflict",
            "This Idempotency-Key was already used with a different transfer payload.", path, trace);
        }
        return sendJson(res, existing.status, existing.payload, trace.traceparent, { "Idempotency-Replayed": "true" });
      }

      const sender = accounts.get(normalized.fromAccountId);
      const receiver = accounts.get(normalized.toAccountId);
      if (!sender || sender.tenantId !== principal.tenantId || !receiver || receiver.tenantId !== principal.tenantId) {
        return sendProblem(res, 404, "not-found", "Resource Not Found",
          "One or both accounts were not found within your tenant scope.", path, trace);
      }
      if (sender.currency !== receiver.currency) {
        return sendProblem(res, 422, "currency-mismatch", "Currency Mismatch",
          "Transfers require matching account currencies.", path, trace);
      }
      if (sender.balanceCents < normalized.amountCents) {
        return sendProblem(res, 409, "insufficient-funds", "Insufficient Funds",
          "Sender account has insufficient balance for this transfer.", path, trace);
      }

      sender.balanceCents -= normalized.amountCents;
      receiver.balanceCents += normalized.amountCents;
      txSeq += 1;
      const transfer = {
        id: `tx_${txSeq}`,
        tenantId: principal.tenantId,
        fromAccountId: sender.id,
        toAccountId: receiver.id,
        amountCents: normalized.amountCents,
        currency: sender.currency,
        fromBalanceCents: sender.balanceCents,
        toBalanceCents: receiver.balanceCents,
      };
      idempotencyStore.set(storeKey, { bodyHash, status: 201, payload: transfer });
      return sendJson(res, 201, transfer, trace.traceparent);
    }

    return sendProblem(res, 404, "route-not-found", "Not Found", "Endpoint does not exist.", path, trace);
  } catch (err) {
    if (err && err.code === "TOO_LARGE") {
      return sendProblem(res, 413, "payload-too-large", "Payload Too Large",
        "Request body exceeds 64 KB limit.", path, trace);
    }
    return sendProblem(res, 500, "internal-error", "Internal Server Error",
      "An unexpected error occurred.", path, trace);
  }
});

server.listen(PORT, "127.0.0.1", () => {
  const addr = server.address();
  process.stdout.write(JSON.stringify({ ready: true, port: addr.port, runtime: "node" }) + "\n");
});

function shutdown() {
  server.close(() => process.exit(0));
}
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
