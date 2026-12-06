const networkingProcessesBasic = [
  // Lesson 1: OSI & TCP/IP Models, Packets, Frames & Encapsulation (Q1–Q10)
  {
    id: 1,
    topic: "OSI & TCP/IP Models",
    question: "What is the practical difference between the 7-layer OSI model and the 4-layer TCP/IP model?",
    answer: "The TCP/IP 4-layer model (Application, Transport, Internet, Network Access/Link) describes how the actual internet protocols are implemented. The OSI 7-layer model splits Application into Application/Presentation/Session and splits Link into Data Link (L2) and Physical (L1); engineers mainly use OSI numbers as shorthand ('L4 load balancer', 'L7 firewall')."
  },
  {
    id: 2,
    topic: "Encapsulation",
    question: "What are the correct names for data units at Layer 2, Layer 3, and Layer 4?",
    answer: "Layer 2 (Data Link / Ethernet) carries Frames; Layer 3 (Network / IP) carries Packets; Layer 4 (Transport) carries TCP Segments or UDP Datagrams."
  },
  {
    id: 3,
    topic: "Encapsulation",
    question: "What is packet encapsulation and decapsulation?",
    answer: "Encapsulation is wrapping application data with layer headers as it travels down the sender's stack (App -> TCP -> IP -> Ethernet frame + FCS). Decapsulation is validating and stripping each outer header as the bytes travel up the receiver's stack."
  },
  {
    id: 4,
    topic: "Routing vs Switching",
    question: "As a packet crosses multiple routers across the internet, do the IP addresses or the MAC addresses change at each hop?",
    answer: "The Layer 2 MAC addresses change at every single router hop (pointing only to the next hop on the local link), while the Layer 3 source and destination IP addresses remain end-to-end unchanged (unless a NAT device rewrites them)."
  },
  {
    id: 5,
    topic: "MTU & MSS",
    question: "What is the standard Ethernet MTU, and what is the resulting default TCP MSS over IPv4?",
    answer: "Standard Ethernet MTU is 1500 bytes (max IP packet size). Subtracting the 20-byte IPv4 header and 20-byte TCP header leaves a default TCP Maximum Segment Size (MSS) of 1460 bytes."
  },
  {
    id: 6,
    topic: "MTU & MSS",
    question: "Why is TCP MSS over IPv6 1440 bytes instead of 1460 bytes on a 1500-byte Ethernet link?",
    answer: "Because the fixed IPv6 header is 40 bytes (twice the 20-byte IPv4 header). 1500 - 40 (IPv6) - 20 (TCP) = 1440 bytes."
  },
  {
    id: 7,
    topic: "MTU & Fragmentation",
    question: "What is IP fragmentation, and why do modern networks avoid it?",
    answer: "IP fragmentation splits an oversized IP packet into smaller chunks at routers. Modern stacks set the IPv4 Don't Fragment (DF) bit because fragmentation wastes router CPU, increases loss amplification (losing one fragment forces retransmission of the entire packet), and breaks stateless firewalls."
  },
  {
    id: 8,
    topic: "Loopback Interface",
    question: "What is the loopback interface (127.0.0.1 / ::1) and does loopback traffic touch your network card?",
    answer: "Loopback (`lo`) is a virtual kernel-only interface used for processes on the same host to communicate over TCP/IP. Traffic stays entirely in OS RAM, never touches a physical NIC or switch, and Linux gives it a huge 65,536-byte MTU."
  },
  {
    id: 9,
    topic: "ARP",
    question: "What problem does ARP (Address Resolution Protocol) solve on an IPv4 LAN?",
    answer: "ARP translates a known local IPv4 address (like your default gateway's IP) into its Layer 2 Ethernet MAC address so the host can construct a valid Ethernet frame for that hop. IPv6 replaces ARP with Neighbor Discovery Protocol (NDP)."
  },
  {
    id: 10,
    topic: "Ethernet Overhead",
    question: "Why is sending thousands of tiny 5-byte TCP messages individually inefficient?",
    answer: "Each tiny message incurs at least 20 B IP + 20 B TCP + 14 B Ethernet + 4 B FCS (plus padding to Ethernet's 64-byte minimum frame) and per-packet syscall/interrupt overhead. Batching payloads dramatically improves goodput."
  },

  // Lesson 2: IP Addressing, Subnets, CIDR, NAT & IPv6 (Q11–Q20)
  {
    id: 11,
    topic: "CIDR",
    question: "What does the `/24` in `192.168.10.0/24` mean in plain English?",
    answer: "It means the first 24 bits of the 32-bit IPv4 address identify the network prefix, leaving 32 - 24 = 8 bits for host addresses (2^8 = 256 total IPs, 254 standard usable hosts)."
  },
  {
    id: 12,
    topic: "CIDR",
    question: "Why did CIDR replace the old Class A, Class B, and Class C IPv4 addressing system?",
    answer: "Classful addressing forced organizations into rigid sizes (256, 65,536, or 16.7M IPs), wasting millions of addresses and bloating backbone routing tables. CIDR allows arbitrary prefix lengths and route aggregation."
  },
  {
    id: 13,
    topic: "RFC 1918 Private Ranges",
    question: "What are the three RFC 1918 private IPv4 address ranges?",
    answer: "`10.0.0.0/8` (10.0.0.0–10.255.255.255), `172.16.0.0/12` (172.16.0.0–172.31.255.255), and `192.168.0.0/16` (192.168.0.0–192.168.255.255). They are non-routable on the public internet."
  },
  {
    id: 14,
    topic: "Subnet Math",
    question: "What are the two reserved addresses in a standard IPv4 subnet (like `/24`)?",
    answer: "The lowest address (all host bits 0, e.g. `.0`) is the Network address, and the highest address (all host bits 1, e.g. `.255`) is the Broadcast address. Cloud providers like AWS also reserve 3 additional IPs (router, DNS, future use)."
  },
  {
    id: 15,
    topic: "CIDR Special Prefixes",
    question: "What do `/32` and `0.0.0.0/0` represent in firewall rules and routing tables?",
    answer: "`/32` matches one exact IPv4 host (e.g., `203.0.113.5/32` for an admin allowlist). `0.0.0.0/0` matches every possible IPv4 address and is used as the default route or 'allow from anywhere'."
  },
  {
    id: 16,
    topic: "NAT & PAT",
    question: "How does NAT/PAT (Port Address Translation) let dozens of private devices share one public IPv4 address?",
    answer: "The NAT router replaces each outbound packet's private source IP with its single public IP and maps a unique outbound source port in a translation table so returning replies can be routed back to the exact internal device."
  },
  {
    id: 17,
    topic: "CGNAT",
    question: "What is Carrier-Grade NAT (CGNAT) and what range is reserved for it?",
    answer: "CGNAT is an extra ISP-level NAT layer using `100.64.0.0/10` (RFC 6598) so ISPs can share scarce public IPv4 addresses across thousands of residential/mobile subscribers. It blocks unsolicited inbound port forwarding."
  },
  {
    id: 18,
    topic: "IPv6",
    question: "How large is an IPv6 address, what is IPv6 loopback, and what is the standard LAN subnet size?",
    answer: "IPv6 addresses are 128 bits wide (written as eight 16-bit hex groups). Loopback is `::1`, and the standard single LAN subnet size is `/64` (providing 2^64 interface IDs)."
  },
  {
    id: 19,
    topic: "Routing Tables",
    question: "How does a router choose between multiple overlapping routes in its routing table?",
    answer: "Using Longest-Prefix Match (LPM): the route with the longest (most specific) subnet prefix always wins—for example, `/32` beats `/24`, which beats `/16`, which beats the fallback `0.0.0.0/0`."
  },
  {
    id: 20,
    topic: "Link-Local",
    question: "What is the `169.254.0.0/16` IPv4 range commonly used for in cloud environments?",
    answer: "It is the IPv4 link-local range (APIPA). Cloud providers like AWS, GCP, and Azure famously host the Instance Metadata Service (IMDS) at `169.254.169.254`."
  },

  // Lesson 3: TCP Handshake, Congestion Control, TIME_WAIT & UDP (Q21–Q30)
  {
    id: 21,
    topic: "TCP 3-Way Handshake",
    question: "What are the three packets exchanged during a TCP 3-way handshake?",
    answer: "1) Client sends `SYN` (with its Initial Sequence Number), 2) Server replies `SYN-ACK` (acknowledging client ISN+1 and sending its own ISN), 3) Client sends `ACK` (acknowledging server ISN+1). Total cost: 1 RTT."
  },
  {
    id: 22,
    topic: "TCP Sequence & ACK",
    question: "If a TCP segment has `seq=1001` and carries 500 bytes of payload, what ACK number does the receiver send back?",
    answer: "`ack=1501` — meaning 'I have received all bytes cleanly through byte 1500; please send byte 1501 next.'"
  },
  {
    id: 23,
    topic: "Flow vs Congestion Control",
    question: "What is the difference between TCP Flow Control (`rwnd`) and Congestion Control (`cwnd`)?",
    answer: "Flow Control (`rwnd`) is advertised by the receiver to prevent overflowing the receiver's socket buffer. Congestion Control (`cwnd`) is maintained by the sender to prevent overloading intermediate network routers. Effective in-flight data is `min(rwnd, cwnd)`."
  },
  {
    id: 24,
    topic: "TCP Slow Start",
    question: "What is TCP Slow Start and why does it make brand-new connections slower than reused ones?",
    answer: "Slow Start begins every new TCP connection with a small initial congestion window (typically 10 MSS ≈ 14.6 KB) and doubles it each RTT until reaching a threshold or packet loss. Warm pooled connections already have a large `cwnd`."
  },
  {
    id: 25,
    topic: "CUBIC vs BBR",
    question: "How does Google's BBR congestion control differ fundamentally from CUBIC?",
    answer: "CUBIC is loss-based: it grows `cwnd` until routers drop packets, which hurts performance on bufferbloated or lossy mobile links. BBR is model-based: it continuously estimates bottleneck bandwidth and minimum RTT to pace packets smoothly without filling router queues."
  },
  {
    id: 26,
    topic: "TCP Teardown",
    question: "Why does graceful TCP teardown require a 4-way handshake (`FIN`/`ACK`/`FIN`/`ACK`)?",
    answer: "Because TCP is full-duplex: each side closes its own sending direction independently (half-close). Each `FIN` must be acknowledged with an `ACK`."
  },
  {
    id: 27,
    topic: "TIME_WAIT",
    question: "Which side of a TCP connection enters `TIME_WAIT`, and why does `TIME_WAIT` exist?",
    answer: "The active closer (whoever sends the first `FIN`) enters `TIME_WAIT` for 2*MSL (~60s on Linux). It ensures the final `ACK` can be retransmitted if lost and prevents delayed duplicate packets from corrupting a new connection reusing the same 5-tuple."
  },
  {
    id: 28,
    topic: "TCP Keepalive",
    question: "What problem does TCP Keepalive solve for long-lived idle connections?",
    answer: "If a remote host crashes silently or a firewall/NAT drops an idle flow, neither side knows until data is sent. TCP keepalive sends small periodic probes to detect dead peers and refresh stateful middlebox timers."
  },
  {
    id: 29,
    topic: "TCP vs UDP",
    question: "When should you choose UDP over TCP?",
    answer: "Choose UDP when low latency matters more than strict ordered retransmission—such as DNS lookups, live VoIP/WebRTC audio/video, real-time gaming state, or custom reliable transports like QUIC."
  },
  {
    id: 30,
    topic: "QUIC / HTTP/3",
    question: "How does QUIC (built on UDP) solve TCP's Head-of-Line (HoL) blocking problem?",
    answer: "In HTTP/2 over TCP, one lost TCP packet stalls delivery of ALL multiplexed HTTP streams until retransmitted. QUIC implements independent reliable streams over UDP so packet loss in Stream A never blocks Stream B, and combines transport + TLS 1.3 into 1 RTT."
  },

  // Lesson 4: Sockets, Ports, Binding, Loopback & Ephemeral Ports (Q31–Q40)
  {
    id: 31,
    topic: "The 5-Tuple",
    question: "What are the five fields of a network connection 5-tuple?",
    answer: "`(protocol, source_ip, source_port, destination_ip, destination_port)`. Together they uniquely identify a TCP/UDP flow in the OS kernel."
  },
  {
    id: 32,
    topic: "Port Limits Myth",
    question: "Can a single web server listening on port 443 handle more than 65,535 simultaneous clients?",
    answer: "Yes! Connections are keyed by the full 5-tuple, not just port 443. Different client IPs (and source ports) create distinct 5-tuples, allowing hundreds of thousands or millions of concurrent connections limited by RAM and file descriptors."
  },
  {
    id: 33,
    topic: "Socket Binding",
    question: "What is the difference between binding a server to `127.0.0.1` versus `0.0.0.0`?",
    answer: "`127.0.0.1` binds strictly to the loopback interface (only processes inside the same OS/container namespace can connect). `0.0.0.0` binds to all IPv4 interfaces on the host (loopback, LAN, VPC, and Docker bridge)."
  },
  {
    id: 34,
    topic: "Docker Binding Trap",
    question: "Why is a web app inside Docker bound to `127.0.0.1:3000` unreachable from your host even with `-p 3000:3000`?",
    answer: "Each container has its own isolated network namespace. Docker's `-p` port forward routes host packets to the container's `eth0` interface, not the container's `127.0.0.1` loopback. Binding to `0.0.0.0:3000` fixes it immediately."
  },
  {
    id: 35,
    topic: "Port Ranges",
    question: "What are well-known (privileged) ports, registered ports, and ephemeral ports?",
    answer: "Well-known/privileged ports are 0–1023 (require root or `CAP_NET_BIND_SERVICE` on Linux); registered ports are 1024–49151; ephemeral (dynamic outbound client) ports are 32768–60999 by default on Linux (49152–65535 per IANA)."
  },
  {
    id: 36,
    topic: "Ephemeral Port Exhaustion",
    question: "When does an application actually run out of ephemeral ports (`EADDRNOTAVAIL`)?",
    answer: "When one client IP opens tens of thousands of simultaneous or rapid short-lived outbound connections to the SAME destination `IP:port` (e.g., an API without a connection pool calling Redis or a proxy talking to one upstream)."
  },
  {
    id: 37,
    topic: "listen() Backlog",
    question: "What are the two kernel queues behind a listening TCP socket (`listen(fd, backlog)`)?",
    answer: "1) The SYN queue (half-open connections in `SYN_RCVD`, capped by `tcp_max_syn_backlog`), and 2) The Accept queue (completed `ESTABLISHED` connections waiting for the app to call `accept()`, capped by `min(backlog, net.core.somaxconn)`)."
  },
  {
    id: 38,
    topic: "EADDRINUSE",
    question: "What causes `EADDRINUSE` when starting a server?",
    answer: "Either another process is already bound to that exact IP:port, or sockets from a recently stopped process are still lingering in `TIME_WAIT` without `SO_REUSEADDR` enabled."
  },
  {
    id: 39,
    topic: "SO_REUSEADDR",
    question: "What does the `SO_REUSEADDR` socket option do?",
    answer: "It lets a server immediately re-bind a port after restart even when old connections on that port are still in `TIME_WAIT`—preventing 60-second restart downtime."
  },
  {
    id: 40,
    topic: "SO_REUSEPORT",
    question: "How does `SO_REUSEPORT` differ from `SO_REUSEADDR`?",
    answer: "`SO_REUSEPORT` allows multiple independent worker processes or threads to bind simultaneously to the exact same IP:port so the Linux kernel hashes and distributes incoming connections across cores without a single accept lock."
  },

  // Lesson 5: Reverse Proxies, Load Balancers, L4 vs L7 & Health Checks (Q41–Q50)
  {
    id: 41,
    topic: "Forward vs Reverse Proxy",
    question: "What is the difference between a forward proxy and a reverse proxy?",
    answer: "A forward proxy sits in front of clients (hiding client identities and filtering outbound requests). A reverse proxy (Nginx, HAProxy, Envoy, Cloudflare) sits in front of servers to terminate TLS, buffer slow clients, cache, and route traffic to backend pools."
  },
  {
    id: 42,
    topic: "L4 vs L7 Load Balancing",
    question: "What is the key difference between an L4 load balancer and an L7 load balancer?",
    answer: "An L4 balancer routes solely on IP and TCP/UDP port (5-tuple) without inspecting payloads. An L7 balancer decrypts TLS and parses HTTP/gRPC paths, headers, and cookies to make smart per-request routing decisions."
  },
  {
    id: 43,
    topic: "TLS Termination",
    question: "What is TLS termination at a reverse proxy, and why is it widely used?",
    answer: "The reverse proxy handles the HTTPS/TLS handshake and certificate management at the edge, freeing application servers from TLS CPU overhead and centralizing cert rotation (optionally re-encrypting over internal mTLS)."
  },
  {
    id: 44,
    topic: "Round Robin",
    question: "What is a major weakness of plain Round Robin load balancing?",
    answer: "Round Robin assumes every request costs the same and every server is equally fast. If one backend slows down or gets heavy queries, Round Robin keeps sending it equal traffic until it piles up and crashes."
  },
  {
    id: 45,
    topic: "Least Connections",
    question: "Why does Least Connections outperform Round Robin when request latencies vary widely?",
    answer: "Least Connections tracks how many active in-flight requests each backend currently holds and routes new traffic to the least busy server, naturally avoiding slow or overloaded backends."
  },
  {
    id: 46,
    topic: "Consistent Hashing",
    question: "Why is Consistent Hashing used for stateful caches or sharded services?",
    answer: "It maps both keys and servers onto a hash ring so the same key consistently routes to the same server (maximizing cache hit rates), while adding or removing a server only remaps ~1/N of keys instead of invalidating the whole cache."
  },
  {
    id: 47,
    topic: "Sticky Sessions",
    question: "What are sticky sessions (session affinity) and why are they usually discouraged for stateless web tiers?",
    answer: "Sticky sessions pin a user to one backend server (via LB cookie or IP hash). They cause uneven traffic hot-spots and drop user state during deploys or node failures; storing sessions externally in Redis is much more resilient."
  },
  {
    id: 48,
    topic: "Health Checks",
    question: "What is the difference between active and passive health checks?",
    answer: "Active health checks periodically send synthetic probes (e.g., `GET /healthz` every 5s). Passive health checks (outlier detection) monitor real live user traffic and immediately eject a backend that starts returning consecutive 5xx errors or TCP resets."
  },
  {
    id: 49,
    topic: "Liveness vs Readiness",
    question: "Why should a `/healthz` readiness probe differ from a liveness probe?",
    answer: "Liveness asks 'is the process deadlocked and needs a restart?'; Readiness asks 'should the load balancer send traffic here right now?'. Never make a liveness probe check an external database—otherwise a brief DB blip causes Kubernetes to restart your entire API fleet!"
  },
  {
    id: 50,
    topic: "X-Forwarded-For",
    question: "Why do backends behind a reverse proxy read `X-Forwarded-For` or `Forwarded` headers?",
    answer: "Because the TCP peer IP seen by the backend is the reverse proxy's private IP. The proxy appends the original client's IP into `X-Forwarded-For` (which should only be trusted from your own proxy hops)."
  },

  // Lesson 6: Timeouts, Retries, Backoff, Jitter & Circuit Breakers (Q51–Q60)
  {
    id: 51,
    topic: "Timeout Types",
    question: "What are the three timeouts every production network client should configure?",
    answer: "1) Connect timeout (TCP+TLS handshake), 2) Read/idle timeout (max pause between bytes), and 3) Total/deadline timeout (hard end-to-end wall clock limit including retries)."
  },
  {
    id: 52,
    topic: "Total Deadline Timeout",
    question: "Why isn't a read timeout alone enough to protect an API server?",
    answer: "A broken upstream trickling 1 byte every 500 ms resets a 2-second read timeout indefinitely. A total request deadline bounds the entire call regardless of slow trickles."
  },
  {
    id: 53,
    topic: "Retry Storms",
    question: "What is a Retry Storm (Thundering Herd), and how does it happen?",
    answer: "When a service briefly slows or returns 503, thousands of clients retry simultaneously in lockstep waves, multiplying load on the recovering service and turning a brief hiccup into a prolonged outage."
  },
  {
    id: 54,
    topic: "Backoff & Full Jitter",
    question: "How does Exponential Backoff with Full Jitter prevent Retry Storms?",
    answer: "Instead of waiting a fixed `base * 2^attempt`, each client sleeps `random(0, min(cap, base * 2^attempt))`. Spreading wake-ups uniformly across the window eliminates synchronized traffic spikes."
  },
  {
    id: 55,
    topic: "Retryable Errors",
    question: "Which HTTP status codes are generally safe to retry, and which should NEVER be retried?",
    answer: "Transient errors like `429 Too Many Requests` (respecting `Retry-After`), `502`, `503`, `504`, and connection timeouts are retryable. Client errors like `400`, `401`, `403`, `404`, and `422` are permanent bugs and must never be blindly retried."
  },
  {
    id: 56,
    topic: "Idempotency Keys",
    question: "How do idempotency keys make retrying `POST /payments` safe?",
    answer: "The client sends a unique UUID in an `Idempotency-Key` header. The server stores the key alongside the committed result atomically, so if a timeout triggers a retry, the server returns the saved receipt instead of charging twice."
  },
  {
    id: 57,
    topic: "Circuit Breakers",
    question: "What are the three states of a Circuit Breaker?",
    answer: "1) Closed (normal traffic flows; failures are counted), 2) Open (failure threshold tripped; calls fail fast locally without hitting the broken dependency), and 3) Half-Open (after cooldown, a small number of probe requests test if the dependency recovered)."
  },
  {
    id: 58,
    topic: "Circuit Breakers",
    question: "Why is failing fast in 1 ms with an Open Circuit Breaker better than letting requests time out in 5 seconds?",
    answer: "Waiting 5 seconds ties up worker threads, memory, and connection pools under load, causing cascading failure upstream. Failing fast preserves caller capacity and gives the failing downstream time to recover."
  },
  {
    id: 59,
    topic: "Bulkheads",
    question: "What is the Bulkhead pattern in resilient networking?",
    answer: "Named after watertight ship compartments, bulkheads assign isolated connection pools, thread pools, or concurrency limits to each downstream dependency so one slow non-critical service (e.g., recommendations) cannot exhaust resources needed by checkout."
  },
  {
    id: 60,
    topic: "Retry Amplification",
    question: "Why is retrying at every layer of a 4-hop microservice call chain dangerous?",
    answer: "Retries multiply exponentially down the stack: 3 retries at each of 4 layers can turn 1 user failure into 3^4 = 81 calls at the database! Retry only at a single well-chosen boundary and enforce retry budgets."
  },

  // Lesson 7: Process Models, Connection Pools & Concurrency Limits (Q61–Q70)
  {
    id: 61,
    topic: "Concurrency Models",
    question: "How does a single-threaded event loop (Node.js, Nginx, Redis) handle 50,000 open sockets on one thread?",
    answer: "It uses non-blocking sockets with OS event notification (`epoll` on Linux, `kqueue` on macOS/BSD), so the thread only wakes up when a socket actually has bytes ready to read or write instead of blocking one thread per socket."
  },
  {
    id: 62,
    topic: "Event Loop Pitfall",
    question: "What happens if you run a 2-second synchronous CPU calculation inside a Node.js HTTP handler?",
    answer: "Because there is only one JavaScript event loop thread, all other thousands of concurrent users freeze for the entire 2 seconds (even simple `/healthz` checks stall!)."
  },
  {
    id: 63,
    topic: "Process vs Thread vs M:N",
    question: "Why do Go goroutines or Java 21 Virtual Threads scale better for I/O than classic OS thread pools?",
    answer: "Classic OS threads reserve ~1–2 MB of stack each and incur expensive kernel context switches. M:N user-space tasks start with tiny ~2–8 KB stacks and park/resume cheaply in user space across a small pool of OS threads matching CPU cores."
  },
  {
    id: 64,
    topic: "Connection Pooling",
    question: "Why do applications use database connection pools instead of opening a connection per request?",
    answer: "Opening a new DB connection requires TCP handshake + TLS + authentication + backend process/memory allocation (tens of ms). A pool reuses warm connections across requests, slashing latency and protecting DB resources."
  },
  {
    id: 65,
    topic: "DB Pool Sizing",
    question: "Why can increasing a PostgreSQL connection pool from 50 to 1,000 actually make throughput WORSE?",
    answer: "Each active Postgres connection is an OS process (~5–10 MB RAM) competing for limited CPU cores and internal locks. Hundreds of active connections cause severe OS context-switch thrashing and cache eviction."
  },
  {
    id: 66,
    topic: "Connection Pool Anti-Pattern",
    question: "Why should you never call a slow third-party HTTP API while holding an open database transaction/connection?",
    answer: "Holding a scarce DB pool connection idle while waiting 2 seconds on Stripe or an LLM rapidly drains the entire DB pool and stalls every other user waiting to run a 2 ms SQL query."
  },
  {
    id: 67,
    topic: "Little's Law",
    question: "State Little's Law and define each variable.",
    answer: "`L = λ × W`, where `L` is average concurrent items in the system, `λ` (lambda) is arrival rate (requests/sec), and `W` is average time spent in the system (latency in seconds)."
  },
  {
    id: 68,
    topic: "Little's Law Calculation",
    question: "If your service handles 200 req/s and average request latency is 150 ms (0.15 s), how many concurrent requests are in flight on average?",
    answer: "`L = 200 × 0.15 = 30` concurrent requests in flight."
  },
  {
    id: 69,
    topic: "Unbounded Queues",
    question: "Why are unbounded request queues harmful under overload?",
    answer: "When arrival rate exceeds service capacity, an unbounded queue grows indefinitely, pushing latency above client timeouts so the server burns 100% CPU processing requests whose users already disconnected—and eventually crashes from OOM."
  },
  {
    id: 70,
    topic: "Load Shedding",
    question: "What is load shedding, and why is returning a fast `503` better than accepting every request?",
    answer: "Load shedding proactively rejects excess requests at a concurrency cap (returning `503`/`429` immediately) so the admitted 90% of users still receive fast, healthy responses instead of 100% of users timing out."
  },

  // Lesson 8: Resource Budgets: CPU, Memory, Disk IOPS & File Descriptors (Q71–Q80)
  {
    id: 71,
    topic: "CPU Metrics",
    question: "What do `%us` (user), `%sy` (sys), `%wa` (iowait), and `%st` (steal) mean in Linux `top`?",
    answer: "`%us` is application code; `%sy` is kernel syscalls/scheduling; `%wa` is CPU idle waiting on disk/NFS I/O; `%st` is time the cloud hypervisor stole from your VM for another tenant or due to depleted burstable credits."
  },
  {
    id: 72,
    topic: "Linux Page Cache",
    question: "Why does `free -h` often show very little 'free' RAM on a healthy Linux server?",
    answer: "Linux puts unused RAM to work as the Page Cache to speed up disk reads and reclaims it instantly when apps allocate memory. Always monitor `available` memory, not `free`."
  },
  {
    id: 73,
    topic: "RSS vs Heap",
    question: "What is RSS (Resident Set Size) and why is it larger than your language runtime's heap?",
    answer: "RSS is the total physical RAM mapped to a process—including program binaries, thread stacks, allocator fragmentation, native C/TLS libraries, AND the language heap."
  },
  {
    id: 74,
    topic: "OOM Killer",
    question: "What does container exit code `137` usually indicate in Docker or Kubernetes?",
    answer: "`137 = 128 + 9 (SIGKILL)`, most commonly caused by the Linux OOM Killer terminating the process for exceeding its cgroup memory limit."
  },
  {
    id: 75,
    topic: "Disk IOPS vs Throughput",
    question: "What is the difference between Disk IOPS and Sequential Throughput (MB/s)?",
    answer: "IOPS measures how many discrete small read/write operations per second a drive can complete (critical for random database lookups). Throughput (MB/s) measures bulk streaming speed (critical for backups and large scans)."
  },
  {
    id: 76,
    topic: "Bandwidth vs Latency",
    question: "Why can a 10 Gbps network still feel terribly slow for a chatty web application?",
    answer: "High bandwidth does not reduce light-speed Round-Trip Time (RTT). Executing 40 sequential SQL queries over a 60 ms RTT link takes 2.4 seconds regardless of whether the pipe is 100 Mbps or 10 Gbps."
  },
  {
    id: 77,
    topic: "File Descriptors",
    question: "Why does every open TCP connection count against a process's `ulimit -n` file descriptor limit?",
    answer: "In Unix/Linux, sockets, pipes, and regular files are all represented as integer file descriptors in the process's FD table. Hitting `ulimit -n` (often defaulting to 1024) causes `accept()` and `open()` to fail with `EMFILE`."
  },
  {
    id: 78,
    topic: "EMFILE vs ENFILE",
    question: "What is the difference between `EMFILE` and `ENFILE`?",
    answer: "`EMFILE` means the single process hit its own per-process FD limit (`ulimit -n` / `LimitNOFILE`). `ENFILE` means the entire Linux OS hit the system-wide file table limit (`fs.file-max`)."
  },
  {
    id: 79,
    topic: "Connection Draining",
    question: "What is graceful connection draining during a rolling deployment?",
    answer: "Upon receiving `SIGTERM`, the server marks itself unready, waits briefly for load balancers to stop routing new traffic, stops accepting new sockets, finishes in-flight requests cleanly, and then exits—preventing 502 errors."
  },
  {
    id: 80,
    topic: "Swap & Latency",
    question: "Why do most production databases and Kubernetes nodes disable disk swap?",
    answer: "Paging active memory to disk is 1,000x–100,000x slower than RAM; swapping during a garbage collection cycle or query causes massive latency spikes that break cluster heartbeats and health checks."
  },

  // Lesson 9: Firewalls, VPCs, Security Groups, VPNs & Zero Trust (Q81–Q90)
  {
    id: 81,
    topic: "Stateful vs Stateless",
    question: "What is the core difference between a stateful firewall and a stateless firewall?",
    answer: "A stateful firewall tracks active connections and automatically permits return traffic for any allowed request. A stateless firewall inspects every packet independently and requires explicit allow rules in both inbound and outbound directions."
  },
  {
    id: 82,
    topic: "Security Groups vs NACLs",
    question: "In AWS VPCs, how do Security Groups differ from Network ACLs (NACLs)?",
    answer: "Security Groups are stateful, attached to instances/ENIs, and support allow rules only (including referencing other SG IDs). NACLs are stateless, attached to entire subnets, and evaluate numbered Allow and Explicit Deny rules in order."
  },
  {
    id: 83,
    topic: "Public vs Private Subnets",
    question: "What technically makes a cloud VPC subnet 'public' versus 'private'?",
    answer: "Its route table! A public subnet has a `0.0.0.0/0` route pointing to an Internet Gateway (IGW). A private subnet has no direct route to an IGW (instead routing outbound internet traffic through a NAT Gateway)."
  },
  {
    id: 84,
    topic: "NAT Gateway",
    question: "Why does a NAT Gateway sit inside a PUBLIC subnet even though it serves instances in PRIVATE subnets?",
    answer: "Because the NAT Gateway itself needs a public Elastic IP and a direct route to the Internet Gateway so it can translate private outbound packets to the public internet and route replies back."
  },
  {
    id: 85,
    topic: "VPC Best Practice",
    question: "Which components belong in public subnets and which belong in private subnets?",
    answer: "Only internet-facing Load Balancers, NAT Gateways (and optional bastion hosts) belong in public subnets. Application servers, caches, queues, and databases belong in private subnets with no public IPs."
  },
  {
    id: 86,
    topic: "mTLS",
    question: "How does mutual TLS (mTLS) differ from standard HTTPS TLS?",
    answer: "In standard HTTPS, only the server proves its identity with an X.509 certificate. In mTLS, BOTH client and server present and verify cryptographic certificates—providing strong machine-to-machine identity between microservices."
  },
  {
    id: 87,
    topic: "WireGuard VPN",
    question: "Why has WireGuard largely replaced legacy IPsec/OpenVPN for modern engineering VPNs?",
    answer: "WireGuard runs directly in the Linux kernel in ~4,000 lines of auditable code using modern crypto (ChaCha20-Poly1305, Curve25519), delivering faster throughput, lower latency, and seamless roaming across Wi-Fi/cellular networks."
  },
  {
    id: 88,
    topic: "Zero Trust (ZTNA)",
    question: "What is the core principle of Zero Trust Network Access (ZTNA)?",
    answer: "'Never trust, always verify'—network location (being inside an office LAN or VPC) never grants automatic access. Every request is authenticated and authorized per identity, device posture, and specific application."
  },
  {
    id: 89,
    topic: "NACL Ephemeral Bug",
    question: "Why must a stateless NACL protecting an HTTPS server allow outbound TCP ports 1024–65535?",
    answer: "Because clients connect from random ephemeral source ports to your server's port 443; your server's HTTP response packets are addressed back to those client ephemeral ports."
  },
  {
    id: 90,
    topic: "VPC Endpoints",
    question: "Why use a VPC Endpoint (e.g., AWS S3 Gateway Endpoint) instead of routing S3 traffic through a NAT Gateway?",
    answer: "A VPC Endpoint routes traffic privately inside the cloud provider's backbone without leaving the VPC—eliminating NAT Gateway per-GB data processing charges and improving security."
  },

  // Lesson 10: Network Troubleshooting, Diagnostics & Packet Capture (Q91–Q100)
  {
    id: 91,
    topic: "Systematic Debugging",
    question: "In what order should you test layers when an HTTPS API call fails?",
    answer: "Bottom-up: 1) DNS (`dig`), 2) IP routing & reachability (`ip route`, `mtr`), 3) Firewall/TCP port (`nc -zv`, `ss -tulpn`), 4) TLS (`openssl s_client`), and 5) HTTP payload/timing (`curl -v -w`)."
  },
  {
    id: 92,
    topic: "ECONNREFUSED",
    question: "What does an immediate `ECONNREFUSED` error tell you about routing and firewalls?",
    answer: "It proves your packet successfully crossed the network and firewall to reach the destination host, and that host's OS actively sent back a TCP `RST` because no process is listening on that IP:port."
  },
  {
    id: 93,
    topic: "ETIMEDOUT",
    question: "How does `ETIMEDOUT` differ diagnostically from `ECONNREFUSED`?",
    answer: "`ETIMEDOUT` means your `SYN` received zero response (neither `SYN-ACK` nor `RST`). It typically indicates a silent firewall/Security Group drop, missing return route, powered-off host, or full SYN/accept queue."
  },
  {
    id: 94,
    topic: "ECONNRESET",
    question: "What does `ECONNRESET` ('Connection reset by peer') mean?",
    answer: "A TCP connection was already established, and then the remote host or an intermediate proxy/NAT abruptly sent a TCP `RST`—often due to a server crash/OOMKill or an idle connection evicted by a load balancer or NAT timeout."
  },
  {
    id: 95,
    topic: "ss Command",
    question: "What does `ss -tulpn` display on Linux, and why is it preferred over `netstat`?",
    answer: "`ss -tulpn` lists all listening (`-l`) TCP (`-t`) and UDP (`-u`) sockets with numeric ports (`-n`) and owning process PIDs (`-p`). It reads directly from kernel netlink sockets and is much faster than deprecated `netstat`."
  },
  {
    id: 96,
    topic: "dig Command",
    question: "What is `dig` used for during network troubleshooting?",
    answer: "`dig` queries DNS servers directly to inspect exact A/AAAA/CNAME/TXT records, TTLs, authoritative nameservers, and error codes (`NXDOMAIN` vs `SERVFAIL`) without relying on browser caches."
  },
  {
    id: 97,
    topic: "mtr vs ping",
    question: "Why is `mtr` more informative than `ping` alone, and what is the classic `mtr` misreading trap?",
    answer: "`mtr` combines `ping` and `traceroute` continuously across every hop. Trap: packet loss shown ONLY at an intermediate router that disappears at the final destination is just router ICMP rate-limiting, NOT real transit loss!"
  },
  {
    id: 98,
    topic: "curl -w Timing",
    question: "How does `curl -w` help you isolate whether slowness is in DNS, TCP, TLS, or backend code?",
    answer: "`curl -w` outputs cumulative timestamps (`time_namelookup`, `time_connect`, `time_appconnect`, `time_starttransfer`). Subtracting adjacent values pinpoints the exact milliseconds spent in each phase."
  },
  {
    id: 99,
    topic: "tcpdump",
    question: "What does `tcpdump -i any -nn 'host 10.0.1.5 and port 5432'` do?",
    answer: "It captures raw packets on all interfaces (`-i any`) to or from `10.0.1.5:5432` without slowing down to do DNS/port-name lookups (`-nn`), giving undeniable ground truth on what actually hit the wire."
  },
  {
    id: 100,
    topic: "Wireshark",
    question: "Why do engineers capture with `tcpdump -w trace.pcap` on a production Linux server and analyze locally in Wireshark?",
    answer: "Production servers are headless and resource-constrained, so lightweight `tcpdump` writes raw `.pcap` files safely, while Wireshark's GUI makes inspecting TCP streams, retransmissions, duplicate ACKs, and TLS handshakes effortless."
  }
];

module.exports = networkingProcessesBasic;
