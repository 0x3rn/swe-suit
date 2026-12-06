export interface SqlDataset {
  id: string;
  label: string;
  pgSql: string;
  sqliteSql: string;
  samples: Array<{ label: string; pg: string; sqlite: string }>;
}

export const SQL_DATASETS: SqlDataset[] = [
  {
    id: "ecommerce",
    label: "E-Commerce Store",
    pgSql: `
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  plan TEXT NOT NULL DEFAULT 'free',
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  sku TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  price_cents INTEGER NOT NULL CHECK (price_cents > 0),
  stock INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  status TEXT NOT NULL,
  total_cents INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id),
  product_id INTEGER NOT NULL REFERENCES products(id),
  qty INTEGER NOT NULL CHECK (qty > 0),
  unit_price_cents INTEGER NOT NULL
);

INSERT INTO users (name, email, plan, metadata) VALUES
  ('Ada Lovelace', 'ada@example.com', 'pro', '{"country":"UK","tags":["vip","early-adopter"]}'),
  ('Grace Hopper', 'grace@example.com', 'enterprise', '{"country":"US","tags":["vip","speaker"]}'),
  ('Linus Torvalds', 'linus@example.com', 'pro', '{"country":"FI","tags":["kernel"]}'),
  ('Margaret Hamilton', 'margaret@example.com', 'free', '{"country":"US","tags":["apollo"]}');

INSERT INTO products (sku, title, category, price_cents, stock) VALUES
  ('BOOK-DDIA', 'Designing Data Systems', 'Books', 4900, 42),
  ('KEYB-MECH', 'Tactile Mechanical Keyboard', 'Hardware', 16500, 14),
  ('MON-4K', '27-inch Editorial Display', 'Hardware', 42000, 7),
  ('COURSE-PG', 'PostgreSQL Internals Handbook', 'Books', 3500, 120);

INSERT INTO orders (user_id, status, total_cents) VALUES
  (1, 'paid', 21400),
  (2, 'paid', 45500),
  (1, 'paid', 3500),
  (3, 'pending', 16500);

INSERT INTO order_items (order_id, product_id, qty, unit_price_cents) VALUES
  (1, 1, 1, 4900),
  (1, 2, 1, 16500),
  (2, 3, 1, 42000),
  (2, 4, 1, 3500),
  (3, 4, 1, 3500),
  (4, 2, 1, 16500);
`,
    sqliteSql: `
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  plan TEXT NOT NULL DEFAULT 'free',
  country TEXT NOT NULL
);

CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sku TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  price_cents INTEGER NOT NULL CHECK (price_cents > 0),
  stock INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id),
  status TEXT NOT NULL,
  total_cents INTEGER NOT NULL
);

INSERT INTO users (name, email, plan, country) VALUES
  ('Ada Lovelace', 'ada@example.com', 'pro', 'UK'),
  ('Grace Hopper', 'grace@example.com', 'enterprise', 'US'),
  ('Linus Torvalds', 'linus@example.com', 'pro', 'FI'),
  ('Margaret Hamilton', 'margaret@example.com', 'free', 'US');

INSERT INTO products (sku, title, category, price_cents, stock) VALUES
  ('BOOK-DDIA', 'Designing Data Systems', 'Books', 4900, 42),
  ('KEYB-MECH', 'Tactile Mechanical Keyboard', 'Hardware', 16500, 14),
  ('MON-4K', '27-inch Editorial Display', 'Hardware', 42000, 7),
  ('COURSE-PG', 'PostgreSQL Internals Handbook', 'Books', 3500, 120);

INSERT INTO orders (user_id, status, total_cents) VALUES
  (1, 'paid', 21400),
  (2, 'paid', 45500),
  (1, 'paid', 3500),
  (3, 'pending', 16500);
`,
    samples: [
      {
        label: "Top Customers (JOIN + GROUP BY)",
        pg: "SELECT u.name, u.plan, COUNT(o.id) AS orders, SUM(o.total_cents) AS spent_cents\nFROM users u\nJOIN orders o ON o.user_id = u.id\nWHERE o.status = 'paid'\nGROUP BY u.id, u.name, u.plan\nORDER BY spent_cents DESC;",
        sqlite: "SELECT u.name, u.plan, COUNT(o.id) AS orders, SUM(o.total_cents) AS spent_cents\nFROM users u\nJOIN orders o ON o.user_id = u.id\nWHERE o.status = 'paid'\nGROUP BY u.id, u.name, u.plan\nORDER BY spent_cents DESC;",
      },
      {
        label: "PostgreSQL JSONB Filter",
        pg: "SELECT name, plan, metadata->>'country' AS country, metadata->'tags' AS tags\nFROM users\nWHERE metadata->'tags' ? 'vip';",
        sqlite: "SELECT name, plan, country\nFROM users\nWHERE plan IN ('pro', 'enterprise')\nORDER BY name;",
      },
      {
        label: "Window Rank by Category",
        pg: "SELECT category, title, price_cents,\n  RANK() OVER (PARTITION BY category ORDER BY price_cents DESC) AS price_rank\nFROM products;",
        sqlite: "SELECT category, title, price_cents,\n  RANK() OVER (PARTITION BY category ORDER BY price_cents DESC) AS price_rank\nFROM products;",
      },
      {
        label: "Insert & Return New Row",
        pg: "INSERT INTO products (sku, title, category, price_cents, stock)\nVALUES ('MUG-DEV', 'Ceramic Studio Mug', 'Gear', 1800, 60)\nRETURNING id, sku, title, price_cents;",
        sqlite: "INSERT INTO products (sku, title, category, price_cents, stock)\nVALUES ('MUG-DEV', 'Ceramic Studio Mug', 'Gear', 1800, 60);\nSELECT * FROM products ORDER BY id DESC LIMIT 3;",
      },
    ],
  },
  {
    id: "ledger",
    label: "Multi-Tenant Banking Ledger",
    pgSql: `
CREATE TABLE accounts (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  owner_name TEXT NOT NULL,
  currency TEXT NOT NULL,
  balance_cents INTEGER NOT NULL CHECK (balance_cents >= 0)
);

CREATE TABLE transfers (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  from_account_id TEXT NOT NULL REFERENCES accounts(id),
  to_account_id TEXT NOT NULL REFERENCES accounts(id),
  amount_cents INTEGER NOT NULL CHECK (amount_cents > 0),
  idempotency_key TEXT NOT NULL UNIQUE
);

INSERT INTO accounts VALUES
  ('acc_1', 'tenant_alpha', 'Ada Treasury', 'USD', 7500),
  ('acc_2', 'tenant_alpha', 'Grace Escrow', 'USD', 2500),
  ('acc_3', 'tenant_beta', 'Linus Ops', 'USD', 14000),
  ('acc_4', 'tenant_beta', 'EU Reserve', 'EUR', 9000);

INSERT INTO transfers VALUES
  ('tx_1', 'tenant_alpha', 'acc_1', 'acc_2', 2500, 'idem-001');
`,
    sqliteSql: `
CREATE TABLE accounts (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  owner_name TEXT NOT NULL,
  currency TEXT NOT NULL,
  balance_cents INTEGER NOT NULL CHECK (balance_cents >= 0)
);

CREATE TABLE transfers (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  from_account_id TEXT NOT NULL REFERENCES accounts(id),
  to_account_id TEXT NOT NULL REFERENCES accounts(id),
  amount_cents INTEGER NOT NULL CHECK (amount_cents > 0),
  idempotency_key TEXT NOT NULL UNIQUE
);

INSERT INTO accounts VALUES
  ('acc_1', 'tenant_alpha', 'Ada Treasury', 'USD', 7500),
  ('acc_2', 'tenant_alpha', 'Grace Escrow', 'USD', 2500),
  ('acc_3', 'tenant_beta', 'Linus Ops', 'USD', 14000),
  ('acc_4', 'tenant_beta', 'EU Reserve', 'EUR', 9000);

INSERT INTO transfers VALUES
  ('tx_1', 'tenant_alpha', 'acc_1', 'acc_2', 2500, 'idem-001');
`,
    samples: [
      {
        label: "Tenant USD Balances",
        pg: "SELECT tenant_id, currency, SUM(balance_cents) AS total_cents\nFROM accounts\nGROUP BY tenant_id, currency\nORDER BY total_cents DESC;",
        sqlite: "SELECT tenant_id, currency, SUM(balance_cents) AS total_cents\nFROM accounts\nGROUP BY tenant_id, currency\nORDER BY total_cents DESC;",
      },
      {
        label: "Verify CHECK Constraint",
        pg: "UPDATE accounts SET balance_cents = -100 WHERE id = 'acc_1';",
        sqlite: "UPDATE accounts SET balance_cents = -100 WHERE id = 'acc_1';",
      },
    ],
  },
];

export type MongoCollections = Record<string, Record<string, unknown>[]>;

export function createInitialMongoCollections(): MongoCollections {
  return {
    users: [
      { _id: "u1", name: "Ada Lovelace", role: "admin", plan: "pro", country: "UK", skills: ["math", "algorithms", "python"], score: 96 },
      { _id: "u2", name: "Grace Hopper", role: "staff", plan: "enterprise", country: "US", skills: ["compilers", "sql", "cobol"], score: 99 },
      { _id: "u3", name: "Linus Torvalds", role: "maintainer", plan: "pro", country: "FI", skills: ["c", "linux", "git"], score: 94 },
      { _id: "u4", name: "Margaret Hamilton", role: "architect", plan: "free", country: "US", skills: ["systems", "testing", "reliability"], score: 98 },
    ],
    orders: [
      { _id: "o1", userId: "u1", status: "paid", currency: "USD", totalCents: 21400, items: [{ sku: "BOOK-DDIA", qty: 1 }, { sku: "KEYB-MECH", qty: 1 }] },
      { _id: "o2", userId: "u2", status: "paid", currency: "USD", totalCents: 45500, items: [{ sku: "MON-4K", qty: 1 }] },
      { _id: "o3", userId: "u1", status: "paid", currency: "USD", totalCents: 3500, items: [{ sku: "COURSE-PG", qty: 1 }] },
      { _id: "o4", userId: "u3", status: "pending", currency: "EUR", totalCents: 16500, items: [{ sku: "KEYB-MECH", qty: 1 }] },
    ],
    products: [
      { _id: "p1", sku: "BOOK-DDIA", title: "Designing Data Systems", category: "Books", priceCents: 4900, stock: 42 },
      { _id: "p2", sku: "KEYB-MECH", title: "Tactile Mechanical Keyboard", category: "Hardware", priceCents: 16500, stock: 14 },
      { _id: "p3", sku: "MON-4K", title: "27-inch Editorial Display", category: "Hardware", priceCents: 42000, stock: 7 },
      { _id: "p4", sku: "COURSE-PG", title: "PostgreSQL Internals Handbook", category: "Books", priceCents: 3500, stock: 120 },
    ],
  };
}
