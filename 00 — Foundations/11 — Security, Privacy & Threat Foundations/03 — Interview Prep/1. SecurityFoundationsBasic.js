/**
 * Module 11 — Security, Privacy & Threat Foundations: Basic Interview Prep (Q1–Q100)
 * Structured Q&A bank covering Security Mindset, Threat Modeling & STRIDE, Cryptography,
 * Authentication, Authorization, Injection Defenses, Web Attacks, Secrets & Supply Chain,
 * Privacy by Design, and Security Headers & Incident Response.
 */

const securityFoundationsBasic = [
  // Lesson 1: Security Mindset, CIA Triad, Least Privilege & Defense in Depth (Q1–Q10)
  {
    id: 1,
    topic: "Security Mindset & CIA Triad",
    question: "What are the three pillars of the CIA Triad in software security?",
    answer: "Confidentiality (only authorized parties can read data), Integrity (data and code cannot be tampered with undetected), and Availability (legitimate users can reliably access the system when needed)."
  },
  {
    id: 2,
    topic: "Security Mindset & CIA Triad",
    question: "Give one concrete software failure example for Confidentiality, Integrity, and Availability.",
    answer: "Confidentiality failure: an IDOR bug letting User A download User B's tax form. Integrity failure: an attacker modifying an order price in an unvalidated checkout request. Availability failure: an unthrottled endpoint crashing the database under a bot flood."
  },
  {
    id: 3,
    topic: "Security Mindset & CIA Triad",
    question: "What is a trust boundary in a web application?",
    answer: "A trust boundary is any line where data or control crosses between zones with different trust levels—for example, between a user's browser and your API server, or between an API server and a payment vault. Every crossing requires validation, authentication, and authorization."
  },
  {
    id: 4,
    topic: "Security Mindset & CIA Triad",
    question: "What is an application's attack surface, and how do engineers reduce it?",
    answer: "Attack surface is the sum of all exposed entry points an attacker can target (HTTP routes, open ports, file parsers, admin panels, third-party dependencies). Engineers reduce it by disabling unused endpoints/ports, removing debug tools in production, and minimizing dependencies."
  },
  {
    id: 5,
    topic: "Security Mindset & CIA Triad",
    question: "Explain the Principle of Least Privilege (PoLP) with a practical database example.",
    answer: "Least Privilege means granting every user, token, and service only the minimum permissions required for its job. For example, a web backend should connect using a dedicated app DB role with SELECT/INSERT/UPDATE on app tables rather than connecting as database superuser postgres/root."
  },
  {
    id: 6,
    topic: "Security Mindset & CIA Triad",
    question: "What is the difference between Fail-Closed and Fail-Open security behavior?",
    answer: "Fail-Closed (default deny) rejects access whenever a security check encounters an error, timeout, or missing configuration. Fail-Open allows access when an error occurs, which turns a dependency outage into an instant security breach."
  },
  {
    id: 7,
    topic: "Security Mindset & CIA Triad",
    question: "What is Defense in Depth?",
    answer: "Defense in Depth is layering multiple independent security controls (such as rate limiting, authentication, parameterized queries, least-privilege DB roles, and audit monitoring) so that if any single layer has a bug, another layer still stops or contains the attack."
  },
  {
    id: 8,
    topic: "Security Mindset & CIA Triad",
    question: "How does Zero Trust differ from the traditional Castle-and-Moat network model?",
    answer: "Castle-and-Moat assumes everything inside the corporate firewall or VPN is trusted. Zero Trust assumes the network is already hostile ('never trust, always verify'), requiring authentication, authorization, and encryption on every request—including internal service-to-service traffic."
  },
  {
    id: 9,
    topic: "Security Mindset & CIA Triad",
    question: "Why should frontend code in the browser never be treated as a security boundary?",
    answer: "The user controls the browser and can inspect or modify JavaScript, DOM state, hidden fields, or bypass the UI completely with curl. Client-side checks improve user experience, while real security enforcement must always live on the server."
  },
  {
    id: 10,
    topic: "Security Mindset & CIA Triad",
    question: "What does 'security through obscurity' mean, and why is it insufficient?",
    answer: "Security through obscurity relies on keeping an implementation detail or hidden URL secret instead of enforcing real controls. It fails as soon as someone discovers the URL in logs, JS bundles, or traffic; security must hold even when attackers know how the system works."
  },

  // Lesson 2: Threat Modeling, STRIDE, Attack Trees & Risk Assessment (Q11–Q20)
  {
    id: 11,
    topic: "Threat Modeling & STRIDE",
    question: "What are the four core questions of Adam Shostack's threat modeling framework?",
    answer: "1) What are we working on? 2) What can go wrong? 3) What are we going to do about it? 4) Did we do a good enough job?"
  },
  {
    id: 12,
    topic: "Threat Modeling & STRIDE",
    question: "What does the STRIDE acronym stand for?",
    answer: "Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege."
  },
  {
    id: 13,
    topic: "Threat Modeling & STRIDE",
    question: "Distinguish between an Asset, a Threat, a Vulnerability, and Risk.",
    answer: "An Asset is something valuable to protect (customer PII). A Threat is a bad event targeting that asset (credential theft). A Vulnerability is a specific weakness enabling the threat (unsalted MD5 hashing). Risk is the combined likelihood and impact of that threat exploiting the vulnerability."
  },
  {
    id: 14,
    topic: "Threat Modeling & STRIDE",
    question: "Which security property does 'Spoofing' violate, and what defends against it?",
    answer: "Spoofing violates Authentication (impersonating another user or service). Defenses include strong authentication (Passkeys/MFA), signed session cookies/JWTs, HMAC webhook verification, and mutual TLS."
  },
  {
    id: 15,
    topic: "Threat Modeling & STRIDE",
    question: "What is 'Repudiation' in STRIDE, and how do systems mitigate it?",
    answer: "Repudiation occurs when a user denies performing an action and the system cannot prove otherwise. It is mitigated with tamper-evident, append-only audit logs recording actor ID, action, resource, timestamp, and source metadata."
  },
  {
    id: 16,
    topic: "Threat Modeling & STRIDE",
    question: "What are the four standard elements of a Data Flow Diagram (DFD) used in threat modeling?",
    answer: "External Entities (users/third parties), Processes (services/APIs), Data Stores (databases/buckets/queues), and Data Flows (arrows carrying data)—annotated with dotted lines marking Trust Boundaries."
  },
  {
    id: 17,
    topic: "Threat Modeling & STRIDE",
    question: "What is an Attack Tree?",
    answer: "An Attack Tree is a visual tree with an attacker's ultimate goal at the root branching into sub-goals combined by AND/OR logic. It helps engineers spot the easiest, lowest-cost attack path so they fix high-leverage gaps first."
  },
  {
    id: 18,
    topic: "Threat Modeling & STRIDE",
    question: "What is CVSS, and what range of scores does it produce?",
    answer: "The Common Vulnerability Scoring System (CVSS) is a standardized framework that rates the technical severity of software vulnerabilities on a scale from 0.0 (None) to 10.0 (Critical)."
  },
  {
    id: 19,
    topic: "Threat Modeling & STRIDE",
    question: "Why is raw CVSS score alone not enough for engineering vulnerability triage?",
    answer: "CVSS measures theoretical severity without knowing your deployment context. Pragmatic triage also weighs public reachability, active exploitation in the wild (CISA KEV), asset criticality, and existing compensating controls."
  },
  {
    id: 20,
    topic: "Threat Modeling & STRIDE",
    question: "What are the four classic risk treatment options after identifying a threat?",
    answer: "Mitigate (build controls to reduce risk), Eliminate/Avoid (remove the risky feature), Transfer (offload risk, e.g., using Stripe for PCI card handling), or Accept (consciously document and accept low residual risk)."
  },

  // Lesson 3: Cryptography Foundations (Q21–Q30)
  {
    id: 21,
    topic: "Cryptography Foundations",
    question: "Why is Base64 encoding NOT encryption?",
    answer: "Base64 uses no secret key and is trivially reversible by anyone in a millisecond. Encoding exists solely to safely represent binary bytes in text formats like JSON or HTTP headers, providing zero confidentiality."
  },
  {
    id: 22,
    topic: "Cryptography Foundations",
    question: "What is the difference between Hashing and Encryption?",
    answer: "Cryptographic hashing is a one-way mathematical fingerprint (cannot be reversed to get the original input). Encryption is a two-way reversible transformation requiring a secret key to decrypt ciphertext back into plaintext."
  },
  {
    id: 23,
    topic: "Cryptography Foundations",
    question: "Why should you use Argon2id or bcrypt for passwords instead of SHA-256?",
    answer: "SHA-256 is designed to be extremely fast, allowing attackers with GPUs to test billions of password guesses per second. Argon2id and bcrypt are intentionally slow, memory-hard (Argon2id), and salted per user to make offline cracking prohibitively expensive."
  },
  {
    id: 24,
    topic: "Cryptography Foundations",
    question: "What is the main difference between Symmetric and Asymmetric cryptography?",
    answer: "Symmetric cryptography uses the same shared secret key to encrypt and decrypt (very fast, e.g., AES-256-GCM). Asymmetric cryptography uses a mathematically paired public key and private key (slower, ideal for key exchange, TLS certificates, and digital signatures like Ed25519)."
  },
  {
    id: 25,
    topic: "Cryptography Foundations",
    question: "What does AEAD stand for, and why should modern apps prefer AES-256-GCM or XChaCha20-Poly1305?",
    answer: "AEAD stands for Authenticated Encryption with Associated Data. Unlike plain AES-CBC or ECB, AEAD provides both confidentiality AND an authentication tag so any single-bit tampering of ciphertext is immediately rejected."
  },
  {
    id: 26,
    topic: "Cryptography Foundations",
    question: "What is a Nonce (or IV), and what happens if you reuse one with AES-GCM under the same key?",
    answer: "A nonce ('number used once') ensures encrypting identical plaintexts yields unique ciphertexts. Reusing a (key, nonce) pair in AES-GCM catastrophically breaks both confidentiality and authentication integrity, allowing plaintext recovery and forged tags."
  },
  {
    id: 27,
    topic: "Cryptography Foundations",
    question: "When should you use an HMAC versus an Asymmetric Digital Signature?",
    answer: "Use HMAC-SHA256 when two parties share a secret (such as verifying incoming Stripe/GitHub webhooks). Use asymmetric signatures (Ed25519/ECDSA) when one party signs with a private key and many independent consumers must verify using a public key without being able to forge."
  },
  {
    id: 28,
    topic: "Cryptography Foundations",
    question: "Why must HMAC and token signature comparisons use constant-time equality like crypto.timingSafeEqual()?",
    answer: "Normal string comparison (===) exits on the first differing byte. Attackers can measure tiny response-time differences to deduce a valid signature byte-by-byte; constant-time comparison always checks every byte in identical time."
  },
  {
    id: 29,
    topic: "Cryptography Foundations",
    question: "Why is Math.random() unsafe for generating API keys, session IDs, or password reset tokens?",
    answer: "Math.random() is a non-cryptographic PRNG whose internal state can be predicted from observed outputs. Security tokens must always use an OS-backed CSPRNG like Node's crypto.randomBytes() or Web Crypto's crypto.getRandomValues()."
  },
  {
    id: 30,
    topic: "Cryptography Foundations",
    question: "What is the role of a KMS (Key Management Service) or HSM?",
    answer: "A KMS/HSM securely generates and stores master encryption keys in tamper-resistant hardware so raw master keys never touch app source code or servers, while enforcing IAM access policies and logging every key usage."
  },

  // Lesson 4: Authentication, MFA, Passkeys, Sessions & OAuth 2.0 (Q31–Q40)
  {
    id: 31,
    topic: "Authentication & Identity",
    question: "What is the difference between Authentication (AuthN) and Authorization (AuthZ), and which HTTP status codes map to each?",
    answer: "Authentication verifies who the caller is (failure -> 401 Unauthorized). Authorization verifies what that verified identity is permitted to do (failure -> 403 Forbidden or 404 Not Found)."
  },
  {
    id: 32,
    topic: "Authentication & Identity",
    question: "What is the difference between a password Salt and a Pepper?",
    answer: "A Salt is a unique, non-secret random value stored alongside each user's password hash to prevent identical passwords from producing identical hashes. A Pepper is a single secret key stored outside the database (in KMS/env secrets) mixed in before hashing so a SQL-only dump still cannot be cracked."
  },
  {
    id: 33,
    topic: "Authentication & Identity",
    question: "Why is SMS-based MFA considered weaker than TOTP apps or hardware Passkeys?",
    answer: "SMS codes are vulnerable to SIM-swapping attacks, telecom SS7 interception, and real-time phishing proxies. TOTP eliminates SIM-swapping, while FIDO2/WebAuthn Passkeys eliminate real-time phishing as well."
  },
  {
    id: 34,
    topic: "Authentication & Identity",
    question: "How do Passkeys (WebAuthn / FIDO2) prevent phishing attacks?",
    answer: "Passkeys use asymmetric keypairs where the browser cryptographically binds each login signature to the exact website origin (rpId). If a user is tricked onto a lookalike phishing domain, the browser passes the evil origin and the authenticator refuses to sign for the real site."
  },
  {
    id: 35,
    topic: "Authentication & Identity",
    question: "What are the key trade-offs between Stateful Server Sessions and Stateless JWTs?",
    answer: "Stateful opaque session cookies stored in Redis/Postgres support instant revocation ('log out everywhere') and keep tokens small. Stateless JWTs avoid central session lookups across microservices, but cannot be instantly revoked before expiration without short TTLs plus revocable refresh tokens or denylists."
  },
  {
    id: 36,
    topic: "Authentication & Identity",
    question: "Is the payload of a standard JWT encrypted?",
    answer: "No! Standard JWTs (JWS) are only Base64URL-encoded and digitally signed—anyone holding the token can decode and read every claim in the payload. Never put secrets or sensitive PII inside a standard JWT."
  },
  {
    id: 37,
    topic: "Authentication & Identity",
    question: "Which three cookie flags should every browser session cookie set?",
    answer: "HttpOnly (blocks JavaScript document.cookie access against XSS theft), Secure (sent only over HTTPS), and SameSite=Lax or Strict (protects against CSRF)."
  },
  {
    id: 38,
    topic: "Authentication & Identity",
    question: "What is Session Fixation, and how do you prevent it?",
    answer: "Session Fixation occurs when an attacker plants a known session ID in a victim's browser before login and hijacks the session after the victim authenticates. Prevent it by always generating a brand-new session ID upon login or privilege change."
  },
  {
    id: 39,
    topic: "Authentication & Identity",
    question: "How does OpenID Connect (OIDC) differ from plain OAuth 2.0?",
    answer: "OAuth 2.0 is an authorization delegation protocol (issuing scoped Access Tokens to call APIs). OpenID Connect is an authentication identity layer built on top of OAuth 2.0 that adds a standardized signed ID Token proving who logged in."
  },
  {
    id: 40,
    topic: "Authentication & Identity",
    question: "What does PKCE (Proof Key for Code Exchange) protect against in OAuth 2.0?",
    answer: "PKCE prevents Authorization Code interception attacks: the client hashes a random secret code_verifier into code_challenge during the initial redirect and must present the original code_verifier during the token swap, making stolen auth codes unusable."
  },

  // Lesson 5: Authorization, RBAC, ABAC, IDOR/BOLA & Multi-Tenant Isolation (Q41–Q50)
  {
    id: 41,
    topic: "Authorization & Multi-Tenancy",
    question: "Compare RBAC, ABAC, and ReBAC authorization models.",
    answer: "RBAC grants permissions via static roles (admin, editor). ABAC evaluates dynamic attributes of the user, resource, and environment (department, amount, time). ReBAC (like Google Zanzibar) evaluates graph relationships between users, teams, folders, and objects."
  },
  {
    id: 42,
    topic: "Authorization & Multi-Tenancy",
    question: "What is BOLA (Broken Object Level Authorization) / IDOR?",
    answer: "BOLA/IDOR (OWASP API #1) occurs when an endpoint accepts an object ID (e.g., /api/invoices/502) and returns or modifies the record without verifying that the authenticated caller actually owns or has permission to access that specific object."
  },
  {
    id: 43,
    topic: "Authorization & Multi-Tenancy",
    question: "What is the difference between Horizontal and Vertical Privilege Escalation?",
    answer: "Horizontal escalation is accessing another peer user's or tenant's data at the same privilege level (User A viewing User B's orders). Vertical escalation is a lower-privileged user executing higher-privileged actions (a regular member invoking an admin delete route)."
  },
  {
    id: 44,
    topic: "Authorization & Multi-Tenancy",
    question: "Does switching from sequential numeric IDs (1, 2, 3) to random UUIDs fix IDOR/BOLA?",
    answer: "No. UUIDs make casual guessing harder (good defense in depth), but UUIDs leak in logs, shared URLs, emails, and analytics. Server-side ownership and tenant checks are still mandatory on every object access."
  },
  {
    id: 45,
    topic: "Authorization & Multi-Tenancy",
    question: "What is Mass Assignment (BOPLA), and how do you prevent it?",
    answer: "Mass Assignment occurs when raw request JSON (req.body) is passed directly into a database create/update call, letting attackers inject privileged fields like role: 'admin' or plan: 'enterprise'. Prevent it by validating input with an explicit field allowlist schema."
  },
  {
    id: 46,
    topic: "Authorization & Multi-Tenancy",
    question: "What is Broken Function Level Authorization (BFLA)?",
    answer: "BFLA happens when an application enforces authentication or role checks on some routes (or only hides UI buttons) but forgets to enforce role/permission checks on privileged backend endpoints like /api/admin/export."
  },
  {
    id: 47,
    topic: "Authorization & Multi-Tenancy",
    question: "Where should the caller's tenant_id or user_id come from during a backend mutation?",
    answer: "Always derive tenant_id and user_id strictly from the server-verified session or cryptographically verified token—NEVER trust an ownerId or tenantId sent in the request body, headers, or query string."
  },
  {
    id: 48,
    topic: "Authorization & Multi-Tenancy",
    question: "How does PostgreSQL Row-Level Security (RLS) protect multi-tenant applications?",
    answer: "RLS lets you define database-level policies (e.g., tenant_id = current_setting('app.current_tenant_id')) enforced directly by Postgres on every query, preventing cross-tenant data leaks even if application code accidentally omits a WHERE tenant_id filter."
  },
  {
    id: 49,
    topic: "Authorization & Multi-Tenancy",
    question: "When should an API return 404 Not Found instead of 403 Forbidden on an unauthorized object request?",
    answer: "When accessing private per-user or per-tenant objects (like /api/invoices/:id), returning 404 prevents attackers from confirming whether an invoice ID exists in another customer's account (preventing resource existence enumeration)."
  },
  {
    id: 50,
    topic: "Authorization & Multi-Tenancy",
    question: "Why should authorization tests explicitly include negative test cases?",
    answer: "Happy-path tests only prove authorized users succeed. Negative tests prove that unauthenticated callers receive 401, peers from another tenant receive 404/403 (preventing IDOR), and non-admin roles receive 403 on admin actions."
  },

  // Lesson 6: Injection Defenses (Q51–Q60)
  {
    id: 51,
    topic: "Injection Defenses",
    question: "What single root cause unites SQL Injection, Command Injection, XSS, and SSTI?",
    answer: "Concatenating or interpolating untrusted user data directly into a string that an interpreter (SQL engine, OS shell, browser DOM, or template engine) parses as executable code instead of keeping code and data structurally separate."
  },
  {
    id: 52,
    topic: "Injection Defenses",
    question: "How do Parameterized Queries (Prepared Statements) stop SQL Injection?",
    answer: "The database parses and compiles the SQL statement structure first with placeholders ($1, ?), then binds user input strictly as typed literal values afterward—so quotes or SQL keywords inside the input can never alter query syntax."
  },
  {
    id: 53,
    topic: "Injection Defenses",
    question: "How do you safely handle dynamic ORDER BY or table/column names in SQL where bound parameters don't work?",
    answer: "Map user input against a strict hardcoded allowlist dictionary (e.g., { price: 'price_cents ASC', newest: 'created_at DESC' }) and reject or default any value not in the allowlist."
  },
  {
    id: 54,
    topic: "Injection Defenses",
    question: "Why is child_process.execFile() with an argument array safer than child_process.exec()?",
    answer: "exec() invokes a shell (/bin/sh -c), which interprets metacharacters like ;, &&, |, and $() as extra commands. execFile() with shell: false spawns the target binary directly and passes arguments as raw argv strings with no shell parsing."
  },
  {
    id: 55,
    topic: "Injection Defenses",
    question: "What are the three main categories of Cross-Site Scripting (XSS)?",
    answer: "Stored XSS (payload saved in DB and rendered to other users), Reflected XSS (payload passed in URL/request and echoed in HTML response), and DOM-based XSS (client-side JS reads untrusted source like location.search and writes to an unsafe sink like innerHTML)."
  },
  {
    id: 56,
    topic: "Injection Defenses",
    question: "Why is element.textContent safe against XSS while element.innerHTML is dangerous?",
    answer: "textContent inserts characters strictly as inert text nodes without invoking the browser's HTML parser, whereas innerHTML parses and executes injected tags and event handlers like <img onerror=...>."
  },
  {
    id: 57,
    topic: "Injection Defenses",
    question: "Why isn't HTML-entity escaping enough if user input is placed inside an <a href='...'> attribute?",
    answer: "Because an attacker can submit javascript:alert(1) without using any angle brackets! URLs placed in href/src attributes must be validated to permit only safe protocols like https:, http:, or safe relative paths."
  },
  {
    id: 58,
    topic: "Injection Defenses",
    question: "What is Server-Side Template Injection (SSTI), and how do you prevent it?",
    answer: "SSTI happens when untrusted input is concatenated into the template source string itself (allowing expressions like {{7*7}} to execute on the server, often leading to RCE). Prevent it by always passing user input strictly as template data variables."
  },
  {
    id: 59,
    topic: "Injection Defenses",
    question: "What is a Path Traversal attack, and how do you prevent it?",
    answer: "Path Traversal uses sequences like ../../../etc/passwd in a filename to escape the intended upload directory. Prevent it by generating random UUID filenames (mapping to display names in DB) or checking that path.resolve(baseDir, input) starts with baseDir + path.sep."
  },
  {
    id: 60,
    topic: "Injection Defenses",
    question: "Why should user-uploaded files never be validated solely by their file extension?",
    answer: "Anyone can rename a malicious HTML/JS file or polyglot script to avatar.png. Validate file magic bytes/MIME types, enforce size limits, strip metadata, store in non-executable object storage, and serve from an isolated domain with Content-Disposition: attachment and nosniff."
  },

  // Lesson 7: Web Attacks — CSRF, SSRF, Clickjacking, Open Redirects & CORS (Q61–Q70)
  {
    id: 61,
    topic: "Web & Browser Attacks",
    question: "How does a Cross-Site Request Forgery (CSRF) attack work?",
    answer: "A malicious website tricks a logged-in victim's browser into sending an unintended state-changing request (e.g., hidden POST form) to your app. Because browsers automatically attach session cookies to matching domains, your server executes the forged action."
  },
  {
    id: 62,
    topic: "Web & Browser Attacks",
    question: "What are the three primary defenses against CSRF?",
    answer: "Setting SameSite=Lax (or Strict) on session cookies, validating an unpredictable per-session CSRF token on state-changing requests, and verifying Origin / Sec-Fetch-Site headers—while never mutating state on GET requests."
  },
  {
    id: 63,
    topic: "Web & Browser Attacks",
    question: "What is Server-Side Request Forgery (SSRF)?",
    answer: "SSRF occurs when an attacker supplies a URL that your backend server fetches on their behalf, abusing the server's trusted network position to reach internal VPC services, localhost ports, or cloud metadata endpoints."
  },
  {
    id: 64,
    topic: "Web & Browser Attacks",
    question: "Why is http://169.254.169.254/ a prime target in cloud SSRF attacks?",
    answer: "169.254.169.254 is the link-local Instance Metadata Service (IMDS) IP used by AWS, GCP, and Azure VMs; an unrestricted SSRF GET request can retrieve temporary IAM role credentials unless blocked and hardened with IMDSv2."
  },
  {
    id: 65,
    topic: "Web & Browser Attacks",
    question: "What is Clickjacking, and what is the modern HTTP header to stop it?",
    answer: "Clickjacking embeds your site inside a transparent malicious iframe so users unwittingly click hidden buttons on your app. Stop it with Content-Security-Policy: frame-ancestors 'none' (plus X-Frame-Options: DENY for legacy browsers)."
  },
  {
    id: 66,
    topic: "Web & Browser Attacks",
    question: "What is an Open Redirect vulnerability, and why is it risky?",
    answer: "An Open Redirect blindly forwards users to an attacker-controlled URL (e.g., /login?next=https://evil.com). It makes phishing links look legitimate under your trusted domain and can be chained to steal OAuth authorization codes."
  },
  {
    id: 67,
    topic: "Web & Browser Attacks",
    question: "Why does checking only nextUrl.startsWith('/') fail to stop Open Redirects?",
    answer: "Protocol-relative URLs like //evil.com start with '/' yet browsers interpret them as https://evil.com! Always require a single leading slash NOT followed by another slash or backslash, or use an explicit allowlist."
  },
  {
    id: 68,
    topic: "Web & Browser Attacks",
    question: "What is the Same-Origin Policy (SOP), and what three parts define an Origin?",
    answer: "SOP is the browser's fundamental isolation rule preventing scripts on one origin from reading responses from another origin. An origin is defined strictly by the tuple: Scheme (https) + Hostname (app.example.com) + Port (443)."
  },
  {
    id: 69,
    topic: "Web & Browser Attacks",
    question: "Why is reflecting req.headers.origin in Access-Control-Allow-Origin together with Access-Control-Allow-Credentials: true a critical vulnerability?",
    answer: "It allows any website on the internet to send credentialed cross-origin requests from a logged-in user's browser and read private authenticated responses straight from your API."
  },
  {
    id: 70,
    topic: "Web & Browser Attacks",
    question: "Does CORS protect your API from unauthorized curl scripts or server-side attackers?",
    answer: "No. CORS is enforced solely by web browsers. Non-browser clients like curl ignore CORS headers completely, so real server-side authentication and authorization are always required."
  },

  // Lesson 8: Secrets Management, Supply Chain & SSDLC (Q71–Q80)
  {
    id: 71,
    topic: "Secrets & Supply Chain",
    question: "Why is adding a second Git commit that deletes an accidentally committed API key NOT enough?",
    answer: "Git preserves every prior commit in repository history, forks, and CI caches, and automated bots scrape public GitHub pushes in seconds. The leaked credential must be immediately revoked and rotated at the provider."
  },
  {
    id: 72,
    topic: "Secrets & Supply Chain",
    question: "What is the exact 3-step incident response order when a production secret leaks into Git?",
    answer: "1) Revoke and rotate the credential immediately at the provider. 2) Audit provider/cloud logs to check for unauthorized usage or created backdoors. 3) Scrub Git history (git filter-repo) and add pre-commit/CI secret scanning."
  },
  {
    id: 73,
    topic: "Secrets & Supply Chain",
    question: "Why should server secrets never be stored in NEXT_PUBLIC_* or VITE_* environment variables?",
    answer: "Variables prefixed with NEXT_PUBLIC_ or VITE_ are intentionally inlined into client-side JavaScript bundles shipped to every visitor's browser, making them completely public."
  },
  {
    id: 74,
    topic: "Secrets & Supply Chain",
    question: "How does GitHub Actions OIDC improve CI/CD secret security?",
    answer: "Instead of storing long-lived static AWS/GCP keys in CI secrets, GitHub Actions OIDC issues short-lived, cryptographically signed tokens tied to a specific repo/branch/workflow that cloud IAM exchanges for temporary credentials."
  },
  {
    id: 75,
    topic: "Secrets & Supply Chain",
    question: "What is an SBOM (Software Bill of Materials)?",
    answer: "An SBOM (in SPDX or CycloneDX format) is a machine-readable inventory of every direct and transitive library, version, and dependency shipped inside a build artifact, enabling rapid vulnerability impact checks when new zero-days appear."
  },
  {
    id: 76,
    topic: "Secrets & Supply Chain",
    question: "Why should teams commit lockfiles (package-lock.json / pnpm-lock.yaml) and use frozen installs in CI?",
    answer: "Lockfiles pin exact dependency versions and SHA integrity hashes so CI builds are reproducible and cannot silently pull a newly hijacked minor/patch package release."
  },
  {
    id: 77,
    topic: "Secrets & Supply Chain",
    question: "What is Typosquatting in open-source package ecosystems?",
    answer: "Typosquatting is publishing malicious packages with names nearly identical to popular libraries (e.g., lodahs or reqeusts) hoping developers mistype an install command and execute malicious install scripts."
  },
  {
    id: 78,
    topic: "Secrets & Supply Chain",
    question: "What is the difference between SAST and DAST?",
    answer: "SAST (Static Application Security Testing) analyzes source code without running it (great in PRs for catching SQLi, hardcoded keys, unsafe sinks). DAST (Dynamic Application Security Testing) tests a live running app from the outside (great for runtime headers, CORS, and auth flows)."
  },
  {
    id: 79,
    topic: "Secrets & Supply Chain",
    question: "What does Software Composition Analysis (SCA) check?",
    answer: "SCA scans third-party dependencies, lockfiles, and container images against known CVE advisories and license policies to flag vulnerable external packages."
  },
  {
    id: 80,
    topic: "Secrets & Supply Chain",
    question: "What is the purpose of secret scanners like gitleaks or GitHub Push Protection?",
    answer: "They detect credential patterns and high-entropy secrets in commits locally or before push so accidental leaks are blocked before secrets ever enter shared repositories."
  },

  // Lesson 9: Privacy by Design, PII, Data Minimization, GDPR & Logging Safety (Q81–Q90)
  {
    id: 81,
    topic: "Privacy by Design & Logging",
    question: "What counts as Personal Data / PII under modern privacy laws like GDPR?",
    answer: "Any information relating to an identified or identifiable individual—including not just names, emails, and SSNs, but also indirect/online identifiers like IP addresses, cookie IDs, device IDs, and precise geolocation."
  },
  {
    id: 82,
    topic: "Privacy by Design & Logging",
    question: "Explain Data Minimization and Purpose Limitation in plain English.",
    answer: "Data Minimization means collecting only the minimum personal data strictly needed for a feature. Purpose Limitation means using collected data only for the specific purpose disclosed to the user (e.g., not repurposing 2FA phone numbers for marketing spam)."
  },
  {
    id: 83,
    topic: "Privacy by Design & Logging",
    question: "What is the difference between Encryption in Transit and Encryption at Rest?",
    answer: "Encryption in Transit (TLS 1.3) protects data while traveling across networks. Encryption at Rest protects stored data on disks, backups, or database columns if storage media or raw dumps are stolen."
  },
  {
    id: 84,
    topic: "Privacy by Design & Logging",
    question: "What is GDPR's Right to Erasure ('Right to be Forgotten')?",
    answer: "It gives individuals the right to request deletion of their personal data when it is no longer needed for its original purpose or consent is withdrawn, subject to legal retention obligations like tax records."
  },
  {
    id: 85,
    topic: "Privacy by Design & Logging",
    question: "How does Crypto-Shredding enable Right to Erasure in immutable backups and event streams?",
    answer: "Each user's personal data is encrypted with a unique per-user Data Encryption Key (DEK). When the user requests erasure, permanently destroying that DEK renders all encrypted copies in backups and event archives mathematically unrecoverable."
  },
  {
    id: 86,
    topic: "Privacy by Design & Logging",
    question: "List five categories of data that must NEVER be written to application logs.",
    answer: "Passwords, Authorization headers/JWTs/session cookies, API keys/private keys, raw credit card numbers/CVVs, and sensitive government IDs like SSNs."
  },
  {
    id: 87,
    topic: "Privacy by Design & Logging",
    question: "Why should secrets and PII never be placed in URL query parameters?",
    answer: "Full URLs (including query strings) are routinely stored in plaintext across reverse-proxy access logs, CDN logs, browser history, corporate proxies, and outbound Referer headers."
  },
  {
    id: 88,
    topic: "Privacy by Design & Logging",
    question: "How should engineers correlate user activity in logs without logging emails or names?",
    answer: "Log opaque, non-identifying system IDs (such as userId: 'usr_91f2' and requestId: 'req_a7c') and configure structured logger redaction rules to scrub sensitive fields automatically."
  },
  {
    id: 89,
    topic: "Privacy by Design & Logging",
    question: "Why do error trackers (like Sentry) and session replay tools pose privacy risks?",
    answer: "By default they can capture request bodies, DOM form inputs, headers, or user emails during crashes or recordings. Teams must configure input masking and beforeSend PII/secret scrubbing."
  },
  {
    id: 90,
    topic: "Privacy by Design & Logging",
    question: "Why should most SaaS apps avoid storing raw credit card numbers directly?",
    answer: "Handling raw card numbers brings massive PCI-DSS compliance scope and breach liability. Using tokenized hosted payment fields (like Stripe Elements) keeps raw card data completely off your servers."
  },

  // Lesson 10: Security Headers, Rate Limiting, Monitoring & Incident Response (Q91–Q100)
  {
    id: 91,
    topic: "Headers & Incident Response",
    question: "What attack does HTTP Strict-Transport-Security (HSTS) prevent?",
    answer: "HSTS instructs browsers to connect strictly over HTTPS for the specified max-age (and optionally preload), preventing plaintext HTTP downgrade and SSL-stripping attacks on untrusted networks."
  },
  {
    id: 92,
    topic: "Headers & Incident Response",
    question: "What does a strict Content-Security-Policy (CSP) protect against?",
    answer: "CSP restricts which scripts, styles, and frames a browser may load or execute—serving as powerful Defense in Depth against XSS (using per-request nonces and strict-dynamic) and Clickjacking (using frame-ancestors)."
  },
  {
    id: 93,
    topic: "Headers & Incident Response",
    question: "Why is including 'unsafe-inline' in CSP script-src discouraged?",
    answer: "'unsafe-inline' allows any inline script tag or inline event handler (like onerror=...) to execute, largely defeating CSP's ability to block XSS payloads. Use cryptographic nonces or hashes instead."
  },
  {
    id: 94,
    topic: "Headers & Incident Response",
    question: "What does X-Content-Type-Options: nosniff do?",
    answer: "It stops browsers from MIME-sniffing (guessing) a file's content type, preventing uploaded plain-text or image files containing HTML/JS from being executed as scripts."
  },
  {
    id: 95,
    topic: "Headers & Incident Response",
    question: "Why is Referrer-Policy: strict-origin-when-cross-origin a recommended default?",
    answer: "It sends full path info only on same-origin navigations, sends just the bare origin (no path/query) on cross-origin HTTPS links, and sends nothing on HTTPS-to-HTTP downgrades—preventing private URL paths from leaking to external sites."
  },
  {
    id: 96,
    topic: "Headers & Incident Response",
    question: "Why should login rate limiting not rely solely on client IP addresses?",
    answer: "Offices, schools, and mobile carriers share NAT IPs (causing false blocks for innocent users), while attackers use distributed botnets across thousands of IPs. Combine per-IP and per-account/identifier limits."
  },
  {
    id: 97,
    topic: "Headers & Incident Response",
    question: "What HTTP status code should rate-limited requests return?",
    answer: "HTTP 429 Too Many Requests, ideally accompanied by a Retry-After header telling honest clients when to back off."
  },
  {
    id: 98,
    topic: "Headers & Incident Response",
    question: "What essential fields belong in every security audit log entry?",
    answer: "Who (actor ID/role), What (action performed), Which resource (target ID/tenant), When (UTC timestamp), Where (client IP/User-Agent/requestId), and Outcome (allowed/denied)—stored in an append-only sink."
  },
  {
    id: 99,
    topic: "Headers & Incident Response",
    question: "What is /.well-known/security.txt (RFC 9116)?",
    answer: "A standard plain-text file published on your domain listing your official security contact email, PGP key, and disclosure policy so security researchers can privately report vulnerabilities."
  },
  {
    id: 100,
    topic: "Headers & Incident Response",
    question: "Why should incident postmortems be blameless?",
    answer: "Blaming individuals incentivizes hiding mistakes and slows incident reporting. Blameless postmortems uncover systemic weaknesses—missing automation, missing tests, or unsafe defaults—so engineering fixes prevent the entire class of failure permanently."
  }
];

module.exports = securityFoundationsBasic;
