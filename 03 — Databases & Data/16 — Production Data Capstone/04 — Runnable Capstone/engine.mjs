import { DatabaseSync } from "node:sqlite";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_MIGRATIONS_DIR = path.join(__dirname, "migrations");
const GENESIS_HASH = "0".repeat(64);

export class DomainError extends Error {
  constructor(code, message, statusCode = 400, details = undefined) {
    super(message);
    this.name = "DomainError";
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
  }
}

function sha256Hex(input) {
  return crypto.createHash("sha256").update(input, "utf8").digest("hex");
}

function computeAuditHash({ prevHash, tenantId, actor, action, entityType, entityId, payloadJson, createdAt }) {
  const canonical = [
    prevHash,
    tenantId,
    actor,
    action,
    entityType,
    entityId,
    payloadJson,
    createdAt
  ].join("|");
  return sha256Hex(canonical);
}

function sanitizeFtsQuery(rawQuery) {
  if (typeof rawQuery !== "string") return "";
  const tokens = rawQuery
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_-]+/gu, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 12);
  if (tokens.length === 0) return "";
  return tokens.map((token) => `"${token.replace(/"/g, "")}"*`).join(" AND ");
}

function assertNonEmptyString(value, fieldName) {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new DomainError("VALIDATION_ERROR", `${fieldName} must be a non-empty string`, 400);
  }
}

function assertInteger(value, fieldName) {
  if (!Number.isInteger(value)) {
    throw new DomainError("VALIDATION_ERROR", `${fieldName} must be an integer`, 400);
  }
}

export function createDataEngine(dbPath = ":memory:", options = {}) {
  const migrationsDir = options.migrationsDir ?? DEFAULT_MIGRATIONS_DIR;
  const db = new DatabaseSync(dbPath);
  const isMemory = dbPath === ":memory:";

  db.exec("PRAGMA foreign_keys = ON;");
  db.exec("PRAGMA busy_timeout = 5000;");
  if (!isMemory) {
    db.exec("PRAGMA journal_mode = WAL;");
    db.exec("PRAGMA synchronous = NORMAL;");
  }

  function runInTransaction(fn) {
    db.exec("BEGIN IMMEDIATE;");
    try {
      const result = fn();
      db.exec("COMMIT;");
      return result;
    } catch (err) {
      try {
        db.exec("ROLLBACK;");
      } catch {
        // Ignore secondary rollback error if transaction already aborted
      }
      throw err;
    }
  }

  function runMigrations() {
    db.exec(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        version    TEXT PRIMARY KEY,
        checksum   TEXT NOT NULL,
        applied_at TEXT NOT NULL
      ) STRICT;
    `);

    const files = fs
      .readdirSync(migrationsDir)
      .filter((f) => f.endsWith(".sql"))
      .sort();

    const appliedRows = db.prepare("SELECT version, checksum FROM schema_migrations").all();
    const appliedMap = new Map(appliedRows.map((r) => [r.version, r.checksum]));
    const newlyApplied = [];

    const insertMigration = db.prepare(
      "INSERT INTO schema_migrations (version, checksum, applied_at) VALUES (?, ?, ?)"
    );

    for (const file of files) {
      const sql = fs.readFileSync(path.join(migrationsDir, file), "utf8");
      const checksum = sha256Hex(sql);
      if (appliedMap.has(file)) {
        if (appliedMap.get(file) !== checksum) {
          throw new DomainError(
            "MIGRATION_CHECKSUM_MISMATCH",
            `Applied migration ${file} has been modified on disk`,
            500
          );
        }
        continue;
      }

      runInTransaction(() => {
        db.exec(sql);
        insertMigration.run(file, checksum, new Date().toISOString());
      });
      newlyApplied.push(file);
    }

    return {
      appliedCount: newlyApplied.length,
      newlyApplied,
      totalMigrations: files.length
    };
  }

  const migrationSummary = runMigrations();

  // Prepared statements
  const stmtLastAuditHash = db.prepare("SELECT entry_hash FROM audit_log ORDER BY seq DESC LIMIT 1");
  const stmtInsertAudit = db.prepare(`
    INSERT INTO audit_log (tenant_id, actor, action, entity_type, entity_id, payload_json, prev_hash, entry_hash, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  function appendAuditLog({ tenantId, actor, action, entityType, entityId, payload, createdAt }) {
    const prevRow = stmtLastAuditHash.get();
    const prevHash = prevRow ? prevRow.entry_hash : GENESIS_HASH;
    const payloadJson = JSON.stringify(payload);
    const entryHash = computeAuditHash({
      prevHash,
      tenantId,
      actor,
      action,
      entityType,
      entityId,
      payloadJson,
      createdAt
    });
    const info = stmtInsertAudit.run(
      tenantId,
      actor,
      action,
      entityType,
      entityId,
      payloadJson,
      prevHash,
      entryHash,
      createdAt
    );
    return { seq: Number(info.lastInsertRowid), prevHash, entryHash };
  }

  const stmtInsertTenant = db.prepare(`
    INSERT INTO tenants (tenant_id, name, status, risk_tier, created_at)
    VALUES (?, ?, 'ACTIVE', ?, ?)
  `);
  const stmtInsertAccount = db.prepare(`
    INSERT INTO accounts (account_id, tenant_id, name, account_type, allow_overdraft, balance_cents, version, currency_code, created_at)
    VALUES (?, ?, ?, ?, ?, 0, 1, ?, ?)
  `);
  const stmtGetAccount = db.prepare(`
    SELECT account_id, tenant_id, name, account_type, allow_overdraft, balance_cents, version, currency_code, created_at
    FROM accounts
    WHERE tenant_id = ? AND account_id = ?
  `);
  const stmtInsertTx = db.prepare(`
    INSERT INTO ledger_transactions (tx_id, tenant_id, idempotency_key, memo, status, created_at)
    VALUES (?, ?, ?, ?, 'POSTED', ?)
  `);
  const stmtInsertEntry = db.prepare(`
    INSERT INTO ledger_entries (tenant_id, tx_id, account_id, direction, amount_cents, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const stmtUpdateAccountBalance = db.prepare(`
    UPDATE accounts
    SET balance_cents = balance_cents + ?, version = version + 1
    WHERE tenant_id = ? AND account_id = ? AND version = ?
  `);
  const stmtGetIdempotency = db.prepare(`
    SELECT request_hash, status_code, response_json, created_at
    FROM idempotency_keys
    WHERE tenant_id = ? AND idempotency_key = ?
  `);
  const stmtInsertIdempotency = db.prepare(`
    INSERT INTO idempotency_keys (tenant_id, idempotency_key, request_hash, status_code, response_json, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const stmtInsertOutbox = db.prepare(`
    INSERT INTO outbox_events (event_id, tenant_id, aggregate_type, aggregate_id, event_type, payload_json, status, attempts, created_at)
    VALUES (?, ?, ?, ?, ?, ?, 'PENDING', 0, ?)
  `);

  function createTenant({ tenantId, name, riskTier = "STANDARD", currencyCode = "USD", actor = "system" }) {
    assertNonEmptyString(tenantId, "tenantId");
    assertNonEmptyString(name, "name");
    const now = new Date().toISOString();

    return runInTransaction(() => {
      stmtInsertTenant.run(tenantId, name.trim(), riskTier, now);
      // Every tenant gets an EQUITY genesis clearing account so opening balances obey strict double-entry zero-sum accounting
      stmtInsertAccount.run("SYSTEM_GENESIS", tenantId, "Tenant Equity Genesis", "EQUITY", 1, currencyCode, now);
      appendAuditLog({
        tenantId,
        actor,
        action: "TENANT_CREATED",
        entityType: "tenant",
        entityId: tenantId,
        payload: { tenantId, name: name.trim(), riskTier, currencyCode },
        createdAt: now
      });
      return { tenantId, name: name.trim(), riskTier, currencyCode, createdAt: now };
    });
  }

  function createAccount({
    tenantId,
    accountId,
    name,
    accountType = "ASSET",
    allowOverdraft = false,
    currencyCode = "USD",
    initialBalanceCents = 0,
    actor = "system"
  }) {
    assertNonEmptyString(tenantId, "tenantId");
    assertNonEmptyString(accountId, "accountId");
    assertNonEmptyString(name, "name");
    assertInteger(initialBalanceCents, "initialBalanceCents");
    if (initialBalanceCents < 0) {
      throw new DomainError("VALIDATION_ERROR", "initialBalanceCents cannot be negative", 400);
    }
    const now = new Date().toISOString();

    return runInTransaction(() => {
      stmtInsertAccount.run(
        accountId,
        tenantId,
        name.trim(),
        accountType,
        allowOverdraft ? 1 : 0,
        currencyCode,
        now
      );

      if (initialBalanceCents > 0) {
        const genesis = stmtGetAccount.get(tenantId, "SYSTEM_GENESIS");
        if (!genesis) {
          throw new DomainError("NOT_FOUND", `Tenant ${tenantId} genesis account missing`, 404);
        }
        const txId = `tx_open_${crypto.randomUUID()}`;
        const idemKey = `opening:${accountId}`;
        stmtInsertTx.run(txId, tenantId, idemKey, `Opening balance for ${accountId}`, now);
        stmtInsertEntry.run(tenantId, txId, "SYSTEM_GENESIS", "DEBIT", -initialBalanceCents, now);
        stmtInsertEntry.run(tenantId, txId, accountId, "CREDIT", initialBalanceCents, now);

        const r1 = stmtUpdateAccountBalance.run(-initialBalanceCents, tenantId, "SYSTEM_GENESIS", genesis.version);
        const r2 = stmtUpdateAccountBalance.run(initialBalanceCents, tenantId, accountId, 1);
        if (r1.changes !== 1 || r2.changes !== 1) {
          throw new DomainError("VERSION_CONFLICT", "Concurrent account update during opening deposit", 409);
        }
      }

      appendAuditLog({
        tenantId,
        actor,
        action: "ACCOUNT_CREATED",
        entityType: "account",
        entityId: accountId,
        payload: { accountId, accountType, currencyCode, initialBalanceCents, allowOverdraft: Boolean(allowOverdraft) },
        createdAt: now
      });

      return stmtGetAccount.get(tenantId, accountId);
    });
  }

  function getAccount(tenantId, accountId) {
    assertNonEmptyString(tenantId, "tenantId");
    assertNonEmptyString(accountId, "accountId");
    return stmtGetAccount.get(tenantId, accountId) ?? null;
  }

  function upsertProduct({
    tenantId,
    sku,
    name,
    description = "",
    category = "general",
    priceCents,
    active = 1,
    actor = "catalog"
  }) {
    assertNonEmptyString(tenantId, "tenantId");
    assertNonEmptyString(sku, "sku");
    assertNonEmptyString(name, "name");
    assertInteger(priceCents, "priceCents");
    if (priceCents < 0) {
      throw new DomainError("VALIDATION_ERROR", "priceCents must be >= 0", 400);
    }

    const now = new Date().toISOString();
    const skuNorm = sku.trim().toUpperCase();

    return runInTransaction(() => {
      db.prepare(`
        INSERT INTO products (tenant_id, sku, sku_normalized, name, description, category, price_cents, active, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(tenant_id, sku) DO UPDATE SET
          sku_normalized = excluded.sku_normalized,
          name = excluded.name,
          description = excluded.description,
          category = excluded.category,
          price_cents = excluded.price_cents,
          active = excluded.active,
          updated_at = excluded.updated_at
      `).run(
        tenantId,
        sku.trim(),
        skuNorm,
        name.trim(),
        description.trim(),
        category.trim(),
        priceCents,
        active ? 1 : 0,
        now,
        now
      );

      const product = db
        .prepare("SELECT * FROM products WHERE tenant_id = ? AND sku = ?")
        .get(tenantId, sku.trim());

      appendAuditLog({
        tenantId,
        actor,
        action: "PRODUCT_UPSERTED",
        entityType: "product",
        entityId: String(product.product_id),
        payload: { sku: product.sku, name: product.name, priceCents: product.price_cents, active: product.active },
        createdAt: now
      });

      return product;
    });
  }

  function deleteProduct(tenantId, sku, actor = "catalog") {
    assertNonEmptyString(tenantId, "tenantId");
    assertNonEmptyString(sku, "sku");
    const now = new Date().toISOString();

    return runInTransaction(() => {
      const existing = db.prepare("SELECT * FROM products WHERE tenant_id = ? AND sku = ?").get(tenantId, sku.trim());
      if (!existing) {
        return false;
      }
      db.prepare("DELETE FROM products WHERE tenant_id = ? AND product_id = ?").run(tenantId, existing.product_id);
      appendAuditLog({
        tenantId,
        actor,
        action: "PRODUCT_DELETED",
        entityType: "product",
        entityId: String(existing.product_id),
        payload: { sku: existing.sku },
        createdAt: now
      });
      return true;
    });
  }

  function searchProducts(tenantId, query, { limit = 20 } = {}) {
    assertNonEmptyString(tenantId, "tenantId");
    const ftsQuery = sanitizeFtsQuery(query);
    if (!ftsQuery) return [];

    return db
      .prepare(`
        SELECT
          p.product_id,
          p.tenant_id,
          p.sku,
          p.sku_normalized,
          p.name,
          p.description,
          p.category,
          p.price_cents,
          bm25(products_fts, 4.0, 1.5, 2.0, 3.0) AS rank_score
        FROM products_fts
        JOIN products p ON p.product_id = products_fts.rowid
        WHERE products_fts MATCH ?
          AND p.tenant_id = ?
          AND p.active = 1
        ORDER BY rank_score ASC, p.product_id ASC
        LIMIT ?
      `)
      .all(ftsQuery, tenantId, limit);
  }

  function postTransfer({
    tenantId,
    idempotencyKey,
    fromAccountId,
    toAccountId,
    amountCents,
    memo = "",
    actor = "api",
    expectedFromVersion = null
  }) {
    assertNonEmptyString(tenantId, "tenantId");
    assertNonEmptyString(idempotencyKey, "idempotencyKey");
    assertNonEmptyString(fromAccountId, "fromAccountId");
    assertNonEmptyString(toAccountId, "toAccountId");
    assertInteger(amountCents, "amountCents");

    if (amountCents <= 0) {
      throw new DomainError("INVALID_AMOUNT", "amountCents must be a positive integer", 400);
    }
    if (fromAccountId === toAccountId) {
      throw new DomainError("SAME_ACCOUNT_TRANSFER", "fromAccountId and toAccountId must differ", 400);
    }

    const requestHash = sha256Hex(
      JSON.stringify({ tenantId, fromAccountId, toAccountId, amountCents, memo })
    );

    return runInTransaction(() => {
      // 1. Check idempotency key inside the write lock
      const existingIdem = stmtGetIdempotency.get(tenantId, idempotencyKey);
      if (existingIdem) {
        if (existingIdem.request_hash !== requestHash) {
          throw new DomainError(
            "IDEMPOTENCY_CONFLICT",
            `Idempotency key '${idempotencyKey}' was already used with a different request payload`,
            409
          );
        }
        const cached = JSON.parse(existingIdem.response_json);
        return { ...cached, replayed: true };
      }

      // 2. Load both accounts strictly scoped to tenantId (prevents cross-tenant access)
      const fromAcct = stmtGetAccount.get(tenantId, fromAccountId);
      const toAcct = stmtGetAccount.get(tenantId, toAccountId);
      if (!fromAcct || !toAcct) {
        throw new DomainError(
          "ACCOUNT_NOT_FOUND",
          "Source or destination account does not exist within this tenant",
          404
        );
      }

      if (fromAcct.currency_code !== toAcct.currency_code) {
        throw new DomainError(
          "CURRENCY_MISMATCH",
          `Cannot transfer across mismatched currencies (${fromAcct.currency_code} vs ${toAcct.currency_code})`,
          422
        );
      }

      // 3. Optimistic concurrency check if caller supplied expected version
      if (expectedFromVersion !== null && fromAcct.version !== expectedFromVersion) {
        throw new DomainError(
          "VERSION_CONFLICT",
          `Expected account version ${expectedFromVersion}, found ${fromAcct.version}`,
          409
        );
      }

      // 4. Enforce sufficient funds before mutating state
      if (fromAcct.allow_overdraft === 0 && fromAcct.balance_cents < amountCents) {
        throw new DomainError(
          "INSUFFICIENT_FUNDS",
          `Account '${fromAccountId}' has balance ${fromAcct.balance_cents} cents; cannot debit ${amountCents} cents`,
          422
        );
      }

      const now = new Date().toISOString();
      const txId = `tx_${crypto.randomUUID()}`;
      const eventId = `evt_${crypto.randomUUID()}`;

      // 5. Post immutable double-entry transaction + balanced debit/credit entries
      stmtInsertTx.run(txId, tenantId, idempotencyKey, memo, now);
      stmtInsertEntry.run(tenantId, txId, fromAccountId, "DEBIT", -amountCents, now);
      stmtInsertEntry.run(tenantId, txId, toAccountId, "CREDIT", amountCents, now);

      // 6. Update materialized balances with optimistic version CAS
      const updFrom = stmtUpdateAccountBalance.run(-amountCents, tenantId, fromAccountId, fromAcct.version);
      const updTo = stmtUpdateAccountBalance.run(amountCents, tenantId, toAccountId, toAcct.version);
      if (updFrom.changes !== 1 || updTo.changes !== 1) {
        throw new DomainError("VERSION_CONFLICT", "Concurrent balance modification detected", 409);
      }

      const updatedFromBalance = fromAcct.balance_cents - amountCents;
      const updatedToBalance = toAcct.balance_cents + amountCents;

      const responsePayload = {
        txId,
        tenantId,
        idempotencyKey,
        fromAccountId,
        toAccountId,
        amountCents,
        currencyCode: fromAcct.currency_code,
        memo,
        fromBalanceCents: updatedFromBalance,
        toBalanceCents: updatedToBalance,
        fromVersion: fromAcct.version + 1,
        toVersion: toAcct.version + 1,
        outboxEventId: eventId,
        createdAt: now
      };

      // 7. Insert transactional outbox event atomically in the SAME transaction
      stmtInsertOutbox.run(
        eventId,
        tenantId,
        "ledger_transaction",
        txId,
        "TransferPosted",
        JSON.stringify(responsePayload),
        now
      );

      // 8. Append tamper-evident SHA-256 hash-chained audit entry
      const auditMeta = appendAuditLog({
        tenantId,
        actor,
        action: "TRANSFER_POSTED",
        entityType: "ledger_transaction",
        entityId: txId,
        payload: {
          fromAccountId,
          toAccountId,
          amountCents,
          idempotencyKey,
          memo
        },
        createdAt: now
      });

      responsePayload.auditSeq = auditMeta.seq;
      responsePayload.auditHash = auditMeta.entryHash;

      // 9. Persist idempotency snapshot atomically
      stmtInsertIdempotency.run(
        tenantId,
        idempotencyKey,
        requestHash,
        201,
        JSON.stringify(responsePayload),
        now
      );

      return { ...responsePayload, replayed: false };
    });
  }

  async function deliverEventIdempotently(consumerName, event, handler) {
    assertNonEmptyString(consumerName, "consumerName");
    const already = db
      .prepare("SELECT 1 AS seen FROM processed_events WHERE consumer_name = ? AND event_id = ?")
      .get(consumerName, event.event_id);

    if (already) {
      return { status: "DUPLICATE_SKIPPED", eventId: event.event_id };
    }

    await handler({
      eventId: event.event_id,
      tenantId: event.tenant_id,
      aggregateType: event.aggregate_type,
      aggregateId: event.aggregate_id,
      eventType: event.event_type,
      payload: typeof event.payload_json === "string" ? JSON.parse(event.payload_json) : event.payload,
      createdAt: event.created_at
    });

    const now = new Date().toISOString();
    runInTransaction(() => {
      db.prepare(
        "INSERT OR IGNORE INTO processed_events (consumer_name, event_id, processed_at) VALUES (?, ?, ?)"
      ).run(consumerName, event.event_id, now);
      db.prepare(
        "UPDATE outbox_events SET status = 'PUBLISHED', attempts = attempts + 1, published_at = ? WHERE event_id = ?"
      ).run(now, event.event_id);
    });

    return { status: "DELIVERED", eventId: event.event_id };
  }

  async function relayOutboxBatch(handler, { consumerName = "default-consumer", batchSize = 50, maxAttempts = 5 } = {}) {
    const pending = db
      .prepare(`
        SELECT event_id, tenant_id, aggregate_type, aggregate_id, event_type, payload_json, attempts, created_at
        FROM outbox_events
        WHERE status = 'PENDING'
        ORDER BY created_at ASC, event_id ASC
        LIMIT ?
      `)
      .all(batchSize);

    let delivered = 0;
    let skipped = 0;
    let failed = 0;

    for (const row of pending) {
      try {
        const res = await deliverEventIdempotently(consumerName, row, handler);
        if (res.status === "DELIVERED") {
          delivered += 1;
        } else {
          // Already processed by this consumer; ensure outbox row is marked published
          db.prepare(
            "UPDATE outbox_events SET status = 'PUBLISHED', published_at = COALESCE(published_at, ?) WHERE event_id = ?"
          ).run(new Date().toISOString(), row.event_id);
          skipped += 1;
        }
      } catch (err) {
        failed += 1;
        const nextAttempts = row.attempts + 1;
        const nextStatus = nextAttempts >= maxAttempts ? "FAILED" : "PENDING";
        db.prepare("UPDATE outbox_events SET attempts = ?, status = ? WHERE event_id = ?").run(
          nextAttempts,
          nextStatus,
          row.event_id
        );
      }
    }

    return { fetched: pending.length, delivered, skipped, failed };
  }

  function verifyIntegrity() {
    // 1. Verify every double-entry transaction sums to exactly zero
    const unbalancedTransactions = db
      .prepare(`
        SELECT tenant_id, tx_id, SUM(amount_cents) AS net_cents, COUNT(*) AS entry_count
        FROM ledger_entries
        GROUP BY tenant_id, tx_id
        HAVING SUM(amount_cents) <> 0
      `)
      .all();

    // 2. Verify every account materialized balance equals the sum of its ledger_entries
    const balanceMismatches = db
      .prepare(`
        SELECT
          a.tenant_id,
          a.account_id,
          a.balance_cents AS materialized_cents,
          COALESCE(SUM(le.amount_cents), 0) AS ledger_sum_cents
        FROM accounts a
        LEFT JOIN ledger_entries le
          ON le.tenant_id = a.tenant_id AND le.account_id = a.account_id
        GROUP BY a.tenant_id, a.account_id
        HAVING a.balance_cents <> COALESCE(SUM(le.amount_cents), 0)
      `)
      .all();

    // 3. Verify cryptographic SHA-256 hash chain on audit_log
    const auditRows = db
      .prepare(`
        SELECT seq, tenant_id, actor, action, entity_type, entity_id, payload_json, prev_hash, entry_hash, created_at
        FROM audit_log
        ORDER BY seq ASC
      `)
      .all();

    let expectedPrev = GENESIS_HASH;
    let auditChainValid = true;
    let auditChainError = null;

    for (const row of auditRows) {
      if (row.prev_hash !== expectedPrev) {
        auditChainValid = false;
        auditChainError = `Broken prev_hash link at seq=${row.seq}`;
        break;
      }
      const recomputed = computeAuditHash({
        prevHash: row.prev_hash,
        tenantId: row.tenant_id,
        actor: row.actor,
        action: row.action,
        entityType: row.entity_type,
        entityId: row.entity_id,
        payloadJson: row.payload_json,
        createdAt: row.created_at
      });
      if (recomputed !== row.entry_hash) {
        auditChainValid = false;
        auditChainError = `Tampered payload or hash mismatch at seq=${row.seq}`;
        break;
      }
      expectedPrev = row.entry_hash;
    }

    const txCountRow = db.prepare("SELECT COUNT(*) AS cnt FROM ledger_transactions").get();
    const acctCountRow = db.prepare("SELECT COUNT(*) AS cnt FROM accounts").get();

    const ok =
      unbalancedTransactions.length === 0 &&
      balanceMismatches.length === 0 &&
      auditChainValid;

    return {
      ok,
      unbalancedTransactions,
      balanceMismatches,
      auditChainValid,
      auditChainError,
      checkedTransactions: Number(txCountRow.cnt),
      checkedAccounts: Number(acctCountRow.cnt),
      checkedAuditRows: auditRows.length
    };
  }

  function getTenantAnalytics(tenantId) {
    assertNonEmptyString(tenantId, "tenantId");

    const summary = db
      .prepare(`
        SELECT
          COUNT(DISTINCT lt.tx_id) AS total_transactions,
          COALESCE(SUM(CASE WHEN le.direction = 'CREDIT' THEN le.amount_cents ELSE 0 END), 0) AS gross_credit_cents,
          COALESCE(SUM(le.amount_cents), 0) AS net_zero_check_cents
        FROM ledger_transactions lt
        LEFT JOIN ledger_entries le
          ON le.tenant_id = lt.tenant_id AND le.tx_id = lt.tx_id
        WHERE lt.tenant_id = ?
      `)
      .get(tenantId);

    const rankedAccounts = db
      .prepare(`
        WITH acct_activity AS (
          SELECT
            a.account_id,
            a.name,
            a.account_type,
            a.currency_code,
            a.balance_cents,
            COUNT(le.entry_id) AS entry_count,
            COALESCE(SUM(ABS(le.amount_cents)), 0) AS turnover_cents
          FROM accounts a
          LEFT JOIN ledger_entries le
            ON le.tenant_id = a.tenant_id AND le.account_id = a.account_id
          WHERE a.tenant_id = ? AND a.account_id <> 'SYSTEM_GENESIS'
          GROUP BY a.account_id
        )
        SELECT
          account_id,
          name,
          account_type,
          currency_code,
          balance_cents,
          entry_count,
          turnover_cents,
          DENSE_RANK() OVER (ORDER BY balance_cents DESC, turnover_cents DESC) AS balance_rank
        FROM acct_activity
        ORDER BY balance_rank ASC, account_id ASC
      `)
      .all(tenantId);

    const catalogStats = db
      .prepare(`
        SELECT
          COUNT(*) AS total_products,
          SUM(CASE WHEN active = 1 THEN 1 ELSE 0 END) AS active_products,
          COALESCE(AVG(price_cents), 0) AS avg_price_cents
        FROM products
        WHERE tenant_id = ?
      `)
      .get(tenantId);

    return {
      tenantId,
      summary: {
        totalTransactions: Number(summary.total_transactions),
        grossCreditCents: Number(summary.gross_credit_cents),
        netZeroCheckCents: Number(summary.net_zero_check_cents)
      },
      rankedAccounts,
      catalogStats: {
        totalProducts: Number(catalogStats.total_products),
        activeProducts: Number(catalogStats.active_products ?? 0),
        avgPriceCents: Math.round(Number(catalogStats.avg_price_cents))
      }
    };
  }

  function backupToFile(targetPath) {
    assertNonEmptyString(targetPath, "targetPath");
    const resolved = path.resolve(targetPath);
    fs.mkdirSync(path.dirname(resolved), { recursive: true });
    if (fs.existsSync(resolved)) {
      fs.unlinkSync(resolved);
    }
    const stmt = db.prepare("VACUUM INTO ?");
    stmt.run(resolved);
    return {
      backupPath: resolved,
      sizeBytes: fs.statSync(resolved).size
    };
  }

  function explainPlan(sql, ...params) {
    return db.prepare(`EXPLAIN QUERY PLAN ${sql}`).all(...params);
  }

  function close() {
    db.close();
  }

  return {
    get db() {
      return db;
    },
    migrationSummary,
    runMigrations,
    createTenant,
    createAccount,
    getAccount,
    upsertProduct,
    deleteProduct,
    searchProducts,
    postTransfer,
    deliverEventIdempotently,
    relayOutboxBatch,
    verifyIntegrity,
    getTenantAnalytics,
    backupToFile,
    explainPlan,
    close
  };
}
