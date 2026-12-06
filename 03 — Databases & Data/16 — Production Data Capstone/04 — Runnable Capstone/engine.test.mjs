import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createDataEngine, DomainError } from "./engine.mjs";

function makeFixture() {
  const engine = createDataEngine(":memory:");
  engine.createTenant({ tenantId: "t_alpha", name: "Alpha Commerce", riskTier: "LOW" });
  engine.createTenant({ tenantId: "t_beta", name: "Beta Logistics", riskTier: "STANDARD" });

  engine.createAccount({
    tenantId: "t_alpha",
    accountId: "checking",
    name: "Alpha Checking",
    accountType: "ASSET",
    initialBalanceCents: 10000
  });
  engine.createAccount({
    tenantId: "t_alpha",
    accountId: "merchant",
    name: "Alpha Merchant",
    accountType: "REVENUE",
    initialBalanceCents: 0
  });
  engine.createAccount({
    tenantId: "t_beta",
    accountId: "vault",
    name: "Beta Vault",
    accountType: "ASSET",
    initialBalanceCents: 50000
  });
  return engine;
}

test("1. Versioned migrations are idempotent across repeated runs", () => {
  const engine = createDataEngine(":memory:");
  assert.equal(engine.migrationSummary.appliedCount, 2);
  assert.deepEqual(engine.migrationSummary.newlyApplied, [
    "001_initial_schema.sql",
    "002_expand_currency_and_metadata.sql"
  ]);

  const secondRun = engine.runMigrations();
  assert.equal(secondRun.appliedCount, 0);
  assert.equal(secondRun.totalMigrations, 2);
  engine.close();
});

test("2. Double-entry transfer updates balances atomically and satisfies zero-sum invariant", () => {
  const engine = makeFixture();
  const res = engine.postTransfer({
    tenantId: "t_alpha",
    idempotencyKey: "pay-100",
    fromAccountId: "checking",
    toAccountId: "merchant",
    amountCents: 3500,
    memo: "Invoice #100"
  });

  assert.equal(res.replayed, false);
  assert.equal(res.fromBalanceCents, 6500);
  assert.equal(res.toBalanceCents, 3500);
  assert.equal(engine.getAccount("t_alpha", "checking").balance_cents, 6500);
  assert.equal(engine.getAccount("t_alpha", "merchant").balance_cents, 3500);

  const check = engine.verifyIntegrity();
  assert.equal(check.ok, true);
  assert.equal(check.unbalancedTransactions.length, 0);
  assert.equal(check.balanceMismatches.length, 0);
  engine.close();
});

test("3. Insufficient funds rejects transfer and rolls back completely without partial writes", () => {
  const engine = makeFixture();
  assert.throws(
    () =>
      engine.postTransfer({
        tenantId: "t_alpha",
        idempotencyKey: "pay-overdraft",
        fromAccountId: "checking",
        toAccountId: "merchant",
        amountCents: 25000
      }),
    (err) => err instanceof DomainError && err.code === "INSUFFICIENT_FUNDS" && err.statusCode === 422
  );

  assert.equal(engine.getAccount("t_alpha", "checking").balance_cents, 10000);
  assert.equal(engine.getAccount("t_alpha", "merchant").balance_cents, 0);
  const outboxCount = engine.db.prepare("SELECT COUNT(*) AS cnt FROM outbox_events").get().cnt;
  assert.equal(Number(outboxCount), 0);
  engine.close();
});

test("4. Idempotency replay returns identical response without double-debiting", () => {
  const engine = makeFixture();
  const first = engine.postTransfer({
    tenantId: "t_alpha",
    idempotencyKey: "retry-key-1",
    fromAccountId: "checking",
    toAccountId: "merchant",
    amountCents: 2000,
    memo: "Subscription renewal"
  });
  const second = engine.postTransfer({
    tenantId: "t_alpha",
    idempotencyKey: "retry-key-1",
    fromAccountId: "checking",
    toAccountId: "merchant",
    amountCents: 2000,
    memo: "Subscription renewal"
  });

  assert.equal(first.replayed, false);
  assert.equal(second.replayed, true);
  assert.equal(second.txId, first.txId);
  assert.equal(engine.getAccount("t_alpha", "checking").balance_cents, 8000);
  assert.equal(engine.getAccount("t_alpha", "merchant").balance_cents, 2000);
  engine.close();
});

test("5. Reusing idempotency key with mismatched payload throws 409 IDEMPOTENCY_CONFLICT", () => {
  const engine = makeFixture();
  engine.postTransfer({
    tenantId: "t_alpha",
    idempotencyKey: "conflict-key",
    fromAccountId: "checking",
    toAccountId: "merchant",
    amountCents: 1000
  });

  assert.throws(
    () =>
      engine.postTransfer({
        tenantId: "t_alpha",
        idempotencyKey: "conflict-key",
        fromAccountId: "checking",
        toAccountId: "merchant",
        amountCents: 9999
      }),
    (err) => err instanceof DomainError && err.code === "IDEMPOTENCY_CONFLICT" && err.statusCode === 409
  );
  assert.equal(engine.getAccount("t_alpha", "checking").balance_cents, 9000);
  engine.close();
});

test("6. Optimistic concurrency control rejects stale expectedFromVersion with 409", () => {
  const engine = makeFixture();
  const initialVersion = engine.getAccount("t_alpha", "checking").version;

  engine.postTransfer({
    tenantId: "t_alpha",
    idempotencyKey: "cas-1",
    fromAccountId: "checking",
    toAccountId: "merchant",
    amountCents: 500,
    expectedFromVersion: initialVersion
  });

  assert.throws(
    () =>
      engine.postTransfer({
        tenantId: "t_alpha",
        idempotencyKey: "cas-2",
        fromAccountId: "checking",
        toAccountId: "merchant",
        amountCents: 500,
        expectedFromVersion: initialVersion
      }),
    (err) => err instanceof DomainError && err.code === "VERSION_CONFLICT" && err.statusCode === 409
  );
  engine.close();
});

test("7. Cross-tenant isolation blocks transfers and searches across tenant boundaries", () => {
  const engine = makeFixture();

  // Attempt transfer from t_alpha account into t_beta account
  assert.throws(
    () =>
      engine.postTransfer({
        tenantId: "t_alpha",
        idempotencyKey: "cross-tenant-1",
        fromAccountId: "checking",
        toAccountId: "vault",
        amountCents: 100
      }),
    (err) => err instanceof DomainError && err.code === "ACCOUNT_NOT_FOUND" && err.statusCode === 404
  );

  // Products in t_beta must never leak into t_alpha search
  engine.upsertProduct({
    tenantId: "t_beta",
    sku: "SECRET-BETA-1",
    name: "Confidential Logistics Telemetry",
    description: "Private tenant beta telemetry hardware",
    priceCents: 45000
  });
  assert.equal(engine.searchProducts("t_alpha", "Confidential Telemetry").length, 0);
  assert.equal(engine.searchProducts("t_beta", "Confidential Telemetry").length, 1);
  engine.close();
});

test("8. Composite foreign keys physically reject cross-tenant ledger_entries at DB level", () => {
  const engine = makeFixture();
  const now = new Date().toISOString();
  engine.db
    .prepare(
      "INSERT INTO ledger_transactions (tx_id, tenant_id, idempotency_key, memo, status, created_at) VALUES (?, ?, ?, ?, 'POSTED', ?)"
    )
    .run("tx_rogue", "t_alpha", "idem_rogue", "rogue", now);

  assert.throws(() => {
    engine.db
      .prepare(
        "INSERT INTO ledger_entries (tenant_id, tx_id, account_id, direction, amount_cents, created_at) VALUES (?, ?, ?, 'CREDIT', 500, ?)"
      )
      .run("t_alpha", "tx_rogue", "vault", now); // 'vault' belongs to t_beta, not t_alpha!
  }, /FOREIGN KEY constraint failed/);
  engine.close();
});

test("9. FTS5 BM25 search synchronizes across INSERT, UPDATE, and DELETE triggers", () => {
  const engine = makeFixture();
  engine.upsertProduct({
    tenantId: "t_alpha",
    sku: "SKU-1",
    name: "Postgres Query Accelerator",
    description: "Indexes and tuning toolkit",
    category: "database",
    priceCents: 5000
  });
  engine.upsertProduct({
    tenantId: "t_alpha",
    sku: "SKU-2",
    name: "SQLite Embedded Kit",
    description: "SQLite WAL and FTS5 toolkit for Postgres migrations",
    category: "database",
    priceCents: 3000
  });

  // Title weight (4.0) beats description weight (1.5) in BM25
  const initialHits = engine.searchProducts("t_alpha", "Postgres");
  assert.equal(initialHits.length, 2);
  assert.equal(initialHits[0].sku, "SKU-1");

  // Update SKU-1 title to remove 'Postgres' and add 'DuckDB'
  engine.upsertProduct({
    tenantId: "t_alpha",
    sku: "SKU-1",
    name: "DuckDB Analytics Engine",
    description: "Columnar OLAP engine",
    category: "analytics",
    priceCents: 7500
  });
  assert.equal(engine.searchProducts("t_alpha", "DuckDB").length, 1);
  assert.equal(engine.searchProducts("t_alpha", "Postgres").length, 1);
  assert.equal(engine.searchProducts("t_alpha", "Postgres")[0].sku, "SKU-2");

  // Delete SKU-2 and verify FTS5 delete trigger removes it from index
  assert.equal(engine.deleteProduct("t_alpha", "SKU-2"), true);
  assert.equal(engine.searchProducts("t_alpha", "Postgres").length, 0);
  engine.close();
});

test("10. Transactional outbox relay delivers pending events and deduplicates repeated deliveries", async () => {
  const engine = makeFixture();
  engine.postTransfer({
    tenantId: "t_alpha",
    idempotencyKey: "outbox-tx-1",
    fromAccountId: "checking",
    toAccountId: "merchant",
    amountCents: 1500
  });

  const received = [];
  const firstBatch = await engine.relayOutboxBatch(
    async (evt) => {
      received.push(evt.eventId);
    },
    { consumerName: "billing-worker" }
  );
  assert.equal(firstBatch.delivered, 1);
  assert.equal(received.length, 1);

  // Simulate broker re-delivering the exact same outbox row to the same consumer
  const rawRow = engine.db.prepare("SELECT * FROM outbox_events LIMIT 1").get();
  const dupResult = await engine.deliverEventIdempotently("billing-worker", rawRow, async (evt) => {
    received.push(evt.eventId);
  });
  assert.equal(dupResult.status, "DUPLICATE_SKIPPED");
  assert.equal(received.length, 1);
  engine.close();
});

test("11. Audit log SHA-256 hash chain passes cleanly and detects rogue payload tampering", () => {
  const engine = makeFixture();
  engine.postTransfer({
    tenantId: "t_alpha",
    idempotencyKey: "audit-1",
    fromAccountId: "checking",
    toAccountId: "merchant",
    amountCents: 1200
  });

  const cleanAudit = engine.verifyIntegrity();
  assert.equal(cleanAudit.ok, true);
  assert.equal(cleanAudit.auditChainValid, true);
  assert.ok(cleanAudit.checkedAuditRows >= 5);

  // Chaos fault injection: tamper with an existing audit_log payload directly in SQL
  engine.db
    .prepare("UPDATE audit_log SET payload_json = '{\"tampered\":true}' WHERE seq = 2")
    .run();

  const tamperedAudit = engine.verifyIntegrity();
  assert.equal(tamperedAudit.ok, false);
  assert.equal(tamperedAudit.auditChainValid, false);
  assert.match(tamperedAudit.auditChainError, /Tampered payload or hash mismatch at seq=2/);
  engine.close();
});

test("12. Financial reconciliation detects materialized balance drift", () => {
  const engine = makeFixture();
  engine.postTransfer({
    tenantId: "t_alpha",
    idempotencyKey: "recon-1",
    fromAccountId: "checking",
    toAccountId: "merchant",
    amountCents: 2500
  });

  // Inject rogue balance drift without a matching ledger entry
  engine.db
    .prepare("UPDATE accounts SET balance_cents = balance_cents + 1 WHERE tenant_id = 't_alpha' AND account_id = 'merchant'")
    .run();

  const check = engine.verifyIntegrity();
  assert.equal(check.ok, false);
  assert.equal(check.balanceMismatches.length, 1);
  assert.equal(check.balanceMismatches[0].account_id, "merchant");
  engine.close();
});

test("13. Tenant analytics rollup computes window rankings and catalog metrics accurately", () => {
  const engine = makeFixture();
  engine.postTransfer({
    tenantId: "t_alpha",
    idempotencyKey: "an-1",
    fromAccountId: "checking",
    toAccountId: "merchant",
    amountCents: 6000
  });
  engine.upsertProduct({
    tenantId: "t_alpha",
    sku: "P-1",
    name: "Plan A",
    priceCents: 2000
  });
  engine.upsertProduct({
    tenantId: "t_alpha",
    sku: "P-2",
    name: "Plan B",
    priceCents: 4000
  });

  const report = engine.getTenantAnalytics("t_alpha");
  assert.equal(report.summary.netZeroCheckCents, 0);
  assert.equal(report.rankedAccounts[0].account_id, "merchant");
  assert.equal(report.rankedAccounts[0].balance_cents, 6000);
  assert.equal(report.rankedAccounts[0].balance_rank, 1);
  assert.equal(report.rankedAccounts[1].account_id, "checking");
  assert.equal(report.rankedAccounts[1].balance_cents, 4000);
  assert.equal(report.catalogStats.totalProducts, 2);
  assert.equal(report.catalogStats.avgPriceCents, 3000);
  engine.close();
});

test("14. Online VACUUM INTO backup produces a clean, self-contained, integrity-verified restore file", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "meridian-capstone-"));
  const primaryPath = path.join(tmpDir, "primary.sqlite");
  const backupPath = path.join(tmpDir, "backup.sqlite");

  try {
    const primary = createDataEngine(primaryPath);
    primary.createTenant({ tenantId: "t_prod", name: "Prod Corp" });
    primary.createAccount({
      tenantId: "t_prod",
      accountId: "a1",
      name: "Operating",
      initialBalanceCents: 50000
    });
    primary.createAccount({
      tenantId: "t_prod",
      accountId: "a2",
      name: "Settlement",
      initialBalanceCents: 0
    });
    primary.postTransfer({
      tenantId: "t_prod",
      idempotencyKey: "bkp-tx-1",
      fromAccountId: "a1",
      toAccountId: "a2",
      amountCents: 12345,
      memo: "Pre-backup transfer"
    });

    const backupInfo = primary.backupToFile(backupPath);
    assert.ok(backupInfo.sizeBytes > 0);
    primary.close();

    // Open restored backup independently and verify balances + integrity
    const restored = createDataEngine(backupPath);
    assert.equal(restored.getAccount("t_prod", "a1").balance_cents, 37655);
    assert.equal(restored.getAccount("t_prod", "a2").balance_cents, 12345);
    const check = restored.verifyIntegrity();
    assert.equal(check.ok, true);
    assert.equal(check.auditChainValid, true);
    restored.close();
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("15. Query plans use composite and partial indexes rather than full table scans", () => {
  const engine = makeFixture();
  const planOutbox = engine.explainPlan(
    "SELECT event_id FROM outbox_events WHERE status = 'PENDING' ORDER BY created_at ASC LIMIT 10"
  );
  const planText = planOutbox.map((r) => r.detail).join(" | ");
  assert.match(planText, /idx_outbox_pending/);

  const planHistory = engine.explainPlan(
    "SELECT entry_id, amount_cents FROM ledger_entries WHERE tenant_id = ? AND account_id = ? ORDER BY entry_id DESC LIMIT 20",
    "t_alpha",
    "checking"
  );
  const histText = planHistory.map((r) => r.detail).join(" | ");
  assert.match(histText, /idx_ledger_entries_account_history/);
  engine.close();
});
