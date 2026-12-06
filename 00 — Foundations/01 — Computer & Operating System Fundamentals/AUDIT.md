# Module 01 — Syllabus Coverage & Quality Audit

**Module:** `01 — Computer & Operating System Fundamentals`  
**Theme:** Deep Navy / Steel Blue (`#1e3a5f`, `#2563eb`, `#1d4ed8`)  
**Status:** 100% Complete & Verified

## 1. Deliverable Inventory

| Deliverable | Path | Status |
| :--- | :--- | :--- |
| Hub Dashboard | `index.html` | Complete |
| Module README | `README.md` | Complete |
| Syllabus Audit | `AUDIT.md` | Complete |
| Shared Stylesheet | `01 — Core Lessons/os-styles.css` | Complete |
| 10 Core Lessons + 10 Interactive Labs | `01 — Core Lessons/1..10.*.html` | Complete |
| 3-Tab Offline Practice Arcade | `02 — Practice & Challenges/interactive-os-challenges.html` | Complete |
| Basic Interview Bank (100 Q&As, IDs 1–100) | `03 — Interview Prep/1. ComputerOsBasic.js` | Complete |
| Advanced Interview Bank (100 Q&As, IDs 101–200) | `03 — Interview Prep/2. ComputerOsAdvanced.js` | Complete |

## 2. 100% Domain Coverage Matrix

| Domain | Required Concepts | Lesson | Interactive Lab | Arcade Coverage | Interview Q&As |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. CPU Architecture** | Fetch-Decode-Execute, ALU, registers (`PC`/`IR`/`SP`/`FLAGS`), clock speed vs IPC, pipelining & branch prediction, physical cores vs SMT/Hyper-Threading, x86-64 vs ARM64, false sharing, SIMD, NUMA | Lesson 1 | CPU Cycle & Core Throughput Simulator | Quiz Q1–Q3, Trap #8 | Q1–10, Q101–110 |
| **2. Memory Hierarchy & Paging** | L1/L2/L3 SRAM caches, 64B cache lines, spatial & temporal locality, DRAM vs NVMe vs HDD latency, virtual memory, MMU, multi-level page tables, TLB, minor vs major page faults, swap thrashing, Huge Pages, CoW | Lesson 2 | Memory Latency, TLB & Locality Simulator | Quiz Q4–Q6 | Q11–20, Q111–120 |
| **3. Kernel, User Space & Syscalls** | Monolithic vs microkernel vs hybrid, Ring 0 vs Ring 3, `open`/`read`/`write`/`fork`/`execve`/`mmap`/`epoll_wait`, vDSO, hardware interrupts, traps, exceptions, context switches, `seccomp`, eBPF, futex | Lesson 3 | Ring 3 &harr; Ring 0 Syscall & `strace` Tracer | Quiz Q7–Q8 | Q21–30, Q121–130 |
| **4. Processes, Threads & Concurrency** | Text/Data/Heap/Stack layout, PCB (`task_struct`), threads sharing address space vs private stacks, process states, preemptive scheduling (RR, CFS/EEVDF), race conditions, mutexes, semaphores, spinlocks, Coffman's 4 deadlock conditions & lock ordering | Lesson 4 | Round-Robin Scheduler & Deadlock Simulator | Quiz Q9–Q10, Trap #7 | Q31–40, Q131–140 |
| **5. Filesystems, Inodes & Permissions** | Superblock, inodes, directory entries, hard links vs symlinks, POSIX `rwx` octal (`755`/`644`/`600`/`1777`), `chmod`/`chown`/`umask`, SetUID/SetGID/Sticky, ext4/APFS/NTFS journaling & CoW, FDs (`0/1/2`), `ulimit -n`, `EMFILE` | Lesson 5 | POSIX `chmod` & `umask` Calculator | Quiz Q11–Q13, Traps #1, #2, #5, #6, Calc Utility A | Q41–50, Q141–150 |
| **6. I/O Models & Zero-Copy** | Buffered vs `O_DIRECT`, OS Page Cache, dirty pages, `fsync()`/`fdatasync()`, blocking vs non-blocking (`EAGAIN`), `select`/`poll`/`epoll`/`kqueue`, `io_uring`, DMA, Zero-Copy `sendfile()`/`splice()`, kTLS | Lesson 6 | I/O Model & Zero-Copy Comparator | Quiz Q14–Q16 | Q51–60, Q151–160 |
| **7. IPC, Signals & Daemons** | Anonymous pipes, named pipes (FIFOs), Unix domain sockets, POSIX shared memory, signals (`SIGHUP`/`SIGINT`/`SIGKILL`/`SIGTERM`/`SIGPIPE`/`SIGCHLD`), graceful shutdown, zombies (`Z`) vs orphans, PID 1, `systemd` | Lesson 7 | Signal & Graceful Shutdown Simulator | Quiz Q17, Traps #3, #9 | Q61–70, Q161–170 |
| **8. Boot, Env & Dynamic Linking** | UEFI/BIOS &rarr; GRUB &rarr; Kernel + `initramfs` &rarr; PID 1 (`systemd`), env inheritance (`export`), `PATH` resolution & shadowing, static vs dynamic libraries (`.so`/`.dylib`/`.dll`), ELF format, PLT/GOT, `glibc` vs `musl` | Lesson 8 | `PATH` Resolution & Env Inheritance Lab | Quiz Q18 | Q71–80, Q171–180 |
| **9. Virtualization & Containers** | Type-1 vs Type-2 hypervisors vs Linux containers (host processes with Namespaces + cgroups v2 + OverlayFS), capabilities, `seccomp`, OOM Killer (`oom_score_adj`, Exit Code 137), Firecracker microVMs | Lesson 9 | VM vs Container Namespace & OOM Inspector | Quiz Q19–Q20, Trap #4 | Q81–90, Q181–190 |
| **10. OS Observability & Triage** | Load averages (`1m/5m/15m`) vs cores, `%us/%sy/%wa/%st`, VSZ/RSS/PSS, `free -h` `available` vs Page Cache, diagnosing `EMFILE`, OOM kills (`dmesg`), zombies, inode exhaustion (`df -i`), deleted-open files (`lsof +L1`), `top`/`ps`/`vmstat`/`iostat`/`ss`/`strace` | Lesson 10 | 5-Incident Production OS Triage Drill | Trap #10, Calc Utility B | Q91–100, Q191–200 |

## 3. Automated Quality Checks Enforced

- **12 HTML pages** (`index.html` + 10 core lessons + Offline Arcade): valid `<!DOCTYPE html>`, `<html lang="en">`, `<meta charset="UTF-8">`, `<title>`, and balanced `<style>` braces.
- **1 CSS file** (`os-styles.css`): balanced `{}` braces.
- **11 inline `<script>` blocks** (10 lessons + Arcade): syntax-verified via `new Function(...)` in Node.js.
- **0 broken relative links** across every `<a href>` and `<link href>` tag.
- **200 interview Q&As** (`1..100` and `101..200`): loaded via `require()`, verified sequential IDs and non-empty `topic`, `question`, and `answer` fields.
