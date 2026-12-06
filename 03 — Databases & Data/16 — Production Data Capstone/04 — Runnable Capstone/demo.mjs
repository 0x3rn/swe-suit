import { createDataEngine } from "./engine.mjs";

const engine = createDataEngine(":memory:");

console.log("=== Meridian Ledger & Commerce — Production Data Engine Demo ===");
console.log("Applied migrations:", engine.migrationSummary.newlyApplied.join(", "));

// 1. Provision Tenant & Accounts
engine.createTenant({ tenantId: "acme", name: "Acme Cloud Commerce", riskTier: "LOW" });
engine.createAccount({
  tenantId: "acme",
  accountId: "cust_wallet",
  name: "Customer Wallet",
  accountType: "ASSET",
  initialBalanceCents: 25000 // $250.00
});
engine.createAccount({
  tenantId: "acme",
  accountId: "merchant_rev",
  name: "Merchant Revenue",
  accountType: "REVENUE",
  initialBalanceCents: 0
});

// 2. Seed Catalog & Run FTS5 BM25 Search
engine.upsertProduct({
  tenantId: "acme",
  sku: "MER-LEDGER-PRO",
  name: "Meridian Enterprise Ledger Node",
  description: "High-throughput double-entry financial ledger cluster with WAL replication",
  category: "infrastructure",
  priceCents: 14900
});
engine.upsertProduct({
  tenantId: "acme",
  sku: "MER-SEARCH-01",
  name: "Meridian Vector & FTS5 Search Appliance",
  description: "Low-latency full-text BM25 retrieval appliance for multi-tenant catalogs",
  category: "search",
  priceCents: 9900
});

const searchHits = engine.searchProducts("acme", "ledger financial");
console.log("\n[FTS5 BM25 Search] Query='ledger financial':");
for (const hit of searchHits) {
  console.log(`  - ${hit.sku} | ${hit.name} ($${(hit.price_cents / 100).toFixed(2)}) score=${hit.rank_score.toFixed(3)}`);
}

// 3. Execute Idempotent Double-Entry Transfer & Replay
const tx1 = engine.postTransfer({
  tenantId: "acme",
  idempotencyKey: "order-9001-pay",
  fromAccountId: "cust_wallet",
  toAccountId: "merchant_rev",
  amountCents: 14900,
  memo: "Purchase MER-LEDGER-PRO"
});
const tx1Replay = engine.postTransfer({
  tenantId: "acme",
  idempotencyKey: "order-9001-pay",
  fromAccountId: "cust_wallet",
  toAccountId: "merchant_rev",
  amountCents: 14900,
  memo: "Purchase MER-LEDGER-PRO"
});

console.log("\n[Double-Entry Transfer]");
console.log(`  txId=${tx1.txId} replayed(1st)=${tx1.replayed} replayed(2nd)=${tx1Replay.replayed}`);
console.log(`  Customer Wallet Balance: $${(tx1.fromBalanceCents / 100).toFixed(2)}`);
console.log(`  Merchant Revenue Balance: $${(tx1.toBalanceCents / 100).toFixed(2)}`);

// 4. Relay Transactional Outbox
const published = [];
const relayStats = await engine.relayOutboxBatch(async (evt) => {
  published.push(`${evt.eventType}:${evt.aggregateId}`);
}, { consumerName: "webhook-dispatcher" });
console.log("\n[Transactional Outbox Relay]");
console.log(`  Delivered=${relayStats.delivered} Skipped=${relayStats.skipped} Events=${JSON.stringify(published)}`);

// 5. Tenant Analytics Rollup
const analytics = engine.getTenantAnalytics("acme");
console.log("\n[Tenant Analytics Rollup]");
console.log(`  Total Transactions=${analytics.summary.totalTransactions} Gross Volume=$${(analytics.summary.grossCreditCents / 100).toFixed(2)} NetZeroCheck=${analytics.summary.netZeroCheckCents}`);
for (const acct of analytics.rankedAccounts) {
  console.log(`  #${acct.balance_rank} ${acct.account_id} (${acct.account_type}) balance=$${(acct.balance_cents / 100).toFixed(2)} entries=${acct.entry_count}`);
}

// 6. Financial & Cryptographic Integrity Audit
const integrity = engine.verifyIntegrity();
console.log("\n[Integrity & Audit Hash-Chain Verification]");
console.log(`  PASS=${integrity.ok} | checkedTx=${integrity.checkedTransactions} | checkedAccounts=${integrity.checkedAccounts} | auditChainValid=${integrity.auditChainValid} (${integrity.checkedAuditRows} rows)`);

engine.close();
