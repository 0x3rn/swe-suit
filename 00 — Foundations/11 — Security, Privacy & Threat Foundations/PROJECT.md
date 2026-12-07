# Project — Threat model and hardening review

## Context

This project is a written security review of a fictional business-to-business document service. It is the capstone for the module and uses the analysis, review, and hardening skills from Lessons 1 through 10. No starter repository is included: the deliverable is a review package, and the browser labs provide the executable demonstrations.

The service, called **DocuHub** in this brief, has the following properties:

- A React single-page application calls a Node.js API over HTTPS.
- Users sign in through an OpenID Connect identity provider. The API keeps a server-side session in an `HttpOnly` cookie.
- Data is stored in PostgreSQL. Every record belongs to a workspace (tenant).
- Workspace roles are owner, administrator, editor, and viewer.
- Users upload PDF and PNG files. Files are stored in an object bucket and served through short-lived signed URLs.
- A public share link can expose a document to an unauthenticated reader.
- A payment provider sends webhooks when an invoice is paid.
- Administrators can export a CSV of workspace activity.
- The API runs in containers behind a load balancer. Logs go to a managed log service. Deployments run from GitHub Actions.
- The service is fictional. Do not use real customer data, real credentials, or a real production system.

## Learning objectives

By completing the project, the reviewer should be able to:

1. Describe a system and its trust boundaries before proposing controls.
2. Apply the four threat-modeling questions and STRIDE to a concrete design.
3. Distinguish authentication from authorization and design object-level checks.
4. Select cryptographic primitives and justify salt, nonce, and key-management decisions.
5. Explain browser attack classes and the headers or protocol behavior that mitigate them.
6. Design a secret-management and dependency-review process.
7. Produce a privacy data map with retention and erasure decisions.
8. Write an incident runbook in the correct order of operations.
9. State residual risk and accepted risk with an owner and a review date.

## Deliverables

Produce one document, or a small set of documents, containing the following sections.

### 1. System and data-flow description

- A data-flow diagram with external entities, processes, data stores, and data flows.
- At least three trust boundaries, labeled.
- An asset inventory that names the data and the business function it supports.
- A data classification for each asset: public, internal, confidential, or regulated.

### 2. Threat model

- Answer the four questions: what is being built, what can go wrong, what will be done, and whether the analysis is adequate.
- Apply every STRIDE category to at least one element or flow. If a category is not applicable, state why.
- Record at least 12 threats. For each threat, record the affected asset, the STRIDE category, the likelihood and impact rationale, the response (mitigate, remove, transfer, or accept), the control, the owner, and the review date.
- Include at least one attack tree for a goal such as reading another tenant's document or obtaining the signing key.

### 3. Authorization design

- A role and permission matrix for owner, administrator, editor, and viewer across documents, shares, exports, members, billing, and workspace settings.
- At least 10 cross-tenant and cross-role test cases with the expected status code (`200`, `403`, or `404`) and the reason.
- A description of how the tenant identifier is derived from the session and enforced in both the application and PostgreSQL row-level security.
- A mass-assignment test case for a profile update and a function-level test case for the admin export.

### 4. Cryptography and session design

- The password storage choice and parameters, the salt and pepper decision, and the reason.
- The session cookie attributes and the rotation policy.
- The token format and validation rules, including algorithm, issuer, audience, and expiry.
- The file-encryption or object-storage protection model, including key management and rotation.
- The webhook signature verification method, including the exact bytes covered and the comparison method.

### 5. Browser and transport hardening

- Exact response header values for HSTS, CSP, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy`.
- A CSP rollout plan that begins in report-only mode, names the reports to collect, and states the condition for enforcement.
- A table of rate limits: endpoint, key, limit, window, response, and the reason for the key.
- The CSRF defense for state-changing requests, including the token or origin check and the cookie policy.

### 6. Secrets and supply chain

- A secret inventory: name, purpose, storage location, scope, rotation interval, and owner.
- The CI authentication mechanism. Long-lived cloud keys must not be the answer; describe the OIDC trust policy constraints.
- The lockfile and install command used in CI.
- The SBOM format and where it is stored.
- The SAST, DAST, and SCA tools selected, and what each is expected to find.
- A dependency-update and vulnerability-triage process with a deadline for reachable high-impact findings.

### 7. Privacy and logging

- A data map for every personal data field: purpose, legal basis or business justification, storage locations, retention period, and deletion method.
- The erasure design for live rows, backups, analytics, and logs. If crypto-shredding is used, describe key custody and how key destruction is verified.
- The logging policy: fields that are allowed, fields that are prohibited, retention, and access.
- One example of a redacted structured log record for a checkout or document-download event.

### 8. Incident response runbook

- A runbook for a leaked token-signing key.
- A runbook for a suspected cross-tenant document access.
- Each runbook must state the first action, the evidence to preserve, the containment step, the eradication step, the recovery step, and the notification decision.
- The first action for a leaked secret must be revocation or rotation, not history rewriting.

### 9. Review memo

- The five highest residual risks after the proposed controls.
- Any risk accepted without a control, with the owner, rationale, and review date.
- Open questions that require product, legal, or operational input.
- A short statement of what the review did not cover.

## Acceptance criteria

The project is complete when all of the following are true.

1. The data-flow diagram uses all four element types and labels at least three trust boundaries.
2. Every STRIDE category is applied to at least one element or flow, or has a written justification for non-applicability.
3. At least 12 threats are recorded, and every threat has a response, a control, an owner, and a review date.
4. The authorization matrix covers four roles and at least six resource types, and at least 10 test cases state the expected status code.
5. The design derives the tenant identifier from the verified session and enforces it in the application and in row-level security.
6. The password, session, token, and webhook designs name the primitive and the parameters; no password is stored with a general-purpose fast hash.
7. The header plan contains exact values and a report-only rollout condition; the enforcing CSP does not include `'unsafe-inline'` or `'unsafe-eval'`.
8. The rate-limit table names the key for each endpoint and does not rely on IP alone for login.
9. The secret inventory contains no long-lived cloud access key, and the CI section describes OIDC trust restrictions.
10. The privacy map covers every personal data field and every store named in the architecture, including backups and logs.
11. The leaked-key runbook begins with revocation or rotation, and the cross-tenant runbook preserves evidence before cleanup.
12. The review memo lists residual risks and does not claim that the system is completely secure.

Criteria 1 through 11 can be checked by reading the deliverable against the architecture. Criterion 12 is a review judgment. No automated test suite is supplied because the project is a document-based review; the module's browser labs are the executable component.

## Rubric

| Area | Points | What earns full credit | Lesson |
| :--- | ---: | :--- | :--- |
| System description and assets | 10 | All four DFD element types, three labeled boundaries, complete asset inventory and classification | 1, 2 |
| Threat model | 25 | All STRIDE categories addressed, 12 or more threats with responses and owners, one attack tree | 2 |
| Authorization | 20 | Complete role matrix, 10 or more test cases, correct tenant enforcement and RLS conditions, mass-assignment and BFLA cases | 4, 5 |
| Cryptography and sessions | 15 | Correct primitive and parameter choices, salt and nonce handling, key management, token validation, webhook verification | 3, 4 |
| Browser and transport hardening | 15 | Exact headers with rationale, report-only CSP rollout, rate-limit table, CSRF defense | 6, 7, 10 |
| Secrets and supply chain | 5 | No long-lived cloud key, OIDC trust policy, lockfile, SBOM, SAST/DAST/SCA plan | 8 |
| Privacy and logging | 5 | Complete data map, retention and erasure per store, key-custody conditions, safe log example | 9 |
| Incident response | 5 | Correct order, evidence preservation, notification decision, two runbooks | 8, 10 |

Total: 100 points. A passing review requires at least 70 points, including at least 15 of the 25 threat-model points and at least 12 of the 20 authorization points.

## Constraints

- Use only the fictional system and placeholder credentials. Do not probe or test any real service without written authorization.
- Work offline if required. The lessons and labs do not need a network connection; external references do.
- Keep the review concise enough to be read in one sitting. Tables are preferred over long prose for rules and test cases.
- Define each term on first use, and cite the authority for technical claims.
- Do not claim that the design is "fully secure" or "compliant". State residual risk.
