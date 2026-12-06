const networkingProcessesAdvanced = [
  // Lesson 1 Advanced: Encapsulation, PMTUD, Offloading, Overlay Networks (Q101–Q110)
  {
    id: 101,
    topic: "PMTUD Black Holes",
    question: "Explain how a Path MTU Discovery (PMTUD) black hole happens and why small requests succeed while large payloads hang.",
    answer: "TCP packets carry the IPv4 DF (Don't Fragment) bit. When a full 1500-byte packet hits a narrower link (like a 1420-byte VPN or PPPoE link), the router drops it and sends ICMP Type 3 Code 4 (Fragmentation Needed). If a firewall blindly blocks ICMP, the sender never learns to lower its MSS and retransmits 1500-byte packets until timeout, while tiny packets (<1420 B) glide through unaffected."
  },
  {
    id: 102,
    topic: "TCP MSS Clamping",
    question: "How does TCP MSS clamping on a VPN gateway or router prevent PMTUD black holes?",
    answer: "The gateway inspects TCP `SYN` and `SYN-ACK` packets crossing the tunnel and rewrites the TCP MSS option downward (e.g., to 1360 bytes) so neither endpoint ever transmits a segment larger than the tunnel MTU."
  },
  {
    id: 103,
    topic: "Overlay Encapsulation (VXLAN/Geneve)",
    question: "Why do Kubernetes CNIs using VXLAN or Geneve overlays reduce pod MTU (e.g., from 1500 to 1450 bytes)?",
    answer: "VXLAN wraps the entire inner Ethernet frame inside outer UDP (8 B) + VXLAN (8 B) + outer IPv4 (20 B) + outer Ethernet (14 B) = 50 bytes of encapsulation overhead. If pod MTU isn't lowered by 50 bytes, inner packets overflow the underlay NIC MTU."
  },
  {
    id: 104,
    topic: "NIC Offloading (TSO / GRO)",
    question: "Why can `tcpdump` on a Linux host display outgoing TCP packets larger than the 1500-byte MTU?",
    answer: "Because of TCP Segmentation Offload (TSO) and Generic Receive Offload (GRO). The kernel passes giant super-packets (up to 64 KB) to the NIC hardware, which slices them into 1500-byte frames on the wire; `tcpdump` hooks before NIC segmentation."
  },
  {
    id: 105,
    topic: "Jumbo Frames",
    question: "When are 9000-byte Jumbo Frames beneficial, and what breaks if only half of a VLAN enables them?",
    answer: "Inside data centers and AWS VPCs (9001 MTU), jumbo frames cut CPU interrupt and header overhead ~6x for storage replication and analytics. If any switch or host along the path stays at 1500 MTU without working PMTUD, large frames silently drop."
  },
  {
    id: 106,
    topic: "Nagle's Algorithm & Delayed ACK",
    question: "How can Nagle's algorithm interact with TCP Delayed ACK to introduce a mysterious 40 ms or 200 ms latency spike?",
    answer: "Nagle buffers small writes waiting for an ACK of previous unacknowledged data, while Delayed ACK waits 40–200 ms hoping to piggyback the ACK on a reply. Together they deadlock until the timer expires! Setting `TCP_NODELAY` disables Nagle for low-latency RPC/HTTP/DB protocols."
  },
  {
    id: 107,
    topic: "IPv6 Fragmentation Rules",
    question: "How does IPv6 handle fragmentation differently from IPv4?",
    answer: "IPv6 routers NEVER fragment packets in transit; only the originating host may fragment using an Extension Header, and every IPv6 link must support at least a 1280-byte MTU. Consequently, allowing ICMPv6 Packet Too Big (Type 2) is mandatory."
  },
  {
    id: 108,
    topic: "L2 Broadcast Storms & STP",
    question: "Why can a physical cabling loop between Layer 2 Ethernet switches instantly take down an entire LAN?",
    answer: "Ethernet frames have no TTL field (unlike IP packets). A single broadcast frame (like ARP) circulates around a switch loop forever, exponentially multiplying until 100% of link bandwidth and switch CPU collapse. Spanning Tree Protocol (STP) blocks redundant loop paths."
  },
  {
    id: 109,
    topic: "IP TTL & Traceroute",
    question: "How does `traceroute` / `mtr` abuse the IPv4 TTL (or IPv6 Hop Limit) field to map every router hop?",
    answer: "It sends probes starting with `TTL=1`, then `TTL=2`, `TTL=3`, etc. Each router decrements TTL by 1 and, when TTL hits 0, drops the packet and returns `ICMP Time Exceeded` from its own IP—revealing the path hop by hop."
  },
  {
    id: 110,
    topic: "Unix Domain Sockets vs Loopback TCP",
    question: "Why do local reverse proxies (Nginx -> PHP-FPM/Gunicorn) or Docker daemons often prefer Unix Domain Sockets over `127.0.0.1` TCP?",
    answer: "Unix Domain Sockets bypass the entire TCP/IP stack (no IP/TCP headers, checksums, sequence numbers, or port lookups), copying bytes directly between kernel buffers with lower latency and filesystem permission control."
  },

  // Lesson 2 Advanced: CIDR Planning, BGP Anycast, NAT Exhaustion, Dual-Stack IPv6 (Q111–Q120)
  {
    id: 111,
    topic: "VPC CIDR Planning",
    question: "Why is choosing non-overlapping RFC 1918 CIDRs across dev, staging, prod, and multi-region VPCs critical early on?",
    answer: "VPC peering, Transit Gateways, and corporate VPNs cannot route cleanly between two VPCs using the exact same CIDR (e.g., two `10.0.0.0/16` VPCs). Re-IPing a live production VPC later is extremely painful."
  },
  {
    id: 112,
    topic: "Cloud Subnet Reservations",
    question: "How many usable IPs does an AWS `/28` subnet actually give you, and why is it fewer than 14?",
    answer: "An AWS `/28` has 16 total IPs, and AWS reserves 5 per subnet (`.0` network, `.1` VPC router, `.2` DNS, `.3` future use, `.15` broadcast), leaving only 11 usable IPs—which can quickly run out during Kubernetes pod scaling."
  },
  {
    id: 113,
    topic: "NAT Port Exhaustion",
    question: "A fleet behind one NAT Gateway hits intermittent timeouts talking to `api.stripe.com:443`. How do NAT port limits cause this, and how do you fix it?",
    answer: "One NAT Elastic IP provides ~55,000–64,512 SNAT ports per unique destination `(IP, port)`. Rapidly opening short-lived connections to one destination exhausts the port table and drops SYNs. Fix with HTTP keep-alive connection pooling and multiple NAT Elastic IPs."
  },
  {
    id: 114,
    topic: "Asymmetric Routing",
    question: "What is asymmetric routing and why does it break stateful firewalls and NAT gateways?",
    answer: "Asymmetric routing occurs when outbound packets exit via Router/Firewall A while return packets arrive via Router/Firewall B. Stateful Firewall B never saw the initial `SYN`, sees an orphaned `SYN-ACK` or data packet, and drops it."
  },
  {
    id: 115,
    topic: "Anycast Routing",
    question: "How do Cloudflare and Google DNS (`1.1.1.1`, `8.8.8.8`) serve the exact same IP address from hundreds of global data centers?",
    answer: "Using BGP Anycast: every Point of Presence announces the exact same IP prefix to backbone peers, so internet routers automatically forward each user's packets to the topologically closest healthy PoP."
  },
  {
    id: 116,
    topic: "Happy Eyeballs (RFC 8305)",
    question: "How do modern browsers avoid a 20-second hang when a dual-stack user's IPv6 connectivity is broken?",
    answer: "Happy Eyeballs races IPv6 and IPv4 connection attempts: it tries AAAA (IPv6) first, waits a tiny delay (~250 ms), and immediately starts an IPv4 fallback in parallel, using whichever completes TCP handshake first."
  },
  {
    id: 117,
    topic: "IPv6 SLAAC & Privacy Extensions",
    question: "Why does IPv6 standardize `/64` subnets, and what are IPv6 Privacy Extensions (RFC 4941)?",
    answer: "A `/64` leaves 64 bits for Stateless Address Autoconfiguration (SLAAC) so devices generate their own IP without DHCPv6. Privacy Extensions generate rotating random 64-bit host IDs instead of embedding the device's static MAC address (which would enable cross-site hardware tracking)."
  },
  {
    id: 118,
    topic: "CIDR Supernetting",
    question: "Can `10.0.1.0/24` and `10.0.2.0/24` be aggregated into a single `/23` CIDR block?",
    answer: "No! A valid `/23` must start on an even third-octet boundary (`10.0.0.0/23` covers `.0`–`.1`, and `10.0.2.0/23` covers `.2`–`.3`). Combining `.1` and `.2` would require a `/22` (`10.0.0.0/22`), which also includes `.0` and `.3`."
  },
  {
    id: 119,
    topic: "NAT64 / DNS64",
    question: "How do IPv6-only mobile carriers (like T-Mobile) let phones reach legacy IPv4-only websites?",
    answer: "DNS64 synthesizes fake AAAA records embedding the IPv4 destination inside a well-known prefix (`64:ff9b::/96`), and a carrier NAT64 gateway translates those IPv6 packets to IPv4 on the way out."
  },
  {
    id: 120,
    topic: "Policy-Based Routing & Source Routing",
    question: "When does a Linux server need Policy-Based Routing (`ip rule`) instead of a single default routing table?",
    answer: "When a host has two network interfaces on different subnets/ISPs (multi-homing). Without policy routing keyed by source IP, reply traffic arriving on NIC 2 may try to exit via NIC 1's default gateway and get dropped by reverse-path filtering (`rp_filter`)."
  },

  // Lesson 3 Advanced: TCP Internals, BDP, Bufferbloat, SYN Floods, QUIC Migration (Q121–Q130)
  {
    id: 121,
    topic: "Bandwidth-Delay Product (BDP)",
    question: "What is Bandwidth-Delay Product (BDP), and why does a tiny TCP receive window cripple throughput on high-latency WAN links?",
    answer: "`BDP = Bandwidth × RTT` is the amount of data needed 'in flight' to keep the pipe 100% full. On a 1 Gbps link with 100 ms RTT, BDP = 12.5 MB. If TCP `rwnd` is capped at 64 KB (without Window Scaling RFC 7323), max throughput collapses to `64 KB / 0.1s ≈ 5.1 Mbps`!"
  },
  {
    id: 122,
    topic: "TCP Window Scaling",
    question: "How does TCP support receive windows larger than the 16-bit header maximum of 65,535 bytes?",
    answer: "During the `SYN`/`SYN-ACK` handshake, both sides negotiate a Window Scale shift factor (0–14), allowing the advertised 16-bit window to represent up to `65535 × 2^14 ≈ 1 GB`."
  },
  {
    id: 123,
    topic: "TCP SACK (Selective Acknowledgment)",
    question: "Why does Selective Acknowledgment (SACK) dramatically speed up recovery when multiple packets drop in one window?",
    answer: "Classic cumulative ACKs only tell the sender the first missing byte, forcing slow retransmission of one packet per RTT (or re-sending already-received packets). SACK explicitly lists received out-of-order byte ranges so the sender retransmits ONLY the exact missing holes."
  },
  {
    id: 124,
    topic: "Bufferbloat",
    question: "What is bufferbloat and why does loss-based congestion control (CUBIC) trigger high latency under it?",
    answer: "Bufferbloat occurs when routers have oversized packet queues. Loss-based CUBIC keeps increasing its sending rate until the queue overflows and drops a packet—keeping the queue permanently full and inflating RTT from 20 ms to 500+ ms. BBR and AQM (`fq_codel`) prevent queue buildup."
  },
  {
    id: 125,
    topic: "SYN Flood & SYN Cookies",
    question: "How does a TCP SYN flood attack work, and how do Linux SYN cookies (`tcp_syncookies`) defend against it?",
    answer: "An attacker blasts spoofed `SYN` packets and never sends the final `ACK`, filling the server's SYN queue until legitimate users are rejected. When the SYN queue fills, SYN cookies avoid allocating memory by encoding connection state cryptographically into the `SYN-ACK` Initial Sequence Number and validating it when the real client's `ACK` returns."
  },
  {
    id: 126,
    topic: "TIME_WAIT Tuning Hazards",
    question: "Why is blindly enabling `net.ipv4.tcp_tw_recycle` dangerous (and removed in Linux 4.12+), and how does `tcp_tw_reuse` differ?",
    answer: "`tcp_tw_recycle` broke connections from multiple users behind a shared NAT because their TCP timestamps weren't monotonic, causing Linux to silently drop SYNs. `tcp_tw_reuse` only applies to outbound client sockets safely when timestamps advance—though real connection pooling is always the primary fix."
  },
  {
    id: 127,
    topic: "CLOSE_WAIT Leaks",
    question: "If `ss -tan` shows thousands of sockets stuck in `CLOSE_WAIT` on your application server, where is the bug?",
    answer: "In YOUR application code! `CLOSE_WAIT` means the remote peer already sent `FIN` and closed its side, and the OS kernel is waiting for your application process to call `close()` on the socket (e.g., forgetting to drain/close HTTP response bodies in Go or Java)."
  },
  {
    id: 128,
    topic: "TCP Slow Start After Idle",
    question: "Why can a pooled, long-lived HTTP keep-alive connection suddenly experience slower first-burst latency after being idle for a few seconds?",
    answer: "Linux enables `net.ipv4.tcp_slow_start_after_idle=1` by default, which resets a connection's `cwnd` back down to IW10 after idle periods. High-throughput proxies often disable it (`=0`) so warm keep-alive pools stay fast."
  },
  {
    id: 129,
    topic: "QUIC Connection Migration",
    question: "Why doesn't a QUIC (HTTP/3) video call or download drop when a phone switches from Wi-Fi to 5G?",
    answer: "TCP binds connections strictly to the `(src_ip, src_port, dst_ip, dst_port)` 4-tuple, so changing client IP breaks the socket. QUIC identifies flows using a cryptographic Connection ID independent of IP/port, allowing seamless migration."
  },
  {
    id: 130,
    topic: "UDP GSO & QUIC CPU Cost",
    question: "Why was early QUIC more CPU-intensive per gigabit than TCP on Linux servers, and how did the ecosystem close the gap?",
    answer: "TCP benefited from decades of kernel optimizations and NIC hardware offload (TSO/GRO), whereas QUIC runs in user space over UDP. Linux added UDP GSO/GRO (`UDP_SEGMENT`), `sendmmsg`/`recvmmsg`, and io_uring to narrow the CPU gap dramatically."
  },

  // Lesson 4 Advanced: Backlog Drops, Dual-Stack Sockets, eBPF, Ephemeral Ranges (Q131–Q140)
  {
    id: 131,
    topic: "Accept Queue Overflow Symptoms",
    question: "How do you prove in Linux metrics that a server is dropping connections due to a full TCP Accept Queue (`ListenOverflows`)?",
    answer: "Run `nstat -az TcpExtListenOverflows TcpExtListenDrops` and inspect `ss -lnt` (`Recv-Q` vs `Send-Q` on the `LISTEN` socket—when `Recv-Q` equals `Send-Q`, the accept queue is saturated!). Fix by raising `net.core.somaxconn`, app `backlog`, and speeding up the accept loop."
  },
  {
    id: 132,
    topic: "Dual-Stack Binding (`::` vs `0.0.0.0`)",
    question: "On Linux, what happens when a server binds to IPv6 wildcard `::` with `IPV6_V6ONLY=0`?",
    answer: "A single dual-stack socket accepts BOTH IPv6 and IPv4 connections (IPv4 clients appear as IPv4-mapped IPv6 addresses like `::ffff:192.0.2.10`). If `IPV6_V6ONLY=1`, IPv4 connections will fail with `ECONNREFUSED` unless a separate IPv4 socket is bound."
  },
  {
    id: 133,
    topic: "IP_BIND_ADDRESS_NO_PORT",
    question: "How can a reverse proxy open MORE than 65,535 concurrent outbound connections to a single upstream IP:port?",
    answer: "By assigning multiple local source IP addresses to the proxy host and binding outbound sockets across those source IPs (using `IP_BIND_ADDRESS_NO_PORT` so the kernel delays ephemeral port assignment until `connect()`, unlocking ~60k connections per local IP per upstream)."
  },
  {
    id: 134,
    topic: "SO_LINGER Hazards",
    question: "Why can setting `SO_LINGER` with `l_onoff=1, l_linger=0` corrupt client responses?",
    answer: "It forces the kernel to discard any unsent data sitting in the socket send buffer and immediately transmit a TCP `RST` instead of a graceful `FIN`, causing clients to throw `ECONNRESET` before reading the tail of the HTTP response."
  },
  {
    id: 135,
    topic: "Half-Open Sockets & Epoll",
    question: "Why does Linux `epoll` scale to 100,000 idle sockets where POSIX `select()` and `poll()` fail?",
    answer: "`select()` has a hardcoded 1024-FD bitmap limit and both `select()`/`poll()` scan every single FD (`O(N)`) on every syscall. `epoll` registers FDs once in a kernel red-black tree and returns only the ready FDs (`O(ready)`)."
  },
  {
    id: 136,
    topic: "Thundering Herd on accept()",
    question: "How did modern Linux kernels solve the multi-process `accept()` Thundering Herd problem?",
    answer: "Linux added `EPOLLEXCLUSIVE` (waking only one waiting worker per incoming connection) and `SO_REUSEPORT` (giving each worker its own listening socket and accept queue fed by a kernel 4-tuple hash)."
  },
  {
    id: 137,
    topic: "Rootless Containers & Privileged Ports",
    question: "How can a non-root container process safely listen on port 80 or 443 without running as UID 0?",
    answer: "Either grant only `CAP_NET_BIND_SERVICE`, lower `net.ipv4.ip_unprivileged_port_start=80` (default in modern Docker/Kubernetes), or bind to an unprivileged port like `8080` and map port 80/443 at the ingress load balancer."
  },
  {
    id: 138,
    topic: "Network Namespaces & veth Pairs",
    question: "Under the hood, how does Docker connect a container's isolated network stack to the host Linux bridge?",
    answer: "Linux creates a virtual Ethernet pair (`veth`—like a virtual patch cable): one end sits inside the container's network namespace as `eth0`, and the other end plugs into the host's `docker0` bridge, with `iptables`/`nftables` NAT forwarding `-p` ports."
  },
  {
    id: 139,
    topic: "Socket Buffer Auto-Tuning",
    question: "Why should you usually leave `tcp_rmem` and `tcp_wmem` auto-tuning enabled instead of hardcoding `SO_RCVBUF` / `SO_SNDBUF` in application code?",
    answer: "Explicitly calling `setsockopt(SO_RCVBUF)` disables Linux's dynamic receive-buffer auto-tuning for that socket—either wasting megabytes of RAM on idle connections or capping throughput on high-BDP links."
  },
  {
    id: 140,
    topic: "Zero-Copy sendfile()",
    question: "How does Nginx serve static files at multi-gigabit speeds using the `sendfile()` syscall?",
    answer: "`sendfile()` instructs the Linux kernel to copy file bytes directly from the kernel Page Cache to the network socket buffer (and via DMA straight to the NIC), skipping two redundant kernel-to-userspace memory copies and context switches."
  },

  // Lesson 5 Advanced: DSR, P2C, Envoy Outlier Detection, PROXY Protocol, gRPC LB (Q141–Q150)
  {
    id: 141,
    topic: "Direct Server Return (DSR)",
    question: "How does an L4 load balancer using Direct Server Return (DSR) scale asymmetric workloads like video streaming?",
    answer: "The L4 balancer only forwards small inbound request packets to the backend (rewriting L2 MAC or tunneling), while the backend holds the VIP on loopback and sends huge outbound response streams directly back to the client—bypassing the load balancer completely on egress."
  },
  {
    id: 142,
    topic: "Power of Two Choices (P2C)",
    question: "Why do Envoy and NGINX Plus often prefer 'Power of Two Random Choices' (P2C) over global Least Connections in distributed proxy fleets?",
    answer: "With multiple independent load balancer nodes, global Least Connections causes all proxies to simultaneously pick the same 'emptiest' backend (herd behavior). Sampling 2 random backends and picking the less loaded one avoids herds while achieving near-optimal balance in O(1) time."
  },
  {
    id: 143,
    topic: "Consistent Hashing Virtual Nodes",
    question: "Why do production consistent hash rings (Maglev, Ketama) place hundreds of 'virtual nodes' per physical server on the ring?",
    answer: "With only 1 point per server on the ring, random hashing creates severe skew (one server getting 3x more keys). Adding 100–200 virtual nodes per server smooths key distribution and lets you weight servers by CPU capacity."
  },
  {
    id: 144,
    topic: "PROXY Protocol",
    question: "How can an L4 TCP load balancer (which doesn't understand HTTP headers) pass the original client IP to an Nginx or Postgres backend?",
    answer: "Using HAProxy's PROXY protocol (v1/v2): the L4 balancer prepends a small structured header containing the real client IP and port at the very start of the TCP stream. The backend must explicitly enable PROXY protocol parsing (and restrict it to trusted LBs to prevent IP spoofing)."
  },
  {
    id: 145,
    topic: "HTTP/2 & gRPC Load Balancing",
    question: "How do you properly load-balance gRPC traffic across autoscaling Kubernetes pods?",
    answer: "Either route through an L7 HTTP/2-aware proxy (Envoy, Linkerd, Istio, AWS ALB), OR use client-side load balancing with a headless Kubernetes Service + periodic `MAX_CONNECTION_AGE` on the gRPC server so clients periodically reconnect and discover newly scaled pods."
  },
  {
    id: 146,
    topic: "Slow-Start Warmup on LBs",
    question: "Why do newly booted JVM or cache-heavy pods sometimes crash immediately after passing their first health check, and how does LB slow-start fix it?",
    answer: "Cold pods have un-JIT-compiled bytecode, cold CPU/RAM caches, and empty DB pools. Sudden 100% traffic overwhelms them. Load balancer slow-start ramps a new pod's weight linearly (e.g., 5% -> 100% over 60 seconds) while it warms up."
  },
  {
    id: 147,
    topic: "Panic Mode in Outlier Detection",
    question: "What is 'Panic Threshold' in Envoy / HAProxy health checking, and why does it prevent total blackouts?",
    answer: "If a bad config or cascade makes >50% of backends fail health checks, ejecting all of them would concentrate 100% of traffic onto 1 surviving pod and kill it too. In Panic Mode, the proxy ignores health flags and spreads load across ALL backends to maximize partial availability."
  },
  {
    id: 148,
    topic: "Reverse Proxy Keep-Alive Mismatch (502 Race)",
    question: "What causes intermittent HTTP 502 Bad Gateway errors between an AWS ALB and a Node.js/Gunicorn backend?",
    answer: "A keep-alive timeout race! If the backend's idle keep-alive timeout (e.g., Node default 5s) is SHORTER than the ALB's idle timeout (60s), the backend closes the socket at the exact millisecond the ALB reuses it for a new request -> 502. Fix: always set backend keep-alive timeout HIGHER than the proxy's (e.g., 65s > 60s)."
  },
  {
    id: 149,
    topic: "Slowloris & Proxy Buffering",
    question: "How does a reverse proxy like Nginx protect application servers from Slowloris attacks and slow 3G uploads?",
    answer: "Nginx reads and buffers the entire slow client HTTP request in cheap non-blocking event-loop RAM (enforcing strict header/body read timeouts) before handing the complete request rapidly over loopback/LAN to your expensive app worker threads."
  },
  {
    id: 150,
    topic: "X-Forwarded-For Spoofing",
    question: "How can an attacker spoof `X-Forwarded-For` to bypass IP rate limits, and how must your backend parse it safely?",
    answer: "Clients can send a forged `X-Forwarded-For: 1.2.3.4` header, and your proxy simply appends the real IP at the RIGHT end (`1.2.3.4, <real_ip>`). Always read from the RIGHT after stripping the exact known count of trusted proxy hops—never blindly trust the leftmost IP!"
  },

  // Lesson 6 Advanced: Adaptive Concurrency, Hedged Requests, Retry Budgets, Deadline Propagation (Q151–Q160)
  {
    id: 151,
    topic: "Deadline Propagation",
    question: "What is end-to-end deadline propagation (used in gRPC `grpc-timeout`) and why does it beat hardcoded per-hop timeouts?",
    answer: "Instead of each microservice waiting a fresh 5 seconds, the edge gateway stamps an absolute remaining deadline (e.g., 800 ms left) into the request context. If Service A already spent 750 ms, Service B knows only 50 ms remain and cancels wasted DB work immediately once expired."
  },
  {
    id: 152,
    topic: "Retry Budgets",
    question: "How does a Retry Budget (popularized by Finagle/Envoy) prevent retries from melting a degraded service?",
    answer: "Instead of only limiting retries per request, a retry budget caps total fleet-wide retries to a fixed percentage (e.g., 10–20%) of active normal requests. Even during a 100% failure event, retries can never increase load by more than 1.1x–1.2x."
  },
  {
    id: 153,
    topic: "Hedged Requests (Tail Latency)",
    question: "What are Hedged Requests (Google 'The Tail at Scale'), and when are they safe to use?",
    answer: "If a read request hasn't returned by the 95th-percentile latency (e.g., 25 ms), the client fires a duplicate request to a second replica and uses whichever responds first, canceling the loser. Only safe for strictly read-only/idempotent requests with a strict hedge budget (<5% extra load)."
  },
  {
    id: 154,
    topic: "Decorrelated Jitter vs Full Jitter",
    question: "Compare Full Jitter and Decorrelated Jitter in exponential backoff.",
    answer: "Full Jitter picks `random(0, min(cap, base * 2^attempt))`, minimizing total work and collisions. Decorrelated Jitter picks `min(cap, random(base, prev_sleep * 3))`, giving slightly faster average recovery at the cost of a bit more variance."
  },
  {
    id: 155,
    topic: "Idempotency Concurrency Races",
    question: "What happens if two identical retries with the same `Idempotency-Key` arrive at the exact same millisecond?",
    answer: "A naive `SELECT` then `INSERT` check has a race condition that executes both! Use a database `UNIQUE` constraint on `(account_id, idempotency_key)` (or atomic Redis `SET NX` lock + status `IN_PROGRESS`), returning `409 Conflict` or waiting cleanly for the first attempt to commit."
  },
  {
    id: 156,
    topic: "Circuit Breaker Per-Endpoint vs Global",
    question: "Why can a single global Circuit Breaker on a multi-endpoint service cause unnecessary outages?",
    answer: "If one buggy endpoint (`GET /reports/heavy`) starts returning 500s while `POST /checkout` on the same service is 100% healthy, a global breaker trips and blocks checkout too. Scope breakers per dependency/endpoint and only count server/transport faults (not 4xx user errors)."
  },
  {
    id: 157,
    topic: "Adaptive Concurrency Limiting (Little's Law / Vegas)",
    question: "How do Netflix/Envoy Adaptive Concurrency Limiters automatically tune concurrency limits without manual guesswork?",
    answer: "Inspired by TCP Vegas/AIMD, they measure baseline minimum latency (`minRTT`) under light load and dynamically raise concurrency while latency stays flat, then shrink the concurrency limit whenever queuing causes observed latency to climb above baseline."
  },
  {
    id: 158,
    topic: "Fail-Open vs Fail-Closed",
    question: "When should a Circuit Breaker fail-open versus fail-closed?",
    answer: "Fail-closed (reject request) for security-critical checks like authentication, fraud prevention, or payment authorization. Fail-open (return degraded fallback/cached response) for non-critical enrichments like product recommendations, badges, or analytics."
  },
  {
    id: 159,
    topic: "Graceful Degradation & Fallbacks",
    question: "Why should fallback code paths (e.g., serving stale cache when a Circuit Breaker opens) be tested continuously in production?",
    answer: "Untested fallback paths frequently rot, hit hidden dependencies, or trigger secondary memory spikes when suddenly activated during a real outage—making the incident worse instead of better."
  },
  {
    id: 160,
    topic: "Poison Pill Retries in Queues",
    question: "What happens when a background worker endlessly retries a malformed 'poison pill' message, and how do Dead-Letter Queues (DLQs) stop it?",
    answer: "A single crash-inducing message bounces back to the queue forever, starving valid work or crashing workers in a loop. After N max receive attempts with backoff, route the message to a Dead-Letter Queue (DLQ) for inspection and alerting."
  },

  // Lesson 7 Advanced: PgBouncer Pooling Modes, Queueing Theory (CoDel), Contention (Q161–Q170)
  {
    id: 161,
    topic: "PgBouncer Pooling Modes",
    question: "Compare PgBouncer's Session Pooling, Transaction Pooling, and Statement Pooling modes—and state what breaks in Transaction mode.",
    answer: "Session mode holds a server connection until client disconnect (limited multiplexing). Transaction mode returns the connection to the pool after every `COMMIT/ROLLBACK`, letting 2,000 app sockets share 30 Postgres backends—but breaks session-scoped features like `SET local/session`, `LISTEN/NOTIFY`, advisory session locks, and legacy unnamed prepared statements (now supported in PgBouncer 1.21+)."
  },
  {
    id: 162,
    topic: "Queueing Theory: M/M/1 Utilization Cliff",
    question: "Why does average request latency explode non-linearly as resource utilization approaches 80%–95%?",
    answer: "In queueing theory (M/M/1), wait time scales roughly as `utilization / (1 - utilization)`. At 50% utilization the factor is 1x; at 80% it is 4x; at 95% it is 19x! Never capacity-plan latency-sensitive services to run at 95% steady-state utilization."
  },
  {
    id: 163,
    topic: "FIFO vs LIFO Queues Under Overload",
    question: "Why does switching an overloaded request queue from FIFO (First-In, First-Out) to LIFO (Last-In, First-Out) + CoDel dramatically improve goodput during spikes?",
    answer: "Under FIFO overload, the oldest requests at the front of the queue have likely already timed out on the client—so the server wastes CPU serving dead requests while fresh requests starve at the back. LIFO serves fresh requests that still have budget left and drops expired old ones."
  },
  {
    id: 164,
    topic: "Metastable Failures",
    question: "What is a metastable failure in a networked system?",
    answer: "A failure state where the original trigger (e.g., a 10-second traffic spike or cache flush) is completely gone, yet the system stays stuck in collapse indefinitely because self-sustaining feedback loops (retry storms, slow-query lock queues, cold-cache thrashing) keep utilization above recovery capacity until load is manually shed."
  },
  {
    id: 165,
    topic: "Node.js libuv Thread Pool",
    question: "Node.js is 'single-threaded,' yet why can `fs.readFile`, `crypto.scrypt`, or `dns.lookup` still stall each other even when called asynchronously?",
    answer: "Because OS filesystem I/O, DNS `getaddrinfo`, and Node crypto run on libuv's fixed background thread pool (default `UV_THREADPOOL_SIZE=4`!). Four slow `crypto.pbkdf2` calls saturate all 4 threads and stall every `dns.lookup` in the entire process."
  },
  {
    id: 166,
    topic: "Go GOMAXPROCS & Containers",
    question: "Why can Go or JVM services suffer severe CPU throttling inside Docker/Kubernetes containers if thread/scheduler counts aren't cgroup-aware?",
    answer: "If a 64-core host runs a container with a 2-CPU cgroup quota (`limits.cpu: 2`), a runtime spawning 64 OS threads burns its entire 200 ms CPU quota in 3 ms and gets CFS-throttled for the remaining 97 ms of every 100 ms period! Modern JVMs and Go (`automaxprocs` / Go 1.25+ cgroup-aware defaults) size schedulers to cgroup limits."
  },
  {
    id: 167,
    topic: "Universal Scalability Law (USL)",
    question: "Why can adding more application servers or threads eventually make total throughput DECREASE (retrograde scalability)?",
    answer: "Per Neil Gunther's Universal Scalability Law, beyond serial contention (Amdahl's Law), cross-worker coherency/coordination overhead (shared DB locks, cache invalidation, leader locks) grows quadratically (`N*(N-1)`), eventually outweighing added CPU cores."
  },
  {
    id: 168,
    topic: "HTTP Client Connection Pool Starvation",
    question: "What happens in Java/Go/Node when an outbound HTTP client pool has `maxSocketsPerHost=2` or infinite sockets?",
    answer: "Too small (`2`) serializes all concurrent outbound calls behind a 2-slot bottleneck even when CPU is idle. Infinite sockets without a cap can exhaust ephemeral ports, TLS RAM, and file descriptors during a downstream slowdown."
  },
  {
    id: 169,
    topic: "Backpressure Across Streams",
    question: "What is backpressure in streaming pipelines (HTTP/2 flow control, TCP `rwnd`, Node Streams, Reactive streams)?",
    answer: "Backpressure is a signal from a slow consumer telling a fast producer to pause sending until buffers drain. Without end-to-end backpressure, fast producers dump gigabytes into the consumer's RAM until it crashes with OOM."
  },
  {
    id: 170,
    topic: "Python GIL & Multi-Worker Deployment",
    question: "How do production Python web apps (Gunicorn/Uvicorn) utilize all 8 CPU cores despite CPython's Global Interpreter Lock (GIL)?",
    answer: "By running multiple separate OS worker processes (`--workers 8` or `2*cores + 1`) behind a reverse proxy or shared listening socket, giving each worker its own independent interpreter and GIL."
  },

  // Lesson 8 Advanced: CFS Throttling, Dirty Pages, Memory Fragmentation, Graceful Shutdown Races (Q171–Q180)
  {
    id: 171,
    topic: "Kubernetes CPU Throttling (CFS)",
    question: "How can a Kubernetes container show only 40% average CPU utilization yet suffer 300 ms p99 latency spikes from CPU throttling?",
    answer: "Linux CFS enforces CPU limits over short 100 ms periods. A bursty multi-threaded request can burn the container's entire 100 ms quota in 15 ms, forcing the kernel to freeze all threads for the remaining 85 ms! Monitor `container_cpu_cfs_throttled_periods_total`."
  },
  {
    id: 172,
    topic: "Linux Dirty Page Writeback Stalls",
    question: "Why can fast buffered file writes suddenly freeze an application for several seconds on Linux?",
    answer: "Linux buffers writes in RAM ('dirty pages') and flushes asynchronously. If an app writes faster than the disk drains and hits `vm.dirty_ratio`, the kernel forces the application's `write()` syscall to block synchronously until the slow disk catches up."
  },
  {
    id: 173,
    topic: "Memory Fragmentation & glibc malloc",
    question: "Why can a process's RSS stay high after freeing megabytes of objects—even when there is no memory leak?",
    answer: "Allocators like `glibc malloc` hold freed chunks in per-thread arenas rather than immediately returning pages via `madvise`/`munmap` to the OS, and heap fragmentation prevents releasing partially occupied 4 KB pages. Using `jemalloc` or `mimalloc` often lowers RSS significantly."
  },
  {
    id: 174,
    topic: "Page Cache & cgroup OOM Accounting",
    question: "Does Linux Page Cache count toward a container's memory usage metrics, and can Page Cache trigger a cgroup OOM kill?",
    answer: "Page cache shows up in container `memory.current` (often alarming engineers on dashboards), BUT clean file page cache is reclaimable before the OOM killer fires. Monitor `working_set` (anonymous RSS + active non-reclaimable memory) to predict real OOM kills."
  },
  {
    id: 175,
    topic: "NVMe Queue Depth & IOPS Scaling",
    question: "Why does a single-threaded benchmark only see ~1,000 IOPS on an NVMe SSD rated for 100,000 IOPS?",
    answer: "IOPS ratings require high concurrency (queue depth 32–128 parallel I/O operations). At queue depth 1, throughput is strictly capped by `1 / single_IO_latency` (e.g., 1 / 0.5 ms = 2,000 IOPS)."
  },
  {
    id: 176,
    topic: "Kubernetes PreStop Hook & Endpoint Propagation Race",
    question: "Why do rolling deploys in Kubernetes still drop requests even when your app handles `SIGTERM` gracefully?",
    answer: "Because pod `SIGTERM` and kube-proxy/Ingress endpoint removal happen ASYNCHRONOUSLY in parallel! For 2–5 seconds after `SIGTERM`, load balancers still route new requests to the dying pod. Add a `preStop` sleep hook (e.g., 5–10s) before stopping `accept()` so endpoints drain cleanly first."
  },
  {
    id: 177,
    topic: "FD Leaks & Deleted-Open Files",
    question: "How can `df -h` report a disk is 100% full when `du -sh /*` only accounts for 40% of the disk?",
    answer: "A running process still holds an open file descriptor to a huge log file that was `rm`'d! Linux doesn't reclaim disk blocks until the last FD closes. Find them with `lsof +L1` and gracefully reload/reopen logs (or truncate via `: > file` next time)."
  },
  {
    id: 178,
    topic: "TCP Buffer Memory Pressure",
    question: "How much kernel RAM does holding 100,000 idle WebSocket connections actually consume?",
    answer: "Each idle TCP socket consumes ~3–4 KB of kernel struct + minimal send/receive buffers (~10–20 KB total when tuned, or more if app buffers are large), meaning 100,000 idle sockets require roughly 1–3 GB of RAM before application state."
  },
  {
    id: 179,
    topic: "Cloud EBS Burst Credits (gp2 vs gp3)",
    question: "Why did legacy AWS `gp2` volumes suddenly suffer 10x disk latency after 30 minutes of heavy database load?",
    answer: "Small `gp2` volumes relied on an I/O burst credit bucket (3,000 IOPS burst) that eventually depleted down to a tiny baseline (e.g., 100–300 IOPS). Modern `gp3` provides a consistent 3,000 baseline IOPS independent of volume size."
  },
  {
    id: 180,
    topic: "USE Method (Utilization, Saturation, Errors)",
    question: "What is Brendan Gregg's USE method for rapid resource triage during an outage?",
    answer: "For every hardware/OS resource (CPU, RAM, disk, network, FD table, thread pool), check three numbers in order: 1) Utilization (% busy), 2) Saturation (queue length / wait time), and 3) Errors (drops, resets, OOMs, EMFILE). It systematically catches 80%+ of infrastructure bottlenecks in minutes."
  },

  // Lesson 9 Advanced: Service Mesh mTLS, SPIFFE, Egress Filtering, Conntrack Exhaustion (Q181–Q190)
  {
    id: 181,
    topic: "Linux Conntrack Table Exhaustion",
    question: "What happens on a busy Linux NAT/firewall node when `nf_conntrack_count` reaches `nf_conntrack_max`?",
    answer: "The kernel logs `nf_conntrack: table full, dropping packet` and silently drops brand-new incoming connections (causing mysterious `ETIMEDOUT`) even though CPU and RAM look completely normal! Fix by raising `nf_conntrack_max` and tuning hash buckets/timeouts."
  },
  {
    id: 182,
    topic: "SPIFFE / SPIRE & Short-Lived mTLS Certs",
    question: "How do Zero Trust service meshes (Istio, Linkerd, SPIRE) handle certificate rotation across 5,000 microservices without human toil?",
    answer: "Each workload is attested by the platform and automatically issued a short-lived X.509 SVID certificate (e.g., 1–24 hour lifetime) via a local Workload API, rotated seamlessly in memory before expiry with zero restarts."
  },
  {
    id: 183,
    topic: "Defense in Depth: SG Referencing vs CIDR",
    question: "Why is allowing inbound port 5432 from `sg-api-servers` superior to allowing `10.0.2.0/24` in an AWS database Security Group?",
    answer: "Security Group referencing dynamically tracks exact ENIs belonging to the API tier regardless of autoscaling IP churn and prevents unrelated workloads placed in the same subnet from accessing the database."
  },
  {
    id: 184,
    topic: "DNS Rebinding & SSRF to Metadata",
    question: "How does AWS IMDSv2 mitigate SSRF attacks against `169.254.169.254` compared to IMDSv1?",
    answer: "IMDSv2 requires an initial `PUT` request with a custom header (`X-aws-ec2-metadata-token-ttl-seconds`) to obtain a session token and sets IP `TTL=1` on responses—blocking simple GET-based SSRF bugs and preventing containers/proxies from forwarding metadata tokens."
  },
  {
    id: 185,
    topic: "Egress Filtering & Data Exfiltration",
    question: "Why do security-hardened production VPCs restrict OUTBOUND (egress) traffic instead of leaving `0.0.0.0/0` wide open?",
    answer: "If a supply-chain compromise or RCE occurs inside a pod, unrestricted egress lets attackers immediately open reverse shells or exfiltrate database dumps. Routing egress through an allowlisted L7 egress proxy (by SNI/domain) severely limits blast radius."
  },
  {
    id: 186,
    topic: "VPC Peering Non-Transitivity",
    question: "If VPC A is peered with VPC B, and VPC B is peered with VPC C, can instances in VPC A talk to VPC C?",
    answer: "No—cloud VPC peering is strictly non-transitive. For hub-and-spoke or full-mesh connectivity across dozens of VPCs, use a Transit Gateway (AWS) or Hub-and-Spoke virtual router."
  },
  {
    id: 187,
    topic: "WireGuard NAT Traversal (STUN / DERP)",
    question: "How do WireGuard-based mesh VPNs like Tailscale connect two laptops that are BOTH behind strict home/corporate NATs?",
    answer: "They use ICE/STUN UDP hole punching to discover external NAT mappings and send simultaneous packets to open direct peer-to-peer tunnels, automatically falling back to encrypted relay servers (DERP) only when symmetric NATs block direct hole punching."
  },
  {
    id: 188,
    topic: "Split-Tunnel vs Full-Tunnel VPN",
    question: "What is the trade-off between a split-tunnel VPN and a full-tunnel VPN?",
    answer: "Full-tunnel routes 100% of employee traffic (including Zoom/YouTube) through the corporate VPN concentrator—maximizing visibility but creating latency and bandwidth bottlenecks. Split-tunnel routes only corporate private ranges through the VPN, keeping public traffic fast."
  },
  {
    id: 189,
    topic: "eBPF Networking (Cilium) vs iptables",
    question: "Why are large Kubernetes clusters moving from `iptables` kube-proxy to eBPF-based CNIs like Cilium?",
    answer: "`iptables` evaluates Service rules linearly (`O(N)`), degrading packet latency and CPU at thousands of Services. eBPF performs `O(1)` hash-map lookups right inside the Linux kernel socket/XDP layer, delivering faster routing and L7/identity-aware NetworkPolicies."
  },
  {
    id: 190,
    topic: "TLS Inspection / Corporate MITM Proxies",
    question: "Why do corporate TLS-intercepting proxies frequently break CLI tools (`curl`, `node`, `python`, `git`) with `UNABLE_TO_VERIFY_LEAF_SIGNATURE`?",
    answer: "The corporate proxy decrypts and re-signs HTTPS traffic using an internal Root CA installed in the OS browser store, whereas Node/Python/Git often bundle their own CA list. Fix by pointing `NODE_EXTRA_CA_CERTS` / `REQUESTS_CA_BUNDLE` to the corporate root cert (never disable TLS verification with `NODE_TLS_REJECT_UNAUTHORIZED=0`!)."
  },

  // Lesson 10 Advanced: Deep Packet Forensics, Kubernetes DNS ndots, RST Forensics (Q191–Q200)
  {
    id: 191,
    topic: "Kubernetes DNS `ndots:5` Latency",
    question: "Why does resolving `api.stripe.com` inside a Kubernetes pod often generate 8–10 unnecessary DNS queries before succeeding?",
    answer: "Kubernetes defaults `/etc/resolv.conf` to `ndots:5` with cluster search domains (`default.svc.cluster.local`, etc.). Because `api.stripe.com` has only 2 dots (<5), the resolver appends every local search domain first (both A and AAAA) before finally querying `api.stripe.com.`! Trailing-dot FQDNs or lowering `ndots` eliminates the bloat."
  },
  {
    id: 192,
    topic: "DNS Conntrack Race (5-Second Delay)",
    question: "What famously caused intermittent exact 5-second DNS timeouts on Linux/Kubernetes nodes?",
    answer: "glibc sends parallel IPv4 `A` and IPv6 `AAAA` UDP DNS queries from the same socket; both packets race into Linux's NAT conntrack table simultaneously, one loses the SNAT insertion race and is silently dropped, forcing glibc to wait its 5-second retry timeout! Fixed via `options single-request-reopen`, NodeLocal DNSCache, or modern kernels."
  },
  {
    id: 193,
    topic: "Wireshark TCP Retransmission vs Spurious Retransmission",
    question: "In Wireshark, what does a 'TCP ZeroWindow' packet followed by 'TCP Window Update' tell you?",
    answer: "The receiver's kernel socket buffer completely filled up (`rwnd=0`) because the receiving application stopped calling `read()` fast enough (e.g., stuck in GC, lock contention, or disk stall)—proving the bottleneck is the receiver app, NOT the network!"
  },
  {
    id: 194,
    topic: "Distinguishing Network Drop vs App Slowness in tcpdump",
    question: "Looking at a `tcpdump` capture of a slow HTTP call, how do you immediately tell whether the network or the backend application caused the 3-second delay?",
    answer: "Check the timestamp gap between the server's `ACK` of the HTTP request and the server's first `HTTP/1.1 200 OK` data packet. If the server `ACK` arrives in 2 ms and then nothing is sent for 2,998 ms with zero retransmissions, the network is innocent—the backend app/DB took 3 seconds!"
  },
  {
    id: 195,
    topic: "TCP RST Attribution via TTL",
    question: "In a packet capture, how can you tell whether a surprise TCP `RST` came from the actual remote server or was injected by an intermediate firewall/NAT?",
    answer: "Compare the IP `TTL` (and IP ID / TCP window) of the `RST` packet against earlier legitimate `SYN-ACK`/data packets from the server. A sudden jump in TTL (e.g., server packets arrived with TTL=52, while the `RST` arrived with TTL=63) proves a closer middlebox spoofed the reset!"
  },
  {
    id: 196,
    topic: "TLS Handshake Debugging (`openssl s_client`)",
    question: "How do you diagnose a broken HTTPS certificate chain or missing SNI from the terminal?",
    answer: "Run `openssl s_client -connect api.example.com:443 -servername api.example.com -showcerts`. It prints the exact certificate chain, expiration dates, negotiated TLS version/cipher, and verification errors (such as missing intermediate CA certificates)."
  },
  {
    id: 197,
    topic: "Capturing Encrypted HTTPS Traffic Safely in Dev",
    question: "How can Wireshark decrypt TLS 1.3 traffic during local debugging when private server keys no longer work with Perfect Forward Secrecy?",
    answer: "Because TLS 1.3 mandates ephemeral Diffie-Hellman (PFS), the server's private key cannot decrypt captures. In dev/staging, set the `SSLKEYLOGFILE` environment variable in Chrome/curl to dump per-session symmetric secrets and load that file in Wireshark's TLS preferences."
  },
  {
    id: 198,
    topic: "`ss -i` Per-Socket Kernel Stats",
    question: "What rich diagnostics does `ss -tin` reveal that normal `ss -tulpn` hides?",
    answer: "`ss -tin` prints internal per-connection Linux TCP metrics: active congestion algorithm (`cubic`/`bbr`), live `rtt` and `rttvar`, current `cwnd`, `ssthresh`, `retrans` count, `pacing_rate`, and `bytes_acked`—letting you spot packet loss or tiny `cwnd` without even running `tcpdump`!"
  },
  {
    id: 199,
    topic: "ICMP Rate Limiting & Ping Traps",
    question: "Why does `ping` failing (100% packet loss) NOT automatically prove that an HTTPS API on that server is down?",
    answer: "Many cloud load balancers, Security Groups, and hardened hosts explicitly block inbound ICMP Echo Requests while allowing TCP 443. Always test the actual service protocol and port (`nc -zv`, `curl`, `openssl s_client`)."
  },
  {
    id: 200,
    topic: "Capturing Packet Drops Inside the Linux Kernel",
    question: "If `tcpdump` shows packets arriving at the NIC, yet your application never receives them, where can you inspect kernel-level drops?",
    answer: "Check `netstat -s` / `nstat -az` (for `TcpExtListenDrops`, `RcvbufErrors`, checksum errors), `ip -s link` (NIC ring-buffer `RX dropped`), `conntrack -S`, `dmesg` (for `nf_conntrack` full), and `dropwatch` / eBPF `skb:kfree_skb` traces."
  }
];

module.exports = networkingProcessesAdvanced;
