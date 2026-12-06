const computerOsBasic = [
  // 1-10: CPU Architecture, Registers, Cores & Execution Cycle
  {
    id: 1,
    topic: "CPU Architecture",
    question: "What are the three core steps of the CPU Fetch-Decode-Execute cycle?",
    answer: "1) Fetch: The Control Unit reads the next binary instruction from memory at the address stored in the Program Counter (PC) and advances PC. 2) Decode: The instruction decoder interprets the opcode and identifies operands/registers. 3) Execute: The ALU or Load/Store unit performs the math, comparison, or memory operation and writes back the result and status flags."
  },
  {
    id: 2,
    topic: "CPU Architecture",
    question: "What is the role of the ALU (Arithmetic Logic Unit) inside a CPU core?",
    answer: "The ALU performs all integer arithmetic (add, subtract, increment) and bitwise/logical operations (AND, OR, XOR, shifts, equality comparisons) and updates the CPU's status flags (Zero, Negative, Carry, Overflow) used by conditional branches."
  },
  {
    id: 3,
    topic: "CPU Architecture",
    question: "What are CPU registers, and why are they faster than RAM?",
    answer: "Registers are tiny storage slots physically built into the CPU core right beside the ALU. Reading a register takes roughly 1 clock cycle (~0.3 ns), whereas fetching from main DRAM requires traversing the memory bus (~60-100 ns, or 200+ cycles)."
  },
  {
    id: 4,
    topic: "CPU Architecture",
    question: "What does the Program Counter (PC / RIP) register store?",
    answer: "It holds the memory address of the next machine instruction to be fetched. Normally it increments sequentially, except when a jump, conditional branch, function call, or interrupt changes execution flow."
  },
  {
    id: 5,
    topic: "CPU Architecture",
    question: "What is the difference between clock speed (GHz) and IPC (Instructions Per Cycle)?",
    answer: "Clock speed measures how many billions of ticks occur per second, while IPC measures how much work the CPU accomplishes per tick via pipelining, superscalar execution, and caches. Effective single-core speed equals Clock Speed multiplied by IPC."
  },
  {
    id: 6,
    topic: "CPU Architecture",
    question: "How does a physical CPU core differ from a Hyper-Threading (SMT) logical core?",
    answer: "A physical core has its own independent ALU, execution pipelines, and L1/L2 caches. Simultaneous Multithreading (SMT / Hyper-Threading) adds a second set of architectural registers to one physical core so two threads can share idle execution units—typically adding 15-30% throughput rather than a full 2x."
  },
  {
    id: 7,
    topic: "CPU Architecture",
    question: "What is the main architectural difference between x86-64 (CISC) and ARM64 (RISC)?",
    answer: "x86-64 (CISC) uses variable-length instructions (1-15 bytes) with complex memory-operating instructions decoded internally into micro-ops. ARM64 (RISC) uses fixed 4-byte instructions and a strict load/store model, prioritizing power efficiency and performance per watt."
  },
  {
    id: 8,
    topic: "CPU Architecture",
    question: "What is instruction pipelining in a CPU?",
    answer: "Pipelining overlaps execution stages like an assembly line: while instruction #1 is executing, instruction #2 is decoding and instruction #3 is being fetched, dramatically boosting instruction throughput."
  },
  {
    id: 9,
    topic: "CPU Architecture",
    question: "Why does branch misprediction hurt CPU performance?",
    answer: "Modern pipelines guess which way an `if` branch will go before the condition finishes computing. If the guess is wrong, the CPU must discard all speculatively started instructions and flush the 14-20 stage pipeline, wasting ~15-20 clock cycles."
  },
  {
    id: 10,
    topic: "CPU Architecture",
    question: "What does the CPU Stack Pointer (SP / RSP) register track?",
    answer: "It points to the current top of the active thread's call stack in memory, allowing fast push/pop allocation of local variables and function return addresses."
  },

  // 11-20: Memory Hierarchy, Cache, RAM, Virtual Memory & Paging
  {
    id: 11,
    topic: "Memory Hierarchy",
    question: "Why do computers have L1, L2, and L3 caches instead of just using RAM?",
    answer: "Main RAM (DRAM) is roughly 60-100x slower than a CPU core. Small, fast SRAM caches sit on the CPU die (L1 ~1 ns, L2 ~4 ns, L3 ~15 ns) to keep hot instructions and data close to the execution units so the CPU does not stall."
  },
  {
    id: 12,
    topic: "Memory Hierarchy",
    question: "What is a CPU cache line, and what is its typical size?",
    answer: "A cache line is the fixed unit of memory transferred between RAM and CPU caches—typically 64 bytes on modern x86-64 and ARM64 processors. Accessing 1 byte automatically pulls its 63 neighbors into cache."
  },
  {
    id: 13,
    topic: "Memory Hierarchy",
    question: "Explain spatial locality vs temporal locality.",
    answer: "Spatial locality means accessing memory address X makes it very likely you will soon access nearby addresses (like sequential array elements). Temporal locality means data used recently (like loop variables or hot configs) will likely be used again soon."
  },
  {
    id: 14,
    topic: "Memory Hierarchy",
    question: "Why is iterating over a contiguous array much faster than traversing a linked list in practice?",
    answer: "Contiguous array elements pack tightly into 64-byte cache lines and trigger hardware prefetching, yielding >90% L1/L2 cache hits. Linked-list nodes are scattered randomly across the heap, causing expensive 80-100 ns RAM misses on nearly every pointer hop."
  },
  {
    id: 15,
    topic: "Memory Hierarchy",
    question: "What is Virtual Memory, and what two major problems does it solve?",
    answer: "Virtual Memory gives every process the illusion of owning a private, contiguous address space while the OS + MMU map virtual pages onto scattered physical RAM frames. It provides strict memory isolation between processes and allows programs to use memory flexibly without worrying about physical fragmentation."
  },
  {
    id: 16,
    topic: "Memory Hierarchy",
    question: "What is a Memory Page, and what is the standard page size on Linux?",
    answer: "A page is the fixed-size block used to map virtual memory to physical RAM frames. The standard page size on x86-64 Linux and Windows is 4 KB (4,096 bytes), while ARM64 macOS uses 16 KB pages."
  },
  {
    id: 17,
    topic: "Memory Hierarchy",
    question: "What does the TLB (Translation Lookaside Buffer) do?",
    answer: "The TLB is a tiny, ultra-fast hardware cache inside the MMU that stores recent Virtual Page Number to Physical Frame Number translations so the CPU does not have to perform slow multi-level page table walks in RAM on every memory access."
  },
  {
    id: 18,
    topic: "Memory Hierarchy",
    question: "What is the difference between a Minor (Soft) Page Fault and a Major (Hard) Page Fault?",
    answer: "A Minor Page Fault occurs when the requested page is already in RAM (e.g., a newly allocated zero page or shared library) and only needs a page table entry—taking microseconds with zero disk I/O. A Major Page Fault means the page must be loaded from slow SSD/disk or swap space, taking 0.1 to 10+ milliseconds."
  },
  {
    id: 19,
    topic: "Memory Hierarchy",
    question: "What is swap thrashing?",
    answer: "Swap thrashing happens when active processes require more memory than available physical RAM. The OS continuously evicts pages to disk swap only to fault them back moments later, causing disk I/O to spike to 100% and system responsiveness to collapse by 1,000x+."
  },
  {
    id: 20,
    topic: "Memory Hierarchy",
    question: "What happens when a program tries to dereference a NULL pointer (address 0x0)?",
    answer: "The MMU detects that virtual page 0 is unmapped and raises a page fault into the kernel. Seeing an invalid access, the OS kernel terminates the offending process immediately with a SIGSEGV (Segmentation Fault) signal rather than corrupting other processes."
  },

  // 21-30: OS Kernel, User Space & System Calls
  {
    id: 21,
    topic: "Kernel & System Calls",
    question: "What is the difference between User Space (Ring 3) and Kernel Space (Ring 0)?",
    answer: "User Space (Ring 3) runs normal applications with restricted privileges—they can only touch their own virtual memory and cannot talk directly to hardware. Kernel Space (Ring 0) runs the OS kernel with full CPU and hardware access to enforce security, scheduling, and isolation."
  },
  {
    id: 22,
    topic: "Kernel & System Calls",
    question: "What is a System Call (syscall)?",
    answer: "A system call is the controlled doorway through which a User-Space program asks the OS Kernel to perform a privileged operation—such as opening a file (`openat`), reading a socket (`read`), spawning a process (`clone`/`fork`), or requesting memory (`mmap`)."
  },
  {
    id: 23,
    topic: "Kernel & System Calls",
    question: "How does a Monolithic Kernel (Linux) differ from a Microkernel (seL4/QNX)?",
    answer: "A Monolithic Kernel runs scheduling, memory management, filesystems, networking, and drivers together inside Ring 0 for maximum speed. A Microkernel keeps only minimal IPC and scheduling in Ring 0 and runs drivers/filesystems as isolated Ring 3 processes for stronger fault isolation at the cost of IPC overhead."
  },
  {
    id: 24,
    topic: "Kernel & System Calls",
    question: "What happens if an application crashes in User Space vs a bug crashing Kernel Space?",
    answer: "A crash in User Space kills only that single process while the OS and all other apps keep running normally. An unhandled crash in Kernel Space triggers a Kernel Panic (or Windows BSOD), immediately halting the entire machine to prevent data corruption."
  },
  {
    id: 25,
    topic: "Kernel & System Calls",
    question: "What do the `fork()` and `execve()` system calls do on Unix/Linux?",
    answer: "`fork()` (implemented via `clone()` on modern Linux) creates a new child process that duplicates the parent using fast Copy-on-Write page tables. `execve()` then replaces the child's memory image with a brand-new executable binary from disk."
  },
  {
    id: 26,
    topic: "Kernel & System Calls",
    question: "What is a hardware interrupt?",
    answer: "A hardware interrupt is an asynchronous electrical signal from a device—such as a network card receiving a packet, an SSD finishing a read, or the system timer ticking—that pauses the CPU and invokes a kernel Interrupt Service Routine (ISR)."
  },
  {
    id: 27,
    topic: "Kernel & System Calls",
    question: "What happens during a CPU Context Switch?",
    answer: "The kernel saves the currently running thread's CPU registers, Program Counter, and Stack Pointer into its control block, loads the next thread's saved state, and switches the active page table pointer if moving to a different process."
  },
  {
    id: 28,
    topic: "Kernel & System Calls",
    question: "Why is calling `write()` 10,000 times with 1 byte much slower than calling `write()` once with 10,000 bytes?",
    answer: "Every single `write()` incurs a Ring 3 -> Ring 0 -> Ring 3 mode switch, kernel parameter validation, and cache disruption. Buffering data in User Space and batching syscalls eliminates thousands of redundant kernel boundary crossings."
  },
  {
    id: 29,
    topic: "Kernel & System Calls",
    question: "What is `strace`, and when should a developer use it?",
    answer: "`strace` is a Linux diagnostic utility that intercepts and prints every system call a process makes along with its arguments, return value, and error code (e.g., `ENOENT`, `EACCES`). It quickly pinpoints missing config files, permission errors, or hung network calls without needing source code."
  },
  {
    id: 30,
    topic: "Kernel & System Calls",
    question: "What is a Trap vs an Exception?",
    answer: "Both are synchronous CPU transitions into the kernel caused by executing an instruction, but a Trap is intentional (like invoking a `syscall` or hitting a debugger breakpoint), whereas an Exception/Fault is unintentional (like divide-by-zero or a page fault)."
  },

  // 31-40: Processes, Threads, Scheduling & Concurrency
  {
    id: 31,
    topic: "Processes & Concurrency",
    question: "What is the difference between a Program and a Process?",
    answer: "A Program is a passive executable file stored on disk. A Process is an active running instance of that program in RAM, complete with a PID, virtual address space, open file descriptors, registers, and OS scheduling state."
  },
  {
    id: 32,
    topic: "Processes & Concurrency",
    question: "Describe the four main regions of a Process's virtual memory layout.",
    answer: "1) Text/Code: read-only compiled machine instructions. 2) Data/BSS: initialized and zero-initialized global/static variables. 3) Heap: dynamically allocated objects (`malloc`, `new`), growing upward. 4) Stack: function call frames, local variables, and return addresses, growing downward."
  },
  {
    id: 33,
    topic: "Processes & Concurrency",
    question: "What is a Process Control Block (PCB)?",
    answer: "The PCB (called `task_struct` in Linux) is the kernel's internal bookkeeping record for a process/thread, storing its PID, state, saved CPU registers, page table pointer, open files, scheduling priority, and user credentials."
  },
  {
    id: 34,
    topic: "Processes & Concurrency",
    question: "How do Threads differ from Processes regarding memory and crash isolation?",
    answer: "Threads inside the same process share the Heap, Code, Global Data, and open File Descriptors while each gets its own private Call Stack and CPU registers. Because they share memory, thread creation and switching are faster, but one crashing thread brings down the entire process."
  },
  {
    id: 35,
    topic: "Processes & Concurrency",
    question: "What are the five classic OS process states?",
    answer: "New (being created), Ready (runnable and waiting in the scheduler queue for a CPU core), Running (actively executing on a core), Blocked/Waiting (sleeping until I/O or a lock completes), and Terminated (finished executing)."
  },
  {
    id: 36,
    topic: "Processes & Concurrency",
    question: "What is Preemptive Multitasking?",
    answer: "Preemptive multitasking uses a periodic hardware timer interrupt so the OS scheduler can forcibly pause a running thread when its time slice expires and switch to another task—preventing any buggy infinite loop from freezing the whole system."
  },
  {
    id: 37,
    topic: "Processes & Concurrency",
    question: "What is a Race Condition?",
    answer: "A race condition occurs when two or more concurrent threads access and modify shared data without proper synchronization, making the final outcome depend unpredictably on the exact interleaving of OS thread scheduling."
  },
  {
    id: 38,
    topic: "Processes & Concurrency",
    question: "What is the difference between a Mutex and a Semaphore?",
    answer: "A Mutex is a mutual-exclusion lock owned by a single thread at a time—only the thread that acquired it can unlock it. A Semaphore is a counting synchronization primitive allowing up to N concurrent holders (e.g., connection pool slots), and one thread can signal/release a semaphore waited on by another."
  },
  {
    id: 39,
    topic: "Processes & Concurrency",
    question: "What are Coffman's four necessary conditions for a Deadlock?",
    answer: "1) Mutual Exclusion (resource cannot be shared), 2) Hold and Wait (thread holds one lock while waiting for another), 3) No Preemption (locks cannot be forcibly taken away), and 4) Circular Wait (a cycle of threads each waiting on a lock held by the next)."
  },
  {
    id: 40,
    topic: "Processes & Concurrency",
    question: "What is the simplest, most reliable way to prevent lock deadlocks in application code?",
    answer: "Break Circular Wait using strict Global Lock Ordering: require every code path to acquire multiple locks in the exact same deterministic order (for example, sorting account or row IDs from lowest to highest before locking)."
  },

  // 41-50: Filesystems, Inodes, Permissions & Storage Internals
  {
    id: 41,
    topic: "Filesystems & Permissions",
    question: "What is an Inode in Unix/Linux filesystems?",
    answer: "An Inode (Index Node) is a filesystem metadata record uniquely identified by an integer number. It stores file size, owner UID/GID, permission bits, timestamps, link count, and pointers to disk data blocks—but notably NOT the filename."
  },
  {
    id: 42,
    topic: "Filesystems & Permissions",
    question: "If filenames are not stored inside inodes, where are they stored?",
    answer: "Filenames are stored inside Directory entries, which act as lookup tables mapping human-readable filenames to their underlying inode numbers."
  },
  {
    id: 43,
    topic: "Filesystems & Permissions",
    question: "Explain the difference between a Hard Link and a Symbolic Link (Symlink).",
    answer: "A Hard Link adds another directory entry pointing directly to the exact same inode number (incrementing its link count); deleting the original name leaves the data intact. A Symlink is a separate tiny inode containing a text path string pointing to the target; if the target moves or is deleted, the symlink breaks."
  },
  {
    id: 44,
    topic: "Filesystems & Permissions",
    question: "What do the octal permission numbers 4, 2, and 1 stand for in `chmod`?",
    answer: "4 stands for Read (`r`), 2 stands for Write (`w`), and 1 stands for Execute (`x`). Each digit in a 3-digit mode (like `755`) is the sum for Owner (`7=4+2+1`), Group (`5=4+1`), and Others (`5=4+1`)."
  },
  {
    id: 45,
    topic: "Filesystems & Permissions",
    question: "What do standard modes `644`, `755`, and `600` mean?",
    answer: "`644` (`-rw-r--r--`) lets the owner edit and everyone else read (configs/code). `755` (`-rwxr-xr-x`) lets the owner edit/run and others read/run or enter directories (scripts/folders). `600` (`-rw-------`) restricts read/write strictly to the owner (SSH private keys and `.env` secrets)."
  },
  {
    id: 46,
    topic: "Filesystems & Permissions",
    question: "What does the Execute (`x`) permission bit do on a directory?",
    answer: "On a directory, Execute (`x`) grants traversal permission—allowing a user to `cd` into the directory and access files inside it if they know the filenames. Without `x`, even `r` cannot inspect file metadata inside that folder."
  },
  {
    id: 47,
    topic: "Filesystems & Permissions",
    question: "What is `umask`, and what permissions does `umask 022` produce for new files and directories?",
    answer: "`umask` specifies permission bits to mask out (remove) by default when creating new files (base `666`) or directories (base `777`). With `umask 022`, new files default to `644` and new directories default to `755`."
  },
  {
    id: 48,
    topic: "Filesystems & Permissions",
    question: "Why do modern filesystems like `ext4` and `NTFS` use Journaling?",
    answer: "Journaling writes metadata changes into a sequential Write-Ahead Log (journal) before modifying main filesystem structures. If power fails mid-operation, the OS replays the journal at boot to recover consistency in seconds without corruption."
  },
  {
    id: 49,
    topic: "Filesystems & Permissions",
    question: "What are File Descriptors 0, 1, and 2 in POSIX systems?",
    answer: "FD `0` is Standard Input (`stdin`), FD `1` is Standard Output (`stdout`), and FD `2` is Standard Error (`stderr`). Every subsequent file, pipe, or network socket opened by the process gets FD 3, 4, 5, and so on."
  },
  {
    id: 50,
    topic: "Filesystems & Permissions",
    question: "What causes the `EMFILE: too many open files` error in production web servers?",
    answer: "Because every open file and every open TCP network socket consumes one File Descriptor, a busy server or a socket/file leak hits the process's `ulimit -n` ceiling (often defaulting to 1,024) and the kernel rejects new `open()` or `accept()` syscalls with `EMFILE`."
  },

  // 51-60: I/O Models, Page Cache & Zero-Copy
  {
    id: 51,
    topic: "I/O Models & Zero-Copy",
    question: "What is the OS Page Cache?",
    answer: "The OS Page Cache is spare physical RAM automatically used by the kernel to cache recently read and written disk file blocks, enabling repeated file reads to be served at RAM speed instead of slow SSD/HDD speed."
  },
  {
    id: 52,
    topic: "I/O Models & Zero-Copy",
    question: "When `write()` returns success in Linux, is your data guaranteed to be safely stored on the physical SSD?",
    answer: "No! Standard buffered `write()` only copies bytes into the volatile kernel Page Cache in RAM and returns immediately. To guarantee durability against power loss, an application (like a database) must explicitly call `fsync()` or `fdatasync()`."
  },
  {
    id: 53,
    topic: "I/O Models & Zero-Copy",
    question: "What is Direct I/O (`O_DIRECT`), and why do some databases use it?",
    answer: "`O_DIRECT` bypasses the OS Page Cache and transfers bytes directly between application memory and disk. Databases like MySQL InnoDB use it because they manage their own specialized buffer pool and want to avoid wasting RAM double-caching the same pages."
  },
  {
    id: 54,
    topic: "I/O Models & Zero-Copy",
    question: "Why does Blocking Thread-per-Connection I/O struggle at 10,000+ concurrent connections (the C10K problem)?",
    answer: "Spawning 10,000 OS threads consumes gigabytes of stack memory and kernel bookkeeping structures and triggers heavy CPU context-switching overhead—even when most sockets are just sitting idle waiting for network packets."
  },
  {
    id: 55,
    topic: "I/O Models & Zero-Copy",
    question: "What happens when you call `read()` on a Non-Blocking (`O_NONBLOCK`) socket that has no data yet?",
    answer: "Instead of putting the thread to sleep, `read()` returns `-1` immediately with `errno` set to `EAGAIN` or `EWOULDBLOCK`, telling the application to try again later when the socket is ready."
  },
  {
    id: 56,
    topic: "I/O Models & Zero-Copy",
    question: "What is I/O Multiplexing (`select`, `poll`, `epoll`, `kqueue`)?",
    answer: "I/O Multiplexing lets a single thread monitor thousands of open sockets simultaneously by sleeping in the kernel until one or more sockets become readable or writable, then waking up to process only the active ones."
  },
  {
    id: 57,
    topic: "I/O Models & Zero-Copy",
    question: "Why is Linux `epoll` (and macOS/BSD `kqueue`) far superior to legacy `select()`?",
    answer: "`select()` has a hard 1,024 File Descriptor limit (`FD_SETSIZE`) and rescans every monitored FD in O(N) time on every call. `epoll` has no 1,024 cap and delivers only the ready sockets in O(1) time, scaling cleanly to 100,000+ connections."
  },
  {
    id: 58,
    topic: "I/O Models & Zero-Copy",
    question: "What is Linux `io_uring`?",
    answer: "`io_uring` is a modern Linux true asynchronous I/O interface using shared lock-free memory ring buffers (Submission Queue and Completion Queue) between User Space and Kernel Space, enabling batched disk and network I/O with drastically fewer syscalls."
  },
  {
    id: 59,
    topic: "I/O Models & Zero-Copy",
    question: "What is DMA (Direct Memory Access)?",
    answer: "DMA is dedicated hardware capability allowing devices like NVMe SSDs and Network Cards (NICs) to read and write RAM directly without forcing the CPU to copy every byte through CPU registers."
  },
  {
    id: 60,
    topic: "I/O Models & Zero-Copy",
    question: "How does Zero-Copy (`sendfile()`) accelerate static file servers and message brokers like Kafka?",
    answer: "Instead of copying file data from Kernel Page Cache -> User Space -> Kernel Socket Buffer -> NIC (4 copies, 4 mode switches), `sendfile()` streams bytes straight from the Page Cache to the NIC via scatter-gather DMA with zero CPU payload copies."
  },

  // 61-70: IPC, Signals, Zombies & Daemons
  {
    id: 61,
    topic: "IPC, Signals & Daemons",
    question: "Why do processes need Inter-Process Communication (IPC) mechanisms?",
    answer: "Because Virtual Memory strictly isolates each process's address space, two processes cannot read each other's variables directly—they must use OS-sanctioned IPC channels like pipes, Unix domain sockets, or shared memory."
  },
  {
    id: 62,
    topic: "IPC, Signals & Daemons",
    question: "How does an Anonymous Pipe (`|`) differ from a Named Pipe (FIFO)?",
    answer: "An anonymous pipe exists only in kernel memory between related processes (like a shell parent and piped child commands). A Named Pipe (FIFO) created via `mkfifo` has a path on the filesystem so any two unrelated processes can open and communicate through it."
  },
  {
    id: 63,
    topic: "IPC, Signals & Daemons",
    question: "Why are Unix Domain Sockets faster than TCP `127.0.0.1` loopback connections on the same host?",
    answer: "Unix Domain Sockets exchange data directly through kernel buffers addressed by a filesystem path (e.g., `/var/run/docker.sock`), completely skipping TCP/IP header framing, routing lookups, congestion control, and checksum overhead."
  },
  {
    id: 64,
    topic: "IPC, Signals & Daemons",
    question: "What is POSIX Shared Memory, and what extra responsibility does it require?",
    answer: "Shared memory (`shm_open` + `mmap`) maps the exact same physical RAM pages into two or more processes for zero-copy, RAM-speed communication. Because the kernel does not serialize access automatically, the processes must coordinate reads/writes using mutexes, semaphores, or atomic operations."
  },
  {
    id: 65,
    topic: "IPC, Signals & Daemons",
    question: "What is the difference between `SIGTERM` (15) and `SIGKILL` (9)?",
    answer: "`SIGTERM` is a polite shutdown request that a process can catch in a signal handler to drain active requests, flush logs, and close databases cleanly. `SIGKILL` is an unstoppable kernel termination that kills the process instantaneously with zero cleanup."
  },
  {
    id: 66,
    topic: "IPC, Signals & Daemons",
    question: "What POSIX signals do `Ctrl+C` and `SIGHUP` correspond to?",
    answer: "Pressing `Ctrl+C` sends `SIGINT` (signal 2) to the foreground process group. `SIGHUP` (signal 1, originally terminal hangup) is conventionally caught by production daemons like Nginx to reload configuration files without dropping connections."
  },
  {
    id: 67,
    topic: "IPC, Signals & Daemons",
    question: "What is a Zombie process (`STAT = Z`), and how do you get rid of it?",
    answer: "A zombie is a child process that has already terminated and released its RAM, but its PID and exit code remain in the kernel process table because its parent hasn't called `wait()`/`waitpid()`. You cannot `kill -9` a zombie—you must signal, fix, or restart its parent process so it gets reaped."
  },
  {
    id: 68,
    topic: "IPC, Signals & Daemons",
    question: "What is an Orphan process, and why is it normally harmless?",
    answer: "An orphan is a still-running child process whose parent exited first. The kernel automatically re-parents orphans to PID 1 (`systemd` or a subreaper), which cleanly reaps them when they eventually finish."
  },
  {
    id: 69,
    topic: "IPC, Signals & Daemons",
    question: "What is a Daemon process?",
    answer: "A daemon is a long-running background service detached from any interactive terminal—such as `sshd`, `nginx`, `postgresql`, or `dockerd`—typically started and supervised by `systemd` (Linux) or `launchd` (macOS)."
  },
  {
    id: 70,
    topic: "IPC, Signals & Daemons",
    question: "How do Unix exit codes encode termination by a POSIX signal?",
    answer: "Shells and container runtimes report signal-terminated processes as `128 + signal_number`. For example, `SIGKILL` (9) produces exit code `137`, `SIGSEGV` (11) produces `139`, and unhandled `SIGTERM` (15) produces `143`."
  },

  // 71-80: Boot Process, Environment Variables & Dynamic Linking
  {
    id: 71,
    topic: "Boot, Env & Linking",
    question: "Trace the five high-level stages of a Linux machine boot sequence.",
    answer: "1) Power-On & UEFI/BIOS firmware (POST + Secure Boot), 2) Bootloader (GRUB2 / systemd-boot) loading kernel + `initramfs`, 3) OS Kernel initialization & mounting root `/`, 4) PID 1 (`systemd`) launching system services and networking, 5) Login prompt / user shell."
  },
  {
    id: 72,
    topic: "Boot, Env & Linking",
    question: "What is `initramfs` during Linux boot?",
    answer: "`initramfs` is a tiny temporary root filesystem loaded into RAM by the bootloader containing essential storage/encryption/NVMe kernel drivers needed to mount the real root filesystem on disk."
  },
  {
    id: 73,
    topic: "Boot, Env & Linking",
    question: "How do environment variables behave when a parent process spawns a child process?",
    answer: "The child receives a private copy of the parent's exported environment variables at `fork`/`exec` time. Changes made inside the child process never propagate backward to the parent."
  },
  {
    id: 74,
    topic: "Boot, Env & Linking",
    question: "In Bash/Zsh, what is the difference between `PORT=8080` and `export PORT=8080`?",
    answer: "`PORT=8080` defines a shell-local variable visible only inside the current shell script/session. `export PORT=8080` marks it for inheritance so every child program launched from that shell receives `PORT=8080`."
  },
  {
    id: 75,
    topic: "Boot, Env & Linking",
    question: "How does the shell resolve a command like `node` using the `PATH` variable?",
    answer: "The shell splits `PATH` on `:` (on Unix) and searches each directory strictly from left to right, executing the first matching executable file it finds. If no directory contains it, the shell returns exit code `127` (`command not found`)."
  },
  {
    id: 76,
    topic: "Boot, Env & Linking",
    question: "Why is putting `.` (the current directory) at the start of `PATH` a dangerous security flaw?",
    answer: "If you `cd` into a shared or untrusted directory (like `/tmp` or a cloned repo) containing a malicious script named `ls` or `git`, typing `ls` will execute the attacker's Trojan script instead of `/usr/bin/ls`."
  },
  {
    id: 77,
    topic: "Boot, Env & Linking",
    question: "Compare static linking vs dynamic (shared) linking.",
    answer: "Static linking copies library code directly into the executable at compile time—creating larger, self-contained binaries with zero runtime library dependencies. Dynamic linking loads shared files (`.so`/`.dylib`/`.dll`) at runtime—keeping binaries tiny, sharing one RAM copy across processes, and allowing OS-level security patching."
  },
  {
    id: 78,
    topic: "Boot, Env & Linking",
    question: "What are the shared library file extensions on Linux, macOS, and Windows?",
    answer: "Linux uses `.so` (Shared Object), macOS uses `.dylib` (Dynamic Library), and Windows uses `.dll` (Dynamic-Link Library)."
  },
  {
    id: 79,
    topic: "Boot, Env & Linking",
    question: "What is the ELF binary format?",
    answer: "ELF (Executable and Linkable Format) is the standard binary file format on Linux for executables, object files, shared libraries, and core dumps—organizing headers, `.text` code, `.data` globals, and dynamic linker metadata."
  },
  {
    id: 80,
    topic: "Boot, Env & Linking",
    question: "What command shows which shared libraries a Linux executable depends on?",
    answer: "`ldd <binary>` lists every required `.so` library and where the dynamic linker resolves it (on macOS the equivalent is `otool -L <binary>`)."
  },

  // 81-90: Virtualization, Containers, Namespaces & cgroups
  {
    id: 81,
    topic: "Virtualization & Containers",
    question: "What is the difference between a Type-1 and a Type-2 hypervisor?",
    answer: "A Type-1 (bare-metal) hypervisor runs directly on physical hardware (KVM, VMware ESXi, Hyper-V) for cloud-scale speed and isolation. A Type-2 (hosted) hypervisor runs as an app on top of an existing desktop OS (VirtualBox, Parallels)."
  },
  {
    id: 82,
    topic: "Virtualization & Containers",
    question: "Are Linux containers lightweight Virtual Machines? Explain clearly.",
    answer: "No! Unlike VMs—which each boot a full separate Guest OS kernel—a Linux container is simply an ordinary host Linux process running on the shared host kernel, isolated in visibility by Namespaces, resource-capped by cgroups, and layered via OverlayFS."
  },
  {
    id: 83,
    topic: "Virtualization & Containers",
    question: "What is the difference between Linux Namespaces and Linux cgroups?",
    answer: "Namespaces control what a process can SEE (its own PID tree, network interfaces, filesystem mount points, hostname, IPC, user IDs). cgroups (Control Groups) control how much physical hardware it can USE (RAM ceilings, CPU quotas, max PIDs, disk I/O)."
  },
  {
    id: 84,
    topic: "Virtualization & Containers",
    question: "What does the PID namespace do inside a Docker container?",
    answer: "It gives the containerized application its own isolated process numbering starting at PID 1 so it cannot see or signal host processes—even though on the host machine `ps aux` shows it as a normal PID like 18492."
  },
  {
    id: 85,
    topic: "Virtualization & Containers",
    question: "How does OverlayFS allow 20 containers to share the same base image without duplicating disk space?",
    answer: "OverlayFS mounts the image's read-only layers (`lowerdir`) shared across all 20 containers beneath a tiny per-container writable layer (`upperdir`). Writes trigger Copy-on-Write (CoW), copying only modified files into that container's writable layer."
  },
  {
    id: 86,
    topic: "Virtualization & Containers",
    question: "Why does Docker Desktop need to run a Linux VM on macOS and Windows laptops?",
    answer: "Because Linux containers rely directly on Linux kernel features (Namespaces, cgroups, OverlayFS). Neither macOS (XNU kernel) nor Windows (NT kernel) natively runs Linux container binaries, so Docker Desktop boots a lightweight Linux VM behind the scenes."
  },
  {
    id: 87,
    topic: "Virtualization & Containers",
    question: "What happens when a container exceeds its cgroup `memory.max` limit?",
    answer: "The Linux kernel's OOM (Out-Of-Memory) Killer immediately terminates the offending process inside that cgroup with unstoppable `SIGKILL` (signal 9), reporting `OOMKilled` with exit code `137` while leaving other containers and the host OS safe."
  },
  {
    id: 88,
    topic: "Virtualization & Containers",
    question: "Why do containers start in milliseconds whereas traditional VMs take seconds?",
    answer: "A VM must emulate hardware, run a bootloader, initialize a full guest kernel, and launch system services. Starting a container simply calls `clone()` with namespace flags and executes the app binary—just like launching any normal Linux process."
  },
  {
    id: 89,
    topic: "Virtualization & Containers",
    question: "Why do multi-tenant serverless platforms like AWS Lambda use Firecracker microVMs instead of raw containers?",
    answer: "Because standard containers share a single host Linux kernel, a kernel zero-day could allow a hostile tenant to escape to the host. MicroVMs give every tenant hardware-virtualized isolation with its own minimal kernel while still booting in ~125 ms."
  },
  {
    id: 90,
    topic: "Virtualization & Containers",
    question: "What is the role of the User Namespace in container security?",
    answer: "The User Namespace maps UID 0 (`root`) inside the container to a harmless, unprivileged UID (like 100000) on the host—limiting damage if an attacker breaks out of the container."
  },

  // 91-100: OS Observability, Diagnostics & Troubleshooting
  {
    id: 91,
    topic: "OS Observability & Diagnostics",
    question: "What do the three numbers in Linux `load average: 4.50, 3.10, 1.80` represent?",
    answer: "They are the 1-minute, 5-minute, and 15-minute exponentially weighted averages of tasks either runnable (waiting for/using CPU) or in uninterruptible disk-I/O sleep (`D` state). Always compare them against your machine's CPU core count."
  },
  {
    id: 92,
    topic: "OS Observability & Diagnostics",
    question: "Is a load average of 4.00 bad?",
    answer: "It depends entirely on core count! On a 1-core server, 4.00 means severe overload (3 tasks waiting in line). On an 8-core server, 4.00 means the machine is only ~50% utilized with comfortable headroom."
  },
  {
    id: 93,
    topic: "OS Observability & Diagnostics",
    question: "What does high `%wa` (iowait) in `top` indicate?",
    answer: "High `%wa` means CPU cores are sitting idle specifically waiting for slow disk or storage I/O operations to complete—commonly caused by saturated SSD/EBS IOPS, massive unindexed database reads, or swap thrashing."
  },
  {
    id: 94,
    topic: "OS Observability & Diagnostics",
    question: "Why is it completely normal when `free -h` shows very little `free` RAM on a Linux server?",
    answer: "Linux intentionally uses spare RAM as the OS Page Cache (`buff/cache`) to accelerate disk reads and releases it immediately whenever apps need memory. Always monitor the `available` column—not `free`!"
  },
  {
    id: 95,
    topic: "OS Observability & Diagnostics",
    question: "Explain the difference between VSZ, RSS, and PSS memory metrics.",
    answer: "VSZ is total virtual address space reserved (often huge and misleading). RSS is actual physical RAM currently mapped to the process (but double-counts shared libraries across processes). PSS divides shared library pages proportionally among sharing processes so summing PSS equals true total app RAM."
  },
  {
    id: 96,
    topic: "OS Observability & Diagnostics",
    question: "What is the difference between `df -h` and `df -i`?",
    answer: "`df -h` reports disk block (byte) usage and free gigabytes per mounted filesystem. `df -i` reports **inode** usage—critical when millions of tiny files exhaust all inodes even though gigabytes of space remain free."
  },
  {
    id: 97,
    topic: "OS Observability & Diagnostics",
    question: "How do you diagnose which process is already listening on port 8080 (`EADDRINUSE`)?",
    answer: "Run `ss -tulnp | grep :8080` (or `lsof -i :8080`) to immediately reveal the exact PID, process name, and address bound to port 8080."
  },
  {
    id: 98,
    topic: "OS Observability & Diagnostics",
    question: "How do you find deleted files that are still secretly consuming disk space?",
    answer: "Run `lsof +L1` (files with link count < 1). It lists every unlinked `(deleted)` file still held open by a running process's File Descriptor—so you know which daemon to reload or restart to reclaim the space."
  },
  {
    id: 99,
    topic: "OS Observability & Diagnostics",
    question: "How can you confirm whether the Linux kernel OOM Killer terminated a mysteriously vanished process?",
    answer: "Check the kernel ring buffer with `dmesg -T | grep -iE 'oom|killed'` (or `journalctl -k | grep -i oom`), which logs the exact timestamp, killed PID, process name, and RSS usage."
  },
  {
    id: 100,
    topic: "OS Observability & Diagnostics",
    question: "What does `%st` (Steal Time) in `top` mean on a cloud VM?",
    answer: "Steal time is the percentage of time your virtual CPU wanted to run code, but the cloud hypervisor gave the physical CPU core to another VM or throttled your instance (for example, after exhausting AWS T-series CPU burst credits)."
  }
];

module.exports = computerOsBasic;
