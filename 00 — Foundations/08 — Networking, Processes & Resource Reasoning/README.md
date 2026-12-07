# Module 08 — Networking, Processes & Resource Reasoning

Ten intermediate lessons on how application data crosses a network, how an operating system serves many clients at once, how failures propagate through retries and pools, and how to reason about CPU, memory, disk, sockets and cloud network policy with numbers rather than intuition.

The module is self-contained and runs from the filesystem. Opening `index.html` in a browser requires no server, build step or network connection.

## Prerequisites

- Comfort with a terminal and with reading the output of a single command.
- Familiarity with an HTTP request and a response.
- Willingness to read a number from a monitoring chart.

No prior networking knowledge is assumed. Every acronym is expanded on first use, and each lesson begins with the definitions it relies on.

## How to study

1. Open `index.html` in a browser.
2. Read Lessons 1 to 10 in order. Each lesson states its scope, defines its terms, explains one mechanism in numbered sections, includes one interactive lab, lists failure modes, cites primary sources, and ends with review questions.
3. Use `02 — Practice & Challenges/interactive-net-challenges.html` for retrieval practice: a 20-question quiz with explanations, a 10-level outage hunt, and a workbench for CIDR, pool and backoff arithmetic.
4. Work through the two interview banks in `03 — Interview Prep/` only after the lessons. They are plain CommonJS modules that export arrays, so their content can be inspected in an editor or counted in Node.js.
5. Attempt the project brief in `PROJECT.md` if the goal is to prove the material rather than read it.

## Lessons

| # | Lesson | Core content | Lab |
|---|--------|--------------|-----|
| 1 | `1. osiAndTcpIpModelsPacketsFramesAndEncapsulation.html` | TCP/IP and OSI layers, data-unit names, encapsulation, header arithmetic, MTU, MSS, path MTU discovery, loopback | Encapsulation and MTU visualizer |
| 2 | `2. ipAddressingSubnetsCidrNatAndIpv6.html` | Prefix arithmetic, reserved ranges, longest-prefix routing, NAT and PAT, CGNAT, IPv6 notation and types | CIDR subnet calculator |
| 3 | `3. tcpHandshakeCongestionControlTimeWaitAndUdp.html` | Handshake and options, reliability, flow and congestion control, CUBIC and BBR, teardown, `TIME_WAIT`, UDP, QUIC | TCP state machine simulator |
| 4 | `4. socketsPortsBindingLoopbackAndEphemeralPorts.html` | Five-tuple, bind addresses, container binding, port ranges, SYN and accept queues, `SO_REUSEADDR`, `SO_REUSEPORT` | Socket binding inspector |
| 5 | `5. reverseProxiesLoadBalancersL4VsL7AndHealthChecks.html` | Forward and reverse proxies, L4 against L7, HTTP/2 pinning, selection algorithms, health checks, forwarded headers, TLS termination | L4 versus L7 simulator |
| 6 | `6. timeoutsRetriesBackoffJitterAndCircuitBreakers.html` | Timeout stages, retry eligibility, amplification, budgets, jitter, idempotency keys, breaker states, bulkheads | Backoff and breaker lab |
| 7 | `7. processModelsConnectionPoolsAndConcurrencyLimits.html` | Process, thread, event loop and M:N models, pool sizing, Little's law, saturation, bounded queues | Pool and Little's law calculator |
| 8 | `8. resourceBudgetsCpuMemoryDiskIopsAndFileDescriptors.html` | CPU categories, load average, memory accounting, IOPS against throughput, bandwidth against latency, descriptor limits, draining | Bottleneck identifier |
| 9 | `9. firewallsVpcsSecurityGroupsVpnAndZeroTrustNetworking.html` | Stateful and stateless filtering, VPC structure, gateways, peering, VPNs, mTLS, zero trust | VPC rule evaluator |
| 10 | `10. networkTroubleshootingDiagnosticsAndPacketCapture.html` | The DNS, route, transport, TLS and HTTP ladder, `curl -w` phase arithmetic, error taxonomy, captures | Diagnosis simulator |

## Coverage against primary documentation

The rewrite follows these documents. Each lesson links to the specific sections it relies on.

| Document | Version used | Lessons |
|---|---|---|
| RFC 1122, RFC 791, RFC 8200, RFC 8899, RFC 894 | RFCs as published at `rfc-editor.org` | 1 |
| RFC 1918, RFC 4632, RFC 3021, RFC 6598, RFC 5737, RFC 4291, RFC 5952, RFC 1812 | RFCs as published at `rfc-editor.org` | 2 |
| RFC 9293, RFC 5681, RFC 6298, RFC 2018, RFC 7323, RFC 6928, RFC 8312, RFC 3168, RFC 768, RFC 8085, RFC 9000 | RFCs as published at `rfc-editor.org` | 3 |
| `socket(7)`, `bind(2)`, `listen(2)`, `accept(2)`, `tcp(7)`, `ss(8)`, RFC 6335, RFC 6056, Docker networking documentation | man-pages as published at `man7.org` | 4 |
| RFC 9110, RFC 9113, RFC 7239, RFC 8446, PROXY protocol, nginx, Envoy and AWS load balancer documentation | vendor documentation as published | 5 |
| RFC 9110, AWS Builders' Library, AWS Architecture Blog, `Idempotency-Key` IETF draft, Envoy circuit breaking, Resilience4j, gRPC deadlines, `tcp(7)` | vendor and IETF documentation | 6 |
| Node.js event loop documentation, JEP 444, Effective Go, PostgreSQL connection settings and wiki, HikariCP pool sizing, PgBouncer, `epoll_wait(2)` | vendor and project documentation | 7 |
| `proc(5)`, `uptime(1)`, `free(1)`, `getrlimit(2)`, `systemd.exec(5)`, EBS gp3 documentation, NIST and kernel memory documentation, Brendan Gregg's USE method | man-pages and vendor documentation | 8 |
| RFC 4301, WireGuard protocol documentation, AWS VPC subnets, route tables, security groups, network ACLs and NAT gateways, NIST SP 800-207, SPIFFE, RFC 5280, `nft(8)` | RFCs, standards and vendor documentation | 9 |
| RFC 1035, RFC 9293, RFC 8446, `dig(1)`, `ss(8)`, `ip-route(8)`, `tcpdump(8)`, curl write-out variables, `openssl-s_client`, Node.js error codes, `errno(3)`, Wireshark documentation | man-pages and vendor documentation | 10 |

The citations were written against the permanent URLs in the References section of each lesson. They were not re-fetched programmatically during this rewrite; the numeric claims that could be checked locally were verified by calculation (MSS arithmetic, subnet ranges, Little's law, queueing delay), and the rest are statements that the cited sections define.

## Known gaps and decisions

| Gap | Decision |
|---|---|
| Routing protocol policy (BGP, OSPF) is not taught | Out of scope. Lesson 2 covers forwarding decisions and longest-prefix match only. |
| HTTP/3 is described through QUIC rather than as a full protocol course | Deferred. Lesson 3 covers the transport properties that change behaviour. |
| Kubernetes networking (CNI, service virtual IPs, ingress controllers) | Out of scope. Lesson 4 covers namespaces, Lesson 5 covers proxies. |
| Provider billing and quota models | Out of scope. Referenced only where a limit changes a design decision. |
| The lessons do not include a live multi-host lab | Out of scope for a filesystem-only module. The labs are deterministic models; the project brief requires real measurements on the reader's own machine. |
| The module ships no starter code for the capstone | Deferred. `PROJECT.md` specifies the files, the interfaces and the acceptance tests; the tests are designed to be written before the implementation. |

## Verification performed

Checks run against the ten lessons, `index.html` and the practice arcade:

- HTML5 doctype present, `</html>` present, and open and close counts equal for `html`, `head`, `body`, `main`, `section`, `div`, `table`, `script`, `style`, `ul`, `ol`, `p`, `a`, `pre`, `h1`–`h4`.
- Every element identifier read by an inline script with `getElementById` exists in the same document.
- Inline scripts pass `node --check` for syntax. This is a syntax check; it does not execute browser behaviour.
- Voice scan over rendered text, excluding scripts, styles, code blocks and comments: no exclamation marks, no first-person plural imperatives, no banned marketing adjectives.
- Manuscript encoding scan for mojibake and stray double question marks.
- Arithmetic spot checks for MSS (1,500 &minus; 40 = 1,460; 1,500 &minus; 60 = 1,440; with timestamps 1,448), subnet ranges (172.16.4.35/28 and 192.168.10.37/26), Little's law, and the single-server queueing delay formula.

Not performed: browser rendering, cross-browser checks, interactive lab execution, and HTTP validation of external reference URLs. The labs are therefore verified as syntactically valid and internally consistent, not as visually correct.
