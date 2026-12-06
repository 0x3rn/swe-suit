/**
 * Module 05 — How the Web Works: Advanced Interview Prep (Q101–Q200)
 * Deep-dive architecture, security, RFC edge cases, protocol internals, and production debugging Q&As.
 */

const howTheWebWorksAdvanced = [
  // Lesson 1: End-to-End URL Journey & Edge Mechanics (Q101–Q110)
  {
    id: 101,
    topic: "End-to-End URL Journey (Advanced)",
    question: "Explain Happy Eyeballs (RFC 8305) and why modern browsers implement it.",
    answer: "When a domain returns both IPv6 (AAAA) and IPv4 (A) records, a broken IPv6 route could normally stall TCP connection attempts for seconds. Happy Eyeballs tries IPv6 first, waits a short connection attempt delay (~250 ms), and then races IPv4 in parallel, adopting whichever socket connects first so dual-stack users never experience long hangs."
  },
  {
    id: 102,
    topic: "End-to-End URL Journey (Advanced)",
    question: "What is HTTP/2 and HTTP/3 Connection Coalescing, and what two strict conditions must hold?",
    answer: "Connection Coalescing lets a browser reuse an existing TCP/QUIC connection opened for origin A (e.g., app.example.com) to send requests for origin B (e.g., assets.example.com) with zero extra handshake. Both hostnames must resolve to an overlapping IP address AND the server's presented TLS certificate SAN must validly cover both hostnames (with matching credential/isolation state)."
  },
  {
    id: 103,
    topic: "End-to-End URL Journey (Advanced)",
    question: "How does HTTP 103 Early Hints speed up cold page loads compared to waiting for 200 OK?",
    answer: "While the origin backend is still executing slow database queries to render dynamic HTML (say 200 ms), the edge/server immediately sends an informational 103 Early Hints response containing Link: </app.css>; rel=preload headers. The browser uses that otherwise idle server think-time to download critical CSS, fonts, and hero images early."
  },
  {
    id: 104,
    topic: "End-to-End URL Journey (Advanced)",
    question: "How do browsers handle Internationalized Domain Names (IDNs) safely to prevent homograph phishing?",
    answer: "Browsers encode Unicode hostnames into ASCII-Compatible Encoding (Punycode, prefixed with xn--) before sending DNS queries or TLS SNI. To defeat homograph attacks (e.g., Cyrillic 'а' spoofing Latin 'a' in apple.com), browsers display raw xn-- Punycode in the address bar whenever mixed scripts or confusable characters are detected."
  },
  {
    id: 105,
    topic: "End-to-End URL Journey (Advanced)",
    question: "How does a Service Worker intercept the normal end-to-end URL fetch lifecycle?",
    answer: "After URL parsing and HSTS checks, if an active Service Worker controls the page's scope, the browser dispatches a fetch event to the worker thread before hitting the HTTP cache or network. The worker can serve from Cache Storage offline, apply stale-while-revalidate, or stream synthetic responses."
  },
  {
    id: 106,
    topic: "End-to-End URL Journey (Advanced)",
    question: "Why can TCP Slow Start delay the first paint of a large HTML page even on a fast 1 Gbps link?",
    answer: "A brand-new TCP connection starts with a small Initial Congestion Window (typically 10 MSS, ~14.6 KB). If your critical above-the-fold HTML and inlined CSS exceed ~14 KB compressed, the server must wait an extra full RTT for client ACKs before sending the next batch of packets."
  },
  {
    id: 107,
    topic: "End-to-End URL Journey (Advanced)",
    question: "Compare the network effects of dns-prefetch, preconnect, preload, and prefetch resource hints.",
    answer: "dns-prefetch only resolves DNS early. preconnect completes DNS + TCP/QUIC + TLS handshake to a critical third-party origin early. preload fetches a high-priority resource needed for the CURRENT page immediately (fonts, LCP image). prefetch speculatively fetches a low-priority asset likely needed for the NEXT navigation."
  },
  {
    id: 108,
    topic: "End-to-End URL Journey (Advanced)",
    question: "Why does Chrome partition its HTTP cache and network connections by top-level site?",
    answer: "Historically, a shared cross-site cache let evil.test time how fast bank.com/logo.png loaded to infer whether you were logged into bank.com (XS-Leak timing attack). Network & Cache Partitioning keys cache entries and sockets by (top-level site, frame site, resource URL), eliminating cross-site cache snooping at the slight cost of fewer cross-site CDN cache hits."
  },
  {
    id: 109,
    topic: "End-to-End URL Journey (Advanced)",
    question: "What happens if an HTTPS page tries to load an insecure http:// script or image (Mixed Content)?",
    answer: "Active mixed content (http:// scripts, stylesheets, iframes, fetch) is strictly blocked because an attacker could hijack the entire HTTPS page. Passive mixed content (http:// images, audio, video) is automatically upgraded to https:// by modern browsers (autoupgrade) or blocked if HTTPS fails."
  },
  {
    id: 110,
    topic: "End-to-End URL Journey (Advanced)",
    question: "Why can a redirect chain (http://site.com -> https://site.com -> https://www.site.com/en/) severely hurt LCP?",
    answer: "Each redirect hop adds a full network round trip (plus extra DNS/TCP/TLS handshakes when hostnames change) before the browser receives byte 1 of HTML. Consolidating to a single canonical redirect + HSTS preload eliminates hundreds of milliseconds of dead time."
  },

  // Lesson 2: DNS Internals & Edge Cases (Q111–Q120)
  {
    id: 111,
    topic: "DNS Internals (Advanced)",
    question: "Why does RFC 1034 forbid placing a CNAME record at the zone apex (@), and how do ALIAS/ANAME/CNAME flattening work around it?",
    answer: "RFC 1034 states a CNAME cannot coexist with any other record at the same owner name. Because the zone apex MUST contain NS and SOA records (and often MX/TXT), a standard CNAME at @ breaks DNS and email. Providers bypass this by resolving the target CNAME behind the scenes on the authoritative server and returning synthetic A/AAAA records directly to resolvers."
  },
  {
    id: 112,
    topic: "DNS Internals (Advanced)",
    question: "Explain DNS Negative Caching and how an SOA record controls it.",
    answer: "When an authoritative server returns NXDOMAIN (domain doesn't exist) or NODATA (name exists, requested type doesn't), it attaches the zone's SOA record. Per RFC 2308, recursive resolvers cache that negative answer for min(SOA TTL, SOA MINIMUM field) seconds — which explains why creating a DNS record right AFTER testing it can still fail until the negative cache expires!"
  },
  {
    id: 113,
    topic: "DNS Internals (Advanced)",
    question: "When does classic DNS fall back from UDP port 53 to TCP port 53?",
    answer: "DNS uses UDP/53 for low-latency single-packet queries, but switches to TCP/53 when a response exceeds the UDP payload limit (512 bytes classic, or EDNS0 negotiated size ~1232 bytes) and arrives with the Truncated (TC=1) header flag — common with DNSSEC signatures or huge TXT records — as well as for zone transfers (AXFR/IXFR)."
  },
  {
    id: 114,
    topic: "DNS Internals (Advanced)",
    question: "How does BGP Anycast allow 1.1.1.1 and the 13 Root server names to serve billions of queries with low latency?",
    answer: "With Anycast, hundreds of physical data centers worldwide announce the exact same IP prefix over BGP. Internet routers automatically forward each user's DNS packets to the topologically closest healthy PoP, providing both low latency and built-in DDoS absorption."
  },
  {
    id: 115,
    topic: "DNS Internals (Advanced)",
    question: "Explain the DNSSEC chain of trust using DNSKEY, RRSIG, and DS records.",
    answer: "A zone signs its record sets with its private Zone Signing Key (ZSK), publishing signatures in RRSIG records and public keys in DNSKEY records (which are signed by its Key Signing Key, KSK). To link trust upward, a hash of the child's KSK is published as a DS (Delegation Signer) record in the parent TLD zone, chaining cryptographically all the way up to the Root trust anchor."
  },
  {
    id: 116,
    topic: "DNS Internals (Advanced)",
    question: "What are Glue Records in DNS, and why are they needed?",
    answer: "If example.com's authoritative nameserver is ns1.example.com (a subdomain inside its own zone), a resolver faces a circular dependency: it needs example.com's NS to find ns1.example.com's IP! Glue records are A/AAAA IP addresses stored directly in the parent (.com) TLD zone to break that chicken-and-egg loop."
  },
  {
    id: 117,
    topic: "DNS Internals (Advanced)",
    question: "What is EDNS Client Subnet (ECS) and what trade-off does it introduce?",
    answer: "When users query a centralized resolver like 8.8.8.8, an authoritative GeoDNS/CDN server sees the resolver's IP instead of the user's location. ECS (RFC 7871) forwards a truncated prefix of the client's IP subnet (e.g., /24 IPv4) to route users to closer CDN PoPs — at the trade-off of slightly reduced privacy and lower resolver cache efficiency."
  },
  {
    id: 118,
    topic: "DNS Internals (Advanced)",
    question: "How do DNS HTTPS / SVCB records (RFC 9460) optimize modern web connections?",
    answer: "Queried in parallel with A/AAAA, an HTTPS record delivers connection metadata upfront: ALPN protocols (like h3 so browsers can speak HTTP/3 on the very first visit without waiting for Alt-Svc), IPv4/IPv6 hints, apex aliasing, and Encrypted Client Hello (ECH) public keys."
  },
  {
    id: 119,
    topic: "DNS Internals (Advanced)",
    question: "What is a DNS Rebinding attack, and how do backends mitigate it?",
    answer: "An attacker controls evil.com with a 0-second TTL: first resolving to the attacker's IP to load malicious JS, then immediately rebinding evil.com to 127.0.0.1 or 169.254.169.254 so the browser's Same-Origin Policy lets evil.com's JS read local dev servers or cloud metadata APIs! Mitigate by validating the HTTP Host header strictly on local/internal services and blocking private IPs in DNS resolvers."
  },
  {
    id: 120,
    topic: "DNS Internals (Advanced)",
    question: "What is Split-Horizon (Split-Brain) DNS?",
    answer: "Split-Horizon DNS returns different DNS answers for the same domain depending on where the query originates — for example, resolving internal.company.com to private RFC 1918 IPs (10.x.x.x) inside the corporate VPN/VPC while returning either NXDOMAIN or public load-balancer IPs to the external internet."
  },

  // Lesson 3: URLs, Origins, PSL & Encoding Edge Cases (Q121–Q130)
  {
    id: 121,
    topic: "URLs & Origins (Advanced)",
    question: "Explain the Public Suffix List (PSL) and why browsers cannot just take the last two domain labels as a Site.",
    answer: "Taking the last two labels fails for country TLDs like co.uk (bbc.co.uk and evil.co.uk would falsely share 'co.uk'!) and multi-tenant hosting platforms like github.io, vercel.app, or s3.amazonaws.com. The community-maintained Public Suffix List defines effective TLDs (eTLDs) so browsers compute eTLD+1 accurately for cookies, SameSite, and origin isolation."
  },
  {
    id: 122,
    topic: "URLs & Origins (Advanced)",
    question: "What is 'Schemeful Same-Site' and why did browsers adopt it?",
    answer: "Originally, http://example.com and https://example.com were treated as Same-Site, letting a network attacker who hijacked an insecure http:// subdomain abuse SameSite cookies against the secure https:// site. Schemeful Same-Site includes the scheme in the site tuple (scheme + eTLD+1), treating HTTP and HTTPS as cross-site."
  },
  {
    id: 123,
    topic: "URLs & Origins (Advanced)",
    question: "What is an 'opaque origin' (serialized as 'null'), and when do browsers assign one?",
    answer: "An opaque origin is a unique, non-matching origin that is never Same-Origin with anything (not even another 'null' origin!). Browsers assign opaque origins to sandboxed iframes (without allow-same-origin), data: URLs, file:// pages (in many contexts), and cross-origin redirects. Never allowlist 'Access-Control-Allow-Origin: null' because sandboxed attacker iframes can trivially spoof Origin: null!"
  },
  {
    id: 124,
    topic: "URLs & Origins (Advanced)",
    question: "How can double percent-encoding bypass naive WAFs or path traversal filters?",
    answer: "If a firewall checks for '../' once and decodes '%252e%252e%252f' into '%2e%2e%2f' (letting it pass), and a downstream app framework decodes the path a second time into '../', an attacker achieves path traversal! Always decode strictly once at the canonical boundary, normalize paths, and verify containment against a resolved base directory."
  },
  {
    id: 125,
    topic: "URLs & Origins (Advanced)",
    question: "Why is userinfo (https://trusted.com@evil.com) dangerous in URL parsing and SSRF checks?",
    answer: "Different URL parsers (RFC 3986 vs WHATWG URL vs regexes) disagree on edge cases with '@', backslashes '\\', and multiple colons. In SSRF attacks, a naive validator might extract 'trusted.com' while the actual HTTP client connects to 'evil.com'. Always parse with one standard URL parser and validate the resolved IP after DNS lookup."
  },
  {
    id: 126,
    topic: "URLs & Origins (Advanced)",
    question: "How does a Single-Page App (SPA) using History API routing differ from hash routing (#/orders) at the HTTP layer?",
    answer: "With hash routing (#/orders), the browser always requests GET / from the server and JS reads window.location.hash. With History API routing (/orders), refreshing the page sends GET /orders directly to the server — so your server/CDN MUST configure a fallback rewrite to serve index.html (while keeping real 404s for unknown /api/* routes)."
  },
  {
    id: 127,
    topic: "URLs & Origins (Advanced)",
    question: "Why did browsers deprecate document.domain mutation for relaxing Same-Origin Policy across subdomains?",
    answer: "Historically, a.example.com and b.example.com could both set document.domain = 'example.com' to share DOM access, which broke modern out-of-process site isolation (process-per-origin) and opened cross-subdomain XSS risks. Browsers now disable it by default via Origin-Agent-Cluster, recommending window.postMessage() instead."
  },
  {
    id: 128,
    topic: "URLs & Origins (Advanced)",
    question: "What is URL Parameter Pollution (HPP) and how do web servers handle duplicate query keys like ?role=user&role=admin?",
    answer: "RFC 3986 does not mandate how duplicate query keys are merged: Express/PHP may take the last value or an array, ASP.NET joins them with commas, and Go's r.URL.Query().Get() takes the first! If a proxy authorizes the first value while the backend executes the last, attackers bypass security checks."
  },
  {
    id: 129,
    topic: "URLs & Origins (Advanced)",
    question: "Why can extremely long URLs break requests in production even though RFC 9110 sets no hard maximum?",
    answer: "Browsers, CDNs, reverse proxies (Nginx/Cloudflare/ALB), and gateways enforce practical limits (commonly 4 KB to 8 KB for the request line and headers), returning 414 URI Too Long or 431 Request Header Fields Too Large. Large payloads or filter lists belong in a POST request body."
  },
  {
    id: 130,
    topic: "URLs & Origins (Advanced)",
    question: "How do IPv6 literals appear inside a URL authority with a custom port?",
    answer: "Because IPv6 addresses contain colons, RFC 3986 requires enclosing the IPv6 address in square brackets before appending the port, e.g., http://[::1]:8080/health or https://[2001:db8::1]:8443/api."
  },

  // Lesson 4: HTTP Semantics, Idempotency & Edge Cases (Q131–Q140)
  {
    id: 131,
    topic: "HTTP Semantics (Advanced)",
    question: "How do production payment APIs (like Stripe) make non-idempotent POST requests safe to retry?",
    answer: "Clients generate a unique UUID and send it in an Idempotency-Key header. The server stores the key atomically alongside the request hash and resulting response in a database/Redis. If a network timeout triggers a retry with the same key, the server replays the saved response instead of charging the card twice (and rejects key reuse with a different payload using 422/409)."
  },
  {
    id: 132,
    topic: "HTTP Semantics (Advanced)",
    question: "Explain the difference between 502 Bad Gateway, 503 Service Unavailable, and 504 Gateway Timeout when debugging an outage.",
    answer: "502 means the reverse proxy/ALB received an invalid/malformed response or unexpected connection reset from the upstream app (app crashed, OOM-killed, or bad protocol). 503 means the server intentionally shed load or is in maintenance (capacity exhaustion, no healthy targets). 504 means the upstream stayed connected too long without replying before the proxy's read timeout fired."
  },
  {
    id: 133,
    topic: "HTTP Semantics (Advanced)",
    question: "What is the Post/Redirect/Get (PRG) pattern and which exact status code fits it best?",
    answer: "After submitting an HTML form via POST, if the server renders HTML directly, refreshing the browser re-submits the POST (duplicate order!). With PRG, the server responds with 303 See Other + Location: /orders/42, explicitly instructing the browser to follow up with a safe GET."
  },
  {
    id: 134,
    topic: "HTTP Semantics (Advanced)",
    question: "What is HTTP Request Smuggling (CL.TE / TE.CL), and how does HTTP/2 eliminate classic smuggling?",
    answer: "In HTTP/1.1, a front-end proxy and back-end server can disagree on message boundaries when both Content-Length and Transfer-Encoding: chunked appear, letting an attacker smuggle a hidden prefix onto the next victim's request over a pooled backend connection. HTTP/2 uses explicit binary frame lengths end-to-end (forbidding chunked transfer encoding), preventing classic ambiguity — though downgrading HTTP/2 at a proxy to HTTP/1.1 backend can reintroduce H2.CL/H2.TE smuggling if headers aren't strictly sanitized!"
  },
  {
    id: 135,
    topic: "HTTP Semantics (Advanced)",
    question: "How do HTTP Range requests (206 Partial Content) enable video seeking and resumable downloads?",
    answer: "The server advertises Accept-Ranges: bytes. The client sends Range: bytes=1048576-2097151, and the server responds with 206 Partial Content plus Content-Range: bytes 1048576-2097151/52428800, streaming only that exact slice (and returning 416 Range Not Satisfiable if out of bounds)."
  },
  {
    id: 136,
    topic: "HTTP Semantics (Advanced)",
    question: "What is Optimistic Concurrency Control over HTTP using If-Match and 412 Precondition Failed?",
    answer: "To prevent the 'lost update' problem when two users edit the same resource simultaneously, the client sends PUT/PATCH with If-Match: \"etag-v5\". If someone else already updated the resource to \"etag-v6\", the server refuses the overwrite with 412 Precondition Failed so the client can merge changes safely."
  },
  {
    id: 137,
    topic: "HTTP Semantics (Advanced)",
    question: "What is the BREACH attack, and how does HTTP compression interact with HTTPS?",
    answer: "Even over encrypted HTTPS, compression changes response body length. If an attacker can inject guesses into a compressed HTTPS response that also contains a secret (like a CSRF token), matching guesses compress slightly smaller — leaking the secret byte-by-byte via ciphertext length! Mitigate by masking CSRF tokens per request, using SameSite cookies, or disabling compression on sensitive endpoints reflecting user input."
  },
  {
    id: 138,
    topic: "HTTP Semantics (Advanced)",
    question: "What is RFC 9457 (Problem Details for HTTP APIs — application/problem+json)?",
    answer: "It is the standardized JSON error format for HTTP APIs containing consistent machine- and human-readable fields: type (URI), title, status, detail, and instance — preventing every microservice from inventing incompatible error payload shapes."
  },
  {
    id: 139,
    topic: "HTTP Semantics (Advanced)",
    question: "Why should an API be careful about returning 404 vs 403 for unauthorized private resources?",
    answer: "Returning 403 Forbidden on GET /invoices/9999 confirms to an attacker that invoice 9999 actually exists (existence oracle / enumeration). For sensitive multi-tenant resources, returning 404 Not Found hides whether the ID exists at all."
  },
  {
    id: 140,
    topic: "HTTP Semantics (Advanced)",
    question: "What are HTTP Trailers and where are they used in real systems?",
    answer: "Trailers are headers sent AFTER a streamed response body completes (declared upfront via the Trailer header). They allow servers to emit metadata only known once streaming finishes — such as end-to-end content checksums, server timing metrics, or gRPC status codes (grpc-status) over HTTP/2."
  },

  // Lesson 5: HTTP/2 & HTTP/3 QUIC Internals (Q141–Q150)
  {
    id: 141,
    topic: "HTTP/2 & HTTP/3 Internals (Advanced)",
    question: "Why did HTTP/3 replace HTTP/2's HPACK with QPACK?",
    answer: "HPACK requires strict in-order delivery of header frames to keep its dynamic compression table synchronized — which would reintroduce Head-of-Line blocking over out-of-order QUIC UDP packets! QPACK decouples table updates onto dedicated unidirectional control streams and allows streams to encode headers without blocking on unacknowledged updates."
  },
  {
    id: 142,
    topic: "HTTP/2 & HTTP/3 Internals (Advanced)",
    question: "Explain the replay-attack risk of QUIC/TLS 1.3 0-RTT Early Data and how servers mitigate it.",
    answer: "In 0-RTT, the client encrypts its first HTTP request using a cached resumption key before the server contributes fresh randomness. A passive attacker can capture and replay that UDP packet multiple times! Servers must restrict 0-RTT strictly to safe, idempotent methods (like GET), reject non-idempotent early requests with HTTP 425 Too Early, or enforce anti-replay caches."
  },
  {
    id: 143,
    topic: "HTTP/2 & HTTP/3 Internals (Advanced)",
    question: "How does QUIC prevent UDP amplification DDoS attacks during handshake?",
    answer: "Because UDP source IPs can be spoofed, QUIC enforces two strict rules: (1) the client's Initial packet must be padded to at least 1200 bytes, and (2) until the server validates the client's IP address (via handshake completion or a Retry token), the server is strictly capped at sending no more than 3x the bytes it has received."
  },
  {
    id: 144,
    topic: "HTTP/2 & HTTP/3 Internals (Advanced)",
    question: "Why did Google Chrome remove HTTP/2 Server Push, and what replaced it?",
    answer: "Server Push wasted bandwidth by pushing assets browsers already had in cache, rarely beat preload timing in practice, and complicated proxy/CDN architectures. It was replaced by 103 Early Hints (letting the browser check its own cache before fetching) and preload link headers."
  },
  {
    id: 145,
    topic: "HTTP/2 & HTTP/3 Internals (Advanced)",
    question: "What was the HTTP/2 Rapid Reset (CVE-2023-44487) DDoS vulnerability?",
    answer: "Attackers opened thousands of HTTP/2 streams on one connection and immediately sent RST_STREAM frames to cancel them. Because cancelled streams no longer counted toward MAX_CONCURRENT_STREAMS, attackers forced servers to spawn millions of backend request allocations per second while consuming minimal client bandwidth — mitigated by rate-limiting stream resets and GOAWAY enforcement."
  },
  {
    id: 146,
    topic: "HTTP/2 & HTTP/3 Internals (Advanced)",
    question: "Why is QUIC implemented in user space rather than inside the OS kernel like TCP?",
    answer: "Updating TCP inside millions of OS kernels, home routers, and middleboxes takes a decade (protocol ossification). Encrypting almost all QUIC transport headers and running QUIC in user space (inside browsers and edge proxies) allows rapid iteration on congestion control (BBRv2/v3), loss recovery, and bug fixes in weeks instead of years."
  },
  {
    id: 147,
    topic: "HTTP/2 & HTTP/3 Internals (Advanced)",
    question: "How does HTTP/2 Flow Control (WINDOW_UPDATE) prevent a fast sender from overwhelming a slow receiver?",
    answer: "HTTP/2 applies credit-based flow control both per individual stream AND across the entire connection. A receiver advertises how many DATA bytes it can buffer via WINDOW_UPDATE frames, ensuring one huge video stream cannot starve buffers needed for tiny API responses on the same connection."
  },
  {
    id: 148,
    topic: "HTTP/2 & HTTP/3 Internals (Advanced)",
    question: "Why can HTTP/3 sometimes show higher CPU usage on origin servers than HTTP/2 over TCP?",
    answer: "Linux/OS kernels have decades of hardware offload optimizations for TCP (TSO, GSO, GRO, zero-copy sendfile). User-space UDP/QUIC initially incurred higher per-packet syscall and encryption overhead, though modern UDP GSO/GRO and eBPF/XDP optimizations at CDNs have narrowed this gap dramatically."
  },
  {
    id: 149,
    topic: "HTTP/2 & HTTP/3 Internals (Advanced)",
    question: "How does Extensible Prioritization (RFC 9218) in HTTP/2 & HTTP/3 improve page rendering?",
    answer: "Instead of HTTP/2's overly complex dependency trees (often misimplemented by servers), RFC 9218 introduces a simple Priority header (urgency u=0..7 and incremental i=?0/?1). Critical CSS/HTML gets u=0 non-incremental so it finishes first, while progressive images get lower urgency and incremental interleaving."
  },
  {
    id: 150,
    topic: "HTTP/2 & HTTP/3 Internals (Advanced)",
    question: "What does ALPN (Application-Layer Protocol Negotiation) do during TLS?",
    answer: "ALPN is a TLS extension inside ClientHello/ServerHello that lets client and server agree on the application protocol (h2, http/1.1, h3) right inside the TLS handshake without wasting an extra HTTP Upgrade round trip."
  },

  // Lesson 6: HTTPS, TLS 1.3 & PKI Internals (Q151–Q160)
  {
    id: 151,
    topic: "HTTPS & PKI (Advanced)",
    question: "Why did TLS 1.3 remove RSA key exchange, CBC-mode ciphers, SHA-1, and TLS compression?",
    answer: "Static RSA key exchange lacked Forward Secrecy (compromising one key decrypted years of traffic). CBC ciphers suffered recurring padding oracle attacks (BEAST, Lucky13). TLS-level compression enabled the CRIME attack, and SHA-1 was vulnerable to collisions. TLS 1.3 kept only modern AEAD ciphers + ephemeral Diffie-Hellman."
  },
  {
    id: 152,
    topic: "HTTPS & PKI (Advanced)",
    question: "What is mTLS (Mutual TLS) and where is it commonly deployed?",
    answer: "In standard TLS, only the server presents an X.509 certificate. In mTLS, BOTH server and client present and verify certificates. It is widely used for zero-trust service-to-service communication in Kubernetes/service meshes (Istio/Envoy), B2B financial APIs, and hardware device authentication."
  },
  {
    id: 153,
    topic: "HTTPS & PKI (Advanced)",
    question: "What is Encrypted Client Hello (ECH) and what privacy gap does it close?",
    answer: "Even in TLS 1.3, the SNI extension inside ClientHello is sent in plaintext so middleboxes and ISPs can still see which domain you are visiting. ECH encrypts the inner ClientHello (including the real SNI) using a public key fetched via DNS HTTPS records over DoH, hiding the true destination hostname behind a shared CDN outer SNI."
  },
  {
    id: 154,
    topic: "HTTPS & PKI (Advanced)",
    question: "Why did classic OCSP revocation checking fail in practice, and how do OCSP Stapling and CRLite improve it?",
    answer: "Classic OCSP forced browsers to make blocking plaintext queries to the CA on every new site — leaking browsing history and failing open ('soft-fail') whenever CA responders lagged. OCSP Stapling lets the web server attach a fresh CA-signed timestamp inside the TLS handshake itself, while modern browsers also push compact compressed revocation sets (like Firefox CRLite / Chrome CRLSets) directly to clients."
  },
  {
    id: 155,
    topic: "HTTPS & PKI (Advanced)",
    question: "Why do production TLS outages often happen specifically on Android or curl while Desktop Chrome still works?",
    answer: "If a server misconfigures its TLS bundle and serves ONLY the Leaf certificate without the Intermediate CA certificate, Desktop Chrome may silently repair the chain via AIA fetching or a cached intermediate — whereas curl, Node.js, Go clients, and mobile apps strictly reject the incomplete chain!"
  },
  {
    id: 156,
    topic: "HTTPS & PKI (Advanced)",
    question: "What is TLS Termination vs TLS Passthrough vs End-to-End (Re-Encryption) TLS at a load balancer?",
    answer: "TLS Termination decrypts HTTPS at the load balancer/CDN and forwards HTTP inside a private network (allowing L7 routing/WAF/caching). TLS Passthrough forwards raw encrypted TCP packets straight to the backend without inspecting HTTP. End-to-End Re-Encryption decrypts at the edge for WAF/routing, then opens a fresh TLS/mTLS tunnel to the origin for defense-in-depth."
  },
  {
    id: 157,
    topic: "HTTPS & PKI (Advanced)",
    question: "Why is HTTP Public Key Pinning (HPKP) deprecated and considered dangerous?",
    answer: "HPKP instructed browsers to reject any certificate whose public key hash didn't match a pinned list. If a company lost its backup keys or an attacker injected malicious pins ('ransom pinning'), the site permanently bricked itself for returning visitors until max-age expired! Certificate Transparency + CAA replaced HPKP safely."
  },
  {
    id: 158,
    topic: "HTTPS & PKI (Advanced)",
    question: "Why does ACME require the DNS-01 challenge (and not HTTP-01) to issue wildcard certificates like *.example.com?",
    answer: "HTTP-01 only proves control over a single web server responding at one hostname. Proving control over the entire DNS zone by publishing a _acme-challenge TXT record demonstrates authoritative ownership over all subdomains covered by *.example.com."
  },
  {
    id: 159,
    topic: "HTTPS & PKI (Advanced)",
    question: "Why are Post-Quantum Hybrid Key Exchanges (such as X25519MLKEM768) being rolled out in TLS 1.3 today?",
    answer: "To defend against 'Harvest Now, Decrypt Later' adversaries who record encrypted TLS traffic today intending to decrypt it once cryptographically relevant quantum computers arrive. Hybrid key exchange combines classical X25519 with post-quantum ML-KEM (Kyber) so traffic stays secure as long as EITHER algorithm holds."
  },
  {
    id: 160,
    topic: "HTTPS & PKI (Advanced)",
    question: "What risks should you check before submitting your domain to the HSTS Preload list?",
    answer: "HSTS Preload requires includeSubDomains across the entire root domain and takes months to remove once baked into browser releases. If ANY forgotten legacy subdomain (like old-intranet.example.com) lacks valid HTTPS, it will become completely unreachable for all users."
  },

  // Lesson 7: Cookies, Auth Sessions & Storage Internals (Q161–Q170)
  {
    id: 161,
    topic: "Cookies & Sessions (Advanced)",
    question: "Explain a 'Cookie Tossing' attack and how the __Host- prefix prevents it.",
    answer: "If an attacker compromises a forgotten subdomain (blog.example.com), they can set a broad cookie with Domain=example.com; Path=/app that gets sent alongside (or overrides) app.example.com's real session cookie! Prefixing your session cookie with __Host- guarantees it is host-only and HTTPS-only, so sibling subdomains can never overwrite or shadow it."
  },
  {
    id: 162,
    topic: "Cookies & Sessions (Advanced)",
    question: "Explain Session Fixation and how login handlers must defend against it.",
    answer: "In Session Fixation, an attacker plants a known session ID in a victim's browser before login, then hijacks the authenticated session once the victim logs in. Defense: ALWAYS regenerate (rotate) a brand-new cryptographically random session ID immediately upon authentication or privilege escalation, invalidating the old ID."
  },
  {
    id: 163,
    topic: "Cookies & Sessions (Advanced)",
    question: "Why is SameSite=Lax alone NOT a complete substitute for CSRF defenses on all endpoints?",
    answer: "First, SameSite=Lax STILL sends cookies on top-level GET navigations — so any state-changing GET endpoint remains vulnerable. Second, browsers like Chrome have a legacy 2-minute 'Lax+POST' exception for cookies that omit SameSite explicitly. Third, a compromised sibling subdomain is still Same-Site! Combine explicit SameSite=Lax/Strict with Fetch Metadata (Sec-Fetch-Site) or CSRF tokens."
  },
  {
    id: 164,
    topic: "Cookies & Sessions (Advanced)",
    question: "Compare Server-Side Stateful Sessions (Redis/DB + opaque cookie) vs Stateless JWT Cookies.",
    answer: "Opaque session cookies allow instant server-side revocation (logout everywhere, ban compromised account), tiny cookie sizes (~32 bytes), and zero sensitive claims on the client, at the cost of a fast Redis/DB lookup per request. Stateless JWTs avoid DB lookups on read, but cannot be immediately revoked before expiry without maintaining a denylist (which reintroduces state) and risk bloated headers."
  },
  {
    id: 165,
    topic: "Cookies & Sessions (Advanced)",
    question: "What is CHIPS (Cookies Having Independent Partitioned State — Partitioned attribute)?",
    answer: "As browsers phase out unpartitioned third-party cookies to stop cross-site tracking, legitimate cross-site embeds (like a customer-support chat widget or payment iframe) still need state. Adding the Partitioned attribute (with Secure; SameSite=None) keys the cookie jar by (top-level site, embed origin) so the widget works on Site A without tracking the user across Site B."
  },
  {
    id: 166,
    topic: "Cookies & Sessions (Advanced)",
    question: "Do HTTP cookies isolate by port number? What security implication does this have?",
    answer: "No! Unlike localStorage and Origin, RFC 6265 cookies ignore port numbers — a cookie set on http://localhost:3000 is ALSO sent to http://localhost:8080 (and vice versa). On shared multi-port hosts, one app on another port can read or overwrite another app's cookies."
  },
  {
    id: 167,
    topic: "Cookies & Sessions (Advanced)",
    question: "How does the BFF (Backend-for-Frontend) pattern secure SPAs against OAuth token theft?",
    answer: "Instead of storing OAuth access/refresh tokens in browser memory or localStorage (exposed to XSS), a lightweight BFF server on the same origin handles the OAuth code exchange, stores tokens encrypted server-side, and communicates with the browser exclusively via a hardened __Host- HttpOnly, Secure, SameSite=Lax session cookie."
  },
  {
    id: 168,
    topic: "Cookies & Sessions (Advanced)",
    question: "Why can oversized cookies degrade web performance on every single asset load?",
    answer: "Browsers attach all matching cookies on every HTTP request to that domain — including dozens of images, fonts, and scripts if static assets live on the same cookie domain. Even with HPACK/QPACK, bloating cookies near the 4 KB limit wastes upload bandwidth (especially on slow mobile uplinks) and can trigger 431 errors. Serve static assets from a cookieless domain or restrict cookie scope."
  },
  {
    id: 169,
    topic: "Cookies & Sessions (Advanced)",
    question: "What happens if an app has an XSS vulnerability even when session cookies are marked HttpOnly?",
    answer: "HttpOnly stops the attacker from reading and exporting the session token offline, which is huge — but while the XSS script runs inside the victim's active browser tab, it can STILL call fetch('/api/transfer', { credentials: 'include' }) on the victim's behalf! That is why HttpOnly must be paired with strict output encoding and strong CSP."
  },
  {
    id: 170,
    topic: "Cookies & Sessions (Advanced)",
    question: "How do browser Storage Eviction policies affect IndexedDB and Cache Storage?",
    answer: "Browsers enforce per-origin storage quotas and may evict 'best-effort' storage under disk pressure (and Safari/WebKit ITP evicts script-writable storage after 7 days of no user interaction on a domain). Critical user state must always be synced to a server; PWAs can call navigator.storage.persist() to request persistent storage."
  },

  // Lesson 8: SOP, CORS & Security Headers (Advanced) (Q171–Q180)
  {
    id: 171,
    topic: "SOP, CORS & Security Headers (Advanced)",
    question: "Why is blindly reflecting req.headers.origin into Access-Control-Allow-Origin with Allow-Credentials: true a critical vulnerability?",
    answer: "Blindly echoing any incoming Origin header is mathematically identical to allowing the entire internet to read authenticated API responses! Attackers on evil.test can simply fetch('https://api.victim.com/me', { credentials: 'include' }) and steal private user data. Always check req.headers.origin against an exact, strict server-side Set of trusted origins (never weak regexes like /example\\.com/ which match evil-example.com!)."
  },
  {
    id: 172,
    topic: "SOP, CORS & Security Headers (Advanced)",
    question: "What does Access-Control-Expose-Headers do in CORS?",
    answer: "By default, even on a successful CORS request, JavaScript can only read a tiny list of CORS-safelisted response headers (Cache-Control, Content-Language, Content-Length, Content-Type, Expires, Last-Modified, Pragma). If your frontend needs to read ETag, X-Request-Id, or X-RateLimit-Remaining, the server must explicitly list them in Access-Control-Expose-Headers."
  },
  {
    id: 173,
    topic: "SOP, CORS & Security Headers (Advanced)",
    question: "How do Fetch Metadata headers (Sec-Fetch-Site, Sec-Fetch-Mode, Sec-Fetch-Dest) provide modern stateless CSRF protection?",
    answer: "Modern browsers automatically attach Sec-Fetch-* headers that JavaScript cannot forge (forbidden header names). A server can simply reject state-changing requests where Sec-Fetch-Site is 'cross-site' (unless it is a specifically allowed public endpoint), blocking cross-site CSRF cleanly without managing server-side CSRF tokens."
  },
  {
    id: 174,
    topic: "SOP, CORS & Security Headers (Advanced)",
    question: "Why is a nonce-based Strict CSP (script-src 'nonce-...' 'strict-dynamic') far stronger than an allowlist-based CSP?",
    answer: "Domain allowlists (like script-src https://cdn.jsdelivr.net) are frequently bypassed via JSONP endpoints, old AngularJS gadgets, or user-hosted files on allowed CDNs. A cryptographic per-response nonce + 'strict-dynamic' ensures ONLY scripts stamped by your server on that exact HTTP response can execute — blocking injected inline XSS completely."
  },
  {
    id: 175,
    topic: "SOP, CORS & Security Headers (Advanced)",
    question: "How should teams roll out a strict Content-Security-Policy without accidentally breaking production?",
    answer: "Deploy Content-Security-Policy-Report-Only first with a reporting endpoint (report-to / report-uri). The browser logs every violation without blocking legitimate scripts, letting engineers fix missing nonces or third-party integrations before flipping to enforcing Content-Security-Policy."
  },
  {
    id: 176,
    topic: "SOP, CORS & Security Headers (Advanced)",
    question: "What is Cross-Origin Resource Policy (CORP: same-origin | same-site | cross-origin)?",
    answer: "While CORS controls JS fetch reads, CORP controls whether another site is even allowed to EMBED your resource (images, scripts, audio) via no-cors tags like <img> or <script>. Setting CORP: same-origin prevents Spectre side-channel leaks and hotlinking of sensitive assets."
  },
  {
    id: 177,
    topic: "SOP, CORS & Security Headers (Advanced)",
    question: "Explain why a simple cross-origin POST (e.g., text/plain) can STILL mutate server state even when CORS blocks the browser from reading the response!",
    answer: "Simple requests skip the OPTIONS preflight and are sent directly to the server. If the backend executes the action without checking Content-Type, Origin/Sec-Fetch-Site, or CSRF tokens, the state change ALREADY happened before the browser hides the response! Never treat CORS alone as CSRF protection."
  },
  {
    id: 178,
    topic: "SOP, CORS & Security Headers (Advanced)",
    question: "Why is 'frame-ancestors' in CSP preferred over legacy X-Frame-Options for clickjacking defense?",
    answer: "X-Frame-Options only supports DENY or SAMEORIGIN (its ALLOW-FROM syntax was never standardized across browsers) and only checks the immediate parent frame. CSP frame-ancestors checks EVERY ancestor in a nested iframe chain and cleanly supports multiple trusted origins."
  },
  {
    id: 179,
    topic: "SOP, CORS & Security Headers (Advanced)",
    question: "What is Trusted Types in CSP (require-trusted-types-for 'script')?",
    answer: "Trusted Types locks down dangerous DOM XSS sinks (like element.innerHTML, document.write, eval) so the browser throws a TypeError if raw strings are passed to them — forcing all HTML insertion through audited sanitizer policies (like DOMPurify)."
  },
  {
    id: 180,
    topic: "SOP, CORS & Security Headers (Advanced)",
    question: "Why do browsers sometimes send 'Access-Control-Request-Private-Network: true' in a preflight?",
    answer: "Under Private Network Access (PNA), if a public HTTPS website tries to call a local/private network IP (like 192.168.1.1 or localhost — a common router/dev-server attack vector), the browser sends a preflight requiring the local target to explicitly opt in via Access-Control-Allow-Private-Network: true."
  },

  // Lesson 9: Caching, CDNs & Reverse Proxy Internals (Q181–Q190)
  {
    id: 181,
    topic: "Caching & CDNs (Advanced)",
    question: "Explain the difference between Strong ETags (\"abc\") and Weak ETags (W/\"abc\").",
    answer: "A Strong ETag guarantees byte-for-byte identity (required for 206 Range requests and strict If-Match writes). A Weak ETag (W/\"...\") guarantees semantic equivalence (for example, dynamic gzip compression or whitespace variations) — valid for If-None-Match 304 revalidation, but rejected by byte-range merges."
  },
  {
    id: 182,
    topic: "Caching & CDNs (Advanced)",
    question: "What is Web Cache Poisoning, and how do unkeyed HTTP headers enable it?",
    answer: "If an origin uses an unkeyed request header (like X-Forwarded-Host) to generate a script URL inside HTML, and the CDN caches that response keyed solely on URL path, an attacker can send one poisoned request and force the CDN to serve their malicious script tag to every subsequent user! Fix: never trust unvalidated forwarded headers, or include them in Vary / strip them at the edge."
  },
  {
    id: 183,
    topic: "Caching & CDNs (Advanced)",
    question: "What is a Cache Stampede (Thundering Herd), and how do CDNs/proxies prevent it?",
    answer: "When a hot cached page expires under 10,000 req/sec traffic, all 10,000 requests miss simultaneously and slam the origin database, causing cascading failure. CDNs prevent this via Request Collapsing (coalescing concurrent misses into 1 origin fetch), stale-while-revalidate, and Origin Shielding."
  },
  {
    id: 184,
    topic: "Caching & CDNs (Advanced)",
    question: "What is CDN Origin Shielding (Tiered Caching)?",
    answer: "Instead of 300 global Edge PoPs each independently fetching missed assets from your origin server, Origin Shielding inserts a regional intermediate cache layer so all edge PoPs pull from the shield first — boosting cache hit ratio and drastically lowering origin egress and CPU load."
  },
  {
    id: 185,
    topic: "Caching & CDNs (Advanced)",
    question: "How does Surrogate-Control / CDN-Cache-Control (RFC 9213) improve upon s-maxage?",
    answer: "If you have multiple proxy layers (an internal reverse proxy AND an external CDN AND a browser), s-maxage applies to ALL shared caches indiscriminately. RFC 9213's CDN-Cache-Control (or Cloudflare-CDN-Cache-Control) targets the CDN independently without affecting browsers or downstream enterprise proxies."
  },
  {
    id: 186,
    topic: "Caching & CDNs (Advanced)",
    question: "How does Cache-Tag / Surrogate-Key invalidation work at scale?",
    answer: "Instead of purging millions of individual URLs when a product's price changes, the origin attaches headers like Cache-Tag: product-42, category-shoes. When product 42 updates, one single API call purges every cached HTML page, API JSON, and category listing tagged product-42 worldwide in under a second."
  },
  {
    id: 187,
    topic: "Caching & CDNs (Advanced)",
    question: "Why does Vary: Cookie or Vary: User-Agent destroy CDN cache hit ratios?",
    answer: "Because almost every user has a unique session cookie or slightly different browser version string, adding Cookie or User-Agent to Vary explodes the cache key cardinality into millions of 1-use copies, driving CDN hit rates near 0%. Instead, normalize device classes at the edge or separate static public markup from authenticated client fetches."
  },
  {
    id: 188,
    topic: "Caching & CDNs (Advanced)",
    question: "What is Web Cache Deception and how does it happen?",
    answer: "An attacker tricks a logged-in user into visiting https://bank.com/account/profile/fake.css. The backend ignores the trailing '/fake.css' and returns the victim's private account HTML, while a naive CDN rule sees the '.css' file extension and caches Alice's private HTML publicly so the attacker can read it! Fix: enforce strict routing (404 unknown paths) and cache only based on explicit Cache-Control + Content-Type, never URL extensions alone."
  },
  {
    id: 189,
    topic: "Caching & CDNs (Advanced)",
    question: "What does Cache-Control: must-revalidate do compared to plain max-age?",
    answer: "Normally, RFC 9111 allows caches under special failure conditions (like offline mode or proxy errors) to serve an expired response with a warning. must-revalidate strictly forbids serving a stale entry once max-age expires unless origin revalidation succeeds (returning 504 if origin is unreachable)."
  },
  {
    id: 190,
    topic: "Caching & CDNs (Advanced)",
    question: "Why do browsers sometimes ignore Cache-Control headers during a Hard Reload (Ctrl+Shift+R)?",
    answer: "A Hard Reload forces the browser to send request headers Cache-Control: no-cache and Pragma: no-cache (bypassing local cache and forcing end-to-end origin fetches). A normal Reload sends conditional If-None-Match checks (except for 'immutable' assets, which skip revalidation even on normal Reload)."
  },

  // Lesson 10: Browser Rendering, Real-Time & DevTools Internals (Q191–Q200)
  {
    id: 191,
    topic: "Rendering & Real-Time (Advanced)",
    question: "What is Layout Thrashing (Forced Synchronous Layout) in JavaScript and how do you fix it?",
    answer: "Layout Thrashing happens when JS repeatedly alternates between mutating DOM styles (el.style.width = ...) and reading layout geometry (el.offsetHeight, getBoundingClientRect()) inside a loop — forcing the browser to synchronously recompute full Layout on every iteration! Fix by batching all DOM reads first, then batching all DOM writes (or using ResizeObserver / requestAnimationFrame)."
  },
  {
    id: 192,
    topic: "Rendering & Real-Time (Advanced)",
    question: "How do the three Core Web Vitals (LCP, INP, CLS) map directly to network and rendering stages?",
    answer: "LCP (Largest Contentful Paint <= 2.5s) measures loading speed of the hero element — driven by TTFB, render-blocking CSS/JS, and image discovery/compression. INP (Interaction to Next Paint <= 200ms) measures main-thread responsiveness to clicks/typing — hurt by long JS tasks and heavy Layout/Paint. CLS (Cumulative Layout Shift <= 0.1) measures unexpected visual jumps — prevented by explicit image width/height, font-display strategies, and reserving ad/dynamic slot heights."
  },
  {
    id: 193,
    topic: "Rendering & Real-Time (Advanced)",
    question: "How does fetchpriority=\"high\" on an LCP <img> work alongside the browser Preload Scanner?",
    answer: "By default, browsers assign images Low priority until Layout discovers they sit inside the viewport, delaying the hero image behind non-critical scripts. Adding fetchpriority=\"high\" (and NOT lazy-loading the LCP image!) tells the Preload Scanner to fetch the hero image immediately at High priority."
  },
  {
    id: 194,
    topic: "Rendering & Real-Time (Advanced)",
    question: "What is the risk of overusing CSS will-change: transform?",
    answer: "Every element promoted to its own GPU compositor layer consumes dedicated video memory (VRAM) and layer-management overhead. Applying will-change globally (`* { will-change: transform; }`) can bloat GPU memory by hundreds of megabytes and crash mobile tabs. Promote only actively animated elements."
  },
  {
    id: 195,
    topic: "Rendering & Real-Time (Advanced)",
    question: "How does a WebSocket connection scale horizontally across multiple backend servers?",
    answer: "Because WebSockets hold stateful, long-lived TCP connections, User A connected to Server 1 cannot directly receive a message sent by User B on Server 2. Production architectures insert a fast Pub/Sub backplane (like Redis Pub/Sub, NATS, or Kafka) so Server 2 publishes events to channels that Server 1 subscribes to and fans out to local sockets."
  },
  {
    id: 196,
    topic: "Rendering & Real-Time (Advanced)",
    question: "Why does Server-Sent Events (SSE) over HTTP/1.1 hit a painful 6-tab limit, and how does HTTP/2 solve it?",
    answer: "In HTTP/1.1, browsers allow only ~6 concurrent TCP connections per origin across ALL open tabs — opening 6 tabs with SSE starves every other request on that site! Over HTTP/2 or HTTP/3, SSE streams multiplex cleanly over a single shared connection (default 100+ concurrent streams), completely eliminating the 6-tab bottleneck."
  },
  {
    id: 197,
    topic: "Rendering & Real-Time (Advanced)",
    question: "Explain the roles of Signaling, STUN, TURN, and ICE in establishing a WebRTC call.",
    answer: "Signaling (usually via WebSockets/HTTP) exchanges SDP media capabilities and network candidates between peers. STUN discovers each peer's public IP/port behind home NAT routers. ICE systematically tests candidate pairs to find the fastest direct UDP path. When strict symmetric NATs or corporate firewalls block direct P2P traffic, TURN acts as a fallback relay server."
  },
  {
    id: 198,
    topic: "Rendering & Real-Time (Advanced)",
    question: "What is WebTransport and how does it improve on WebSockets?",
    answer: "WebTransport is a modern web API built on HTTP/3 and QUIC. Unlike TCP-based WebSockets (which suffer TCP Head-of-Line blocking), WebTransport provides BOTH multiple independent reliable streams AND unreliable UDP datagrams in the browser — ideal for low-latency gaming, live telemetry, and media streaming."
  },
  {
    id: 199,
    topic: "Rendering & Real-Time (Advanced)",
    question: "Why should WebSocket servers validate the Origin header during the initial HTTP Upgrade handshake?",
    answer: "The browser's Same-Origin Policy does NOT automatically block cross-origin WebSocket connections — and browsers DO attach cookies during the ws/wss Upgrade handshake! Without strict Origin validation (Cross-Site WebSocket Hijacking / CSWSH protection) or per-connection auth tokens, a malicious site could open an authenticated WebSocket to your server as the victim."
  },
  {
    id: 200,
    topic: "Rendering & Real-Time (Advanced)",
    question: "How do Server-Timing HTTP headers enhance Browser DevTools Network debugging?",
    answer: "A backend can emit Server-Timing: db;dur=42.5, render;dur=18.2, cdn-cache;desc=MISS on responses. Chrome/Firefox DevTools automatically parses and graphs those backend breakdown bars right inside the Network Timing tab alongside DNS, TLS, and TTFB — giving full-stack observability per request!"
  }
];

module.exports = howTheWebWorksAdvanced;
