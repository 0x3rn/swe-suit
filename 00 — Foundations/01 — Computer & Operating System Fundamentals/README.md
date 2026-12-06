# Module 01 — Computer & Operating System Fundamentals

A 100% self-contained, plain-English, zero-setup learning hub covering how real computers and operating systems execute, isolate, store, network, containerize, and diagnose modern software.

## Quick Start (Zero Dependencies)

1. Open **`index.html`** directly in any modern browser (Chrome, Edge, Firefox, Safari) — everything works offline via `file://` with zero build steps or external CDNs.
2. Follow Lessons **1 through 10** sequentially inside `01 — Core Lessons/`. Every lesson includes plain-English explanations, analogies, ASCII diagrams, production pitfalls, and an interactive in-browser simulator.
3. Reinforce your mastery inside `02 — Practice & Challenges/interactive-os-challenges.html` (20-Question Mastery Quiz, 10-Level OS Production Incident Hunt, and Live `chmod` + Server Resource & Memory Budget Calculator).
4. Review all **200 interview Q&As** in `03 — Interview Prep/`:
   - `1. ComputerOsBasic.js` (Questions 1–100: Core foundations)
   - `2. ComputerOsAdvanced.js` (Questions 101–200: Senior/SRE/Production internals)

## Recommended Learning Path

| Step | Resource | Core Focus | Interactive Simulator |
| :--- | :--- | :--- | :--- |
| 01 | `1. cpuArchitectureRegistersCoresAndExecutionCycle.html` | Fetch-Decode-Execute, ALU, registers, clock vs IPC, cores/SMT, x86-64 vs ARM64 | CPU Cycle & Core Throughput Simulator |
| 02 | `2. memoryHierarchyCacheRamVirtualMemoryAndPaging.html` | L1/L2/L3 caches, 64B cache lines, locality, virtual memory, MMU, page tables, TLB, page faults & swap thrashing | Memory Latency, TLB & Locality Simulator |
| 03 | `3. operatingSystemKernelUserSpaceAndSystemCalls.html` | Monolithic vs microkernel, Ring 0 vs Ring 3, syscalls, vDSO, interrupts, context switches | Ring 3 &harr; Ring 0 Syscall & `strace` Tracer |
| 04 | `4. processesThreadsSchedulingAndConcurrency.html` | Process memory layout, PCB, threads, preemptive scheduling (RR/CFS/EEVDF), race conditions, mutexes, semaphores, deadlocks | Round-Robin Scheduler & Deadlock Arena |
| 05 | `5. filesystemsInodesPermissionsAndStorageInternals.html` | Inodes, hard links vs symlinks, POSIX `rwx`/`chmod`/`chown`/`umask`, ext4/APFS/NTFS journaling, FDs & `ulimit -n` | POSIX `chmod` & `umask` Calculator |
| 06 | `6. ioModelsBlockingNonBlockingAsyncAndZeroCopy.html` | Buffered vs `O_DIRECT`, Page Cache, `fsync()`, blocking/non-blocking, `select`/`poll`/`epoll`/`kqueue`/`io_uring`, DMA & `sendfile()` | I/O Model & Zero-Copy Comparator |
| 07 | `7. interProcessCommunicationSignalsAndDaemons.html` | Pipes, FIFOs, Unix domain sockets, shared memory, POSIX signals (`SIGTERM`/`SIGKILL`/`SIGHUP`), zombies, orphans, `systemd` | Signal & Graceful Shutdown Simulator |
| 08 | `8. bootProcessEnvironmentVariablesAndDynamicLinking.html` | UEFI &rarr; GRUB &rarr; Kernel &rarr; PID 1, env inheritance, `PATH` shadowing, static vs dynamic libraries, ELF, `glibc` vs `musl` | `PATH` Resolution & Env Inheritance Lab |
| 09 | `9. virtualizationContainersNamespacesAndCgroups.html` | Type-1/Type-2 hypervisors vs Linux containers (`namespaces` + `cgroups v2` + `OverlayFS`), OOM Killer (Exit 137) | VM vs Container Isolation & OOM Inspector |
| 10 | `10. osObservabilityDiagnosticsAndTroubleshooting.html` | Load averages, `%wa`/`%st`, VSZ/RSS/PSS, Page Cache, `EMFILE`, OOM, zombies, inodes, `top`/`ps`/`lsof`/`strace`/`df`/`du` | 5-Incident Production OS Triage Drill |

## Folder Layout

```text
01 — Computer & Operating System Fundamentals/
├── index.html                                         # Visual hub dashboard
├── README.md                                          # Overview & study roadmap
├── AUDIT.md                                           # 100% syllabus verification matrix
├── 01 — Core Lessons/
│   ├── os-styles.css                                  # Deep Navy / Steel Blue responsive design system
│   ├── 1. cpuArchitectureRegistersCoresAndExecutionCycle.html
│   ├── 2. memoryHierarchyCacheRamVirtualMemoryAndPaging.html
│   ├── 3. operatingSystemKernelUserSpaceAndSystemCalls.html
│   ├── 4. processesThreadsSchedulingAndConcurrency.html
│   ├── 5. filesystemsInodesPermissionsAndStorageInternals.html
│   ├── 6. ioModelsBlockingNonBlockingAsyncAndZeroCopy.html
│   ├── 7. interProcessCommunicationSignalsAndDaemons.html
│   ├── 8. bootProcessEnvironmentVariablesAndDynamicLinking.html
│   ├── 9. virtualizationContainersNamespacesAndCgroups.html
│   └── 10. osObservabilityDiagnosticsAndTroubleshooting.html
├── 02 — Practice & Challenges/
│   └── interactive-os-challenges.html                 # 3-tab offline arcade (Quiz, Traps, Calculators)
└── 03 — Interview Prep/
    ├── 1. ComputerOsBasic.js                          # 100 Basic Q&As (IDs 1–100)
    └── 2. ComputerOsAdvanced.js                       # 100 Advanced Q&As (IDs 101–200)
```

## Studying Interview Prep via Node.js

You can inspect or quiz yourself on the 200 Q&As directly from any terminal with Node.js:

```powershell
node -e "const basic = require('./03 — Interview Prep/1. ComputerOsBasic.js'); console.log(basic.length, basic[0]);"
node -e "const adv = require('./03 — Interview Prep/2. ComputerOsAdvanced.js'); console.log(adv.length, adv[0]);"
```
