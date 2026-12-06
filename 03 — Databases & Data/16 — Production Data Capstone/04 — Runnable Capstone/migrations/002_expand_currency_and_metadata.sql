-- Migration 002: Safe Additive Expand Migration
-- Adds tenant risk_tier, account currency_code, normalized SKU column, and reporting indexes
-- without locking or breaking v1 readers/writers.

ALTER TABLE tenants
  ADD COLUMN risk_tier TEXT NOT NULL DEFAULT 'STANDARD'
  CHECK (risk_tier IN ('LOW', 'STANDARD', 'ELEVATED', 'HIGH'));

ALTER TABLE accounts
  ADD COLUMN currency_code TEXT NOT NULL DEFAULT 'USD'
  CHECK (length(currency_code) = 3);

ALTER TABLE products
  ADD COLUMN sku_normalized TEXT;

UPDATE products
SET sku_normalized = upper(trim(sku))
WHERE sku_normalized IS NULL;

CREATE INDEX IF NOT EXISTS idx_products_tenant_sku_norm
  ON products(tenant_id, sku_normalized);

CREATE INDEX IF NOT EXISTS idx_ledger_tx_tenant_created
  ON ledger_transactions(tenant_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_ledger_entries_tenant_dir_created
  ON ledger_entries(tenant_id, direction, created_at DESC);
