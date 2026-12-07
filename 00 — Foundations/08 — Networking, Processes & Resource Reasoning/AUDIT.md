# Syllabus Coverage Audit — Module 08: Networking, Processes & Resource Reasoning

This audit records what the module contains, which lesson section covers each topic, and which checks were actually performed. It does not claim complete coverage of any technology. Coverage is scoped to the module title, and the gaps are listed at the end.

Audit date: 2026-12-07. Scope: the ten lessons in `01 — Core Lessons/`, `index.html`, `README.md`, `PROJECT.md`, and the existing practice arcade and interview banks, which were checked but not rewritten.

## Deliverable inventory

| Artifact | Path | State |
|---|---|---|
| Hub dashboard | `index.html` | Rewritten |
| Module stylesheet | `01 — Core Lessons/net-styles.css` | Unchanged |
| Core lessons (10) | `01 — Core Lessons/1. …html` to `10. …html` | Rewritten |
| Practice arcade (3 tabs) | `02 — Practice & Challenges/interactive-net-challenges.html` | Unchanged, links verified |
| Interview bank, basic (Q1–Q100) | `03 — Interview Prep/1. NetworkingProcessesBasic.js` | Unchanged; 100 question objects counted |
| Interview bank, advanced (Q101–Q200) | `03 — Interview Prep/2. NetworkingProcessesAdvanced.js` | Unchanged; 100 question objects counted |
| Study guide | `README.md` | Rewritten |
| Project brief | `PROJECT.md` | Added |
| Coverage audit | `AUDIT.md` | Rewritten |

## Coverage matrix

| Topic | Lesson and section | Lab | Arcade |
|---|---|---|---|
| TCP/IP four layers, OSI seven layers, layer vocabulary | 1 §2, §2.1 | Encapsulation and MTU visualizer | Quiz Q1–Q2 |
| Data-unit names: message, segment, datagram, packet, frame | 1 §1 | Encapsulation and MTU visualizer | Quiz Q1 |
| Encapsulation, header arithmetic, minimum Ethernet frame | 1 §3, §3.1, §3.2 | Encapsulation and MTU visualizer | Quiz Q2 |
| MTU, MSS, TCP segmentation against IP fragmentation | 1 §4, §4.1 | Encapsulation and MTU visualizer | Quiz Q2 |
| Path MTU discovery, DF flag, ICMP dependencies, black holes | 1 §4.2, §4.3 | Encapsulation and MTU visualizer | Outage case |
| Loopback and jumbo frames | 1 §5 | Encapsulation and MTU visualizer (loopback profile) | Quiz |
| IPv4 structure, classful history, CIDR | 2 §2, §2.1 | CIDR subnet calculator | Quiz Q3 |
| Subnet masks, network and broadcast addresses, usable hosts | 2 §2.2 | CIDR subnet calculator | Quiz Q3–Q4 |
| Reserved ranges (RFC 1918, loopback, link-local, CGNAT, documentation) | 2 §3 | CIDR subnet calculator (classification) | Quiz Q4 |
| Forwarding and longest-prefix match, default route | 2 §4 | — | Quiz Q4 |
| NAT, PAT, translation table, inbound consequence, CGNAT | 2 §5, §5.1, §5.2 | — | Quiz |
| IPv6 notation, compression rules, address types, NDP, SLAAC, dual stack | 2 §6 | — | Quiz |
| Definitions: socket, port, bind, listen, accept, file descriptor | 4 §1 | Socket binding inspector | Quiz Q7 |
| Five-tuple and why one port serves many clients | 4 §2 | Socket binding inspector | Quiz Q7 |
| Port ranges, privileged ports, ephemeral allocation | 4 §3 | Socket binding inspector | Quiz Q8 |
| Bind addresses, `0.0.0.0` against `127.0.0.1`, container trap | 4 §4, §4.1 | Socket binding inspector | Outage case |
| SYN queue and accept queue, backlog, SYN cookies | 4 §5 | Socket binding inspector | Quiz Q8 |
| `EADDRINUSE`, `SO_REUSEADDR`, `SO_REUSEPORT`, namespaces | 4 §6 | Socket binding inspector | Quiz Q8 |
| Handshake, initial sequence numbers, negotiated options | 3 §2, §2.1 | TCP state machine simulator | Quiz Q5 |
| Reliability, cumulative acknowledgment, fast retransmit, SACK | 3 §3 | TCP state machine simulator | Quiz Q5 |
| Flow control, congestion control, slow start, CUBIC, BBR, ECN | 3 §4, §4.1, §4.2 | TCP state machine simulator | Quiz Q6 |
| Teardown, `TIME_WAIT`, port exhaustion, `CLOSE_WAIT`, keepalive | 3 §5, §5.1 | TCP state machine simulator | Quiz Q6 |
| UDP properties, QUIC, transport choice | 3 §6 | TCP state machine simulator | Quiz Q6 |
| Forward against reverse proxy | 5 §1, §1.1 | L4 versus L7 simulator | Quiz Q9 |
| L4 against L7 inspection and routing | 5 §2 | L4 versus L7 simulator | Quiz Q9 |
| HTTP/2 and gRPC connection pinning | 5 §2.1 | L4 versus L7 simulator | Quiz Q10 |
| Selection algorithms and sticky sessions | 5 §3 | L4 versus L7 simulator | Quiz Q10 |
| Health checks, readiness against liveness, draining | 5 §4 | L4 versus L7 simulator | Outage case |
| Forwarded headers, trust boundary, PROXY protocol | 5 §5 | — | Quiz |
| TLS termination, passthrough, re-encryption | 5 §6 | L4 versus L7 simulator | Quiz |
| Timeout stages, defaults, deadlines | 6 §2, §2.1 | Backoff and breaker lab | Quiz Q11 |
| Retry eligibility, amplification, retry budgets | 6 §3, §3.1 | Backoff and breaker lab | Quiz Q11–Q12 |
| Backoff, jitter, capped exponential delay | 6 §4 | Backoff and breaker lab | Live calculator |
| Idempotency and idempotency keys | 6 §5 | — | Quiz Q12 |
| Circuit breaker states and thresholds | 6 §6 | Backoff and breaker lab | Quiz Q12 |
| Bulkheads, load shedding, bounded queues | 6 §7 | Backoff and breaker lab | Outage case |
| Concurrency models: process, thread, event loop, M:N | 7 §2 | Pool and Little's law calculator | Quiz Q13 |
| Pool purpose, settings, lifetime, validation | 7 §3 | Pool and Little's law calculator | Quiz Q14 |
| Little's law, pool sizing, fleet-wide connection count, poolers | 7 §4 | Pool and Little's law calculator | Live calculator |
| Saturation, queueing delay, congestion collapse | 7 §5 | Pool and Little's law calculator | Outage case |
| CPU categories and their causes | 8 §2 | Bottleneck identifier | Quiz Q15 |
| Load average semantics, saturation, queueing curve | 8 §3 | Bottleneck identifier | Quiz Q15 |
| Memory accounting, page cache, OOM killer, exit 137 | 8 §4 | Bottleneck identifier | Quiz Q16 |
| IOPS against throughput, queue depth | 8 §5 | Bottleneck identifier | Quiz Q16 |
| Bandwidth, throughput, latency, bandwidth-delay product | 8 §6 | Bottleneck identifier | Quiz Q16 |
| File descriptors, soft and hard limits, `EMFILE` and `ENFILE` | 8 §7 | Bottleneck identifier | Quiz Q16 |
| Graceful shutdown and connection draining | 8 §8 | Bottleneck identifier | Outage case |
| Stateful and stateless filtering | 9 §2 | VPC rule evaluator | Quiz Q17 |
| VPC subnets, route tables, internet and NAT gateways, endpoints, peering | 9 §3, §3.1 | VPC rule evaluator | Quiz Q17–Q18 |
| Access design, group referencing, administrative access, egress | 9 §4 | VPC rule evaluator | Quiz Q18 |
| VPNs, IPsec, WireGuard properties and MTU | 9 §5 | VPC rule evaluator | Quiz Q18 |
| mTLS, zero trust, workload identity | 9 §6 | VPC rule evaluator | Quiz Q18 |
| Layer ladder for diagnosis | 10 §2 | Diagnosis simulator | Quiz Q19 |
| Tools: `dig`, `getent`, `ip route get`, `mtr`, `ss`, `nc`, `openssl s_client`, `curl` | 10 §2.1–§2.4 | Diagnosis simulator | Quiz Q19 |
| Per-phase `curl -w` timing arithmetic | 10 §3 | Diagnosis simulator | Quiz Q19 |
| System error taxonomy and what each error proves | 10 §4 | Diagnosis simulator (5 cases) | Quiz Q20 |
| Packet capture reading and capture hygiene | 10 §5 | Diagnosis simulator | Quiz Q20 |
| Middlebox idle timeouts and `ECONNRESET` | 10 §6 | Diagnosis simulator | Outage case |

## Checks performed

| Check | Method | Result |
|---|---|---|
| HTML5 doctype and closing `</html>` on all 11 pages | String comparison on the first and last non-whitespace content | Pass |
| Tag balance for structural elements | Open and close tag counts per element name, all 11 pages | Pass |
| Element identifiers referenced by inline scripts exist | Extract `getElementById` arguments, match against `id="…"` | Pass |
| Inline script syntax | Extract each `<script>` body, run `node --check` | Pass, 11 of 11 |
| Voice rules over rendered text | Scan excluding scripts, styles, `<pre>` blocks and comments, for exclamation marks, first-person plural imperatives and banned adjectives | Pass |
| Encoding damage | Scan for common mojibake sequences and stray `??` | Pass |
| Arithmetic claims | Recompute MSS values, two subnet examples, Little's law, queueing delay | Pass |
| Question counts in the interview banks | Count of `question:` fields per file | 100 and 100 |
| Lesson links from `index.html` | Manual comparison against the directory listing | Pass |

## What is not verified

- **Browser rendering and interaction.** No lesson page was opened in a browser during this rewrite. Layout, responsive behaviour and lab interaction are unverified.
- **Lab numerics under interaction.** Static reasoning and script syntax were checked; the labs were not executed. The arithmetic claims quoted in prose were recomputed separately.
- **External reference URLs.** Links point at permanent publisher URLs but were not fetched; no HTTP status check was performed.
- **The practice arcade and interview banks.** Contents were left unchanged. The arcade links to lesson-adjacent material and the banks reference topics; neither was re-reviewed line by line against the new lesson wording.
- **The capstone.** No runnable starter code or test suite exists in the module. `PROJECT.md` specifies what must be built and how it is graded.

## Coverage statement

The module covers its stated scope: network layering and transport behaviour, operating-system concurrency, resilience patterns, capacity arithmetic, resource limits, cloud network policy, and diagnosis. It does not cover routing protocol policy, Kubernetes networking, HTTP/3 as a protocol course, or provider-specific billing. No claim of complete coverage of networking or of any operating system is made.
