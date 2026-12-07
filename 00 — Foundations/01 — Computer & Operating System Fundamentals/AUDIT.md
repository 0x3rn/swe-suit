# Audit record: Module 01 rewrite

This document records what was rewritten in the Computer &amp; Operating System Fundamentals module, which claims were corrected, which checks were run, and what remains unverified. It is not a certification of complete coverage. It supersedes the previous audit file, which claimed coverage that the rewrite did not re-verify.

## 1. Scope of the rewrite

Rewritten:

- `index.html`;
- all ten lessons in `01 — Core Lessons/`;
- `README.md`;
- `AUDIT.md` (this file);
- `PROJECT.md` (new).

Not rewritten:

- `01 — Core Lessons/os-styles.css` — unchanged.
- `02 — Practice & Challenges/interactive-os-challenges.html` — unchanged; it may still contain older phrasing and claims that the lessons no longer make.
- `03 — Interview Prep/1. ComputerOsBasic.js` and `2. ComputerOsAdvanced.js` — unchanged; they may contain claims that the lessons do not teach or that were corrected in the lessons.

No file outside the module directory was modified. The platform build, content index generation, and platform tests were not run.

## 2. Method

1. Read `_PLATFORM/CONTENT_STANDARD.md` and the exemplar lesson from the Frontend Performance module.
2. Read the existing lesson, index, README, and audit for this module.
3. Rewrote the prose for each lesson in a neutral documentation voice, defining each term before using it.
4. Preserved each lesson's interactive lab markup and inline script. Element IDs, controls, layout classes, and navigation links were kept. Text strings inside labs were edited only to remove exclamation marks and a small amount of informal or hyperbolic wording; no control flow, data, or ID was changed.
5. Added a References section and eight review questions to every lesson.
6. Rewrote the module index, README, audit, and project brief to match the new content.
7. Ran a lightweight local structure check, a relative-link check, and `node --check` on each inline script.

## 3. Claim corrections

The following oversimplifications or errors were corrected in the lessons.

| Topic | Previous implication | Corrected statement |
|---|---|---|
| Pipeline depth | A single fixed penalty/low fixed stage count. | Pipeline depth and misprediction penalty are design-dependent; no fixed number is universal. |
| SMT | Two threads on one core approach a 2× speedup. | SMT shares execution units; reported gains vary and are often modest. |
| vCPU | A vCPU is always half a physical core. | The mapping depends on the provider and instance type; check provider documentation. |
| Virtual memory | Virtual memory and swap are near-synonyms. | Virtual memory is the address-space abstraction; swap is one backing store for evicted pages. |
| Page size | Pages are always 4&nbsp;KiB. | 4&nbsp;KiB is common, but ARM64 supports 4/16/64&nbsp;KiB base pages and huge pages exist. |
| Page-table walk | A TLB miss always reads RAM. | Page-table entries are cached; a walk's cost depends on cache state. |
| TLB | A TLB hit is free. | It is much cheaper than a walk but still a cache with finite capacity and associativity. |
| System call | A system call is a context switch. | It is a mode switch. A context switch may follow if the call blocks. |
| vDSO | All clock calls avoid the kernel. | Only selected read-only operations are served by the vDSO; the set is kernel- and clock-dependent. |
| Scheduling | Linux scheduling is "CFS". | CFS was used from 2007; Linux 6.6 replaced it with EEVDF. Older kernels still use CFS. |
| Processes and threads | Threads are a separate kernel object type. | Linux creates tasks with `clone()` flags; user threads share the address space and file table. |
| `fork` | `fork` copies all memory. | Copy-on-write defers page copies; writing to pages still incurs the cost. |
| Inode | An inode contains the file name. | Names live in directory entries; the inode holds metadata and data-block locations. |
| Permissions | `chmod 777` is a general fix. | It grants write access to every local user and weakens the security boundary. |
| `umask` | `umask` affects existing files. | It applies only when a file or directory is created. |
| Journaling | Journaling protects data and replaces backups. | Journaling protects filesystem metadata consistency; data ordering and durability depend on the filesystem, mount options, and `fsync`. |
| Async I/O | Asynchronous, non-blocking, and event-driven are the same. | Non-blocking returns with `EAGAIN`; readiness multiplexing reports when a call can proceed; asynchronous completion reports when the operation is done. |
| `epoll` | It is always O(1). | Ready-event retrieval avoids scanning all descriptors, but the wait syscall, data copies, and handlers still cost time. |
| Zero-copy | `sendfile` moves data with no copies at all. | It avoids the user-space payload copy; data still moves through the kernel and device path, and the CPU still sets up the operation. |
| Signals | Signals are queued and always delivered. | Standard signals coalesce; real-time signals queue. `SIGKILL` and `SIGSTOP` cannot be caught or blocked. |
| Daemons | Every service must implement the classic double-fork sequence. | systemd-managed services usually stay in the foreground and let the service manager supervise them. |
| Environment | Environment variables are global system settings. | They are per-process strings inherited at `fork`/`exec`; exporting is required for children to see shell variables. |
| `ldd` | It is a safe inspection tool. | It may execute loader code; use `readelf` on untrusted files. |
| Containers | A container is a lightweight VM. | It is a process tree on the host kernel, isolated by namespaces and limited by cgroups; it cannot run a different kernel. |
| Exit 137 | Exit 137 proves an OOM kill. | It proves the process was killed by signal 9; confirm with cgroup events, the kernel log, and the orchestrator. |
| Load average | It measures CPU utilization. | It counts runnable and uninterruptible tasks and is not normalized by CPU count. |
| `%util` | `%util` at 100 percent proves saturation. | For parallel devices such as NVMe, queue depth and latency are better saturation indicators. |
| Memory | Free memory is the health metric. | `available` and pressure stall information are better indicators; page cache is reclaimable. |
| `EMFILE` | `EMFILE` and `ENFILE` are the same. | `EMFILE` is the per-process descriptor limit; `ENFILE` is the system-wide limit. |

## 4. Checks performed

All checks were local and lightweight, as required. No platform script, content index, or test suite was run.

| Check | Method | Result |
|---|---|---|
| Inline script syntax | Extracted each lesson's `<script>` body and ran `node --check` | 10 of 10 passed. |
| Lesson structure | Counted References sections, Review questions sections, review questions, lab panels, placeholders, and duplicate IDs | 10 of 10 passed: one References section, one Review questions section, eight questions, one lab, no placeholders, no duplicate IDs. |
| Relative links | Resolved each relative `href` against the containing file | All local targets resolved after `PROJECT.md` was added. |
| Index coverage | Counted lesson cards and inspected hrefs | Ten lesson cards plus the start link; the practice, interview, README, AUDIT, and PROJECT links are present. |
| Voice scan | Searched for exclamation marks outside JavaScript operators, the first-person suggestion contraction, and the banned marketing adjectives from the content standard | No matches in lesson, index, or Markdown prose. A shebang line (`#!/usr/bin/env`) is not prose and was not counted. |
| Stylesheet | `os-styles.css` was not edited | Unchanged. |

The exact commands used for the structure and script checks are reproducible from `PROJECT.md` Part A. They verify structure and JavaScript syntax, not runtime behaviour.

## 5. Unverified items and limitations

- **Browser rendering was not tested.** No browser automation or screenshot review was performed. The lab panels use the existing stylesheet and element IDs, but layout at specific viewports was not inspected.
- **External URLs were not fetched.** The links point to stable documentation pages (MDN, man7.org, kernel.org, Intel, Arm, OSTEP, systemd, OCI). Their current availability and exact section anchors were not checked during this rewrite.
- **Lab behaviour was not executed.** `node --check` verifies syntax only. The simulations' numerical outputs are illustrative and were not validated against a real kernel.
- **Practice and interview files were not audited.** They were out of scope and may contradict corrected lesson claims. In particular, any practice item that treats a container as a VM, calls CFS the current scheduler without a version, or treats exit 137 as proof of an OOM kill should be revised in a later pass.
- **Kernel-version specificity.** CFS/EEVDF, cgroup v2 details, and some syscall behaviour depend on the kernel version. The lessons name the version where the distinction matters, but a reader on an older kernel should check the linked documentation.
- **No platform integration.** The module was not registered in the platform index, and no navigation outside the module was changed.

## 6. Follow-up work

1. Run the platform content audit and link checker when the platform build is allowed.
2. Review the practice arcade and both interview banks against the corrected lessons.
3. Add screenshots or a browser smoke test for the ten labs.
4. Consider adding a `04 — Runnable Capstone` directory with automated acceptance tests for the optional diagnostic project; `PROJECT.md` currently contains the brief only.
