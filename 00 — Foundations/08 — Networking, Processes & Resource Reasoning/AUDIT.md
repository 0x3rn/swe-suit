# Syllabus Coverage Audit — Module 08: Networking, Processes & Resource Reasoning

This audit verifies 100% alignment across all 10 interactive lessons, 10 embedded simulators, the 3-mode Practice Arcade, and the 200-question Interview Prep bank.

## Deliverable Inventory

| Artifact | Path | Status |
|---|---|---|
| Hub Dashboard | `index.html` | Complete |
| Module Stylesheet | `01 — Core Lessons/net-styles.css` | Complete |
| Core Lessons (10) | `01 — Core Lessons/1. ...html` through `10. ...html` | Complete |
| Practice Arcade (3 Tabs) | `02 — Practice & Challenges/interactive-net-challenges.html` | Complete |
| Interview Prep Basic (Q1–100) | `03 — Interview Prep/1. NetworkingProcessesBasic.js` | Complete |
| Interview Prep Advanced (Q101–200) | `03 — Interview Prep/2. NetworkingProcessesAdvanced.js` | Complete |
| Documentation | `README.md`, `AUDIT.md` | Complete |

## Domain Coverage Matrix

| Domain Topic | Core Lesson | Interactive Lab | Arcade Coverage | Interview Prep Q&As |
|---|---|---|---|---|
| TCP/IP 4-layer vs OSI 7-layer, Ethernet frames, IP packets, TCP/UDP segments | Lesson 1 | Packet Encapsulation & MTU Visualizer | Quiz Q1–Q2, Outage #1 | Basic Q1–Q10, Adv Q101–Q110 |
| MTU (1500 B), MSS (1460 B), fragmentation, Path MTU Discovery, loopback (`127.0.0.1` / `::1`) | Lesson 1 | Packet Encapsulation & MTU Visualizer | Quiz Q2, Outage #1 | Basic Q5–Q10, Adv Q105–Q110 |
| IPv4 CIDR (`/24`, `/16`, `/32`), subnet masks, RFC 1918 private ranges | Lesson 2 | CIDR Subnet & Host Range Calculator | Quiz Q3–Q4, Live CIDR Tool | Basic Q11–Q20, Adv Q111–Q115 |
| NAT/PAT, CGNAT, IPv6 (`128-bit`, `::1`, `/64`), routing tables & longest-prefix match | Lesson 2 | CIDR Subnet & Host Range Calculator | Quiz Q4, Outage #2 | Basic Q16–Q20, Adv Q116–Q120 |
| TCP 3-way handshake, sequence/ACK numbers, flow control vs congestion control (Slow Start, CUBIC, BBR) | Lesson 3 | TCP State Machine & Handshake Simulator | Quiz Q5–Q6 | Basic Q21–Q30, Adv Q121–Q130 |
| TCP 4-way teardown, `TIME_WAIT`, ephemeral port exhaustion, TCP keepalive, UDP & QUIC | Lesson 3 | TCP State Machine & Handshake Simulator | Quiz Q6, Outage #3 | Basic Q26–Q30, Adv Q125–Q130 |
| 5-tuple, `0.0.0.0` vs `127.0.0.1` (Docker binding trap), well-known vs ephemeral ports | Lesson 4 | Socket Binding & 5-Tuple Inspector | Quiz Q7–Q8, Outage #4 | Basic Q31–Q40, Adv Q131–Q135 |
| `listen()` backlog (`SYN` & `accept` queues), `EADDRINUSE`, `SO_REUSEADDR`, `SO_REUSEPORT` | Lesson 4 | Socket Binding & 5-Tuple Inspector | Quiz Q8, Outage #4 | Basic Q36–Q40, Adv Q136–Q140 |
| Forward vs reverse proxies (Nginx, HAProxy, Envoy, Cloudflare), L4 vs L7 load balancing | Lesson 5 | L4 vs L7 Load Balancer Simulator | Quiz Q9–Q10 | Basic Q41–Q50, Adv Q141–Q150 |
| Round Robin, Least Connections, Consistent Hashing, sticky sessions, TLS termination, active/passive health checks | Lesson 5 | L4 vs L7 Load Balancer Simulator | Quiz Q10, Outage #5 | Basic Q45–Q50, Adv Q145–Q150 |
| Connect vs read vs total timeouts, Retry Storms (Thundering Herd), exponential backoff + full jitter | Lesson 6 | Backoff, Jitter & Circuit Breaker Simulator | Quiz Q11–Q12, Outage #6, Live Backoff Tool | Basic Q51–Q60, Adv Q151–Q160 |
| Idempotency keys, circuit breakers (Closed/Open/Half-Open), bulkheads | Lesson 6 | Backoff, Jitter & Circuit Breaker Simulator | Quiz Q12, Outage #6 | Basic Q56–Q60, Adv Q155–Q160 |
| Process-per-request, threadpool, event loop, M:N goroutines/virtual threads | Lesson 7 | Connection Pool & Little's Law Calculator | Quiz Q13–Q14 | Basic Q61–Q70, Adv Q161–Q170 |
| DB & HTTP connection pooling math, unbounded concurrency collapse, Little's Law (`L = λ × W`) | Lesson 7 | Connection Pool & Little's Law Calculator | Quiz Q14, Outage #7, Live Pool Tool | Basic Q65–Q70, Adv Q165–Q170 |
| CPU (user/sys/iowait/steal), RAM (heap/page cache/RSS/OOM), disk IOPS vs sequential throughput | Lesson 8 | Resource Bottleneck Identifier | Quiz Q15–Q16, Outage #8 | Basic Q71–Q80, Adv Q171–Q180 |
| Network bandwidth vs RTT latency, `ulimit -n` / `EMFILE`, `TIME_WAIT` & connection draining | Lesson 8 | Resource Bottleneck Identifier | Quiz Q16, Outage #8 | Basic Q76–Q80, Adv Q175–Q180 |
| Stateful vs stateless firewalls, Cloud VPCs (public/private subnets, IGW, NAT Gateway, SGs vs NACLs) | Lesson 9 | VPC Traffic Flow & Firewall Rule Evaluator | Quiz Q17–Q18, Outage #9 | Basic Q81–Q90, Adv Q181–Q190 |
| mTLS, VPNs (WireGuard) vs Zero Trust Network Access (ZTNA) | Lesson 9 | VPC Traffic Flow & Firewall Rule Evaluator | Quiz Q18 | Basic Q86–Q90, Adv Q185–Q190 |
| Layer-by-layer debugging (DNS -> Route -> Firewall/TCP -> TLS -> HTTP), `ping`, `traceroute`/`mtr`, `dig`, `ss -tulpn`, `curl -w` | Lesson 10 | Network Error Diagnosis Simulator | Quiz Q19–Q20, Outage #10 | Basic Q91–Q100, Adv Q191–Q200 |
| `tcpdump` & Wireshark basics, diagnosing `ECONNREFUSED`, `ETIMEDOUT`, `ECONNRESET` | Lesson 10 | Network Error Diagnosis Simulator | Quiz Q20, Outage #10 | Basic Q96–Q100, Adv Q196–Q200 |

## Automated Quality Checks

- All 12 HTML files (`index.html`, 10 lessons, Arcade) validated for HTML5 doctype, `<html lang="en">`, UTF-8 charset, `<title>`, and balanced `<style>` blocks.
- `net-styles.css` validated for balanced `{}` braces.
- All 11 inline `<script>` blocks (10 lessons + Arcade) parsed cleanly with `new Function(...)`.
- Zero broken relative `<a href>` / `<link href>` references across the entire module.
- All 200 Interview Q&As verified for sequential IDs (`1..100` and `101..200`), non-empty `topic`, `question`, and `answer` fields, and clean CommonJS `require(...)` loading.
