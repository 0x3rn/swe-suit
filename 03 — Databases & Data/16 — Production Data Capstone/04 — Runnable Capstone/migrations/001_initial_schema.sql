-- Migration 001: Meridian Ledger & Commerce Initial Production Schema
-- Enforces multi-tenant isolation via composite foreign keys, double-entry zero-sum invariants,
-- FTS5 catalog search synced by triggers, idempotency keys, transactional outbox, and hash-chained audit log.

CREATE TABLE tenants (
  tenant_id   TEXT PRIMARY KEY,
  name        TEXT NOT NULL CHECK (length(trim(name)) > 0),
  status      TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'SUSPENDED')),
  created_at  TEXT NOT NULL
) STRICT;

CREATE TABLE accounts (
  account_id      TEXT NOT NULL,
  tenant_id       TEXT NOT NULL,
  name            TEXT NOT NULL CHECK (length(trim(name)) > 0),
  account_type    TEXT NOT NULL CHECK (account_type IN ('ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE')),
  allow_overdraft INTEGER NOT NULL DEFAULT 0 CHECK (allow_overdraft IN (0, 1)),
  balance_cents   INTEGER NOT NULL DEFAULT 0,
  version         INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
  created_at      TEXT NOT NULL,
  PRIMARY KEY (tenant_id, account_id),
  FOREIGN KEY (tenant_id) REFERENCES tenants(tenant_id),
  CHECK (allow_overdraft = 1 OR balance_cents >= 0)
) STRICT;

CREATE INDEX idx_accounts_tenant_type
  ON accounts(tenant_id, account_type, account_id);

CREATE TABLE ledger_transactions (
  tx_id           TEXT NOT NULL,
  tenant_id       TEXT NOT NULL,
  idempotency_key TEXT NOT NULL,
  memo            TEXT NOT NULL DEFAULT '',
  status          TEXT NOT NULL DEFAULT 'POSTED' CHECK (status IN ('POSTED', 'REVERSED')),
  created_at      TEXT NOT NULL,
  PRIMARY KEY (tenant_id, tx_id),
  UNIQUE (tenant_id, idempotency_key),
  FOREIGN KEY (tenant_id) REFERENCES tenants(tenant_id)
) STRICT;

CREATE TABLE ledger_entries (
  entry_id      INTEGER PRIMARY KEY AUTOINCREMENT,
  tenant_id     TEXT NOT NULL,
  tx_id         TEXT NOT NULL,
  account_id    TEXT NOT NULL,
  direction     TEXT NOT NULL CHECK (direction IN ('DEBIT', 'CREDIT')),
  amount_cents  INTEGER NOT NULL CHECK (amount_cents <> 0),
  created_at    TEXT NOT NULL,
  CHECK (
    (direction = 'DEBIT'  AND amount_cents < 0) OR
    (direction = 'CREDIT' AND amount_cents > 0)
  ),
  FOREIGN KEY (tenant_id, tx_id)      REFERENCES ledger_transactions(tenant_id, tx_id),
  FOREIGN KEY (tenant_id, account_id) REFERENCES accounts(tenant_id, account_id)
) STRICT;

CREATE INDEX idx_ledger_entries_tx
  ON ledger_entries(tenant_id, tx_id);

CREATE INDEX idx_ledger_entries_account_history
  ON ledger_entries(tenant_id, account_id, entry_id DESC);

CREATE TABLE idempotency_keys (
  tenant_id       TEXT NOT NULL,
  idempotency_key TEXT NOT NULL,
  request_hash    TEXT NOT NULL,
  status_code     INTEGER NOT NULL DEFAULT 201,
  response_json   TEXT NOT NULL,
  created_at      TEXT NOT NULL,
  PRIMARY KEY (tenant_id, idempotency_key),
  FOREIGN KEY (tenant_id) REFERENCES tenants(tenant_id)
) STRICT;

CREATE TABLE products (
  product_id   INTEGER PRIMARY KEY AUTOINCREMENT,
  tenant_id    TEXT NOT NULL,
  sku          TEXT NOT NULL CHECK (length(trim(sku)) > 0),
  name         TEXT NOT NULL CHECK (length(trim(name)) > 0),
  description  TEXT NOT NULL DEFAULT '',
  category     TEXT NOT NULL DEFAULT 'general',
  price_cents  INTEGER NOT NULL CHECK (price_cents >= 0),
  active       INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
  created_at   TEXT NOT NULL,
  updated_at   TEXT NOT NULL,
  UNIQUE (tenant_id, sku),
  FOREIGN KEY (tenant_id) REFERENCES tenants(tenant_id)
) STRICT;

CREATE INDEX idx_products_tenant_active
  ON products(tenant_id, active, category, price_cents);

CREATE VIRTUAL TABLE products_fts USING fts5(
  name,
  description,
  category,
  sku,
  content='products',
  content_rowid='product_id',
  tokenize='porter unicode61'
);

CREATE TRIGGER products_ai AFTER INSERT ON products BEGIN
  INSERT INTO products_fts(rowid, name, description, category, sku)
  VALUES (new.product_id, new.name, new.description, new.category, new.sku);
END;

CREATE TRIGGER products_ad AFTER DELETE ON products BEGIN
  INSERT INTO products_fts(products_fts, rowid, name, description, category, sku)
  VALUES ('delete', old.product_id, old.name, old.description, old.category, old.sku);
END;

CREATE TRIGGER products_au AFTER UPDATE ON products BEGIN
  INSERT INTO products_fts(products_fts, rowid, name, description, category, sku)
  VALUES ('delete', old.product_id, old.name, old.description, old.category, old.sku);
  INSERT INTO products_fts(rowid, name, description, category, sku)
  VALUES (new.product_id, new.name, new.description, new.category, new.sku);
END;

CREATE TABLE outbox_events (
  event_id       TEXT PRIMARY KEY,
  tenant_id      TEXT NOT NULL,
  aggregate_type TEXT NOT NULL,
  aggregate_id   TEXT NOT NULL,
  event_type     TEXT NOT NULL,
  payload_json   TEXT NOT NULL,
  status         TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'PUBLISHED', 'FAILED')),
  attempts       INTEGER NOT NULL DEFAULT 0 CHECK (attempts >= 0),
  created_at     TEXT NOT NULL,
  published_at   TEXT,
  FOREIGN KEY (tenant_id) REFERENCES tenants(tenant_id)
) STRICT;

CREATE INDEX idx_outbox_pending
  ON outbox_events(created_at ASC, event_id ASC)
  WHERE status = 'PENDING';

CREATE TABLE processed_events (
  consumer_name TEXT NOT NULL,
  event_id      TEXT NOT NULL,
  processed_at  TEXT NOT NULL,
  PRIMARY KEY (consumer_name, event_id)
) STRICT;

CREATE TABLE audit_log (
  seq          INTEGER PRIMARY KEY AUTOINCREMENT,
  tenant_id    TEXT NOT NULL,
  actor        TEXT NOT NULL,
  action       TEXT NOT NULL,
  entity_type  TEXT NOT NULL,
  entity_id    TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  prev_hash    TEXT NOT NULL CHECK (length(prev_hash) = 64),
  entry_hash   TEXT NOT NULL CHECK (length(entry_hash) = 64),
  created_at   TEXT NOT NULL,
  FOREIGN KEY (tenant_id) REFERENCES tenants(tenant_id)
) STRICT;

CREATE INDEX idx_audit_log_tenant_seq
  ON audit_log(tenant_id, seq DESC);
