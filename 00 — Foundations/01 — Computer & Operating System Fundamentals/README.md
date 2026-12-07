# Computer &amp; Operating System Fundamentals

Module 01 of the Foundations track. The module explains how a computer executes a program and how an operating system turns that hardware into processes, files, I/O, and isolated containers. It is written for a reader who writes software but has not studied hardware or operating systems formally.

## 1. Scope

The module covers:

- the processor, its registers, and the fetch/decode/execute cycle;
- the memory hierarchy, caches, virtual memory, paging, and the TLB;
- the kernel, privilege levels, system calls, interrupts, and exceptions;
- processes, threads, scheduling, and synchronization;
- filesystems, inodes, links, permissions, and storage;
- blocking, non-blocking, asynchronous, and zero-copy I/O;
- inter-process communication, signals, zombies, and daemons;
- the boot sequence, environment variables, and dynamic linking;
- virtualization, Linux namespaces, cgroups, and containers;
- a diagnostic method and the meaning of common Linux metrics.

It does **not** cover kernel development, writing device drivers, distributed systems, or capacity planning beyond the definitions needed for diagnosis.

## 2. Prerequisites

- Ability to read a program in a language such as JavaScript, Python, Go, or C.
- Familiarity with a command-line shell. Commands in the lessons are shown for Linux unless another system is named.
- No prior hardware or operating-system knowledge. Each term is defined on first use.

## 3. Files

```
index.html                     Module overview and lesson index
README.md                      This guide
AUDIT.md                       Rewrite status, corrections, and checks
PROJECT.md                     Acceptance criteria and an optional lab project
01 — Core Lessons/             Ten lessons and os-styles.css
02 — Practice & Challenges/    Practice arcade (quiz, incidents, calculators)
03 — Interview Prep/           Two 100-question banks in JavaScript data files
```

The lessons and labs are static HTML and run from `file://` without a build step. The practice and interview files are self-contained.

## 4. Study order

| Lesson | Topic | Lab |
|---|---|---|
| 1 | CPU architecture, registers, cores, execution cycle | Instruction step-through and throughput model |
| 2 | Memory hierarchy, cache, virtual memory, paging | TLB/page-fault simulator and locality comparison |
| 3 | Kernel, user space, system calls | Syscall trace and privilege-level walkthrough |
| 4 | Processes, threads, scheduling, concurrency | Round-robin model and deadlock demonstration |
| 5 | Filesystems, inodes, permissions, storage | `chmod` and `umask` calculator |
| 6 | I/O models and zero-copy | I/O architecture comparison |
| 7 | IPC, signals, daemons | Signal and graceful-shutdown simulation |
| 8 | Boot, environment variables, dynamic linking | `PATH` resolution and environment inheritance |
| 9 | Virtualization, containers, namespaces, cgroups | Namespace toggles and cgroup OOM simulation |
| 10 | Observability, diagnostics, troubleshooting | Five-incident triage drill |

Read Lessons 1 and 2 before Lesson 3, and Lesson 3 before Lesson 4. Lessons 5 through 9 can be read in order after Lesson 4. Lesson 10 assumes all earlier lessons.

## 5. Source documentation

The lessons cite the following primary sources. The URLs are listed again in each lesson's References section.

| Area | Source |
|---|---|
| System calls, signals, files, I/O | Linux man-pages project, `man7.org/linux/man-pages` |
| Paging, privilege levels, system calls | Intel 64 and IA-32 Architectures Software Developer's Manuals |
| Exception levels, translation, memory model | Arm Architecture Reference Manual for A-profile architecture |
| Processes, scheduling, paging, files, I/O | *Operating Systems: Three Easy Pieces* (OSTEP) |
| Scheduling implementation | Linux kernel documentation (`docs.kernel.org`) |
| cgroups, namespaces, OverlayFS | Linux kernel documentation and man-pages |
| CPU, memory, and event-loop glossary entries | MDN Web Docs |

**Version note.** The rewrite was checked against the current man-pages, kernel, and architecture documentation available at the time of writing (2026). Exact section numbers and kernel versions change; the claim in a lesson should be re-checked against the linked page for the kernel or distribution in use. The module does not pin a man-pages release.

Where a lesson simplifies a mechanism, the text states the simplification. For example, the four-stage instruction cycle is a teaching model; real cores overlap and reorder stages, and Lesson 1 says so.

## 6. Coverage matrix

| Topic | Primary lesson |
|---|---|
| CPU execution and registers | 1 |
| Clock, IPC, cores, SMT, vCPU | 1 |
| x86-64 and ARM64 instruction sets | 1 |
| Cache levels, cache lines, locality, coherence | 2 |
| Virtual memory, page tables, TLB | 2 |
| Page faults, swap, overcommit, thrashing | 2 |
| Privilege levels and kernel responsibilities | 3 |
| System calls, `errno`, vDSO, `strace` | 3 |
| Interrupts, exceptions, kernel designs | 3 |
| Process lifecycle, `fork`, `execve`, `wait` | 4 |
| Threads and shared resources | 4 |
| Scheduling, nice, CFS, EEVDF, deadlock | 4 |
| Filesystem abstraction and mounts | 5 |
| Inodes, hard links, symbolic links | 5 |
| File descriptors and open file descriptions | 5 |
| Permission bits, `umask`, special bits, capabilities | 5 |
| Journaling, TRIM, durability | 5 |
| Page cache, DMA, `fsync`, `O_DIRECT` | 6 |
| Blocking, non-blocking, readiness, completion | 6 |
| `select`, `poll`, `epoll`, `kqueue`, `io_uring` | 6 |
| `sendfile`, `splice`, `mmap`, zero-copy | 6 |
| Pipes, FIFOs, sockets, shared memory | 7 |
| Signals, handlers, `SIGTERM` and `SIGKILL` | 7 |
| Zombies, orphans, process groups | 7 |
| Daemonization and systemd services | 7 |
| UEFI, bootloaders, initramfs, PID 1 | 8 |
| Environment variables and `PATH` | 8 |
| ELF, static and dynamic linking, loader, ASLR | 8 |
| Hypervisors and virtual machines | 9 |
| Namespaces and cgroups v2 | 9 |
| Container images, OverlayFS, OOM 137 | 9 |
| Load average, CPU time categories | 10 |
| Memory metrics, PSI, OOM diagnosis | 10 |
| Inode and open-file diagnosis | 10 |
| `EMFILE` versus `ENFILE`; tracing tools | 10 |

## 7. Known gaps

- The module does not teach writing a scheduler, a filesystem, or a kernel module.
- Architecture details are presented at the level needed to understand operating-system behaviour. Cycle-level microarchitecture, speculative-execution side channels, and vendor-specific extensions are out of scope.
- macOS and Windows are mentioned only where they differ from Linux; there is no separate macOS or Windows track.
- The labs are simplified simulations. They are teaching aids, not emulators, and their numbers are illustrative.
- The practice arcade and interview banks were not rewritten in this pass. They may contain older phrasing and unverified claims.
- The optional project in `PROJECT.md` requires a Linux host; it has no starter code or automated test runner in this repository.

## 8. Verification performed

During the rewrite:

- a local structure check counted lesson sections, References, and Review questions, and checked for placeholder or broken markup;
- every inline `<script>` in the lessons was extracted and checked with `node --check`;
- the interactive labs and their element IDs, scripts, styles, and navigation links were preserved.

The following were **not** run:

- the platform build, `content-index.json` generation, or the platform test suite;
- browser automation or a link sweep;
- an HTTP or DNS check of every external URL.

The rewrite therefore verifies structure and script syntax, not rendering in a browser or the availability of external links. See `AUDIT.md` for the detailed record.
