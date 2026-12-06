# Module 08 — Networking, Processes & Resource Reasoning

A self-contained, zero-setup, plain-English learning hub that teaches how modern applications communicate over networks, how operating system processes and connection pools handle concurrent load, how distributed systems stay resilient under failure, and how to reason quantitatively about CPU, RAM, disk IOPS, file descriptors, VPC security, and live packet captures.

## How to Study Offline (Zero Setup)

1. Open `index.html` directly in any modern browser (Chrome, Firefox, Edge, Safari) — no server, build step, or internet connection required.
2. Read **Lessons 1 through 10** in `01 — Core Lessons/` in order, experimenting with the interactive simulator inside each lesson.
3. Reinforce your reflexes in `02 — Practice & Challenges/interactive-net-challenges.html` (20-Question Mastery Quiz, 10-Level Production Outage Hunt, and Live CIDR + Connection Pool + Backoff Calculator).
4. Review all **200 structured Interview Q&As** in `03 — Interview Prep/`:
   - `1. NetworkingProcessesBasic.js` (IDs 1–100)
   - `2. NetworkingProcessesAdvanced.js` (IDs 101–200)
   - Both files export standard CommonJS arrays (`module.exports`), so you can inspect them directly or load them in Node.js (`node -e "console.log(require('./03 — Interview Prep/1. NetworkingProcessesBasic.js').length)"`).

## Learning Path

| # | Lesson | Core Focus | Interactive Simulator |
|---|--------|------------|-----------------------|
| 1 | `1. osiAndTcpIpModelsPacketsFramesAndEncapsulation.html` | TCP/IP 4-layer vs OSI 7-layer, frames/packets/segments, MTU 1500 & MSS, loopback | Packet Encapsulation & MTU Visualizer |
| 2 | `2. ipAddressingSubnetsCidrNatAndIpv6.html` | IPv4 CIDR, RFC 1918 private ranges, subnet masks, NAT/PAT/CGNAT, IPv6, routing tables | CIDR Subnet & Host Range Calculator |
| 3 | `3. tcpHandshakeCongestionControlTimeWaitAndUdp.html` | 3-way handshake, seq/ACK, flow vs congestion control (Slow Start, CUBIC, BBR), TIME_WAIT, UDP/QUIC | TCP State Machine & Handshake Simulator |
| 4 | `4. socketsPortsBindingLoopbackAndEphemeralPorts.html` | 5-tuple, `0.0.0.0` vs `127.0.0.1` (Docker trap), ephemeral ports, SYN/accept backlogs, `EADDRINUSE` & `SO_REUSEADDR` | Socket Binding & 5-Tuple Inspector |
| 5 | `5. reverseProxiesLoadBalancersL4VsL7AndHealthChecks.html` | Forward vs reverse proxies, L4 vs L7 load balancing, Round Robin/Least Conn/Consistent Hashing, TLS termination, health checks | L4 vs L7 Load Balancer Simulator |
| 6 | `6. timeoutsRetriesBackoffJitterAndCircuitBreakers.html` | Connect/read/total timeouts, retry storms, exponential backoff + full jitter, idempotency keys, circuit breakers, bulkheads | Backoff, Jitter & Circuit Breaker Simulator |
| 7 | `7. processModelsConnectionPoolsAndConcurrencyLimits.html` | Process-per-request, thread pools, event loops, M:N goroutines/virtual threads, DB/HTTP pools, Little's Law (`L = λ × W`) | Connection Pool & Little's Law Calculator |
| 8 | `8. resourceBudgetsCpuMemoryDiskIopsAndFileDescriptors.html` | CPU user/sys/iowait/steal, RAM heap/page cache/RSS/OOM, disk IOPS vs throughput, bandwidth vs RTT, `ulimit -n`/`EMFILE`, draining | Resource Bottleneck Identifier |
| 9 | `9. firewallsVpcsSecurityGroupsVpnAndZeroTrustNetworking.html` | Stateful vs stateless firewalls, public/private VPC subnets, IGW, NAT Gateway, Security Groups vs NACLs, mTLS, WireGuard vs ZTNA | VPC Traffic Flow & Firewall Rule Evaluator |
| 10 | `10. networkTroubleshootingDiagnosticsAndPacketCapture.html` | Layer-by-layer debugging, `ping`, `traceroute`/`mtr`, `dig`, `ss -tulpn`, `curl -w`, `tcpdump`/Wireshark, `ECONNREFUSED`/`ETIMEDOUT`/`ECONNRESET` | Network Error Diagnosis Simulator |

## Verification

Every HTML page, CSS stylesheet, inline simulator script, relative link, and 200-question JavaScript module is automatically verified with Node.js for zero syntax errors, zero broken links, and balanced braces. See `AUDIT.md` for the full syllabus matrix.
