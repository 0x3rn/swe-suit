/**
 * Module 05 — How the Web Works: Basic Interview Prep (Q1–Q100)
 * Structured Q&A bank covering URL journeys, DNS, URLs/Origins, HTTP methods/status codes,
 * HTTP/1.1/2/3, HTTPS/TLS, Cookies/Storage, SOP/CORS, Caching/CDNs, and Browser Rendering/Real-Time.
 */

const howTheWebWorksBasic = [
  // Lesson 1: End-to-End URL Journey (Q1–Q10)
  {
    id: 1,
    topic: "End-to-End URL Journey",
    question: "At a high level, what are the main steps that happen after you type https://example.com and press Enter?",
    answer: "The browser parses the URL, checks HSTS and local HTTP caches, resolves the hostname to an IP address via DNS, opens a TCP or QUIC transport connection, completes a TLS 1.3 handshake to verify identity and encrypt traffic, sends an HTTP request, receives the streamed HTTP response, and runs the browser rendering pipeline (DOM, CSSOM, Render Tree, Layout, Paint, Composite) to display pixels."
  },
  {
    id: 2,
    topic: "End-to-End URL Journey",
    question: "Why does the browser check its HSTS list before sending a network packet?",
    answer: "If a domain is in the browser's HSTS preload list (or previously sent a Strict-Transport-Security header), the browser immediately upgrades http:// to https:// internally via a synthetic 307 Internal Redirect so no unencrypted plaintext request ever leaves the device."
  },
  {
    id: 3,
    topic: "End-to-End URL Journey",
    question: "What is the role of the TCP 3-way handshake during a cold HTTPS page load?",
    answer: "TCP establishes a reliable, ordered byte stream between client and server using three packets: SYN (client asks to connect with an initial sequence number), SYN-ACK (server agrees and sends its own sequence number), and ACK (client confirms). This takes 1 round-trip time (RTT) before TLS can begin."
  },
  {
    id: 4,
    topic: "End-to-End URL Journey",
    question: "What is Time To First Byte (TTFB)?",
    answer: "TTFB measures the elapsed time from when the browser initiates a navigation request until the very first byte of the HTTP response arrives. It includes redirects, DNS lookup, TCP/QUIC connection, TLS handshake, request transmission, and server/database processing time."
  },
  {
    id: 5,
    topic: "End-to-End URL Journey",
    question: "Does a browser wait for the entire HTML file to finish downloading before starting to parse it?",
    answer: "No. Browsers parse HTML incrementally as response chunks stream over the network, allowing the preload scanner to discover and fetch CSS, JS, and images early."
  },
  {
    id: 6,
    topic: "End-to-End URL Journey",
    question: "What is the browser's Preload Scanner?",
    answer: "It is a lightweight secondary scanner that reads ahead in incoming HTML bytes even when the main HTML parser is paused on a blocking script. It finds external stylesheets, scripts, and images so the browser can start downloading them in parallel right away."
  },
  {
    id: 7,
    topic: "End-to-End URL Journey",
    question: "What is the default port for HTTP and for HTTPS?",
    answer: "Port 80 is the standard default port for plaintext HTTP, and port 443 is the standard default port for encrypted HTTPS (over TCP for HTTP/1.1 & HTTP/2, or UDP for HTTP/3 QUIC)."
  },
  {
    id: 8,
    topic: "End-to-End URL Journey",
    question: "Why does a browser need an IP address if the user already typed a domain name?",
    answer: "Internet routers forward packets strictly using numeric IP addresses (IPv4 or IPv6), not human-readable names. Domain names are convenience labels translated into IP addresses by DNS."
  },
  {
    id: 9,
    topic: "End-to-End URL Journey",
    question: "What does ERR_NAME_NOT_RESOLVED in Chrome indicate?",
    answer: "It indicates the browser failed during the DNS resolution stage — either the domain does not exist (NXDOMAIN), the user's DNS resolver is unreachable, or authoritative DNS records are misconfigured."
  },
  {
    id: 10,
    topic: "End-to-End URL Journey",
    question: "What does ERR_CONNECTION_REFUSED indicate compared to ERR_CONNECTION_TIMED_OUT?",
    answer: "ERR_CONNECTION_REFUSED means the destination IP was reached quickly and actively replied with a TCP RST (no server process listening on that port). ERR_CONNECTION_TIMED_OUT means packets received no reply at all — typically a silent firewall drop, dead host, or routing outage."
  },

  // Lesson 2: DNS, Domains, Records, Caching & Propagation (Q11–Q20)
  {
    id: 11,
    topic: "DNS & Domains",
    question: "What is the difference between a Recursive Resolver and an Authoritative Nameserver?",
    answer: "A Recursive Resolver (like your ISP, 1.1.1.1, or 8.8.8.8) acts on behalf of the client: it checks its cache and performs iterative queries across Root, TLD, and Authoritative servers to find the answer. An Authoritative Nameserver holds the official zone records configured by the domain owner and gives final answers for that domain."
  },
  {
    id: 12,
    topic: "DNS & Domains",
    question: "Walk through the four DNS servers queried on a completely cold lookup for api.example.com.",
    answer: "1) Your device asks the Recursive Resolver. 2) The resolver asks a Root Nameserver (.) which refers it to the .com TLD servers. 3) The .com TLD server refers it to example.com's Authoritative Nameserver. 4) The Authoritative Nameserver returns the A/AAAA IP address and TTL."
  },
  {
    id: 13,
    topic: "DNS & Domains",
    question: "What is the difference between an A record and an AAAA record?",
    answer: "An A record maps a hostname to a 32-bit IPv4 address (such as 93.184.216.34). An AAAA ('quad-A') record maps a hostname to a 128-bit IPv6 address (such as 2606:2800:220:1:248:1893:25c8:1946)."
  },
  {
    id: 14,
    topic: "DNS & Domains",
    question: "What does a CNAME record do?",
    answer: "A CNAME (Canonical Name) record creates an alias pointing one hostname to another hostname (for example, www.shop.com -> shop.hostingprovider.com), so when the provider's IP changes, your alias automatically follows."
  },
  {
    id: 15,
    topic: "DNS & Domains",
    question: "What are MX and TXT records primarily used for?",
    answer: "MX (Mail Exchange) records specify which mail servers accept email for a domain and in what priority order (lower number = higher priority). TXT records hold arbitrary text strings widely used for domain ownership verification and email authentication policies (SPF, DKIM, DMARC)."
  },
  {
    id: 16,
    topic: "DNS & Domains",
    question: "What is a DNS TTL (Time To Live)?",
    answer: "TTL is a number in seconds attached to each DNS record that tells recursive resolvers and browsers how long they are allowed to cache the answer before querying the authoritative nameserver again."
  },
  {
    id: 17,
    topic: "DNS & Domains",
    question: "Why is 'DNS propagation' technically a myth?",
    answer: "DNS records are not pushed across the internet from server to server. Instead, recursive resolvers pull records on demand and cache them until their TTL expires — the delay people call 'propagation' is simply waiting for stale caches worldwide to expire."
  },
  {
    id: 18,
    topic: "DNS & Domains",
    question: "What is a CAA record in DNS?",
    answer: "CAA (Certificate Authority Authorization) lets a domain owner declare which Certificate Authorities (such as letsencrypt.org) are permitted to issue TLS certificates for that domain, helping prevent unauthorized certificate issuance."
  },
  {
    id: 19,
    topic: "DNS & Domains",
    question: "What is the difference between DoT and DoH?",
    answer: "Both encrypt DNS queries between your device and the recursive resolver to prevent ISP or Wi-Fi snooping. DoT (DNS over TLS) runs on dedicated TCP port 853, while DoH (DNS over HTTPS) tunnels DNS queries inside normal HTTPS requests on port 443."
  },
  {
    id: 20,
    topic: "DNS & Domains",
    question: "What problem does DNSSEC solve that DoH/DoT alone does not?",
    answer: "DoH/DoT only encrypts the connection between your client and the recursive resolver. DNSSEC adds cryptographic digital signatures (RRSIG/DNSKEY/DS) all the way from the Root zone down to the authoritative zone so resolvers can verify DNS records were not spoofed or poisoned anywhere upstream."
  },

  // Lesson 3: URLs, URIs, Schemes, Origins & Percent-Encoding (Q21–Q30)
  {
    id: 21,
    topic: "URLs, Origins & Encoding",
    question: "What are the main components of a URL according to RFC 3986?",
    answer: "A URL consists of scheme (https), authority (optional userinfo, host, and optional port), path (/docs/intro), optional query (?sort=asc), and optional fragment (#section-2)."
  },
  {
    id: 22,
    topic: "URLs, Origins & Encoding",
    question: "What is the difference between a URI, a URL, and a URN?",
    answer: "URI (Uniform Resource Identifier) is the parent category. A URL (Locator) specifies both an identifier and how/where to retrieve it (https://example.com/a.pdf). A URN (Name) uniquely names a resource without specifying its location (urn:isbn:9780131103627)."
  },
  {
    id: 23,
    topic: "URLs, Origins & Encoding",
    question: "Why is the #fragment part of a URL never received by a backend web server?",
    answer: "By specification, the browser strips everything from the # character onward before sending the HTTP request. Fragments are strictly client-side pointers for scrolling to an element ID or managing client-side state."
  },
  {
    id: 24,
    topic: "URLs, Origins & Encoding",
    question: "What three components define a Web Origin?",
    answer: "An Origin is strictly the 3-tuple of (scheme, host, port). If any of those three differ — for instance http vs https, app.example.com vs api.example.com, or :3000 vs :8080 — the two URLs are Cross-Origin."
  },
  {
    id: 25,
    topic: "URLs, Origins & Encoding",
    question: "Do https://example.com/login and https://example.com/dashboard?id=5 share the same Origin?",
    answer: "Yes. Changing only the path, query string, or fragment keeps the exact same scheme (https), host (example.com), and default port (443), so they are Same-Origin."
  },
  {
    id: 26,
    topic: "URLs, Origins & Encoding",
    question: "What is the difference between Same-Origin and Same-Site?",
    answer: "Same-Origin requires an exact match of (scheme, host, port). Same-Site (schemeful same-site) checks only (scheme, registrable domain / eTLD+1) and ignores ports and subdomains. Thus https://app.example.com and https://api.example.com are Cross-Origin but Same-Site."
  },
  {
    id: 27,
    topic: "URLs, Origins & Encoding",
    question: "Why should you never put passwords, JWTs, or API keys in URL query parameters?",
    answer: "Full URLs including query strings are routinely written in plaintext into browser history, server access logs, CDN logs, analytics tools, and potentially leaked in Referer headers."
  },
  {
    id: 28,
    topic: "URLs, Origins & Encoding",
    question: "What is percent-encoding in URLs?",
    answer: "Percent-encoding converts unsafe, reserved, or non-ASCII characters into their UTF-8 byte values prefixed with % in hexadecimal (for example, a space becomes %20 and '&' becomes %26) so they can be transmitted unambiguously in a URL."
  },
  {
    id: 29,
    topic: "URLs, Origins & Encoding",
    question: "When should you use encodeURIComponent() instead of encodeURI() in JavaScript?",
    answer: "Use encodeURIComponent() (or URLSearchParams) when encoding an individual query parameter value or path segment because it encodes structural delimiters like &, =, ?, and /. encodeURI() leaves those delimiters intact and is only meant for an already-assembled URL."
  },
  {
    id: 30,
    topic: "URLs, Origins & Encoding",
    question: "Why does a space sometimes appear as %20 and other times as + in URLs?",
    answer: "Standard RFC 3986 percent-encoding encodes spaces as %20 (always required in URL paths). The application/x-www-form-urlencoded format used by HTML forms and URLSearchParams encodes spaces as + inside query strings."
  },

  // Lesson 4: HTTP Methods, Status Codes, Headers & Content Negotiation (Q31–Q40)
  {
    id: 31,
    topic: "HTTP Semantics",
    question: "What does it mean for an HTTP method to be 'safe'?",
    answer: "A safe method (GET, HEAD, OPTIONS, TRACE) is read-only — the client does not request any state mutation on the server, making it safe for browsers, crawlers, and caches to prefetch or repeat automatically."
  },
  {
    id: 32,
    topic: "HTTP Semantics",
    question: "What does it mean for an HTTP method to be 'idempotent'?",
    answer: "An idempotent method (GET, HEAD, PUT, DELETE, OPTIONS) leaves the server in the same final state whether the exact same request is processed once or multiple times, even if subsequent responses differ (e.g., DELETE returning 204 first and 404 second)."
  },
  {
    id: 33,
    topic: "HTTP Semantics",
    question: "What is the practical difference between PUT and PATCH?",
    answer: "PUT replaces (or upserts) the entire resource at a known URI with the provided payload and is strictly idempotent. PATCH applies a partial modification (updating only selected fields) and may or may not be idempotent depending on the patch operation."
  },
  {
    id: 34,
    topic: "HTTP Semantics",
    question: "What are the five HTTP status code families (1xx through 5xx)?",
    answer: "1xx = Informational (handshake/early hints), 2xx = Success, 3xx = Redirection, 4xx = Client Error (bad request, auth, not found, rate limit), and 5xx = Server Error (crash, bad gateway, overload, timeout)."
  },
  {
    id: 35,
    topic: "HTTP Semantics",
    question: "What is the exact difference between 401 Unauthorized and 403 Forbidden?",
    answer: "Despite its historical name, 401 means Unauthenticated (missing, invalid, or expired credentials — 'who are you?'). 403 means Authenticated but not authorized ('I know who you are, and you lack permission for this resource')."
  },
  {
    id: 36,
    topic: "HTTP Semantics",
    question: "When should an API return 201 Created vs 204 No Content?",
    answer: "Return 201 Created when a POST creates a new resource (ideally with a Location header pointing to the new resource). Return 204 No Content when an action succeeds with intentionally zero response body (commonly after DELETE or certain PUT/OPTIONS requests)."
  },
  {
    id: 37,
    topic: "HTTP Semantics",
    question: "What is the difference between 301/302 redirects and 307/308 redirects?",
    answer: "Legacy 301 (permanent) and 302 (temporary) redirects historically allow clients to switch a POST request into a GET and drop its body. Modern 307 (temporary) and 308 (permanent) strictly preserve the original HTTP method and request body."
  },
  {
    id: 38,
    topic: "HTTP Semantics",
    question: "When should an API return 409 Conflict vs 422 Unprocessable Content vs 429 Too Many Requests?",
    answer: "Use 409 when a request conflicts with current server state (e.g., duplicate email or stale version lock), 422 when the JSON syntax is valid but semantic/business validation rules fail, and 429 when the client exceeds a rate limit (paired with a Retry-After header)."
  },
  {
    id: 39,
    topic: "HTTP Semantics",
    question: "How does HTTP Content Negotiation work?",
    answer: "The client advertises its preferred formats, languages, and compression codecs using Accept, Accept-Language, and Accept-Encoding request headers. The server picks the best matching representation and labels it via Content-Type, Content-Language, Content-Encoding, and Vary."
  },
  {
    id: 40,
    topic: "HTTP Semantics",
    question: "How do gzip, Brotli (br), and Zstandard (zstd) compare for HTTP compression?",
    answer: "gzip is the universal baseline. Brotli (br) achieves roughly 15–25% smaller payloads than gzip for text assets (HTML/CSS/JS) and excels for pre-compressed static files over HTTPS. Zstandard (zstd) delivers Brotli-like compression ratios with dramatically faster compression and decompression speeds for dynamic responses."
  },

  // Lesson 5: HTTP/1.1, HTTP/2 & HTTP/3 QUIC (Q41–Q50)
  {
    id: 41,
    topic: "HTTP Evolution & QUIC",
    question: "What problem did HTTP/1.1 Keep-Alive (persistent connections) solve?",
    answer: "HTTP/1.0 opened and closed a brand-new TCP connection for every single image, CSS, and HTML file. HTTP/1.1 made Connection: keep-alive the default so multiple sequential requests reuse one TCP connection, avoiding repeated handshake delays."
  },
  {
    id: 42,
    topic: "HTTP Evolution & QUIC",
    question: "What is HTTP-level Head-of-Line (HOL) blocking in HTTP/1.1?",
    answer: "On a single HTTP/1.1 TCP connection, responses must arrive in strict request order — if request #1 is slow, every queued request behind it stalls. Browsers work around this by opening up to ~6 parallel TCP connections per origin."
  },
  {
    id: 43,
    topic: "HTTP Evolution & QUIC",
    question: "How does HTTP/2 multiplexing eliminate HTTP-level HOL blocking?",
    answer: "HTTP/2 uses a binary framing layer that slices every request and response into numbered frames belonging to independent Streams. Frames from many files are interleaved simultaneously over a single TCP connection and reassembled by Stream ID."
  },
  {
    id: 44,
    topic: "HTTP Evolution & QUIC",
    question: "What is HPACK in HTTP/2?",
    answer: "HPACK is HTTP/2's header compression format. It replaces repetitive plain-text headers (like User-Agent, Host, and Cookies) with compact static and dynamic table indices plus Huffman coding, significantly shrinking request overhead."
  },
  {
    id: 45,
    topic: "HTTP Evolution & QUIC",
    question: "What is TCP-level Head-of-Line blocking, and why does HTTP/2 still suffer from it?",
    answer: "TCP guarantees a single strictly ordered byte stream to the application. Because all HTTP/2 streams share one TCP connection, losing just one TCP packet forces the OS kernel to buffer and freeze ALL streams until that single lost packet is retransmitted."
  },
  {
    id: 46,
    topic: "HTTP Evolution & QUIC",
    question: "What transport protocol does HTTP/3 run on, and why?",
    answer: "HTTP/3 runs on QUIC over UDP. Because QUIC implements reliability, congestion control, TLS 1.3 encryption, and independent stream delivery in user space on top of UDP, a lost packet only stalls that single stream instead of the whole connection."
  },
  {
    id: 47,
    topic: "HTTP Evolution & QUIC",
    question: "How many round trips does a cold HTTP/3 (QUIC) handshake take compared to HTTP/2 over TCP + TLS 1.3?",
    answer: "HTTP/2 over TCP + TLS 1.3 requires 2 RTTs (1 RTT for TCP SYN/SYN-ACK/ACK + 1 RTT for TLS 1.3). QUIC combines transport and TLS 1.3 into a single 1-RTT cold handshake, and supports 0-RTT resumption on repeat visits."
  },
  {
    id: 48,
    topic: "HTTP Evolution & QUIC",
    question: "What is QUIC Connection Migration?",
    answer: "TCP connections break whenever a device's IP address changes (like walking from home Wi-Fi onto 5G cellular). QUIC identifies connections by a cryptographic Connection ID instead of IP+port, letting active transfers survive network switches seamlessly."
  },
  {
    id: 49,
    topic: "HTTP Evolution & QUIC",
    question: "Why did domain sharding become an anti-pattern under HTTP/2 and HTTP/3?",
    answer: "Splitting assets across img1.example.com and img2.example.com used to bypass HTTP/1.1's 6-connection limit. Under HTTP/2 and HTTP/3, one multiplexed connection is faster — sharding forces extra DNS/TLS handshakes and hurts header compression."
  },
  {
    id: 50,
    topic: "HTTP Evolution & QUIC",
    question: "How does a browser discover that a website supports HTTP/3?",
    answer: "Either through an Alt-Svc: h3=\":443\" HTTP response header returned over HTTP/2, or via a DNS HTTPS record advertising alpn=\"h3,h2\". Browsers also race TCP fallback automatically if a firewall blocks UDP/443."
  },

  // Lesson 6: HTTPS, TLS 1.3, Certificates & PKI (Q51–Q60)
  {
    id: 51,
    topic: "HTTPS, TLS 1.3 & PKI",
    question: "What three core security guarantees does HTTPS provide?",
    answer: "1) Confidentiality (encrypting traffic against eavesdroppers), 2) Integrity (detecting any tampering in transit via AEAD tags), and 3) Authentication (proving the server controls the requested domain via X.509 certificates)."
  },
  {
    id: 52,
    topic: "HTTPS, TLS 1.3 & PKI",
    question: "Why does TLS use both asymmetric and symmetric cryptography?",
    answer: "Asymmetric cryptography (ECDSA/RSA/ECDHE) authenticates the server and safely establishes a shared secret over an untrusted network, but is computationally expensive. Once established, fast symmetric encryption (AES-GCM or ChaCha20-Poly1305) encrypts all actual HTTP traffic."
  },
  {
    id: 53,
    topic: "HTTPS, TLS 1.3 & PKI",
    question: "What is Perfect Forward Secrecy (PFS) in TLS 1.3?",
    answer: "TLS 1.3 mandates Ephemeral Diffie-Hellman (ECDHE) key exchange, generating temporary per-session keys that are discarded when the connection closes. Even if an attacker steals the server's private certificate key years later, previously recorded traffic remains undecryptable."
  },
  {
    id: 54,
    topic: "HTTPS, TLS 1.3 & PKI",
    question: "What is an X.509 Certificate Chain (Root -> Intermediate -> Leaf)?",
    answer: "Your browser/OS trusts a built-in list of Root CAs. A Root CA signs an Intermediate CA certificate (keeping the Root key safely offline), and the Intermediate CA signs your website's Leaf certificate. The browser verifies every signature up the chain to a trusted Root."
  },
  {
    id: 55,
    topic: "HTTPS, TLS 1.3 & PKI",
    question: "What is the SAN (Subject Alternative Name) field on a TLS certificate?",
    answer: "SAN lists the exact domain names or wildcards (e.g., example.com, *.example.com) that the certificate is authorized to represent. Modern browsers ignore the legacy Common Name (CN) field and validate strictly against SAN."
  },
  {
    id: 56,
    topic: "HTTPS, TLS 1.3 & PKI",
    question: "How does Let's Encrypt issue free TLS certificates automatically?",
    answer: "It uses the ACME protocol to verify domain ownership automatically via challenges — typically HTTP-01 (serving a challenge token at /.well-known/acme-challenge/) or DNS-01 (publishing a temporary TXT record, required for wildcard certificates) — and issues short-lived 90-day certs."
  },
  {
    id: 57,
    topic: "HTTPS, TLS 1.3 & PKI",
    question: "What is SNI (Server Name Indication)?",
    answer: "SNI is a TLS extension where the client sends the requested hostname in ClientHello so a single server IP hosting many different HTTPS websites knows which domain's TLS certificate to present."
  },
  {
    id: 58,
    topic: "HTTPS, TLS 1.3 & PKI",
    question: "What is Certificate Transparency (CT)?",
    answer: "Certificate Transparency is a system of public, cryptographically verifiable append-only logs where CAs must record every issued public TLS certificate. Browsers require proof of logging (SCTs), allowing domain owners to spot mis-issued or rogue certificates quickly."
  },
  {
    id: 59,
    topic: "HTTPS, TLS 1.3 & PKI",
    question: "What does the Strict-Transport-Security (HSTS) header do?",
    answer: "HSTS instructs browsers to exclusively connect to a domain over HTTPS for max-age seconds, refusing plaintext HTTP and blocking users from clicking through certificate warnings, which prevents SSL-stripping attacks."
  },
  {
    id: 60,
    topic: "HTTPS, TLS 1.3 & PKI",
    question: "Does a valid HTTPS padlock prove that a website is trustworthy and not a phishing site?",
    answer: "No. HTTPS only proves your connection to that specific domain name is encrypted and authentic. Attackers routinely obtain free valid TLS certificates for lookalike phishing domains."
  },

  // Lesson 7: Cookies, Sessions, Storage & SameSite (Q61–Q70)
  {
    id: 61,
    topic: "Cookies, Sessions & Storage",
    question: "Why were HTTP cookies invented?",
    answer: "HTTP is stateless — servers do not inherently remember previous requests from the same user. Cookies let a server send a small key-value token via Set-Cookie that the browser stores and automatically attaches in the Cookie header on future matching requests."
  },
  {
    id: 62,
    topic: "Cookies, Sessions & Storage",
    question: "What does the HttpOnly attribute on a Set-Cookie header protect against?",
    answer: "HttpOnly prevents client-side JavaScript (document.cookie) from reading or modifying the cookie, stopping XSS attacks from directly exfiltrating session tokens."
  },
  {
    id: 63,
    topic: "Cookies, Sessions & Storage",
    question: "What does the Secure attribute on a Set-Cookie header do?",
    answer: "It instructs the browser to transmit the cookie only over encrypted HTTPS connections (plus localhost in local development), preventing accidental leakage over plaintext HTTP."
  },
  {
    id: 64,
    topic: "Cookies, Sessions & Storage",
    question: "Compare SameSite=Strict, SameSite=Lax, and SameSite=None.",
    answer: "Strict sends the cookie ONLY on same-site requests (never even on incoming external links). Lax (modern browser default) sends it on same-site requests AND safe top-level navigations (like clicking a link) while blocking cross-site POST forms and fetch calls. None allows cross-site sending but strictly requires the Secure attribute."
  },
  {
    id: 65,
    topic: "Cookies, Sessions & Storage",
    question: "Why is omitting the Domain attribute safer than setting Domain=example.com?",
    answer: "Omitting Domain creates a host-only cookie sent solely to the exact host that set it (e.g., app.example.com). Setting Domain=example.com exposes the cookie to every subdomain (blog.example.com, legacy.example.com), expanding your attack surface."
  },
  {
    id: 66,
    topic: "Cookies, Sessions & Storage",
    question: "What rules does the __Host- cookie name prefix enforce?",
    answer: "Browsers reject any cookie starting with __Host- unless it has Secure set, Path=/ set, and NO Domain attribute. This guarantees host-only HTTPS scoping and prevents subdomain cookie-tossing attacks."
  },
  {
    id: 67,
    topic: "Cookies, Sessions & Storage",
    question: "What happens if neither Max-Age nor Expires is set on a cookie?",
    answer: "It becomes a session cookie that expires when the browser session ends — though note that modern browsers with 'restore previous tabs' enabled may keep session cookies alive across restarts, so servers must still enforce server-side session expiration."
  },
  {
    id: 68,
    topic: "Cookies, Sessions & Storage",
    question: "What is the main difference between localStorage and sessionStorage?",
    answer: "localStorage persists across browser restarts and is shared across all tabs of the same origin. sessionStorage is isolated to a single browser tab/window and is cleared when that tab closes."
  },
  {
    id: 69,
    topic: "Cookies, Sessions & Storage",
    question: "Why is storing authentication tokens in localStorage generally riskier than using HttpOnly cookies?",
    answer: "Every script running on your origin (including any XSS payload or compromised third-party library) can freely call localStorage.getItem() and steal tokens. An HttpOnly, Secure, SameSite=Lax cookie cannot be read by JavaScript at all."
  },
  {
    id: 70,
    topic: "Cookies, Sessions & Storage",
    question: "When should you choose IndexedDB over localStorage or cookies?",
    answer: "Use IndexedDB when you need large client-side storage (tens or hundreds of MBs), structured objects/binary Blobs, indexed queries, offline-first PWA data, or asynchronous non-blocking I/O (since localStorage is synchronous and capped around 5–10 MB)."
  },

  // Lesson 8: SOP, CORS & Web Security Headers (Q71–Q80)
  {
    id: 71,
    topic: "SOP, CORS & Security Headers",
    question: "What is the Same-Origin Policy (SOP) and why does it exist?",
    answer: "SOP is the core browser isolation rule preventing JavaScript on one origin (evil.test) from reading data or DOM content from another origin (bank.com). Without SOP, any malicious tab could silently read your private emails or bank account using your logged-in cookies."
  },
  {
    id: 72,
    topic: "SOP, CORS & Security Headers",
    question: "What is CORS (Cross-Origin Resource Sharing)?",
    answer: "CORS is an HTTP-header mechanism that lets an API server explicitly opt in to allowing specific cross-origin web pages to read its responses in a browser (via Access-Control-Allow-Origin and related headers)."
  },
  {
    id: 73,
    topic: "SOP, CORS & Security Headers",
    question: "Does CORS protect my backend API from unauthorized calls via curl or Postman?",
    answer: "No! CORS is enforced exclusively by web browsers to protect users' browser sessions. Command-line tools and server-to-server scripts ignore CORS completely, so real authentication and authorization must always be enforced on the backend."
  },
  {
    id: 74,
    topic: "SOP, CORS & Security Headers",
    question: "What triggers a CORS preflight (OPTIONS) request?",
    answer: "Browsers send an automatic OPTIONS preflight whenever a cross-origin request uses a non-simple method (PUT, PATCH, DELETE), a non-safelisted Content-Type (such as application/json), or custom headers (such as Authorization or X-Custom-Header)."
  },
  {
    id: 75,
    topic: "SOP, CORS & Security Headers",
    question: "Why does Access-Control-Allow-Origin: * fail when a fetch() uses credentials: 'include'?",
    answer: "The Fetch specification explicitly forbids wildcard '*' with Access-Control-Allow-Credentials: true to prevent accidental exposure of authenticated user data to every site on the web. The server must validate and echo a single exact allowlisted Origin plus Vary: Origin."
  },
  {
    id: 76,
    topic: "SOP, CORS & Security Headers",
    question: "What does Access-Control-Max-Age do?",
    answer: "It tells the browser how many seconds it can cache a preflight OPTIONS response so subsequent cross-origin requests to the same endpoint skip the extra OPTIONS round trip."
  },
  {
    id: 77,
    topic: "SOP, CORS & Security Headers",
    question: "What is the primary purpose of a Content-Security-Policy (CSP) header?",
    answer: "CSP restricts which sources are allowed to execute scripts, load styles/images, connect via fetch, or embed the page in iframes (frame-ancestors). It provides strong defense-in-depth against XSS and clickjacking."
  },
  {
    id: 78,
    topic: "SOP, CORS & Security Headers",
    question: "What attack does X-Content-Type-Options: nosniff prevent?",
    answer: "It stops browsers from MIME-sniffing (guessing) a response's type away from its declared Content-Type — preventing an attacker from uploading a text or image file containing HTML/JS that the browser accidentally executes."
  },
  {
    id: 79,
    topic: "SOP, CORS & Security Headers",
    question: "What does Referrer-Policy: strict-origin-when-cross-origin do?",
    answer: "It sends the full URL on same-origin requests, sends ONLY the origin (stripping private paths and query strings) on cross-origin HTTPS requests, and sends nothing at all when downgrading from HTTPS to HTTP."
  },
  {
    id: 80,
    topic: "SOP, CORS & Security Headers",
    question: "What is the role of COOP (Cross-Origin-Opener-Policy) and COEP (Cross-Origin-Embedder-Policy)?",
    answer: "COOP: same-origin isolates your browser tab's window group from cross-origin popups, and pairing it with COEP: require-corp (or credentialless) enables Cross-Origin Isolation, which defends against Spectre/XS-Leaks and unlocks SharedArrayBuffer."
  },

  // Lesson 9: Caching, CDNs, ETags & Reverse Proxies (Q81–Q90)
  {
    id: 81,
    topic: "Caching, CDNs & Proxies",
    question: "What is the difference between a Forward Proxy and a Reverse Proxy?",
    answer: "A Forward Proxy sits in front of clients (such as a corporate office gateway) to route or filter outbound client requests. A Reverse Proxy (Nginx, Cloudflare, Envoy) sits in front of backend servers to handle TLS termination, load balancing, caching, compression, and security filtering."
  },
  {
    id: 82,
    topic: "Caching, CDNs & Proxies",
    question: "How does a CDN (Content Delivery Network) speed up a global web app?",
    answer: "A CDN operates geographically distributed Edge PoPs (Points of Presence) close to end users. It terminates TCP/QUIC/TLS nearby and serves cached assets directly from the edge, reducing round-trip distance and shielding the origin server from traffic spikes."
  },
  {
    id: 83,
    topic: "Caching, CDNs & Proxies",
    question: "What is the critical difference between Cache-Control: no-cache and Cache-Control: no-store?",
    answer: "no-store forbids storing any copy anywhere (browser disk or CDN) — use it for sensitive financial/private data. no-cache DOES store the response locally, but forces the browser to revalidate it with the server (via ETag) before serving it."
  },
  {
    id: 84,
    topic: "Caching, CDNs & Proxies",
    question: "What is the difference between max-age and s-maxage in Cache-Control?",
    answer: "max-age controls freshness for browsers (and shared caches if s-maxage is absent). s-maxage overrides max-age exclusively for shared caches like CDNs and reverse proxies — e.g., max-age=60, s-maxage=86400 keeps browser caches nimble while letting the CDN cache for a full day."
  },
  {
    id: 85,
    topic: "Caching, CDNs & Proxies",
    question: "How do ETag and If-None-Match produce a 304 Not Modified response?",
    answer: "The server attaches an ETag fingerprint (e.g., ETag: \"v42\") to its response. When the cached copy expires, the browser sends If-None-Match: \"v42\". If the file hasn't changed, the server returns 304 Not Modified with zero body bytes, refreshing the cache cheaply."
  },
  {
    id: 86,
    topic: "Caching, CDNs & Proxies",
    question: "Why should you put Cache-Control: private on personalized user endpoints?",
    answer: "private allows only the individual user's browser to cache the response and explicitly forbids shared CDN/proxy caches from storing it, preventing one user's private data from leaking to another user."
  },
  {
    id: 87,
    topic: "Caching, CDNs & Proxies",
    question: "What does Cache-Control: immutable do, and how should it be used?",
    answer: "immutable tells browsers the file at that exact URL will never change during max-age — don't even revalidate on manual Reload. Only pair it with content-hashed filenames (like app.8f2a9c.js) so deploys publish a brand-new URL."
  },
  {
    id: 88,
    topic: "Caching, CDNs & Proxies",
    question: "How does stale-while-revalidate improve perceived web performance?",
    answer: "When a cached response just passed max-age (within the stale-while-revalidate window), the browser or CDN immediately returns the slightly stale copy at ~0 ms while fetching the fresh version asynchronously in the background for the next visit."
  },
  {
    id: 89,
    topic: "Caching, CDNs & Proxies",
    question: "What does the Vary HTTP response header tell caches?",
    answer: "Vary specifies which request headers must become part of the cache key. For example, Vary: Accept-Encoding ensures a CDN stores separate compressed copies for Brotli vs gzip clients instead of serving Brotli bytes to a gzip-only client."
  },
  {
    id: 90,
    topic: "Caching, CDNs & Proxies",
    question: "What is content-hash cache busting?",
    answer: "Embedding a hash of a file's contents into its filename (e.g., main.4e91ab2c.css) so unchanged files stay cached for 1 full year (max-age=31536000, immutable) while any edit generates a new URL referenced by a revalidated index.html."
  },

  // Lesson 10: Browser Rendering Pipeline, Real-Time Protocols & DevTools (Q91–Q100)
  {
    id: 91,
    topic: "Rendering, Real-Time & DevTools",
    question: "What are the five main stages of the browser Critical Rendering Path?",
    answer: "1) Parse HTML into the DOM and CSS into the CSSOM, 2) Combine them into the Render Tree (visible nodes only), 3) Layout / Reflow (calculate exact geometry), 4) Paint (rasterize pixels into layers), and 5) Composite (GPU merges layers onto the screen)."
  },
  {
    id: 92,
    topic: "Rendering, Real-Time & DevTools",
    question: "Why is CSS considered render-blocking?",
    answer: "Browsers wait for stylesheets to download and parse into the CSSOM before painting the page so users do not see an unstyled flash of raw HTML that suddenly jumps around once styles arrive."
  },
  {
    id: 93,
    topic: "Rendering, Real-Time & DevTools",
    question: "What is the difference between <script>, <script async>, and <script defer>?",
    answer: "A plain <script> pauses HTML parsing immediately to download and run. async downloads in parallel and interrupts HTML parsing as soon as it finishes (unordered). defer downloads in parallel and waits to execute in document order right after HTML parsing finishes (before DOMContentLoaded)."
  },
  {
    id: 94,
    topic: "Rendering, Real-Time & DevTools",
    question: "Are elements with display: none included in the Render Tree? What about visibility: hidden?",
    answer: "display: none elements (along with <head> and <script>) are completely omitted from the Render Tree and occupy zero layout space. visibility: hidden elements remain in the Render Tree because they still occupy geometry during Layout."
  },
  {
    id: 95,
    topic: "Rendering, Real-Time & DevTools",
    question: "Why are animations using CSS transform and opacity smoother than animating width or top?",
    answer: "Animating width or top forces expensive Layout (Reflow) and Paint work on the main CPU thread every frame. Animating transform and opacity can bypass Layout and Paint and run directly on the GPU compositor thread at 60–120 FPS."
  },
  {
    id: 96,
    topic: "Rendering, Real-Time & DevTools",
    question: "How do Server-Sent Events (SSE) differ from WebSockets?",
    answer: "SSE is unidirectional (Server -> Browser) over standard HTTP/2 or HTTP/3 (text/event-stream) with built-in automatic reconnect and Last-Event-ID. WebSockets upgrade TCP via HTTP 101 Switching Protocols into a full-duplex bidirectional binary/text channel."
  },
  {
    id: 97,
    topic: "Rendering, Real-Time & DevTools",
    question: "When is WebRTC a better choice than WebSockets?",
    answer: "WebRTC is built for real-time peer-to-peer audio, video, and screen sharing over UDP (DTLS/SRTP). Unlike TCP-based WebSockets, UDP drops stale video frames instead of stalling the call waiting for retransmissions."
  },
  {
    id: 98,
    topic: "Rendering, Real-Time & DevTools",
    question: "What is Long Polling?",
    answer: "Long Polling is an HTTP technique where the browser sends a normal GET request and the server intentionally holds the response open until new data arrives (or a timeout occurs), after which the client immediately opens a new GET request."
  },
  {
    id: 99,
    topic: "Rendering, Real-Time & DevTools",
    question: "In Chrome DevTools Network Waterfall, what does a very long 'Waiting for server response (TTFB)' bar tell you?",
    answer: "DNS, TCP, and TLS already finished — the bottleneck is waiting for the backend server to compute the first byte (typically caused by slow database queries, uncached server-side rendering, cold starts, or a distant origin without CDN caching)."
  },
  {
    id: 100,
    topic: "Rendering, Real-Time & DevTools",
    question: "In Chrome DevTools Network Waterfall, what does a long 'Content Download' bar usually point to?",
    answer: "The server started replying promptly, but the payload itself is too large or the user's bandwidth is slow. Fixes include enabling Brotli/zstd compression, serving modern WebP/AVIF images, and code-splitting oversized JavaScript bundles."
  }
];

module.exports = howTheWebWorksBasic;
