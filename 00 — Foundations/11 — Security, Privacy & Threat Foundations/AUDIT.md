# Module 11 Audit — Security, Privacy & Threat Foundations

This audit verifies 100% syllabus coverage, technical accuracy against modern engineering standards (OWASP Top 10 / API Top 10, NIST SP 800-63B / 800-207, RFC 9116, FIDO2/WebAuthn, OAuth 2.0 + OIDC + PKCE, GDPR), and structural completeness across all deliverables.

## Deliverable Inventory

| Deliverable | Path | Verification Target |
| :--- | :--- | :--- |
| Module Dashboard | `index.html` | Theme `#7f1d1d`/`#dc2626`/`#991b1b`, stats row, valid links to all 10 lessons, Arcade, Q&As, docs |
| Shared Stylesheet | `01 — Core Lessons/sec-styles.css` | Responsive layout, accessible contrast, balanced `{}` braces |
| 10 Core Lessons | `01 — Core Lessons/1. ...html` to `10. ...html` | Plain-English prose, diagrams, tables, pitfalls, working inline JS lab, Prev/Dashboard/Next nav |
| Practice Arcade | `02 — Practice & Challenges/interactive-sec-challenges.html` | 20-Q Mastery Quiz, 10-Level OWASP Bug Hunt, 3-in-1 Live Toolkit |
| Basic Interview Prep | `03 — Interview Prep/1. SecurityFoundationsBasic.js` | 100 structured Q&As (`id: 1..100`, `topic`, `question`, `answer`) |
| Advanced Interview Prep | `03 — Interview Prep/2. SecurityFoundationsAdvanced.js` | 100 structured Q&As (`id: 101..200`, `topic`, `question`, `answer`) |
| Study Guide & Audit | `README.md`, `AUDIT.md` | Clear offline study path & syllabus coverage matrix |

## Syllabus Coverage Matrix (100%)

| # | Domain & Required Concepts | Core Lesson | Interactive Lab | Arcade Coverage | Interview Prep |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | CIA Triad, Trust Boundaries, Attack Surface, Least Privilege, Fail-Closed vs Fail-Open, Defense in Depth, Zero Trust | Lesson 1 | Trust-Boundary & Defense-in-Depth Analyzer | Quiz Q1–Q2, Arena L3 | Basic Q1–10, Adv Q101–110 |
| 2 | STRIDE, 4-Question Framework, Data Flow Diagrams, Assets/Threats/Vulnerabilities/Risk, Attack Trees, CVSS & Pragmatic Triage | Lesson 2 | STRIDE Threat Model & Risk Triage Generator | Quiz Q3–Q4, Toolkit STRIDE Mapper | Basic Q11–20, Adv Q111–120 |
| 3 | Encoding vs SHA-256 vs Argon2id vs AEAD (AES-GCM/XChaCha20), Symmetric vs Asymmetric (Ed25519/ECDSA/RSA), HMAC, Nonces/IVs, KMS & Rotation | Lesson 3 | "Which Crypto Primitive?" Selector | Quiz Q5–Q6, Arena L7, Toolkit Crypto Selector | Basic Q21–30, Adv Q121–130 |
| 4 | AuthN vs AuthZ, Argon2id + Salt + Pepper, SMS vs TOTP vs WebAuthn/FIDO2 Passkeys, Stateful Sessions vs JWTs, OAuth 2.0 + OIDC + PKCE | Lesson 4 | Auth Strategy & Passkey / OAuth PKCE Visualizer | Quiz Q7–Q8 | Basic Q31–40, Adv Q131–140 |
| 5 | RBAC vs ABAC vs ReBAC (Zanzibar), OWASP API #1 BOLA/IDOR, Horizontal vs Vertical Escalation, Mass Assignment, Multi-Tenant Postgres RLS | Lesson 5 | Authorization & IDOR / Multi-Tenant Access Tester | Quiz Q9–Q10, Arena L2 & L8 | Basic Q41–50, Adv Q141–150 |
| 6 | Code/Data Separation, Parameterized SQL, `execFile` Array Args, Stored/Reflected/DOM XSS, Context Escaping, CSP Nonces, SSTI, Path Traversal & Uploads | Lesson 6 | Injection vs. Safe Parameterization Simulator | Quiz Q11–Q12, Arena L1 & L4 | Basic Q51–60, Adv Q151–160 |
| 7 | CSRF (`SameSite=Lax`, tokens, `Origin`), SSRF (Private CIDRs, `169.254.169.254`, DNS Rebinding, IMDSv2), Clickjacking (`frame-ancestors`), Open Redirects, CORS | Lesson 7 | SSRF URL Inspector & CSRF Defense Simulator | Quiz Q13–Q15, Arena L5, L6 & L10 | Basic Q61–70, Adv Q161–170 |
| 8 | Zero Secrets in Git, `gitleaks`, OIDC CI Tokens, Dependency CVEs/SBOMs/Typosquatting, Lockfile Pinning, SAST/DAST/SCA, Revoke → Audit → Scrub | Lesson 8 | Secret Leak Incident Response Playbook Simulator | Quiz Q16–Q17 | Basic Q71–80, Adv Q171–180 |
| 9 | PII & Personal Data, Data Minimization & Purpose Limitation, At Rest vs In Transit, Retention & GDPR Erasure (Crypto-Shredding), Log/Tracker Redaction | Lesson 9 | PII & Secret Log Redaction Auditor | Quiz Q18–Q19, Arena L9 | Basic Q81–90, Adv Q181–190 |
| 10 | HSTS, Strict CSP, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, Rate Limiting, Audit Logs, `security.txt`, NIST IR & Blameless Postmortems | Lesson 10 | Live HTTP Security Header Grader | Quiz Q20, Toolkit Header Generator | Basic Q91–100, Adv Q191–200 |
