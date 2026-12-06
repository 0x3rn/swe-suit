const computerOsAdvanced = [
  // 101-110: Advanced CPU Architecture & Hardware Mechanics
  {
    id: 101,
    topic: "Advanced CPU Architecture",
    question: "What is False Sharing, how does it destroy multi-core throughput, and how do you fix it?",
    answer: "False sharing occurs when two threads on different cores frequently write to independent variables that accidentally reside inside the same 64-byte CPU cache line. The cache-coherency protocol (MESI/MOESI) repeatedly invalidates and bounces the entire cache line between L1 caches, turning parallel writes into serialized stalls. Fix it by padding hot per-thread counters to 64-byte boundaries (e.g., `alignas(64)`) or aggregating thread-local copies periodically."
  },
  {
    id: 102,
    topic: "Advanced CPU Architecture",
    question: "Why can lock-free C++/Rust code pass every test on x86-64 yet fail mysteriously on ARM64 (Apple Silicon / AWS Graviton)?",
    answer: "x86-64 implements a relatively strong memory model (Total Store Order), which preserves most load/store orderings automatically. ARM64 uses a weakly ordered memory model where the hardware may aggressively reorder loads and stores across cores unless explicit memory fences / acquire-release atomic semantics are used."
  },
  {
    id: 103,
    topic: "Advanced CPU Architecture",
    question: "How does Out-of-Order (OoO) execution with register renaming work inside modern CPU cores?",
    answer: "The CPU's frontend decodes instructions into micro-ops and renames architectural registers to a much larger pool of physical registers to eliminate false write-after-read hazards. Independent micro-ops execute as soon as their operands are ready (even out of program order), while the Reorder Buffer (ROB) commits their final results strictly in original program order so software sees exact sequential semantics."
  },
  {
    id: 104,
    topic: "Advanced CPU Architecture",
    question: "What is SIMD (Single Instruction, Multiple Data), and where does it matter in backend engineering?",
    answer: "SIMD instructions (like x86 AVX2/AVX-512 or ARM NEON) operate on wide 128-bit to 512-bit vector registers to perform the same math or byte comparison on 16-64 values in a single clock cycle. Production libraries like `simdjson`, Postgres vectorized scans, video codecs, and vector similarity search achieve 4x-10x speedups using SIMD."
  },
  {
    id: 105,
    topic: "Advanced CPU Architecture",
    question: "What is NUMA (Non-Uniform Memory Access), and how can it cause tail-latency spikes on large multi-socket servers?",
    answer: "On multi-socket servers, each CPU socket has directly attached local DRAM (fast) and must traverse an inter-socket link to reach remote DRAM attached to another socket (slower, higher latency). If a database thread gets migrated across sockets away from its allocated pages, memory latency increases 30-60%. Production databases often pin processes or tune `numactl --interleave=all`."
  },
  {
    id: 106,
    topic: "Advanced CPU Architecture",
    question: "Explain how Speculative Execution enabled Spectre/Meltdown side-channel vulnerabilities and the OS performance cost of mitigations.",
    answer: "CPUs speculatively execute instructions past an unresolved branch or permission check and leave footprints in L1 cache even after rolling back illegal instructions. Attackers time cache hits to infer kernel secrets. Mitigations like KPTI (Kernel Page Table Isolation) unmap kernel pages in User Space, increasing syscall and page-fault latency because TLB entries must be switched or tagged (PCID)."
  },
  {
    id: 107,
    topic: "Advanced CPU Architecture",
    question: "Why does sorting an array before running an `if (arr[i] >= 128)` summation loop dramatically speed it up?",
    answer: "Unsorted random data causes the CPU's branch predictor to mispredict ~50% of loop iterations, flushing the deep pipeline every two elements. Sorted data produces long runs of false followed by long runs of true, yielding >99.9% branch prediction accuracy—or even better, branchless conditional moves (`CMOV`) eliminate the branch completely."
  },
  {
    id: 108,
    topic: "Advanced CPU Architecture",
    question: "Why do cloud x86 vCPUs often deliver less consistent throughput under full load than ARM64 Graviton vCPUs?",
    answer: "On most x86 cloud instances, 1 vCPU maps to a single Hyper-Thread (SMT sibling) sharing an ALU and L1/L2 cache with another vCPU, causing contention under CPU-bound load. ARM64 Graviton instances typically map 1 vCPU directly to 1 dedicated physical core with no SMT sharing."
  },
  {
    id: 109,
    topic: "Advanced CPU Architecture",
    question: "What is CPU frequency throttling (thermal or power throttling), and how can it distort microbenchmarks?",
    answer: "Modern CPUs dynamically boost clock speed (Turbo Boost) for short bursts on 1-2 cores, then drop frequency when all cores are loaded or temperatures climb (or when heavy AVX-512 instructions trigger power caps). Benchmarking without steady-state warmups or fixed governor settings yields misleading latency numbers."
  },
  {
    id: 110,
    topic: "Advanced CPU Architecture",
    question: "What is hardware prefetching, and what memory access patterns defeat it?",
    answer: "CPU prefetchers monitor memory addresses accessed by a core; when they detect sequential or fixed-stride streams (like looping through an array), they speculatively load upcoming cache lines into L1/L2 before the code requests them. Pointer chasing through random heap addresses (linked lists, unbalanced trees, large hash lookups) defeats prefetchers."
  },

  // 111-120: Advanced Memory Hierarchy, Paging & Allocators
  {
    id: 111,
    topic: "Advanced Memory & Paging",
    question: "How do 4-level (and 5-level) Page Tables prevent every process from wasting gigabytes of RAM just storing page tables?",
    answer: "A flat table for a 48-bit virtual address space (256 TB / 4 KB pages) would require 512 GB per process! Multi-level radix trees (PGD -> P4D -> PUD -> PMD -> PTE) allocate leaf page-table pages lazily only for virtual address regions actually mapped by the process, keeping overhead to a few megabytes."
  },
  {
    id: 112,
    topic: "Advanced Memory & Paging",
    question: "What are Huge Pages (2 MB / 1 GB), and when should you enable or disable Transparent Huge Pages (THP)?",
    answer: "Huge Pages let a single TLB entry cover 2 MB (512x more RAM than 4 KB), drastically reducing TLB misses for large-RAM workloads like PostgreSQL or JVMs. However, Linux's automatic Transparent Huge Pages (THP) can cause sudden synchronous memory-compaction latency spikes and Copy-on-Write amplification during Redis `BGSAVE`, which is why Redis and MongoDB recommend disabling THP and using explicit static Huge Pages when needed."
  },
  {
    id: 113,
    topic: "Advanced Memory & Paging",
    question: "Why can Redis `BGSAVE` (`fork()`) suddenly double a server's RAM usage and trigger an OOM kill?",
    answer: "`fork()` initially shares all parent pages read-only via Copy-on-Write (CoW), using minimal extra RAM. However, every time Redis modifies a single key while the child snapshot writes to disk, the kernel must copy the entire 4 KB (or 2 MB if THP is on!) page—under heavy write traffic, RSS can surge up to 2x!"
  },
  {
    id: 114,
    topic: "Advanced Memory & Paging",
    question: "What is Linux Memory Overcommit (`vm.overcommit_memory`), and why does `malloc()` rarely return `NULL`?",
    answer: "By default (`overcommit_memory=0`), Linux allows processes to reserve more virtual address space than physical RAM because apps rarely touch every allocated page (lazy demand paging). Physical frames are assigned only on first write (minor page fault)—if RAM truly runs out later, the OOM Killer intervenes instead of `malloc()` returning `NULL`."
  },
  {
    id: 115,
    topic: "Advanced Memory & Paging",
    question: "How does `mmap()` work for memory-mapped files, and what are its risks in database engines?",
    answer: "`mmap()` maps a file's bytes directly into a process's virtual address space backed by the OS Page Cache—reads happen via ordinary pointer dereferences with zero extra buffer copy. Risks include unpredictable blocking major page faults stalling event loops, opaque OS eviction order, and `SIGBUS` crashes on I/O errors or truncated files."
  },
  {
    id: 116,
    topic: "Advanced Memory & Paging",
    question: "What is a TLB Shootdown, and why does frequent `munmap()` hurt high-concurrency multithreaded servers?",
    answer: "When one thread unmaps or changes permissions on a shared virtual page, other CPU cores running sibling threads may still hold stale translations in their private TLBs. The kernel must send Inter-Processor Interrupts (IPIs) to pause every affected core and flush its TLB—an expensive cross-core stall known as a TLB shootdown."
  },
  {
    id: 117,
    topic: "Advanced Memory & Paging",
    question: "Why do production services often replace default `glibc malloc` with `jemalloc` or `tcmalloc`?",
    answer: "Modern allocators like `jemalloc` and `tcmalloc` use per-thread caches (eliminating global lock contention across cores), size-class slabs (reducing heap fragmentation), and more aggressive physical page reclamation (`madvise(MADV_DONTNEED)`) to return unused RSS back to the OS."
  },
  {
    id: 118,
    topic: "Advanced Memory & Paging",
    question: "Explain `madvise()` hints like `MADV_SEQUENTIAL`, `MADV_RANDOM`, and `MADV_DONTNEED`.",
    answer: "`madvise()` lets an application hint to the kernel how it will use a virtual memory range: `MADV_SEQUENTIAL` boosts read-ahead prefetching; `MADV_RANDOM` disables wasteful read-ahead; `MADV_DONTNEED` tells the kernel it can immediately discard physical pages and lower the process's RSS without unmapping virtual addresses."
  },
  {
    id: 119,
    topic: "Advanced Memory & Paging",
    question: "What is the kernel Slab Allocator (SLUB), and what does `SReclaimable` in `/proc/meminfo` show?",
    answer: "The kernel allocates millions of tiny fixed-size internal objects (inodes, dentries/directory cache, socket structs) using the SLUB slab allocator to avoid fragmentation. `SReclaimable` shows kernel slab caches (especially dentry and inode caches) that can be freed under memory pressure—included in `free -h`'s `available` calculation."
  },
  {
    id: 120,
    topic: "Advanced Memory & Paging",
    question: "What does `vm.swappiness` actually tune in Linux?",
    answer: "`vm.swappiness` (0 to 200, default 60) controls the kernel's relative preference between reclaiming file-backed Page Cache pages vs swapping out anonymous application heap pages when memory gets tight. Lowering it (e.g., 1 or 10) keeps active application memory resident longer while still permitting emergency swap."
  },

  // 121-130: Advanced Kernel, Syscalls & eBPF
  {
    id: 121,
    topic: "Advanced Kernel & Syscalls",
    question: "How does Linux vDSO avoid Ring 3 -> Ring 0 overhead, and which syscalls commonly use it?",
    answer: "The kernel maps a tiny read-only shared object (`linux-vdso.so.1`) into every process's virtual address space containing fast user-space code and kernel-updated clock variables. `clock_gettime()`, `gettimeofday()`, and `getcpu()` read directly from this mapped page in ~15-20 ns without executing a `syscall` trap."
  },
  {
    id: 122,
    topic: "Advanced Kernel & Syscalls",
    question: "What is `seccomp-bpf`, and how does Docker use it to harden Ring 0 attack surface?",
    answer: "`seccomp-bpf` attaches a tiny verified Berkeley Packet Filter program inside the kernel that inspects every syscall number (and arguments) before it runs. Docker's default seccomp profile blocks ~44 dangerous syscalls (like `kexec_load`, `reboot`, `mount`, `bpf`, `clock_settime`) out of ~350+, dramatically reducing kernel-exploit surface."
  },
  {
    id: 123,
    topic: "Advanced Kernel & Syscalls",
    question: "What is eBPF, and why has it revolutionized Linux observability and networking?",
    answer: "eBPF lets engineers load sandboxed, statically verified bytecode programs into the Linux kernel at runtime—without writing risky kernel modules or rebooting. An in-kernel verifier guarantees no infinite loops or invalid pointers, enabling near-zero-overhead tracing (Cilium, Falco, Pixie, `bpftrace`) and ultra-fast XDP packet filtering."
  },
  {
    id: 124,
    topic: "Advanced Kernel & Syscalls",
    question: "Explain the difference between voluntary (`nvcsw`) and involuntary (`nivcsw`) context switches.",
    answer: "Voluntary context switches happen when a thread willingly yields the CPU—usually because it blocked on disk/network I/O, slept, or waited on a mutex. Involuntary context switches happen when the scheduler forcibly preempts a runnable thread because its time quantum expired or a higher-priority task arrived; spikes in `nivcsw` signal CPU saturation."
  },
  {
    id: 125,
    topic: "Advanced Kernel & Syscalls",
    question: "Why should you be extremely cautious running `strace` on a latency-sensitive production service?",
    answer: "`strace` uses `ptrace`, which stops the traced process TWICE for every single syscall (on entry and exit) and performs context switches into the `strace` process. On a busy service doing 100k syscalls/sec, `strace` can slow throughput by 10x-50x! Prefer low-overhead `eBPF` / `perf trace` in live production."
  },
  {
    id: 126,
    topic: "Advanced Kernel & Syscalls",
    question: "What is a Futex (Fast Userspace Mutex) on Linux?",
    answer: "A Futex combines an atomic integer in User Space with a kernel wait queue. In the common uncontended case (lock is free), locking and unlocking happen purely via atomic CPU instructions in Ring 3 with ZERO syscalls! The thread only enters the kernel (`futex(FUTEX_WAIT)`) when another thread actually holds the lock."
  },
  {
    id: 127,
    topic: "Advanced Kernel & Syscalls",
    question: "What is the Virtual File System (VFS) layer inside the Linux kernel?",
    answer: "VFS is a kernel abstraction layer providing a uniform POSIX API (`open`, `read`, `write`, `stat`) across completely different underlying filesystems (`ext4`, `XFS`, `NFS`, `OverlayFS`, `tmpfs`, `/proc`, `/sys`) via standardized object interfaces (superblock, inode, dentry, file)."
  },
  {
    id: 128,
    topic: "Advanced Kernel & Syscalls",
    question: "What are `/proc` and `/sys` (procfs and sysfs) on Linux?",
    answer: "They are virtual pseudo-filesystems generated dynamically in memory by the kernel—not stored on disk. `/proc/<pid>/` exposes live per-process kernel state (`limits`, `fd/`, `smaps`, `status`, `cmdline`), while `/sys` exposes hardware devices, kernel parameters, and cgroup v2 controls (`/sys/fs/cgroup`)."
  },
  {
    id: 129,
    topic: "Advanced Kernel & Syscalls",
    question: "What is the difference between a Hard Interrupt (IRQ) and a SoftIRQ (`ksoftirqd`) in Linux?",
    answer: "A Hard Interrupt (top half) runs immediately with interrupts disabled to do tiny urgent work (like acknowledging a NIC packet) so the CPU isn't blocked. Heavy follow-up processing—like parsing TCP/IP headers or block I/O completion—is deferred to SoftIRQs (bottom half), tracked under `%si` in `top`."
  },
  {
    id: 130,
    topic: "Advanced Kernel & Syscalls",
    question: "What is Linux's `clone()` syscall, and how does it unify process, thread, and container creation?",
    answer: "`clone()` is the flexible low-level Linux syscall behind all three: passing `CLONE_VM | CLONE_FILES | CLONE_THREAD` creates a shared-memory OS thread; passing minimal flags acts like `fork()`; passing `CLONE_NEWPID | CLONE_NEWNET | CLONE_NEWNS` creates a new containerized process inside fresh Namespaces."
  },

  // 131-140: Advanced Processes, Scheduling & Concurrency
  {
    id: 131,
    topic: "Advanced Concurrency & Scheduling",
    question: "How does Linux's EEVDF scheduler (introduced in Linux 6.6 replacing CFS) improve latency for interactive workloads?",
    answer: "CFS tracked only virtual runtime (`vruntime`), sometimes delaying short latency-sensitive tasks behind long CPU hogs. EEVDF (Earliest Eligible Virtual Deadline First) adds an explicit eligibility check and virtual deadline based on each task's requested slice length, giving short bursty tasks faster, more predictable wake-up latency without sacrificing fairness."
  },
  {
    id: 132,
    topic: "Advanced Concurrency & Scheduling",
    question: "What is Priority Inversion, and how does Priority Inheritance solve it?",
    answer: "Priority Inversion happens when a High-priority task blocks waiting for a mutex held by a Low-priority task, while Medium-priority tasks keep preempting the Low-priority task—indefinitely starving the High-priority task (famous Mars Pathfinder bug!). Priority Inheritance temporarily boosts the Low-priority lock holder to High priority until it releases the mutex."
  },
  {
    id: 133,
    topic: "Advanced Concurrency & Scheduling",
    question: "Compare M:N User-Space Green Threads (Go goroutines / Erlang processes) with 1:1 OS Kernel Threads.",
    answer: "1:1 OS threads (Java platform threads, C++ `std::thread`) allocate ~1-8 MB virtual stack each and require kernel switches on blocking I/O. M:N runtimes multiplex hundreds of thousands of lightweight goroutines (~2 KB growable stack) onto N OS worker threads—switching in user space in ~100 ns whenever a goroutine awaits network I/O via `epoll`."
  },
  {
    id: 134,
    topic: "Advanced Concurrency & Scheduling",
    question: "What is the difference between a Deadlock, a Livelock, and Starvation?",
    answer: "In a Deadlock, threads are permanently blocked waiting on each other's locks (0% CPU). In a Livelock, threads remain active (burning CPU) repeatedly reacting to each other—like two polite people stepping left and right in a hallway—making zero forward progress. Starvation happens when a runnable thread is perpetually denied CPU or locks by higher-priority or greedy peers."
  },
  {
    id: 135,
    topic: "Advanced Concurrency & Scheduling",
    question: "What is the Convoy Effect in lock contention?",
    answer: "When a thread holding a heavily contended mutex gets preempted by the OS scheduler (or hits a page fault), dozens of other threads pile up waiting for that lock. Even after the lock is freed, threads wake up and re-block sequentially, causing throughput to collapse far worse than single-threaded execution."
  },
  {
    id: 136,
    topic: "Advanced Concurrency & Scheduling",
    question: "When is a Read-Write Lock (`RWMutex`) actually SLOWER than a plain Mutex?",
    answer: "Because acquiring a read lock still requires an atomic increment on a shared reader-count cache line! Under heavy concurrent reads across many CPU cores, `RWMutex` causes severe cache-line bouncing (contention on the shared counter) and can hurt performance unless critical sections are long or replaced by RCU / lock-free snapshots."
  },
  {
    id: 137,
    topic: "Advanced Concurrency & Scheduling",
    question: "What is RCU (Read-Copy-Update) in the Linux kernel?",
    answer: "RCU allows readers to read shared data structures completely lock-free with zero atomic writes or cache bouncing. Writers create a modified copy of the structure, atomically swing the pointer to the new copy, and wait for a grace period (until all pre-existing readers finish) before freeing the old memory."
  },
  {
    id: 138,
    topic: "Advanced Concurrency & Scheduling",
    question: "Why should you almost NEVER use a Spinlock in User-Space application code?",
    answer: "Unlike kernel code that can disable preemption, a User-Space thread holding a spinlock can be preempted by the OS scheduler at any moment! Every other spinning thread will then burn 100% CPU for the entire time quantum (milliseconds) waiting for a holder that isn't even running."
  },
  {
    id: 139,
    topic: "Advanced Concurrency & Scheduling",
    question: "What is the 'Spurious Wakeup' hazard with Condition Variables, and how do you code around it?",
    answer: "POSIX condition variables (`pthread_cond_wait`) can occasionally wake a sleeping thread even when the condition is still false (or another thread consumed the item first). Therefore, you must ALWAYS check the predicate inside a `while (!ready)` loop—never an `if (!ready)` statement!"
  },
  {
    id: 140,
    topic: "Advanced Concurrency & Scheduling",
    question: "What is Process State `D` (Uninterruptible Sleep) in `ps`/`top`, and why can't even `kill -9` kill a D-state process?",
    answer: "State `D` means the process is inside a critical kernel I/O call (such as waiting on a dead NFS server or failing storage controller) that cannot safely be interrupted without risking kernel corruption. Signals like `SIGKILL` remain pending until the underlying I/O call returns or times out."
  },

  // 141-150: Advanced Filesystems & Storage Internals
  {
    id: 141,
    topic: "Advanced Filesystems & Storage",
    question: "What is the exact sequence required to perform a crash-safe atomic file replacement on POSIX systems?",
    answer: "1) Write the complete new content to a temp file in the SAME directory/filesystem (`config.json.tmp`). 2) Call `fsync()` on the temp file FD so data blocks reach disk. 3) Call `rename(\"config.json.tmp\", \"config.json\")` (atomic inode pointer swap). 4) Call `fsync()` on the parent directory FD so the directory entry update itself is durable!"
  },
  {
    id: 142,
    topic: "Advanced Filesystems & Storage",
    question: "Why do `mv` commands inside the same filesystem finish instantaneously for a 50 GB file, yet take minutes across partitions?",
    answer: "Within the same filesystem, `mv` executes a single `rename()` syscall that merely updates a directory entry's filename -> inode pointer without moving a single byte of data! Across different filesystems (which have separate inode tables), `mv` must copy all 50 GB byte-by-byte and then unlink the source."
  },
  {
    id: 143,
    topic: "Advanced Filesystems & Storage",
    question: "Explain how NVMe SSDs internally use Write Amplification, Trim/Discard, and Garbage Collection—and why running an SSD at 98% full destroys write speed.",
    answer: "NAND flash writes in pages (~4-16 KB) but can only erase in huge blocks (~several MB). When rewriting data, the SSD controller must copy live pages to a fresh block and erase the old block (Write Amplification). Without free over-provisioned space (or OS `TRIM` hints telling the SSD which blocks are deleted), garbage collection stalls incoming writes dramatically."
  },
  {
    id: 144,
    topic: "Advanced Filesystems & Storage",
    question: "How do `ext4` journaling modes (`writeback`, `ordered`, `journal`) trade off speed vs crash safety?",
    answer: "`ordered` (ext4 default) journals metadata only, but guarantees file data blocks are flushed to disk BEFORE committing metadata—preventing stale garbage bytes after a crash. `writeback` skips that ordering (faster, risks exposed old blocks). `journal` writes both data AND metadata to the journal (safest, ~2x write amplification)."
  },
  {
    id: 145,
    topic: "Advanced Filesystems & Storage",
    question: "Why does `ext4` mount with `relatime` or `noatime` instead of strict POSIX `atime`?",
    answer: "Strict `atime` requires writing an inode timestamp update to disk on EVERY single file read—turning read-only workloads into heavy random-write workloads and wearing out SSDs. `relatime` updates `atime` only once per day or after `mtime` changes; `noatime` disables access-time writes completely."
  },
  {
    id: 146,
    topic: "Advanced Filesystems & Storage",
    question: "Explain the SetUID, SetGID, and Sticky special permission bits and their security implications.",
    answer: "SetUID (`4xxx`, e.g., `/usr/bin/passwd`) executes a binary with the file owner's privileges (dangerous if exploitable on root-owned binaries). SetGID (`2xxx`) on a directory forces new files created inside to inherit the directory's group. Sticky Bit (`1xxx`, e.g., `/tmp` mode `1777`) lets all users create files in a shared folder while preventing anyone except the file owner or root from deleting them."
  },
  {
    id: 147,
    topic: "Advanced Filesystems & Storage",
    question: "What is the difference between a Per-Process File Descriptor Table, the System-Wide Open File Description Table, and the Inode Table?",
    answer: "The per-process FD table maps integers (`0, 1, 3...`) to entries in the kernel's Open File Description table (which holds the current read/write file offset and flags like `O_APPEND`), which in turn points to the Inode table. After `fork()` or `dup()`, two FDs share the SAME Open File Description (and offset), whereas two independent `open()` calls get separate offsets."
  },
  {
    id: 148,
    topic: "Advanced Filesystems & Storage",
    question: "Why is `O_CLOEXEC` (close-on-exec) critical when opening files or sockets in multithreaded servers?",
    answer: "Without `O_CLOEXEC`, every open file and database/TLS socket FD is accidentally inherited by any child process spawned via `fork()` + `execve()`, leaking sensitive descriptors and holding ports open even after the parent tries to close them."
  },
  {
    id: 149,
    topic: "Advanced Filesystems & Storage",
    question: "How does `XFS` avoid `ext4`'s fixed inode-exhaustion problem?",
    answer: "`ext4` pre-allocates a fixed maximum number of inodes at filesystem format time (`mkfs.ext4`). `XFS` allocates inodes dynamically from free disk space on demand, making it much more resilient for workloads storing tens of millions of small files."
  },
  {
    id: 150,
    topic: "Advanced Filesystems & Storage",
    question: "What happens if you run `echo '' > /var/log/huge.log` (or `truncate -s 0`) vs `rm /var/log/huge.log` on a live log file held open by an app?",
    answer: "`rm` unlinks the filename while leaving disk blocks occupied until the app closes its FD. `truncate -s 0` shrinks the existing inode's data blocks to 0 bytes immediately—though if the app opened the log WITHOUT `O_APPEND`, its file offset stays at 40 GB and the next write creates a giant sparse file! Proper log rotation uses `O_APPEND` or signals the daemon (`SIGHUP`/`SIGUSR1`) to reopen logs."
  },

  // 151-160: Advanced I/O Models, Networking Stack & Zero-Copy
  {
    id: 151,
    topic: "Advanced I/O & Zero-Copy",
    question: "Explain Level-Triggered (LT) vs Edge-Triggered (ET) modes in Linux `epoll`.",
    answer: "Level-Triggered (default) keeps notifying you on every `epoll_wait()` as long as unread bytes remain in the socket buffer—simpler and safer. Edge-Triggered (`EPOLLET`) notifies you ONLY once when new data arrives; your app MUST read in a loop until `EAGAIN` on an `O_NONBLOCK` socket or risk silently hanging with unread buffered bytes."
  },
  {
    id: 152,
    topic: "Advanced I/O & Zero-Copy",
    question: "What is the 'Thundering Herd' problem on listening sockets, and how does `SO_REUSEPORT` (or `EPOLLEXCLUSIVE`) solve it?",
    answer: "When multiple worker processes share one listening socket, an incoming TCP connection can wake up ALL sleeping workers even though only one succeeds in `accept()`—wasting CPU. Linux's `SO_REUSEPORT` lets each worker bind its own listening socket on the same port while the kernel hashes incoming connections evenly across workers; `EPOLLEXCLUSIVE` wakes just one waiter."
  },
  {
    id: 153,
    topic: "Advanced I/O & Zero-Copy",
    question: "Why can't `sendfile()` directly zero-copy HTTPS/TLS traffic in user-space OpenSSL, and what is Linux kTLS?",
    answer: "Because user-space TLS libraries must encrypt plaintext bytes in User Space before sending them to the socket—requiring CPU copies! Kernel TLS (kTLS) hands the negotiated TLS session keys to the Linux kernel (or even the NIC hardware), allowing `sendfile()` to stream encrypted video/files directly from Page Cache to NIC with zero user-space copies (used by Netflix!)."
  },
  {
    id: 154,
    topic: "Advanced I/O & Zero-Copy",
    question: "What is the Linux Page Cache 'Dirty Page Writeback Storm' (`dirty_ratio` / `dirty_background_ratio`)?",
    answer: "If an app writes gigabytes rapidly into the Page Cache and hits `vm.dirty_ratio` (e.g., 20% of RAM), the kernel abruptly freezes all writing processes synchronously while flushing gigabytes of dirty pages to disk—causing massive p99 latency spikes. Tuning `vm.dirty_background_bytes` starts smooth early background flushing."
  },
  {
    id: 155,
    topic: "Advanced I/O & Zero-Copy",
    question: "How does `io_uring` `SQPOLL` mode achieve zero syscalls during high-throughput I/O?",
    answer: "With `IORING_SETUP_SQPOLL`, a dedicated kernel thread continuously polls the shared Submission Queue ring buffer in memory. The application simply writes I/O descriptors into the ring buffer and updates a tail pointer—triggering disk/network I/O without ever invoking `io_uring_enter()` syscalls while active."
  },
  {
    id: 156,
    topic: "Advanced I/O & Zero-Copy",
    question: "What are the two Linux TCP listening queues (`SYN queue` and `Accept queue` / `somaxconn`), and what happens when the Accept queue overflows?",
    answer: "Incoming `SYN` packets enter the SYN queue until the 3-way handshake completes; completed connections move into the Accept queue (capped by `min(backlog, net.core.somaxconn)`) waiting for the app to call `accept()`. If the app lags and the Accept queue fills up, Linux silently drops incoming ACKs or sends resets, causing client connection timeouts."
  },
  {
    id: 157,
    topic: "Advanced I/O & Zero-Copy",
    question: "Why does calling `fsync()` on one file sometimes stall other unrelated writes on `ext4`?",
    answer: "Because `ext4` uses a single global journal commit transaction for the filesystem. Calling `fsync()` forces the entire current journal transaction—including recent metadata updates from other apps—to flush to disk before returning, unless separated onto dedicated volumes or using `fdatasync()` on pre-allocated files."
  },
  {
    id: 158,
    topic: "Advanced I/O & Zero-Copy",
    question: "What is the difference between `fsync()` and `fdatasync()`?",
    answer: "`fsync()` flushes both modified file data AND all inode metadata (including `mtime`/`atime`). `fdatasync()` skips flushing non-essential metadata (like timestamps) if file size hasn't changed—eliminating an extra disk seek/write on fixed-size database WAL segments."
  },
  {
    id: 159,
    topic: "Advanced I/O & Zero-Copy",
    question: "Why does `splice()` enable zero-copy proxying between two sockets or a pipe and a socket?",
    answer: "`splice()` moves page references directly between kernel buffers using an in-kernel pipe without copying bytes into User Space, enabling reverse proxies and load balancers (like HAProxy) to forward gigabits per second with minimal CPU."
  },
  {
    id: 160,
    topic: "Advanced I/O & Zero-Copy",
    question: "What is `TCP_NODELAY` (disabling Nagle's algorithm), and why does forgetting it cause mysterious 40 ms latency spikes?",
    answer: "Nagle's algorithm buffers small outgoing TCP writes waiting for a prior ACK to combine tiny packets. When paired with TCP Delayed ACK on the receiver (which waits ~40 ms before ACKing), request-response protocols stall for 40 ms per round-trip! Production HTTP/RPC/DB drivers enable `TCP_NODELAY` to flush packets immediately."
  },

  // 161-170: Advanced IPC, Signals & Daemon Architecture
  {
    id: 161,
    topic: "Advanced IPC & Signals",
    question: "Why is calling `printf()`, `malloc()`, or acquiring a mutex inside a C/C++ POSIX signal handler a classic source of deadlocks and corruption?",
    answer: "Signals interrupt a thread asynchronously at ANY instruction—even while that exact same thread already holds `malloc`'s internal heap lock! Calling non-async-signal-safe functions re-enters the lock and deadlocks instantly. Safe pattern: only set a `volatile sig_atomic_t` flag or write 1 byte to a self-pipe / `signalfd` processed cleanly by the main event loop."
  },
  {
    id: 162,
    topic: "Advanced IPC & Signals",
    question: "Explain the subtle Linux PID 1 signal behavior that breaks `docker stop` in misconfigured containers.",
    answer: "The Linux kernel protects PID 1 from accidental death by dropping any fatal signal (like `SIGTERM` or `SIGINT`) unless PID 1 explicitly installed a custom signal handler for it. If your app runs as PID 1 without registering a `SIGTERM` handler, `docker stop` hangs until the 10-second timeout fires `SIGKILL`!"
  },
  {
    id: 163,
    topic: "Advanced IPC & Signals",
    question: "What is a graceful zero-downtime Kubernetes pod termination sequence across kube-proxy and `SIGTERM`?",
    answer: "Kubernetes updates Service Endpoints (removing the pod IP from load balancers) ASYNCHRONOUSLY in parallel with sending `SIGTERM`! If your app immediately stops listening upon receiving `SIGTERM`, in-flight traffic from lagging kube-proxy nodes gets HTTP 502. Best practice: add a short `preStop` sleep (~5s) or keep accepting briefly while failing readiness probes before draining and exiting 0."
  },
  {
    id: 164,
    topic: "Advanced IPC & Signals",
    question: "What is `SIGPIPE`, and why do robust network servers always ignore it (`SIG_IGN`)?",
    answer: "When a server tries to `write()` to a TCP socket after the remote client abruptly closed it, the kernel sends `SIGPIPE`—whose default action kills the entire server process! Ignoring `SIGPIPE` converts the condition into a harmless `EPIPE` error return from `write()` so the server simply closes that one connection."
  },
  {
    id: 165,
    topic: "Advanced IPC & Signals",
    question: "How does `systemd` Socket Activation allow zero-downtime restarts and on-demand daemon startup?",
    answer: "`systemd` creates and binds the listening TCP/Unix socket itself (holding the queue open even while the app restarts) and passes the open listening FD directly into the newly launched service process—eliminating dropped connections during restarts and allowing non-root services to listen on privileged ports like 80/443."
  },
  {
    id: 166,
    topic: "Advanced IPC & Signals",
    question: "What is `SCM_RIGHTS` over Unix Domain Sockets?",
    answer: "Unlike TCP sockets, Unix Domain Sockets can pass actual open **File Descriptors** (not just bytes!) between separate processes via `sendmsg()` with `SCM_RIGHTS`. Servers like Nginx and Envoy use this to hand off live listening sockets during binary upgrades without dropping a single client."
  },
  {
    id: 167,
    topic: "Advanced IPC & Signals",
    question: "What is the `PR_SET_CHILD_SUBREAPER` Linux feature, and how do container supervisors use it?",
    answer: "Normally, orphaned grandchildren re-parent all the way up to global PID 1. Calling `prctl(PR_SET_CHILD_SUBREAPER)` designates a supervisor process (like `systemd --user` or container shims) to adopt and reap orphaned descendants in its subtree cleanly."
  },
  {
    id: 168,
    topic: "Advanced IPC & Signals",
    question: "Why can an uncontrolled flood of Zombie processes take down an entire Linux host even though Zombies consume 0 bytes of RAM?",
    answer: "Every zombie still occupies a unique slot in the kernel's finite PID space (`kernel.pid_max`, commonly 32,768 or 4,194,304) and `pids.max` cgroup limit. Once all PIDs are exhausted, no new process—not even an SSH login or `kill` command—can be spawned (`EAGAIN: Resource temporarily unavailable`)."
  },
  {
    id: 169,
    topic: "Advanced IPC & Signals",
    question: "How do `signalfd()` (Linux) and `EVFILT_SIGNAL` (`kqueue`) simplify signal handling in event-driven servers?",
    answer: "They convert incoming asynchronous POSIX signals into normal readable events on a File Descriptor monitored directly inside the `epoll`/`kqueue` event loop—eliminating async-signal-safety traps completely."
  },
  {
    id: 170,
    topic: "Advanced IPC & Signals",
    question: "What happens to a background job launched in SSH when you disconnect, and why do `nohup` / `tmux` / `systemd` prevent it from dying?",
    answer: "When an SSH PTY closes, the kernel sends `SIGHUP` to the session's foreground and background process groups. `nohup` ignores `SIGHUP` and redirects stdio; `tmux`/`screen` and `systemd` run processes in detached sessions (`setsid()`) completely independent of your SSH terminal."
  },

  // 171-180: Advanced Boot, Dynamic Linking & Binary Internals
  {
    id: 171,
    topic: "Advanced Boot & Dynamic Linking",
    question: "Explain how PLT (Procedure Linkage Table) and GOT (Global Offset Table) enable Position-Independent Code (PIC) and lazy dynamic linking in ELF binaries.",
    answer: "Because shared libraries like `libc.so` load at randomized addresses (ASLR), compiled code cannot hardcode function addresses. Instead, calls jump to a stub in the PLT which reads the resolved address from the GOT. On the first call, the dynamic linker (`ld-linux.so`) resolves the symbol and patches the GOT so subsequent calls jump directly."
  },
  {
    id: 172,
    topic: "Advanced Boot & Dynamic Linking",
    question: "What is ASLR (Address Space Layout Randomization), and why is it paired with PIE (Position-Independent Executables)?",
    answer: "ASLR randomizes the base virtual addresses of the stack, heap, shared libraries, and (with PIE) the executable's own `.text` code every time a process launches—making buffer-overflow return-oriented programming (ROP) exploits dramatically harder."
  },
  {
    id: 173,
    topic: "Advanced Boot & Dynamic Linking",
    question: "What is `LD_PRELOAD`, and what are its legitimate uses and security restrictions?",
    answer: "`LD_PRELOAD` instructs Linux's dynamic linker to load a custom `.so` library BEFORE all others (including `libc.so`), allowing it to intercept functions like `malloc` (to inject `jemalloc` or leak detectors) or `connect`. For security, the kernel strictly ignores `LD_PRELOAD` on SetUID/SetGID privileged binaries."
  },
  {
    id: 174,
    topic: "Advanced Boot & Dynamic Linking",
    question: "Why does copying a Go or Rust binary compiled on Debian/Ubuntu into an `alpine` Docker image often fail with `ENOENT: not found`?",
    answer: "If CGO or dynamic linking was enabled, the ELF binary's `PT_INTERP` header requests `/lib64/ld-linux-x86-64.so.2` (glibc), which does not exist on musl-based Alpine Linux. Compiling statically (`CGO_ENABLED=0` for Go or `x86_64-unknown-linux-musl` for Rust) removes external `.so` dependencies so it even runs in `FROM scratch`."
  },
  {
    id: 175,
    topic: "Advanced Boot & Dynamic Linking",
    question: "What is the security difference between `RPATH`/`RUNPATH` embedded in an ELF binary vs `LD_LIBRARY_PATH`?",
    answer: "`LD_LIBRARY_PATH` is a process environment variable overriding library search paths globally (easily hijacked or leaking into child binaries). `RUNPATH` is baked cleanly into the ELF binary header itself (often using `$ORIGIN/../lib`) so each app finds its own bundled `.so` versions deterministically."
  },
  {
    id: 176,
    topic: "Advanced Boot & Dynamic Linking",
    question: "Why can leaking sensitive secrets via command-line arguments (`--api-key=secret`) be much worse than environment variables or secret files?",
    answer: "Process command-line arguments (`/proc/<pid>/cmdline`) are world-readable by ANY local user running `ps aux` by default! Environment variables (`/proc/<pid>/environ`) are readable only by the process owner and root—and mounted read-only secret files (`0400` in tmpfs) are even safer against accidental env-dump logging."
  },
  {
    id: 177,
    topic: "Advanced Boot & Dynamic Linking",
    question: "What is UEFI Secure Boot, and what threat does it defend against?",
    answer: "UEFI Secure Boot cryptographically verifies digital signatures on the bootloader, OS kernel, and kernel modules against trusted firmware keys before executing them—preventing persistent pre-OS bootkits and kernel rootkits from hijacking the machine before the OS starts."
  },
  {
    id: 178,
    topic: "Advanced Boot & Dynamic Linking",
    question: "What is the `SHEBANG` (`#!`) mechanism handled by the Linux kernel during `execve()`?",
    answer: "When you execute a script starting with `#!/usr/bin/env python3`, the kernel itself parses the first two magic bytes (`#!`), locates the named interpreter binary, and invokes it with the script path as its argument. Using `#!/usr/bin/env` looks up `python3` dynamically via `PATH` for portability across Linux/macOS."
  },
  {
    id: 179,
    topic: "Advanced Boot & Dynamic Linking",
    question: "Why can two processes running the exact same dynamically linked binary share physical RAM for `.text` pages yet keep `.data` pages private?",
    answer: "The `.text` segment is mapped read-only and executable (`PROT_READ | PROT_EXEC`), so the OS maps the exact same physical RAM frames into both processes' page tables. Writable `.data` pages are mapped private Copy-on-Write (`MAP_PRIVATE`), duplicating a page only when a process modifies a global variable."
  },
  {
    id: 180,
    topic: "Advanced Boot & Dynamic Linking",
    question: "What does `systemd-analyze blame` diagnose?",
    answer: "It prints every `systemd` unit sorted by boot initialization time, helping SREs identify slow mounts, stalled network-wait units, or misconfigured services causing slow VM/server boot times."
  },

  // 181-190: Advanced Virtualization, Containers, Namespaces & cgroups
  {
    id: 181,
    topic: "Advanced Containers & Virtualization",
    question: "How does `cgroups v2` CPU throttling (`cpu.max` / Kubernetes CPU limits) cause unexpected p99 latency spikes even when average CPU usage is only 30%?",
    answer: "Linux enforces CPU limits using CFS bandwidth periods (default 100 ms). A multithreaded app with a `1000m` (1 core) limit running on 8 physical cores can burn its entire 100 ms quota across 8 cores in just **12.5 ms**, and the kernel then freezes ALL its threads for the remaining **87.5 ms** (`nr_throttled`)! That is why many Kubernetes teams set CPU *requests* carefully while avoiding tight CPU *limits* on latency-sensitive services."
  },
  {
    id: 182,
    topic: "Advanced Containers & Virtualization",
    question: "Why did older Java/Node/Go runtimes crash with OOMKilled inside containers before becoming cgroup-aware?",
    answer: "Because `/proc/meminfo` and `/proc/cpuinfo` report the HOST server's full RAM (e.g., 64 GB) and core count (32 cores) even inside a 1 GB / 2-core container! Older runtimes sized GC heaps and thread pools for the host instead of reading `/sys/fs/cgroup/memory.max` and `cpu.max`. Modern JVMs, Go (`GOMAXPROCS` via `automaxprocs`), and Node read cgroup limits."
  },
  {
    id: 183,
    topic: "Advanced Containers & Virtualization",
    question: "How do OverlayFS whiteout files handle deleting a file that exists inside a read-only Docker image layer?",
    answer: "Because `lowerdir` image layers are strictly immutable, deleting `/app/old.txt` inside a running container creates a special zero-device character file (whiteout) in the writable `upperdir` that tells OverlayFS to hide `/app/old.txt` from the merged view—which is also why running `rm bigfile` in a *later* `Dockerfile RUN` layer does NOT shrink your image size!"
  },
  {
    id: 184,
    topic: "Advanced Containers & Virtualization",
    question: "Explain Linux Capabilities (e.g., `CAP_NET_BIND_SERVICE`, `CAP_SYS_ADMIN`) and why dropping `ALL` capabilities is a container security best practice.",
    answer: "Linux splits traditional all-or-nothing `root` power into ~40 fine-grained Capabilities. Dropping `ALL` capabilities and adding back only `CAP_NET_BIND_SERVICE` lets a web server bind port 80/443 without granting dangerous powers like `CAP_SYS_ADMIN` (which is near-equivalent to full root host escape!)."
  },
  {
    id: 185,
    topic: "Advanced Containers & Virtualization",
    question: "What is the key architectural difference between cgroups v1 and cgroups v2?",
    answer: "cgroups v1 had fragmented, separate hierarchies per resource controller (CPU, memory, blkio) that caused inconsistent accounting—especially failing to track buffered disk Page Cache writes properly. cgroups v2 enforces a single unified hierarchy with accurate buffered I/O writeback accounting and Pressure Stall Information (PSI)."
  },
  {
    id: 186,
    topic: "Advanced Containers & Virtualization",
    question: "What is Pressure Stall Information (PSI) in Linux cgroups v2 (`/proc/pressure/cpu|memory|io`)?",
    answer: "Traditional utilization percentages (e.g., 85% RAM) don't tell you whether apps are actually stalling. PSI measures the exact percentage of time runnable tasks are *stalled* waiting on CPU (`some`/`full`), memory reclamation, or disk I/O—making it a far cleaner autoscaling and OOM-early-warning signal (used by `systemd-oomd`)."
  },
  {
    id: 187,
    topic: "Advanced Containers & Virtualization",
    question: "How does `oom_score_adj` work in Kubernetes Quality of Service (QoS) classes (`Guaranteed`, `Burstable`, `BestEffort`)?",
    answer: "The Linux OOM Killer calculates an `oom_score` (0-1000) based on memory share plus `oom_score_adj` (-1000 to +1000). Kubernetes assigns `BestEffort` pods `oom_score_adj=1000` (killed first), `Burstable` pods intermediate scores, and `Guaranteed` pods `-997` (protected until last resort, while `kubelet` gets `-999`)."
  },
  {
    id: 188,
    topic: "Advanced Containers & Virtualization",
    question: "How do `veth` pairs and Linux bridges connect a container's private Network Namespace to the outside world?",
    answer: "The runtime creates a virtual Ethernet cable pair (`veth`): one end (`eth0`) sits inside the container's `net` namespace with a private IP, while the other end plugs into a virtual switch (`docker0` bridge) on the host, which uses `iptables`/`nftables` NAT (masquerading) to route packets out the physical NIC."
  },
  {
    id: 189,
    topic: "Advanced Containers & Virtualization",
    question: "How does `gVisor` differ from both standard `runc` containers and `Firecracker` microVMs?",
    answer: "`runc` passes syscalls straight to the shared host Linux kernel. `Firecracker` uses hardware VT-x virtualization to run a real guest Linux kernel. `gVisor` intercepts application syscalls and implements a memory-safe Go user-space kernel (`Sentry`) that services most syscalls without ever exposing the host Linux kernel directly."
  },
  {
    id: 190,
    topic: "Advanced Containers & Virtualization",
    question: "Why is bind-mounting `/var/run/docker.sock` inside a container effectively equivalent to giving that container full root access to the host?",
    answer: "Any process that can talk to the Docker daemon socket can spawn a brand-new `--privileged -v /:/host` container running as real host root, reading `/host/etc/shadow` or modifying host SSH keys in seconds."
  },

  // 191-200: Advanced OS Observability & Production Troubleshooting
  {
    id: 191,
    topic: "Advanced OS Observability",
    question: "Walk through Brendan Gregg's USE Method for systematically diagnosing any slow Linux server in 60 seconds.",
    answer: "For every hardware/OS resource (CPU, Memory, Disk, Network, File Descriptors), check three metrics: 1) **Utilization** (% busy), 2) **Saturation** (queue length / load / throttling / swap), and 3) **Errors** (`dmesg`, dropped packets, `EMFILE`, disk retries). Start with `uptime`, `dmesg -T | tail`, `vmstat 1`, `mpstat -P ALL 1`, `iostat -xz 1`, `free -h`, and `ss -s`."
  },
  {
    id: 192,
    topic: "Advanced OS Observability",
    question: "How can a server have a Load Average of 40.0 on 4 cores while CPU usage is only 3%?",
    answer: "Linux load average counts both runnable (`R`) threads AND uninterruptible sleep (`D`) threads blocked on disk or NFS I/O. If 40 worker threads are stalled waiting on a hung storage array or EBS volume, CPU sits 97% idle/iowait while load average skyrockets to 40."
  },
  {
    id: 193,
    topic: "Advanced OS Observability",
    question: "Why is `dmesg` / `journalctl -k` often the ONLY place to diagnose silent container crashes, NIC drops, or disk timeouts?",
    answer: "Kernel-level events—such as OOM Killer assassinations, cgroup enforcement, TCP SYN flood protection, conntrack table overflow (`nf_conntrack: table full`), and NVMe I/O timeouts—happen inside Ring 0 outside any application's logging pipeline and are emitted strictly to the kernel ring buffer."
  },
  {
    id: 194,
    topic: "Advanced OS Observability",
    question: "What is `conntrack` table exhaustion (`nf_conntrack: table full, dropping packet`), and how does it break high-traffic Linux NAT gateways and Kubernetes nodes?",
    answer: "Linux Netfilter tracks every active TCP/UDP flow state for NAT/firewall rules in a finite in-kernel hash table (`net.netfilter.nf_conntrack_max`). Under traffic spikes or short-lived connection floods, filling this table causes the kernel to silently drop brand-new packets even while CPU and RAM look totally idle!"
  },
  {
    id: 195,
    topic: "Advanced OS Observability",
    question: "Explain `TIME_WAIT` socket accumulation (`ss -tan state time-wait | wc -l`) and ephemeral port exhaustion.",
    answer: "Whichever side actively closes a TCP connection holds that 4-tuple in `TIME_WAIT` for 60 seconds (2*MSL on Linux) to protect against delayed stray packets. If a microservice opens 500+ short-lived outbound connections/sec without HTTP keep-alive pooling, it exhausts its ~28,000 local ephemeral ports (`ip_local_port_range`) and fails with `EADDRNOTAVAIL`!"
  },
  {
    id: 196,
    topic: "Advanced OS Observability",
    question: "How do `perf` CPU Flame Graphs help find production bottlenecks that `top` cannot explain?",
    answer: "`top` only tells you WHICH process is using 95% CPU. `perf record -F 99 -g` samples stack traces 99 times per second with tiny (<2%) overhead and renders a Flame Graph whose widest bars immediately expose the exact hot function (e.g., regex backtracking, TLS handshakes, JSON serialization, or lock contention)."
  },
  {
    id: 197,
    topic: "Advanced OS Observability",
    question: "What does `iostat -xz 1`'s `await`, `%util`, and `aqu-sz` tell you on modern parallel NVMe SSDs?",
    answer: "`await` is average milliseconds per I/O (including queue wait + service time) and `aqu-sz` is average queue depth. Crucially, on parallel NVMe SSDs that handle 32-64 concurrent I/Os, `%util = 100%` merely means at least 1 request was in flight—NOT that the SSD is saturated! Watch `await` spikes and IOPS/MBps caps instead."
  },
  {
    id: 198,
    topic: "Advanced OS Observability",
    question: "How do you investigate a suspected memory leak in a running Linux process without restarting it?",
    answer: "Track RSS/PSS growth over time via `/proc/<pid>/smaps_rollup`, verify whether growth is anonymous heap vs file-backed mmap, inspect language-specific heap profiles (V8 heap snapshots, Go `pprof/heap`, JVM `jmap`), and check `/proc/<pid>/fd` for leaking descriptors or unfreed native C buffers."
  },
  {
    id: 199,
    topic: "Advanced OS Observability",
    question: "Why can `du -sh /var` and `df -h /var` disagree wildly on a production server?",
    answer: "Three classic reasons: 1) Deleted files still held open by running processes (`lsof +L1` — counted by `df`, invisible to `du`), 2) Files hidden underneath another filesystem mount point, or 3) Reserved root blocks (ext4 reserves 5% by default for root recovery) and filesystem metadata overhead."
  },
  {
    id: 200,
    topic: "Advanced OS Observability",
    question: "In a production container with NO debugging tools installed (`distroless` / `FROM scratch`), how can you still run `ss`, `lsof`, or `strace` on it from the Linux host?",
    answer: "Because containers are just host processes! From the host (or a privileged Kubernetes ephemeral debug container sharing namespaces), use `nsenter -t <host_pid> -n ss -tulnp` to enter that container's Network Namespace using the host's own tools, or inspect `/proc/<host_pid>/fd` and run host-side `eBPF` tools directly!"
  }
];

module.exports = computerOsAdvanced;
