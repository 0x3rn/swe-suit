/**
 * Module 11 — Security, Privacy & Threat Foundations: Advanced Interview Prep (Q101–Q200)
 * Senior & Staff engineering deep-dive Q&A bank covering subtle attack chains, cryptographic
 * pitfalls, OAuth/OIDC internals, multi-tenant isolation, advanced injection/SSRF bypasses,
 * supply-chain hardening, privacy architecture, and production incident engineering.
 */

const securityFoundationsAdvanced = [
  // Lesson 1 Advanced: Architecture, Blast Radius & Zero Trust (Q101–Q110)
  {
    id: 101,
    topic: "Advanced Architecture & Zero Trust",
    question: "How does mutual TLS (mTLS) enforce Zero Trust between internal microservices?",
    answer: "Unlike standard TLS where only the server proves its identity to the client, mTLS requires BOTH client and server services to present short-lived X.509 certificates (often issued by SPIFFE/SPIRE or a service mesh). Both sides cryptographically verify workload identity and encrypt traffic even inside a private VPC."
  },
  {
    id: 102,
    topic: "Advanced Architecture & Zero Trust",
    question: "When might a system intentionally choose Fail-Open over Fail-Closed, and how do you constrain that risk?",
    answer: "Safety-critical physical systems (e.g., emergency fire exits unlocking on power loss) or non-security UX helpers (optional fraud-scoring enrichment with low-value caps) may fail-open for availability. Authentication, authorization, and payment integrity checks must NEVER fail-open; if a secondary risk scorer fails, enforce strict conservative limits instead."
  },
  {
    id: 103,
    topic: "Advanced Architecture & Zero Trust",
    question: "Why does containerizing an app in Docker NOT automatically isolate it if the container runs as root with default capabilities?",
    answer: "Containers share the host Linux kernel. Running as UID 0 inside a container with unnecessary Linux capabilities or mounted Docker sockets makes kernel exploits or container escapes trivially escalate to full host takeover. Use non-root users, read-only root filesystems, drop ALL Linux capabilities, and apply seccomp/AppArmor profiles."
  },
  {
    id: 104,
    topic: "Advanced Architecture & Zero Trust",
    question: "What is Confused Deputy Problem in cloud and microservice security?",
    answer: "A Confused Deputy is a privileged service tricked by a less-privileged caller into misusing its authority—for example, a multi-tenant AWS integration assuming Customer B's IAM role because Customer A supplied Customer B's ARN without an ExternalId condition, or an SSRF-vulnerable service calling internal admin APIs."
  },
  {
    id: 105,
    topic: "Advanced Architecture & Zero Trust",
    question: "Why can placing a WAF in front of a vulnerable web app never replace fixing the underlying code?",
    answer: "WAFs rely on signature rules and heuristics that attackers routinely bypass via encoding tricks, JSON/GraphQL nesting, HTTP parameter pollution, or business-logic flaws (like BOLA/IDOR) that look syntactically valid. A WAF is an extra Defense-in-Depth layer, never a substitute for secure code."
  },
  {
    id: 106,
    topic: "Advanced Architecture & Zero Trust",
    question: "How does Trust-Boundary analysis catch bugs in Reverse Proxy / Load Balancer setups?",
    answer: "Attackers can spoof headers like X-Forwarded-For or X-User-Id directly from the internet. If your backend trusts those headers without stripping untrusted client values at the edge proxy—or allows direct connections bypassing the proxy—attackers can bypass rate limits or impersonate admins."
  },
  {
    id: 107,
    topic: "Advanced Architecture & Zero Trust",
    question: "What is Time-of-Check to Time-of-Use (TOCTOU) race condition in security?",
    answer: "TOCTOU occurs when a security check (e.g., checking user balance >= $100 or checking single-use coupon unused) runs separately from the mutation, allowing concurrent parallel requests to pass the check simultaneously and double-spend. Fix with atomic database transactions, SELECT ... FOR UPDATE locks, or unique constraints."
  },
  {
    id: 108,
    topic: "Advanced Architecture & Zero Trust",
    question: "Why is 'Separation of Duties' critical for production deployments and payment systems?",
    answer: "Separation of Duties ensures no single individual or compromised credential can unilaterally write malicious code, approve it, deploy it to production, and erase audit logs. Mandatory code review (CODEOWNERS), protected branches, and separate audit-log accounts enforce it."
  },
  {
    id: 109,
    topic: "Advanced Architecture & Zero Trust",
    question: "How does Egress Filtering reduce blast radius after a server compromise?",
    answer: "Most servers only need outbound connections to specific APIs (e.g., Stripe, Postgres, KMS). Blocking arbitrary outbound internet egress prevents compromised containers from downloading malware stages, opening reverse shells, or exfiltrating database dumps to attacker-controlled domains."
  },
  {
    id: 110,
    topic: "Advanced Architecture & Zero Trust",
    question: "What is Just-In-Time (JIT) Privileged Access?",
    answer: "Instead of giving engineers permanent standing production admin or DB write permissions, JIT access grants temporary, audited, approval-gated elevated access (e.g., for 30 minutes during an incident) that automatically expires—dramatically shrinking stolen-laptop blast radius."
  },

  // Lesson 2 Advanced: Threat Modeling, Attack Chains & Triage (Q111–Q120)
  {
    id: 111,
    topic: "Advanced Threat Modeling & Triage",
    question: "How do EPSS (Exploit Prediction Scoring System) and CISA KEV complement CVSS during vulnerability triage?",
    answer: "CVSS scores theoretical severity, whereas CISA KEV lists vulnerabilities actively exploited in the wild right now, and EPSS estimates the probability of exploitation in the next 30 days. Combining CVSS + KEV/EPSS + reachability focuses engineering time on real imminent threats."
  },
  {
    id: 112,
    topic: "Advanced Threat Modeling & Triage",
    question: "Why do single-bug threat models miss severe 'vulnerability chaining' incidents?",
    answer: "Two medium-severity bugs often combine into a critical takeover: e.g., an Open Redirect + loose OAuth redirect_uri steals an auth code, or an information-disclosure bug leaking internal hostnames + SSRF leads to internal RCE. Always evaluate how low/medium findings connect across trust boundaries."
  },
  {
    id: 113,
    topic: "Advanced Threat Modeling & Triage",
    question: "What is an Abuse Case (or Misuse Case) in product design reviews?",
    answer: "An Abuse Case specifies how malicious actors exploit intended product features without even needing a traditional code bug—such as abusing free-tier SMS OTPs for international SMS toll fraud, scraping public pricing APIs, or using gift-card checkout endpoints for credit-card testing (carding)."
  },
  {
    id: 114,
    topic: "Advanced Threat Modeling & Triage",
    question: "How should you threat-model an asynchronous background queue (SQS/Kafka/BullMQ)?",
    answer: "Check STRIDE across the queue boundary: message tampering/spoofing (IAM/signing), poison-pill messages causing infinite retry DoS (use Dead-Letter Queues + max retries), duplicate delivery causing double charges (idempotency keys), and unencrypted PII lingering in queue storage."
  },
  {
    id: 115,
    topic: "Advanced Threat Modeling & Triage",
    question: "What is Reachability Analysis in vulnerability management?",
    answer: "Reachability analysis inspects call graphs to determine whether your application actually invokes the vulnerable function inside a transitive library. A CVE in an unused XML parser function has far lower real risk than one directly reachable from a public HTTP route."
  },
  {
    id: 116,
    topic: "Advanced Threat Modeling & Triage",
    question: "When should threat modeling happen in an agile sprint lifecycle so it doesn't become a bottleneck?",
    answer: "Run lightweight 30-minute threat models during RFC / Architecture Design Reviews for high-risk changes (new auth flows, payment features, multi-tenant changes, third-party integrations, file parsers) rather than gating every minor UI ticket."
  },
  {
    id: 117,
    topic: "Advanced Threat Modeling & Triage",
    question: "What makes a threat model mitigation 'verifiable' rather than wishful thinking?",
    answer: "Turning each accepted mitigation into a concrete engineering artifact: an automated integration test, a CI Semgrep rule, a Terraform IAM policy, or an alert threshold—so regressions cannot silently undo the fix later."
  },
  {
    id: 118,
    topic: "Advanced Threat Modeling & Triage",
    question: "How does modeling 'Insider Threats' change your system design?",
    answer: "Even if the perimeter never gets breached, an engineer or compromised admin laptop could abuse overly broad access. Defenses include KMS envelope encryption, immutable separate-account audit logs, JIT production access, and dual-approval for bulk exports or payout changes."
  },
  {
    id: 119,
    topic: "Advanced Threat Modeling & Triage",
    question: "What is Algorithmic Complexity DoS (e.g., ReDoS and Hash-Flooding)?",
    answer: "An attacker sends tiny payloads crafted to trigger worst-case O(2^n) or O(n^2) server CPU work—such as catastrophic backtracking in nested regexes (ReDoS) freezing Node.js's single-threaded event loop, or deeply nested JSON/GraphQL queries. Use linear-time regex engines (RE2), input length caps, and query depth limits."
  },
  {
    id: 120,
    topic: "Advanced Threat Modeling & Triage",
    question: "What is the 'Blast Radius' metric, and how do architects actively shrink it?",
    answer: "Blast radius measures the maximum damage achievable if one component, credential, or account is fully compromised. Shrink it via per-service IAM roles, per-tenant isolation/RLS, separate AWS accounts for prod vs staging, short-lived credentials, and isolated egress/sandbox workers."
  },

  // Lesson 3 Advanced: Applied Cryptography Pitfalls (Q121–Q130)
  {
    id: 121,
    topic: "Advanced Cryptography",
    question: "What is Associated Data (AAD) in AES-GCM, and how does it prevent ciphertext-swapping attacks?",
    answer: "AAD is unencrypted context metadata (like tenant_id + user_id + column_name) authenticated inside the GCM tag. If an attacker with DB write access copies Alice's encrypted SSN ciphertext into Bob's row, decryption fails because the AAD no longer matches Bob's user_id."
  },
  {
    id: 122,
    topic: "Advanced Cryptography",
    question: "Why can random 96-bit nonces in AES-256-GCM become risky at massive scale, and how do engineers solve it?",
    answer: "Due to the birthday paradox, random 96-bit nonces reach an unsafe collision probability (~2^-32) after roughly 2^32 (~4.2 billion) encryptions under the same key. Solve it by using Envelope Encryption (unique DEK per record/batch), rotating keys well before 2^32 ops, using AES-GCM-SIV, or using XChaCha20-Poly1305 (192-bit nonce)."
  },
  {
    id: 123,
    topic: "Advanced Cryptography",
    question: "Explain how a Padding Oracle Attack breaks unauthenticated AES-CBC.",
    answer: "If a server decrypts AES-CBC ciphertext and reveals whether PKCS#7 padding was valid versus invalid (via distinct error messages or response timing), an attacker can modify ciphertext bytes repeatedly and recover the entire plaintext without ever knowing the key. AEAD (AES-GCM) eliminates padding oracles completely."
  },
  {
    id: 124,
    topic: "Advanced Cryptography",
    question: "Why is SHA-256(secret || message) vulnerable to Length-Extension Attacks whereas HMAC-SHA256 is immune?",
    answer: "Merkle-Damgard hashes like SHA-256 expose their internal state as the final digest, allowing an attacker who knows len(secret) and SHA-256(secret || msg) to compute SHA-256(secret || msg || padding || extra) without knowing the secret! HMAC's nested two-pass construction (H(K^opad || H(K^ipad || msg))) completely prevents length extension."
  },
  {
    id: 125,
    topic: "Advanced Cryptography",
    question: "How do you safely implement zero-downtime encryption key rotation in a live database?",
    answer: "Store a key_version (or KMS key ID) alongside every encrypted payload. Deploy code that decrypts using any active version (v1, v2) and encrypts new writes using v2. Run an idempotent background job to re-encrypt v1 rows to v2, verify zero v1 rows remain, then disable/retire v1."
  },
  {
    id: 126,
    topic: "Advanced Cryptography",
    question: "Why does bcrypt silently truncate passwords longer than 72 bytes, and what bug can that cause?",
    answer: "Classic bcrypt only reads the first 72 UTF-8 bytes of input—ignoring everything after byte 72 (and if you prepend a long pepper, it eats into user password entropy!). Prefer Argon2id (no 72-byte cap), or if stuck with bcrypt, pre-hash long inputs carefully with HMAC-SHA256 (base64) while checking length limits."
  },
  {
    id: 127,
    topic: "Advanced Cryptography",
    question: "How does Envelope Encryption balance KMS latency/throughput limits with strong security?",
    answer: "Calling KMS over the network for every single DB row is slow and hits API rate limits. With Envelope Encryption, the app asks KMS to generate/unwrap a Data Encryption Key (DEK), encrypts data locally at native AES-NI speed, stores the KMS-encrypted DEK alongside the data, and caches DEKs briefly in memory with strict TTL/usage limits."
  },
  {
    id: 128,
    topic: "Advanced Cryptography",
    question: "What is Perfect Forward Secrecy (PFS) in TLS 1.3, and why does it matter?",
    answer: "PFS uses ephemeral Diffie-Hellman key exchange (ECDHE / X25519) per session rather than encrypting traffic directly with the server's long-term certificate private key. Even if an attacker records encrypted traffic today and steals the server's private key next year, they still cannot decrypt past traffic."
  },
  {
    id: 129,
    topic: "Advanced Cryptography",
    question: "Why is Deterministic Encryption (same plaintext -> same ciphertext) dangerous for database columns, and when is a Blind Index used instead?",
    answer: "Deterministic encryption leaks equality patterns (e.g., attackers see which 500 users share the same encrypted salary or diagnosis). Keep column encryption randomized (AEAD with fresh nonce), and if exact-match lookup is needed (e.g., lookup by email), store a separate keyed HMAC-SHA256(indexKey, normalizedEmail) blind-index column."
  },
  {
    id: 130,
    topic: "Advanced Cryptography",
    question: "What is Cryptographic Key Separation (Domain Separation)?",
    answer: "Never reuse the exact same cryptographic key for two different purposes (e.g., signing JWTs AND encrypting cookies AND computing blind indexes). Derive distinct subkeys using HKDF with unique context info labels so a weakness or protocol interaction in one feature can never compromise another."
  },

  // Lesson 4 Advanced: AuthN, JWT Pitfalls, Passkeys & OAuth Internals (Q131–Q140)
  {
    id: 131,
    topic: "Advanced Authentication & OAuth",
    question: "Explain the JWT 'Algorithm Confusion' (RS256 -> HS256) attack and how to prevent it.",
    answer: "If a naive JWT library trusts the untrusted token header's 'alg' field, an attacker can change alg from RS256 to HS256 and sign a forged admin JWT using the server's PUBLIC RSA key as the HMAC shared secret! Always hardcode an explicit server-side algorithm allowlist (e.g., algorithms: ['EdDSA']) and reject alg: 'none'."
  },
  {
    id: 132,
    topic: "Advanced Authentication & OAuth",
    question: "How does Refresh Token Rotation with Reuse Detection catch stolen OAuth refresh tokens?",
    answer: "Every time a client exchanges a refresh token for a new access token, the server issues a brand-new refresh token and invalidates the old one. If a previously spent refresh token is presented again (meaning either the thief or the real user replayed it), the server immediately revokes the ENTIRE token family and forces re-authentication."
  },
  {
    id: 133,
    topic: "Advanced Authentication & OAuth",
    question: "What is Login CSRF in OAuth 2.0, and how does the 'state' parameter defeat it?",
    answer: "In Login CSRF, an attacker starts an OAuth flow on their own account, pauses at the callback URL (?code=ATTACKER_CODE), and tricks a victim's browser into visiting that callback URL—silently logging the victim into the attacker's account so anything the victim saves (like credit cards or searches) goes to the attacker! Binding an unpredictable 'state' nonce to the victim's HttpOnly cookie prevents this."
  },
  {
    id: 134,
    topic: "Advanced Authentication & OAuth",
    question: "Why is the __Host- cookie prefix stronger than a regular Secure cookie?",
    answer: "Browsers enforce strict rules on cookies named __Host-*: they MUST have Secure, MUST have Path=/, and MUST NOT specify a Domain attribute. This prevents a compromised sibling subdomain (blog.example.com) from setting or overwriting a session cookie on app.example.com (cookie tossing)."
  },
  {
    id: 135,
    topic: "Advanced Authentication & OAuth",
    question: "How does account enumeration happen via timing side-channels on a /login endpoint?",
    answer: "If /login immediately returns 401 in 2ms when an email doesn't exist, but takes 180ms running Argon2id when the email DOES exist, attackers can measure response latency to harvest every valid customer email! Fix by running a dummy Argon2id hash comparison even for non-existent users so both paths take identical time."
  },
  {
    id: 136,
    topic: "Advanced Authentication & OAuth",
    question: "What is Step-Up Authentication (Re-authentication), and which actions require it?",
    answer: "Step-Up Auth requires the user to freshly prove identity (Passkey/MFA/password) within the last few minutes before high-risk operations—even if they hold a valid 7-day session cookie—such as changing payout bank accounts, disabling MFA, exporting data, or generating API keys."
  },
  {
    id: 137,
    topic: "Advanced Authentication & OAuth",
    question: "Why is OAuth 2.0 Implicit Flow deprecated in OAuth 2.1?",
    answer: "Implicit Flow returned Access Tokens directly in the browser URL fragment (#access_token=...), exposing tokens in browser history, extensions, Referer leaks, and Open Redirects with no PKCE sender-binding. All browser and mobile apps must use Authorization Code Flow + PKCE (and ideally BFF)."
  },
  {
    id: 138,
    topic: "Advanced Authentication & OAuth",
    question: "What is a JWKS (JSON Web Key Set) endpoint, and what security bug occurs with untrusted 'jku' or 'kid' JWT headers?",
    answer: "JWKS publishes an Identity Provider's public keys for verifying JWTs. Never fetch keys dynamically from a JWT's 'jku'/'x5u' header URL (leads to SSRF and attacker-controlled signing keys!), and validate 'kid' strictly against known keys (never interpolate 'kid' into SQL or file paths!)."
  },
  {
    id: 139,
    topic: "Advanced Authentication & OAuth",
    question: "How do Adversary-in-the-Middle (AiTM) phishing kits bypass TOTP/SMS MFA, and why do Passkeys stop them?",
    answer: "AiTM proxies sit live between the victim and the real site, forwarding the victim's password and 6-digit TOTP code in real time and stealing the resulting authenticated session cookie. Passkeys cryptographically sign the browser's true origin URL, so the AiTM proxy's fake domain never receives a signature valid for the real site."
  },
  {
    id: 140,
    topic: "Advanced Authentication & OAuth",
    question: "What must happen to active sessions when a user resets their password or detects account compromise?",
    answer: "Invalidate all existing sessions and refresh tokens across all devices (except optionally the newly authenticated session), revoke active password reset tokens, and notify the user via an out-of-band security alert email."
  },

  // Lesson 5 Advanced: Multi-Tenancy, RLS, GraphQL & ReBAC (Q141–Q150)
  {
    id: 141,
    topic: "Advanced Authorization & Multi-Tenancy",
    question: "What subtle PostgreSQL RLS pitfall happens with connection pooling (PgBouncer) and superuser/table-owner roles?",
    answer: "1) Table owners bypass RLS by default unless you run ALTER TABLE ... FORCE ROW LEVEL SECURITY, and superusers ALWAYS bypass RLS—so apps must connect as a non-superuser, non-owner role. 2) With connection pooling, NEVER use session-wide SET app.current_tenant_id (it leaks to the next pooled request!); always use transaction-scoped SET LOCAL inside a transaction."
  },
  {
    id: 142,
    topic: "Advanced Authorization & Multi-Tenancy",
    question: "How can caching layers (Redis/CDN) accidentally introduce cross-tenant data leaks?",
    answer: "If a cache key uses only the resource path or numeric ID (e.g., cache:dashboard:summary) without prefixing the verified tenant_id and permission scope—or a CDN caches a response missing Cache-Control: private, no-store—Tenant B can be served Tenant A's cached private data!"
  },
  {
    id: 143,
    topic: "Advanced Authorization & Multi-Tenancy",
    question: "Why are GraphQL APIs uniquely prone to BOLA/IDOR and nested authorization bypasses?",
    answer: "In GraphQL, a single root query can traverse deep object graphs (e.g., organization -> projects -> privateComments -> author -> billingEmail). Enforcing auth only at the top-level query misses nested resolvers; authorization must live in the domain/service layer invoked by every resolver."
  },
  {
    id: 144,
    topic: "Advanced Authorization & Multi-Tenancy",
    question: "How do you prevent authorization logic duplication and drift across REST, GraphQL, and background jobs?",
    answer: "Centralize authorization into a single dedicated Policy / Domain Authorization Layer (e.g., can(actor, action, resource)) called by all entry points—never scatter ad-hoc if (req.user.role === ...) checks across HTTP controllers."
  },
  {
    id: 145,
    topic: "Advanced Authorization & Multi-Tenancy",
    question: "What is the 'New Enemy Problem' in distributed ReBAC systems like Google Zanzibar?",
    answer: "If Alice revokes Bob's access to a document and then edits it with secret content, stale cache reads in a distributed permission system might accidentally evaluate Bob's old permission snapshot against the new content. Zanzibar solves this using consistency tokens (Zookies) ensuring permission checks are at least as fresh as the document edit."
  },
  {
    id: 146,
    topic: "Advanced Authorization & Multi-Tenancy",
    question: "What is Parameter Pollution / Type Confusion in authorization checks?",
    answer: "Sending duplicate parameters (?userId=alice&userId=bob) or unexpected JSON types ({\"id\": {\"$ne\": null}} in MongoDB) can cause middleware to check one value while the database handler uses another. Validate and coerce every input strictly with a typed schema (Zod/JSON Schema) before checking permissions."
  },
  {
    id: 147,
    topic: "Advanced Authorization & Multi-Tenancy",
    question: "How should multi-tenant file storage (S3/R2) prevent cross-tenant access?",
    answer: "Keep buckets 100% private, prefix keys by verified tenant_id (tenants/{tenantId}/files/{uuid}), never let clients supply raw S3 keys directly, verify DB record ownership before generating short-lived (e.g., 60-second) pre-signed URLs, and avoid predictable object names."
  },
  {
    id: 148,
    topic: "Advanced Authorization & Multi-Tenancy",
    question: "Explain the security risk of exposing raw internal ORM objects directly in JSON API responses.",
    answer: "Returning res.json(user) from an ORM often accidentally leaks hidden columns like passwordHash, mfaSecret, resetToken, internalFlags, or other tenants' metadata (Excessive Data Exposure / BOPLA). Always map database rows through explicit response DTO serializers."
  },
  {
    id: 149,
    topic: "Advanced Authorization & Multi-Tenancy",
    question: "What is 'Privilege Creep' in enterprise RBAC, and how do teams combat it?",
    answer: "As employees switch teams or take on temporary projects, old roles accumulate without being removed, creating over-privileged accounts. Combat it with periodic access reviews, automated SCIM deprovisioning on HR role changes, and short-lived JIT admin roles."
  },
  {
    id: 150,
    topic: "Advanced Authorization & Multi-Tenancy",
    question: "How do you safely handle 'Impersonate User' support tools in B2B SaaS?",
    answer: "Require explicit support-role authorization + MFA, disallow impersonating super-admins, require a ticket/reason string, enforce short non-renewable impersonation sessions (e.g., 15 min), show a visible banner, and record BOTH realAdminId and targetUserId in immutable audit logs for every action taken."
  },

  // Lesson 6 Advanced: Injection Edge Cases, Prototype Pollution & Deserialization (Q151–Q160)
  {
    id: 151,
    topic: "Advanced Injection Defenses",
    question: "What is Second-Order SQL Injection, and why do input filters miss it?",
    answer: "In Second-Order SQLi, a payload is safely stored in the database via a parameterized INSERT (e.g., username = admin'--), but later a background job or report reads that 'trusted' value back from the DB and concatenates it unsafely into a raw SQL query! Always parameterize EVERY query, even with data from your own database."
  },
  {
    id: 152,
    topic: "Advanced Injection Defenses",
    question: "Why does adding '--' before user arguments in execFile('git', ['log', '--', userArg]) prevent Argument Injection?",
    answer: "Even without a shell, a CLI binary parses arguments starting with '-' as flags (e.g., --upload-pack=evil or -exec). The POSIX '--' separator instructs the binary to stop parsing flags and treat all subsequent tokens strictly as positional filenames/arguments."
  },
  {
    id: 153,
    topic: "Advanced Injection Defenses",
    question: "What is Prototype Pollution in JavaScript/Node.js, and how do you stop it?",
    answer: "Unsafely deep-merging untrusted JSON containing keys like __proto__, constructor, or prototype can mutate Object.prototype globally across the entire Node process—bypassing auth checks (e.g., user.isAdmin inherited from prototype!) or enabling RCE in template engines. Block __proto__/constructor/prototype keys, use Object.create(null) or Map, and keep merge libraries updated."
  },
  {
    id: 154,
    topic: "Advanced Injection Defenses",
    question: "Why are SVG file uploads a notorious Stored XSS vector even when served as images?",
    answer: "SVG is an XML document format that natively supports embedded <script> tags and onload event handlers! If a user uploads evil.svg and your app serves it inline on your main origin, opening the image URL executes JavaScript with full access to your origin. Serve uploads from a separate sandbox domain (e.g., usercontent-cdn.com) with Content-Disposition: attachment and CSP sandbox."
  },
  {
    id: 155,
    topic: "Advanced Injection Defenses",
    question: "What is Mutation XSS (mXSS), and why should you never write custom regex HTML sanitizers?",
    answer: "Browsers aggressively 'fix' malformed HTML during DOM parsing, which can mutate innocent-looking markup passed by a naive sanitizer into executable JavaScript after insertion! Always use actively maintained DOM-aware sanitizers like DOMPurify and keep them patched."
  },
  {
    id: 156,
    topic: "Advanced Injection Defenses",
    question: "What is CSV / Formula Injection in admin data exports, and how do you neutralize it?",
    answer: "If a user sets their display name to =cmd|'/C calc'!A0 or =HYPERLINK(...), exporting it raw into a CSV causes Excel or Google Sheets to execute formulas when an admin opens the spreadsheet! Prefix cells starting with =, +, -, @, tab, or CR with a leading single quote or tab character."
  },
  {
    id: 157,
    topic: "Advanced Injection Defenses",
    question: "How does Insecure Deserialization lead to Remote Code Execution (RCE)?",
    answer: "Formats like Python pickle, Java ObjectInputStream, PHP unserialize, or unsafe YAML loaders (yaml.load instead of yaml.safe_load) reconstruct arbitrary executable object graphs ('gadget chains') during parsing. Always use data-only serialization formats like JSON with strict schema validation."
  },
  {
    id: 158,
    topic: "Advanced Injection Defenses",
    question: "What is NoSQL Operator Injection (e.g., MongoDB), and how do you prevent it?",
    answer: "If req.body.password is passed directly into db.users.findOne({ email, password }) without type validation, an attacker sending JSON {\"password\": {\"$ne\": \"\"}} matches any non-empty password and logs in without knowing it! Enforce strict string type schemas (Zod z.string()) on every query field."
  },
  {
    id: 159,
    topic: "Advanced Injection Defenses",
    question: "What is a Zip Slip vulnerability during archive extraction?",
    answer: "A malicious .zip/.tar archive contains entries with path traversal filenames like ../../app/server.js. Extracting them naively overwrites executable application files on disk! Always resolve each entry's canonical destination path and verify it stays strictly inside the target extraction directory."
  },
  {
    id: 160,
    topic: "Advanced Injection Defenses",
    question: "What is Unicode / Normalization Bypass in path or blocklist validation?",
    answer: "If validation checks a string before URL-decoding or Unicode normalization (NFC/NFKC), encoded sequences like %2e%2e%2f or fullwidth characters slip past the filter and become ../ afterward. Always canonicalize/decode first, then validate against an allowlist right at the point of use."
  },

  // Lesson 7 Advanced: DNS Rebinding, HTTP Smuggling, CORS & Browser Isolation (Q161–Q170)
  {
    id: 161,
    topic: "Advanced Web & Browser Attacks",
    question: "Explain how DNS Rebinding defeats a naive SSRF validator, and how to stop it cleanly.",
    answer: "An attacker's DNS server returns a valid public IP with TTL=0 during your pre-check, then returns 127.0.0.1 or 169.254.169.254 milliseconds later when your HTTP library resolves the hostname again to connect! Stop it by resolving DNS once in a custom socket/lookup hook, validating the IP, and connecting directly to that exact resolved IP while sending the original Host/SNI header."
  },
  {
    id: 162,
    topic: "Advanced Web & Browser Attacks",
    question: "Why does AWS IMDSv2 block most simple SSRF attacks against 169.254.169.254?",
    answer: "IMDSv2 requires a session-oriented two-step flow: first a PUT request with a custom header (X-aws-ec2-metadata-token-ttl-seconds) to obtain a token, then passing that token header on subsequent GETs. Simple GET-only SSRF and unauthenticated proxy forwards cannot send custom PUT headers; setting HttpPutResponseHopLimit=1 also stops containers from reaching host IMDS."
  },
  {
    id: 163,
    topic: "Advanced Web & Browser Attacks",
    question: "Why is trusting Origin: null in CORS dangerous?",
    answer: "Sandboxed iframes (<iframe sandbox='allow-scripts'>), data: URLs, and local file:// pages send Origin: null. Any attacker website can spin up a sandboxed iframe to send requests with Origin: null—so allowlisting 'null' with credentials exposes your API to every site on the internet."
  },
  {
    id: 164,
    topic: "Advanced Web & Browser Attacks",
    question: "How does a 'Simple' CORS request still pose a CSRF risk even if the browser blocks reading the response?",
    answer: "Simple requests (like POST with application/x-www-form-urlencoded or text/plain) do NOT trigger a CORS OPTIONS preflight—the browser sends the request directly to the server first, and only hides the response from JS afterward! By then, the server already mutated state unless CSRF protections blocked it."
  },
  {
    id: 165,
    topic: "Advanced Web & Browser Attacks",
    question: "What is Subdomain Takeover, and how can it break SameSite cookies and CORS?",
    answer: "If old.example.com has a dangling DNS CNAME pointing to an unclaimed SaaS/cloud host (GitHub Pages, S3, Heroku), an attacker can claim that host and serve malicious JS on old.example.com! Because old.example.com is same-site with app.example.com, it bypasses SameSite cookie defenses and may match loose *.example.com CORS rules. Always delete DNS records before decommissioning cloud targets."
  },
  {
    id: 166,
    topic: "Advanced Web & Browser Attacks",
    question: "What is HTTP Request Smuggling?",
    answer: "When a front-end reverse proxy and a back-end server disagree on where one HTTP/1.1 request ends (e.g., one trusts Content-Length while the other trusts Transfer-Encoding: chunked), an attacker can smuggle a hidden second request inside the first, poisoning responses or hijacking another user's request. Fix by using end-to-end HTTP/2 or strict RFC-compliant proxies that reject ambiguous framing."
  },
  {
    id: 167,
    topic: "Advanced Web & Browser Attacks",
    question: "What is Web Cache Poisoning via unkeyed HTTP headers (like X-Forwarded-Host)?",
    answer: "If a server builds absolute links or script URLs from an unvalidated X-Forwarded-Host header while the CDN caches the response solely by URL path, an attacker can poison the cached homepage for all visitors with links pointing to evil.com! Never build links from unvalidated Host headers; use a hardcoded canonical base URL."
  },
  {
    id: 168,
    topic: "Advanced Web & Browser Attacks",
    question: "How do Fetch Metadata headers (Sec-Fetch-Site, Sec-Fetch-Mode, Sec-Fetch-Dest) simplify CSRF and XS-Leak defense?",
    answer: "Modern browsers automatically attach Sec-Fetch-* headers that JavaScript cannot spoof. A backend middleware can reject cross-site state-changing requests (Sec-Fetch-Site: cross-site) unless explicitly allowed (like public webhooks or OAuth callbacks)."
  },
  {
    id: 169,
    topic: "Advanced Web & Browser Attacks",
    question: "What is Cross-Origin-Opener-Policy (COOP) and why does it protect authenticated apps?",
    answer: "COOP: same-origin isolates your browser browsing context group from cross-origin popups, preventing malicious opener pages from probing window references, executing XS-Leaks, or abusing speculative side-channel attacks (Spectre)."
  },
  {
    id: 170,
    topic: "Advanced Web & Browser Attacks",
    question: "Why can IPv4-mapped IPv6 addresses (::ffff:127.0.0.1) or decimal IPs (http://2130706433/) bypass naive SSRF regex filters?",
    answer: "String-matching '127.0.0.1' fails because OS networking stacks normalize octal (0177.0.0.1), hex (0x7f000001), integer (2130706433), and IPv4-mapped IPv6 (::ffff:7f00:1) straight to loopback! Always parse resolved binary IP addresses using a real CIDR/IP library rather than regexes."
  },

  // Lesson 8 Advanced: Supply Chain, CI/CD Poisoning & SLSA (Q171–Q180)
  {
    id: 171,
    topic: "Advanced Supply Chain & CI/CD",
    question: "What is Dependency Confusion, and how do package managers fall victim to it?",
    answer: "If an organization uses an unscoped internal package name (e.g., acme-billing-utils) hosted in a private registry, an attacker can publish acme-billing-utils@99.0.0 to public npm/PyPI. Misconfigured installers prefer the higher public version and execute attacker code inside corporate CI! Prevent it via reserved scoped namespaces (@acme/...) and strict registry routing."
  },
  {
    id: 172,
    topic: "Advanced Supply Chain & CI/CD",
    question: "Why should third-party GitHub Actions be pinned to full 40-character commit SHAs instead of mutable version tags like @v4?",
    answer: "Git tags like @v4 are mutable pointers—if an Action maintainer's account is compromised, an attacker can repoint @v4 to a malicious commit that steals CI secrets on your next build. Pinning to an immutable full commit SHA guarantees exact code execution (and Dependabot/Renovate can automate safe SHA updates)."
  },
  {
    id: 173,
    topic: "Advanced Supply Chain & CI/CD",
    question: "Explain the 'pull_request_target' GitHub Actions vulnerability.",
    answer: "Unlike pull_request (which runs untrusted fork code with read-only permissions and no repo secrets), pull_request_target runs in the base repo's privileged context WITH write permissions and secrets. If a workflow checks out and runs code from the untrusted fork PR under pull_request_target, any external contributor can exfiltrate production deployment secrets!"
  },
  {
    id: 174,
    topic: "Advanced Supply Chain & CI/CD",
    question: "What is SLSA (Supply-chain Levels for Software Artifacts) and cryptographic build provenance?",
    answer: "SLSA is a framework for ensuring build artifacts were compiled from exact reviewed source commits on an isolated, tamper-resistant CI builder—producing signed provenance attestations (e.g., Sigstore/Cosign) that production clusters verify before deploying a container image."
  },
  {
    id: 175,
    topic: "Advanced Supply Chain & CI/CD",
    question: "How do npm/pnpm lifecycle scripts (postinstall) get abused, and how can teams reduce exposure?",
    answer: "Malicious packages run arbitrary shell commands automatically inside postinstall during npm install, stealing ~/.ssh, ~/.aws, and environment variables. Teams mitigate this with --ignore-scripts (or pnpm's explicit allowed build-scripts list), lockfile auditing, and isolated build sandboxes."
  },
  {
    id: 176,
    topic: "Advanced Supply Chain & CI/CD",
    question: "Why should production Docker images use Distroless or minimal multi-stage builds pinned by image digest (@sha256:...)?",
    answer: "Multi-stage builds keep compilers, build tokens, and package managers out of the final runtime image. Distroless/minimal images ship no shell (/bin/sh) or curl, drastically reducing both CVE noise and attacker post-exploitation tools, while digest pinning prevents mutable ':latest' tag swaps."
  },
  {
    id: 177,
    topic: "Advanced Supply Chain & CI/CD",
    question: "Why is setting a secret as a Docker ARG or ENV inside a Dockerfile dangerous?",
    answer: "Docker image layers and build history preserve ARG and ENV values verbatim—anyone who runs docker history or inspects image metadata extracts the secret! Use BuildKit secret mounts (--mount=type=secret) at build time and inject runtime secrets via orchestrator Secret Managers."
  },
  {
    id: 178,
    topic: "Advanced Supply Chain & CI/CD",
    question: "How do you prevent secret leaks in Terraform state files?",
    answer: "Terraform state stores resource attributes (including generated DB passwords!) in JSON. Always store state in an encrypted remote backend (S3 + KMS + strict IAM + versioning), never commit terraform.tfstate to Git, and prefer ephemeral/managed secret resources where possible."
  },
  {
    id: 179,
    topic: "Advanced Supply Chain & CI/CD",
    question: "Why does rotating a leaked GitHub Personal Access Token (PAT) or AWS key require checking for persistence mechanisms?",
    answer: "Sophisticated attackers who grab a leaked cloud key often act within seconds to create a secondary backdoor IAM user, deploy a hidden Lambda function, add an SSH deploy key to a repo, or weaken an S3 bucket policy. Auditing creation/policy-change events closes backdoors left behind."
  },
  {
    id: 180,
    topic: "Advanced Supply Chain & CI/CD",
    question: "What is the role of Subresource Integrity (SRI) when loading scripts from third-party CDNs?",
    answer: "SRI (<script src='...' integrity='sha384-...' crossorigin='anonymous'>) makes the browser verify the cryptographic hash of the downloaded script before executing it—preventing a compromised third-party CDN from silently injecting credit-card skimmers (Magecart) into your frontend."
  },

  // Lesson 9 Advanced: Privacy Architecture, Anonymization & Compliance (Q181–Q190)
  {
    id: 181,
    topic: "Advanced Privacy Engineering",
    question: "What is the critical legal and technical difference between Pseudonymization and True Anonymization?",
    answer: "Pseudonymization replaces direct identifiers with a token/ID (e.g., usr_42) that can still be re-linked via a mapping table or auxiliary data—so it STILL counts as Personal Data under GDPR! True Anonymization irreversibly strips or aggregates data so no individual can be re-identified even with external datasets."
  },
  {
    id: 182,
    topic: "Advanced Privacy Engineering",
    question: "Why does hashing an email address with plain SHA-256 fail to anonymize it?",
    answer: "Because emails have low entropy and follow predictable formats! Anyone can precompute SHA-256 hashes of leaked email lists or common corporate domains and reverse every single hash in seconds. Use keyed HMAC with a protected secret or opaque random UUIDs instead."
  },
  {
    id: 183,
    topic: "Advanced Privacy Engineering",
    question: "How can combining seemingly 'anonymous' quasi-identifiers re-identify individuals?",
    answer: "Famous privacy research proved that 87% of the US population is uniquely identifiable from just three fields: 5-digit ZIP code, birth date, and sex. Similarly, a few GPS commute points or purchase timestamps easily re-identify 'anonymized' datasets unless properly aggregated or protected with Differential Privacy."
  },
  {
    id: 184,
    topic: "Advanced Privacy Engineering",
    question: "How do you architect a GDPR Data Subject Access Request (DSAR) export and deletion pipeline reliably across microservices?",
    answer: "Maintain a Data Inventory mapping every table, object store, search index, and third-party SaaS processor holding user PII. Publish durable UserDeleted / UserExportRequested events with idempotent consumers, per-service completion receipts, crypto-shredding for immutable archives, and automated verification checks."
  },
  {
    id: 185,
    topic: "Advanced Privacy Engineering",
    question: "What privacy trap happens when you copy production databases directly into staging or developer laptops?",
    answer: "Cloning raw production dumps copies millions of customers' real PII into weakly protected dev laptops, Slack threads, and unmonitored staging environments—often violating GDPR Purpose Limitation and causing massive breaches! Always seed staging with synthetic or irreversibly masked data."
  },
  {
    id: 186,
    topic: "Advanced Privacy Engineering",
    question: "Why do third-party frontend marketing pixels and analytics SDKs create privacy and security risks?",
    answer: "Third-party JS tags run with full privileges in your page's origin—able to read form inputs, URLs, and DOM PII, and transmit data to external ad-tech vendors without consent. Enforce Consent Management before loading non-essential tags, audit vendors regularly, and restrict domains via CSP."
  },
  {
    id: 187,
    topic: "Advanced Privacy Engineering",
    question: "What is Log Injection (CRLF / JSON Injection) and how does structured logging prevent it?",
    answer: "If raw user input containing newline characters (\\r\\n) is concatenated into plain-text logs, an attacker can forge fake log lines (e.g., faking an admin login event or hiding traces). Structured JSON logging serializes and escapes control characters cleanly so untrusted input can never create forged log records."
  },
  {
    id: 188,
    topic: "Advanced Privacy Engineering",
    question: "How do you prevent LLM / AI features from leaking one tenant's PII or proprietary data to another user?",
    answer: "Enforce tenant authorization BEFORE retrieval (filtering vector DB embeddings strictly by verified tenant_id), redact unnecessary PII before sending prompts to external LLM APIs, opt out of third-party model training via zero-data-retention enterprise agreements, and never trust LLM output as an authorization or SQL/shell decision."
  },
  {
    id: 189,
    topic: "Advanced Privacy Engineering",
    question: "Why should GDPR retention policies differentiate between Operational Logs, Financial Ledgers, and User Profiles?",
    answer: "Different legal bases apply: raw access logs have short operational retention (e.g., 30 days), marketing profiles require consent and immediate erasure upon withdrawal, while tax invoices may legally require 7-year retention—so systems must separate accounting records from deletable profile PII."
  },
  {
    id: 190,
    topic: "Advanced Privacy Engineering",
    question: "What is Differential Privacy in plain English?",
    answer: "Differential Privacy adds carefully calibrated mathematical noise to aggregate analytics queries so analysts can measure accurate population trends (e.g., average click rate) while making it mathematically impossible to prove whether any single specific individual was included in the dataset."
  },

  // Lesson 10 Advanced: CSP Nonces, Rate Limiting Internals & Incident Command (Q191–Q200)
  {
    id: 191,
    topic: "Advanced Hardening & Incident Response",
    question: "Why is 'strict-dynamic' combined with a fresh per-request CSP nonce far more maintainable than allowlisting CDN domains?",
    answer: "Allowlisting CDN domains (like cdn.jsdelivr.net or storage.googleapis.com) is easily bypassed if attackers upload malicious JS to the same CDN or abuse JSONP endpoints! A fresh CSPRNG nonce per HTTP response plus 'strict-dynamic' trusts only your explicitly nonced bootstrap scripts and the scripts they intentionally load, while ignoring legacy domain allowlists."
  },
  {
    id: 192,
    topic: "Advanced Hardening & Incident Response",
    question: "What goes wrong if you cache an HTML page containing a CSP nonce on a CDN?",
    answer: "A CSP nonce MUST be unpredictable and unique per HTTP response! If a CDN caches HTML with a static nonce, an attacker can read the cached nonce once and craft an injected <script nonce='STATIC'> payload that passes CSP for every visitor. Never cache nonced HTML publicly (use dynamic edge nonce injection or hash-based CSP for static pages)."
  },
  {
    id: 193,
    topic: "Advanced Hardening & Incident Response",
    question: "Why can HSTS Preloading brick internal subdomains if deployed carelessly?",
    answer: "Submitting your root domain to the browser HSTS preload list hardcodes HTTPS-only for your domain AND every subdomain (includeSubDomains) directly inside Chrome/Firefox/Safari binaries for months! Verify every subdomain (staging, legacy docs, mail) supports valid HTTPS before enabling includeSubDomains and preload."
  },
  {
    id: 194,
    topic: "Advanced Hardening & Incident Response",
    question: "Compare Fixed Window, Sliding Window, and Token Bucket rate limiting algorithms.",
    answer: "Fixed Window is simple but allows 2x burst spikes right across minute boundaries (e.g., 100 req at 0:59 and 100 req at 1:00). Sliding Window smooths boundary bursts accurately. Token Bucket smoothly allows bounded legitimate bursts up to bucket capacity while enforcing a steady long-term refill rate."
  },
  {
    id: 195,
    topic: "Advanced Hardening & Incident Response",
    question: "How can an attacker abuse poorly designed 'Account Lockout after 5 failed passwords' to DoS your users?",
    answer: "An attacker who knows victim emails can send 5 wrong passwords per account every hour to permanently lock out your entire customer base or executives! Prefer progressive backoff delays, IP + device risk scoring, CAPTCHA/Turnstile challenges, and Passkey login instead of hard permanent lockouts."
  },
  {
    id: 196,
    topic: "Advanced Hardening & Incident Response",
    question: "Why should an incident responder NEVER immediately terminate a compromised VM/container before capturing forensic artifacts when safe to isolate?",
    answer: "Terminating the instance wipes in-memory malware, active network connections, process lists, and volatile logs needed to determine root cause and data exfiltration scope. Prefer network isolation (deny-all security group), snapshot disk/memory for forensics, revoke its IAM role, and deploy fresh patched instances."
  },
  {
    id: 197,
    topic: "Advanced Hardening & Incident Response",
    question: "What are the legal/regulatory breach notification clocks engineers need to know (e.g., GDPR 72-hour rule)?",
    answer: "Under GDPR Article 33, organizations must notify the relevant supervisory authority within 72 hours of becoming aware of a personal data breach (unless unlikely to pose risk to individuals), and notify affected individuals without undue delay if high risk exists. Early internal escalation to Legal/Security is critical."
  },
  {
    id: 198,
    topic: "Advanced Hardening & Incident Response",
    question: "How do Immutable, Air-Gapped Backups defend against modern Ransomware?",
    answer: "Modern ransomware specifically hunts for online backup snapshots and deletes them using compromised cloud credentials before encrypting production databases. Storing backups in a separate isolated AWS/cloud account with Object Lock (WORM — Write Once Read Many) prevents even a compromised root admin from deleting backups before their retention lock expires."
  },
  {
    id: 199,
    topic: "Advanced Hardening & Incident Response",
    question: "Why is practicing 'Game Days' / Incident Tabletop Drills essential for security readiness?",
    answer: "An untested runbook or untested database restore fails during a 3 AM real breach when panic is high. Regular tabletop drills uncover stale permissions, broken pager alerts, missing audit log fields, and unclear Incident Commander handoffs before real attackers strike."
  },
  {
    id: 200,
    topic: "Advanced Hardening & Incident Response",
    question: "What distinguishes a truly mature security engineering culture from compliance 'checkbox security'?",
    answer: "Checkbox security runs an annual audit to pass paperwork while shipping brittle code. Mature security engineering builds 'paved roads' (safe defaults: auto-parameterized ORMs, centralized authz middleware, OIDC CI, automatic secret scanning, blameless postmortems) so doing the secure thing is the easiest, fastest path for every developer."
  }
];

module.exports = securityFoundationsAdvanced;
