# Module 11 — Security, Privacy & Threat Foundations

A complete, zero-setup, 100% offline learning hub teaching defensive software engineering, applied cryptography, identity & access control, OWASP web vulnerability defense, supply-chain security, privacy by design, and incident response in plain English.

## What Is Inside

- **`index.html`** — Visual module dashboard linking all lessons, the Interactive Arcade, Interview Prep banks, and documentation.
- **`01 — Core Lessons/`** — 10 progressive plain-English lessons (`1.` through `10.`) styled with `sec-styles.css`, each including a live interactive browser simulator:
  1. `1. securityMindsetCiaTriadLeastPrivilegeAndDefenseInDepth.html` — CIA Triad, Trust Boundaries, Attack Surface, Least Privilege, Fail-Closed Defaults, Defense in Depth, Zero Trust + *Trust-Boundary Analyzer*
  2. `2. threatModelingStrideAttackTreesAndRiskAssessment.html` — 4-Question Threat Modeling, STRIDE, DFDs, Attack Trees, Pragmatic CVSS Risk Triage + *STRIDE Generator*
  3. `3. cryptographyFoundationsHashingEncryptionSigningAndKeyManagement.html` — Encoding vs Hashing vs Argon2id vs AEAD, Symmetric vs Asymmetric, HMAC vs Ed25519, Nonces, KMS & Key Rotation + *Crypto Primitive Selector*
  4. `4. authenticationPasswordsMfaPasskeysSessionsAndOauth2.html` — AuthN vs AuthZ, Argon2id/Salt/Pepper, SMS vs TOTP vs FIDO2 Passkeys, Stateful Sessions vs JWTs, OAuth 2.0 + OIDC + PKCE + *Auth Flow Visualizer*
  5. `5. authorizationRbacAbacIdorBolaAndMultiTenantIsolation.html` — RBAC/ABAC/ReBAC, BOLA/IDOR, Horizontal vs Vertical Escalation, Mass Assignment, Multi-Tenant Postgres RLS + *Authorization & IDOR Tester*
  6. `6. injectionDefensesSqlCommandXssSstiAndPathTraversal.html` — Separating Code from Data: Parameterized SQL, `execFile` Array Args, Stored/Reflected/DOM XSS, CSP Nonces, SSTI, Path Traversal + *Injection vs Safe Lab*
  7. `7. webAttacksCsrfSsrfClickjackingOpenRedirectsAndCors.html` — CSRF (`SameSite=Lax`, tokens, `Origin`), SSRF (blocking private CIDRs & `169.254.169.254`, DNS rebinding), Clickjacking, Open Redirects, CORS + *SSRF & CSRF Simulator*
  8. `8. secretsManagementSupplyChainAndSecureSoftwareLifecycle.html` — Zero Secrets in Git, `gitleaks`, OIDC CI Tokens, Lockfiles/SBOMs/Typosquatting, SAST/DAST/SCA, Revoke → Audit → Scrub + *Secret Leak Playbook*
  9. `9. privacyByDesignPiiDataMinimizationGdprAndLoggingSafety.html` — PII/Personal Data, Data Minimization, At Rest vs In Transit, GDPR Right to Erasure & Crypto-Shredding, Safe Logging + *PII Log Redactor*
  10. `10. securityHeadersRateLimitingMonitoringAndIncidentResponse.html` — HSTS, CSP, `nosniff`, `Referrer-Policy`, Rate Limiting, Audit Logs, `security.txt`, Blameless Postmortems + *HTTP Security Header Grader*
- **`02 — Practice & Challenges/interactive-sec-challenges.html`** — 3-tab offline Security Arcade (20-Question Mastery Quiz, 10-Level OWASP Vulnerability Hunt, and Live Threat/Header/Crypto Toolkit).
- **`03 — Interview Prep/`** — 200 structured interview Q&As in CommonJS format (`1. SecurityFoundationsBasic.js` for Q1–Q100 and `2. SecurityFoundationsAdvanced.js` for Q101–Q200).
- **`AUDIT.md`** — Full syllabus coverage verification matrix.

## How to Study (Zero Setup)

1. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari) — no server, build step, or internet connection required.
2. Read Lessons 1 through 10 in order, experimenting with every interactive lab to see both vulnerable and hardened behavior firsthand.
3. Complete all three tabs in `02 — Practice & Challenges/interactive-sec-challenges.html`.
4. Drill the 200 interview questions directly in Node.js or your code editor:
   ```bash
   node -e "const b = require('./03 — Interview Prep/1. SecurityFoundationsBasic.js'); console.log(b.length, b[0]);"
   ```
