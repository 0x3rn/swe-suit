# Module 11 Audit — Security, Privacy & Threat Foundations

## Purpose and scope of this audit

This audit describes the state of the rewritten lesson set, the corrections made during the rewrite, and the topics that remain out of scope. It is not a certification and does not claim complete coverage of security engineering.

The revision rewrote the 10 core lessons, `index.html`, `README.md`, and this file, and added `PROJECT.md`. The shared stylesheet, the practice arcade, and the two interview banks were not rewritten. Their content and internal numbering remain as they were.

## Deliverable inventory

| Deliverable | Path | Status in this revision |
| :--- | :--- | :--- |
| Module dashboard | `index.html` | Rewritten; links preserved; copy made neutral and accurate |
| Shared stylesheet | `01 — Core Lessons/sec-styles.css` | Unchanged |
| 10 core lessons | `01 — Core Lessons/1. ...html` through `10. ...html` | Rewritten in the standard structure |
| Practice arcade | `02 — Practice & Challenges/interactive-sec-challenges.html` | Unchanged |
| Basic interview bank | `03 — Interview Prep/1. SecurityFoundationsBasic.js` | Unchanged; 100 entries confirmed |
| Advanced interview bank | `03 — Interview Prep/2. SecurityFoundationsAdvanced.js` | Unchanged; 100 entries confirmed |
| Study guide | `README.md` | Rewritten |
| Project brief | `PROJECT.md` | Added |
| This audit | `AUDIT.md` | Rewritten |

## Coverage matrix

Coverage is scoped to the module title. Each row names the lesson that introduces the topic, the lab that demonstrates it, and the main authorities cited.

| Domain | Lesson | Browser lab | Main references |
| :--- | :--- | :--- | :--- |
| Security properties, trust boundaries, attack surface, least privilege, fail-closed defaults, defense in depth, zero trust | 1 | Trust-boundary and defense-in-depth analyzer | OWASP Top Ten, NIST SP 800-207, NIST SP 800-53, Saltzer and Schroeder |
| Threat modeling, STRIDE, data flow diagrams, attack trees, CVSS, KEV, EPSS | 2 | STRIDE threat model and risk triage generator | OWASP Threat Modeling, Microsoft STRIDE, FIRST CVSS and EPSS, CISA KEV, NIST SP 800-30 |
| Encoding, hashing, password hashing, AEAD, nonces, HMAC, signatures, key management | 3 | Cryptographic primitive selector | OWASP Password Storage, RFC 9106, RFC 2104, RFC 8032, RFC 8439, NIST SP 800-38D, SP 800-57 |
| Password policy, MFA, WebAuthn passkeys, sessions, JWTs, OAuth 2.0, OIDC, PKCE | 4 | Passkey and PKCE flow visualizer | NIST SP 800-63B, OWASP Authentication, W3C WebAuthn, RFC 6749, RFC 7636, OpenID Connect Core, RFC 9700 |
| RBAC, ABAC, ReBAC, BOLA/IDOR, horizontal and vertical escalation, mass assignment, RLS | 5 | Authorization and multi-tenant access tester | OWASP A01, OWASP API Security Top 10, PostgreSQL row security, NIST SP 800-162 |
| SQL, command, XSS, SSTI, path traversal, CSP nonces | 6 | Injection versus safe parameterization simulator | OWASP injection, XSS, CSP, path traversal and SSTI cheat sheets, MDN CSP |
| CSRF, SSRF, clickjacking, open redirects, CORS | 7 | SSRF URL inspector and CSRF defense simulator | OWASP CSRF, SSRF, clickjacking and redirect cheat sheets, MDN CORS and SameSite, WHATWG Fetch, AWS IMDS documentation |
| Secrets, OIDC CI credentials, lockfiles, SBOMs, SAST, DAST, SCA, leak response | 8 | Secret leak incident response simulator | OWASP Secrets Management, GitHub OIDC, NIST SP 800-218, SLSA, CISA SBOM, SPDX, CycloneDX, OSV |
| Personal data, minimization, purpose limitation, retention, erasure, crypto-shredding, logging safety | 9 | PII and secret log redaction auditor | GDPR, EDPB, NIST Privacy Framework, OWASP Logging and Privacy cheat sheets |
| HSTS, CSP, nosniff, Referrer-Policy, Permissions-Policy, rate limiting, audit logs, security.txt, incident response | 10 | HTTP security header grader | MDN headers, RFC 6797, RFC 9116, OWASP Secure Headers, NIST SP 800-61 Rev. 3 |

## Corrections made during the rewrite

The previous lessons and documentation contained several simplifications that could lead to unsafe implementation. The rewrite changed them as follows.

| Previous issue | Treatment in the rewrite |
| :--- | :--- |
| Passkeys "eliminate phishing and credential stuffing" | Passkeys are origin-bound and resist phishing, but account takeover is still possible through device compromise, a malicious extension, or a weak recovery process. The lesson states the limits. |
| "A consumer GPU computes tens of billions of SHA-256 hashes per second" | Replaced with "billions of guesses per second" and an explanation that a memory-hard KDF changes the cost. Argon2id parameters are tied to the OWASP minimum and to production tuning. |
| A digital signature was described as unconditionally providing non-repudiation | The lesson distinguishes cryptographic evidence from legal non-repudiation, which depends on private-key custody and the operating context. |
| PostgreSQL RLS was presented as sufficient once enabled | The lesson adds the conditions: a non-superuser role without `BYPASSRLS`, `FORCE ROW LEVEL SECURITY` for the table owner, and transaction-scoped tenant settings with pooling hazards. |
| `execFile` with `shell: false` was presented as a complete command-injection defense | The lesson adds argument injection: a leading `-` can still be read as an option, so end-of-options handling or server-generated arguments are required. |
| HSTS `preload` was included in the baseline recommendation | The lesson treats preload and `includeSubDomains` as commitments that require an inventory and a deliberate decision. |
| The incident-response lifecycle was labeled as NIST with six phases | The lesson states that NIST SP 800-61 groups the work into four phases and presents the six stages as an operational decomposition. |
| Crypto-shredding was described as unconditional erasure | The lesson adds the key-custody conditions: no key backup, cache, export, or second copy may remain. |
| A JWT signing key was labeled as both a private key and an "HS256 secret" | The lesson separates the Ed25519 private key from the HS256 shared secret. |
| The SSRF lab classified an IPv4-mapped IPv6 address incorrectly after URL normalization | The lab now blocks any `::ffff:` address and explains that normalization must happen before classification. |
| A header-grader preset was labeled "Grade C" but produced a D score | The preset labels no longer promise a grade; the score is computed from the selected controls. |
| The README claimed "100% offline" | The README now states that the pages need no build step or server, while external reference links require internet access. |

## Known gaps and deliberate exclusions

- **Cloud and network security.** Instance metadata and OIDC federation are covered because they affect application SSRF and CI credentials. Broad cloud IAM design, VPC architecture, and network segmentation are not.
- **Platform security.** Mobile application security, desktop application security, and container runtime hardening are out of scope.
- **Protocol depth.** SAML, SCIM, device authorization flow, token exchange, and mutual TLS are mentioned only where a lesson needs them. They are not taught in detail.
- **Applied cryptography depth.** The module teaches selection and correct use of established primitives. It does not cover cryptographic proofs, side-channel analysis, or protocol design.
- **Forensics and legal process.** Incident response is covered at the engineering level. Chain of custody, regulatory notification procedure, and litigation holds are not.
- **Regulatory coverage.** GDPR is the main example. HIPAA, PCI DSS, CCPA/CPRA, and COPPA are named where relevant but are not analyzed in full.
- **Practice and interview content.** The practice arcade and interview banks were not re-audited against the rewritten lessons. Their numbering and internal coverage claims are their own.
- **Live verification.** No browser automation, link sweep, or penetration test was performed. The lab behavior was checked for syntax and structure, not rendered in a browser.

## Verification performed

The following checks were run from the terminal after the rewrite:

1. **Structure and voice check** for all 10 lessons and `index.html`:
   - `<!DOCTYPE html>` at the start and `</html>` at the end;
   - balanced `<section>` and `</section>` counts;
   - at least seven numbered `<h2>` headings per lesson;
   - a numbered References section;
   - exactly eight review questions per lesson;
   - no exclamation marks, "let's", selected marketing adjectives, or mojibake sequences in visible prose.
   Result: all 11 files passed.

2. **JavaScript syntax check** for each lesson's inline script:
   - each `<script>` body was written to a temporary `.js` file and checked with `node --check`.
   Result: all 10 scripts passed.

The checks are summarized in `README.md`. The check did not execute lab logic, verify external URLs, or assess rendered layout.

## Maintenance notes

- Re-run the structure and voice check after editing a lesson.
- When a reference changes, update the lesson and this matrix together.
- If the practice arcade or interview banks are revised, add their coverage and verification results here rather than assuming they match the lessons.
- Treat every statistic, legal statement, and provider behavior as time-sensitive; verify it against the current primary source before reuse.
