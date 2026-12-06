# 12 — Data Security, Backups, Recovery & Governance

A complete, 100% offline production curriculum inside **03 — Databases & Data** covering database defense-in-depth, cryptography & KMS envelope encryption, breach prevention, ransomware-proof backups, disaster recovery (RPO/RTO/PITR), tamper-evident audit logging, privacy compliance (GDPR/CCPA/HIPAA/PCI-DSS), and enterprise data governance.

## Module Structure

- `index.html` — Module Hub page linking all 8 lessons, the interactive arcade, both interview banks, `README.md`, and `AUDIT.md`.
- `01 — Core Lessons/data-security-styles.css` — Shared **Security Slate & Crimson Steel** theme stylesheet (`#991b1b` primary, `#dc2626` mid, `#450a0a` dark, `#fee2e2` soft).
- `01 — Core Lessons/` — 8 comprehensive interactive HTML lessons (each with plain-English mental models, production SQL/configs, comparison tables, callouts, and an interactive vanilla-JS lab).
- `02 — Practice & Challenges/interactive-data-security-challenges.html` — Multi-mode Interactive Arcade (20-question mastery quiz, 10-level breach & DR incident bug hunt, and a 6-pattern production hardening blueprint generator).
- `03 — Interview Prep/1. DataSecurityBasic.js` — 100 Basic & Core interview Q&As (`Q1–Q100`).
- `03 — Interview Prep/2. DataSecurityAdvanced.js` — 100 Senior & Staff interview Q&As (`Q101–Q200`).
- `AUDIT.md` — Automated self-verification report.

## Complete Topic Checklist

- [x] **Lesson 01 — Defense in Depth**: Zero public DB ports (VPC private subnets, AWS PrivateLink / GCP Cloud SQL Auth Proxy), TLS 1.3 + `sslmode=verify-full` & mTLS, SCRAM-SHA-256, least-privilege role separation (`app_rw`, `app_ro`, `migrator`, `backup_ro`), revoking `PUBLIC` schema create, ephemeral IAM/OIDC auth tokens & zero-downtime dual-user secret rotation. *(Lab: DB Role & Network Hardening Auditor)*
- [x] **Lesson 02 — Encryption, KMS, Hashing & Tokenization**: Encryption at rest (volume/TDE) vs in transit vs application-level, Envelope Encryption (KMS KEK + DEK + AES-256-GCM + AAD + unique nonces), keyed HMAC-SHA256 blind indexes, Argon2id/scrypt password hashing (never encrypt passwords), and PCI/PII tokenization vaults. *(Lab: Envelope Encryption Flow Visualizer)*
- [x] **Lesson 03 — Preventing Breaches**: Parameterized queries & static allowlists for dynamic `ORDER BY` identifiers, NoSQL operator injection (`{ "$ne": null }`), broken tenant isolation / IDOR & forced PostgreSQL Row-Level Security (RLS) with PgBouncer-safe transaction-local `set_config(..., true)`, preventing secret leaks in slow-query logs, and automated clean-room PII anonymization before staging restores. *(Lab: Injection & Breach Vector Analyzer)*
- [x] **Lesson 04 — Backup Strategies & 3-2-1-1-0**: Logical dumps (`pg_dump`/`mysqldump`) vs physical base backups (`pgBackRest`/`Percona XtraBackup`) + continuous WAL/binlog archiving, cloud disk/EBS snapshots & lazy hydration, and the ransomware-resilient **3-2-1-1-0** rule (cross-account S3 Object Lock Compliance Mode + zero restore errors). *(Lab: Backup Strategy & Cost Modeler)*
- [x] **Lesson 05 — Disaster Recovery, RPO/RTO & PITR**: Defining RPO vs RTO, Point-in-Time Recovery (PITR) with `recovery_target_action = 'pause'` to rewind accidental `DROP TABLE`, cross-region DR topologies (Backup & Restore, Pilot Light, Warm Standby, Active-Active), split-brain fencing, and automated quarterly restore drills. *(Lab: RPO/RTO Architecture Planner)*
- [x] **Lesson 06 — Audit Logging & Hash Chains**: High-signal `pgaudit` (DDL, role grants, object-level PII table reads with `log_parameter = off`), WORM immutable SIEM storage (S3 Object Lock), cryptographic SHA-256 tamper-evident hash chains with external anchoring, and anomalous mass-exfiltration detection. *(Lab: Audit Log Hash-Chain Verifier)*
- [x] **Lesson 07 — Privacy & Compliance**: GDPR Article 17 Right to Erasure vs immutable backups solved via **Crypto-Shredding** + PII-free Erasure Tombstone Registries, statutory tax retention separation, data minimization, CCPA/CPRA opt-out propagation, HIPAA PHI & BAA/audit requirements, PCI-DSS v4.0 scope reduction via PSP tokenization (never store CVV), and regional cell data residency. *(Lab: Compliance & Erasure Pattern Picker)*
- [x] **Lesson 08 — Data Governance & Lineage**: 4-tier Data Classification (`Public`, `Internal`, `Confidential`, `Restricted/PII`), automated TTL retention via non-blocking `DETACH PARTITION ... CONCURRENTLY` + `DROP TABLE`, Schema Registries & CI-enforced Data Contracts, column-level Data Lineage (OLTP → CDC → Warehouse → BI), and modern Data Catalogs (DataHub, OpenMetadata). *(Lab: Data Classification & Retention Matrix)*
