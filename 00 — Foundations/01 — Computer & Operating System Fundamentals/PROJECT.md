# Project brief: Computer &amp; Operating System Fundamentals

This file defines the acceptance criteria for the module rewrite and an optional lab project. The rewrite is content work, so most criteria are checks on structure, terminology, and sourcing rather than a compiled program. The optional project produces a diagnostic report from a Linux host.

## Part A — Content acceptance criteria

A reviewer can apply these criteria to the ten lessons and the module index. Each criterion is written so that it can be checked by reading files or by running a command.

### A1. Structure

- **A1.1** Each lesson file contains one `<title>` that names the lesson topic in sentence case.
- **A1.2** Each lesson contains a scope paragraph that states what the lesson covers and what it assumes.
- **A1.3** Each lesson contains numbered `<h2>` sections and numbered `<h3>` subsections where a section needs more than one mechanism.
- **A1.4** Each lesson contains exactly one "References" section and exactly one "Review questions" section.
- **A1.5** The "Review questions" section contains between six and eight questions, without answers.
- **A1.6** Each lesson contains exactly one interactive lab panel and exactly one inline `<script>`.
- **A1.7** No unfinished-work markers or rewrite placeholders remain.

### A2. Terminology

- **A2.1** Every acronym and technical term is defined on first use, before it is used to explain another concept.
- **A2.2** The following terms are defined in the lesson indicated, at or before their first use: CPU, ALU, register, program counter, core, SMT, vCPU, cache, cache line, RAM, virtual address, physical address, page, page frame, page table, TLB, kernel, user space, system call, trap, interrupt, mode switch, context switch, process, PCB, thread, scheduler, time slice, mutex, semaphore, deadlock, inode, directory entry, hard link, symlink, file descriptor, open file description, permission bit, umask, journaling, page cache, DMA, blocking, non-blocking, readiness, completion, zero-copy, IPC, pipe, Unix domain socket, shared memory, signal, handler, zombie, orphan, daemon, UEFI, bootloader, initramfs, PID 1, environment variable, PATH, ELF, static linking, dynamic linking, loader, ASLR, hypervisor, VM, namespace, cgroup, OOM, load average, RSS, PSS, EMFILE, ENFILE, eBPF.
- **A2.3** A one-sentence analogy, if used, is labelled as an illustration and is not extended into a metaphor.

### A3. Accuracy

- **A3.1** Every major factual claim has a reference to a primary source: Linux man-pages, Intel or Arm architecture documentation, Linux kernel documentation, OSTEP, or MDN.
- **A3.2** Simplifications are labelled as simplifications. The four-stage instruction cycle, the four-level x86-64 page table, and the lab models are explicitly described as models rather than exact hardware behaviour.
- **A3.3** No claim depends on a vendor-specific number without naming the provider and configuration. The vCPU-to-core mapping is described as provider-dependent.
- **A3.4** The following common oversimplifications are corrected: virtual memory is not swap; a page is not always 4&nbsp;KiB; a TLB miss is not always a RAM walk; a system call is a mode switch, not necessarily a context switch; Linux scheduling is not universally CFS; a container is not a lightweight VM; an exit code of 137 does not prove an OOM kill; `%util` does not prove device saturation; `epoll` is not uniformly O(1).

### A4. Preservation

- **A4.1** The lab element IDs and the inline script identifiers are unchanged from the previous version, except where a text string was edited for tone and the logic was not altered.
- **A4.2** The stylesheet `01 — Core Lessons/os-styles.css` is unchanged.
- **A4.3** The relative navigation links between consecutive lessons and the module index still resolve.
- **A4.4** No platform files outside the module directory are modified.

### A5. Index and supporting documents

- **A5.1** The module index links to all ten lessons, the practice arcade, both interview banks, README, AUDIT, and this project brief.
- **A5.2** The index describes the actual contents of each lesson, not a planned or aspirational version.
- **A5.3** README, AUDIT, and PROJECT state what was verified and what was not verified.

### A6. Checks that must pass

| Check | Command or method | Pass condition |
|---|---|---|
| Inline script syntax | Extract each `<script>` body and run `node --check` | Exit status 0 for all ten lessons |
| Lesson structure | Count References, Review questions, lab panels, placeholders | One References, one Review questions, 6–8 questions, one lab, no placeholders |
| Local links | Resolve each relative `href` against the containing file | No missing local targets |
| Index coverage | Count lesson links in `index.html` | Ten lesson links plus the start link |
| Banned voice | Search for exclamation marks outside JavaScript operators, the first-person suggestion contraction, marketing adjectives | No matches in prose |
| Stylesheet | Compare hash of `os-styles.css` before and after | Unchanged |

These checks verify structure and script syntax. They do not verify rendering in a browser or the current availability of external URLs.

## Part B — Optional project: read-only host diagnostic report

### Context

The learner applies Lessons 1 through 10 to a Linux host or container that they own or are authorised to inspect. The goal is a short report that answers concrete questions with evidence from standard tools. The exercise is read-only.

### Functional requirements

1. **System identity.** Record the kernel version, distribution or container base image, architecture, and whether the environment is a virtual machine or a container.
2. **CPU.** Record the number of logical CPUs, the number of physical cores if visible, and the CPU model. Explain whether a vCPU in this environment maps to a core or to a hyperthread.
3. **Scheduling.** Record the 1, 5, and 15-minute load averages and the run queue over a five-second `vmstat` sample. Classify the host as CPU-bound, I/O-bound, or not saturated, and justify the classification from the counters.
4. **Memory.** Record `free -h`, the `MemAvailable` value from `/proc/meminfo`, the memory pressure counters from `/proc/pressure/memory`, and any OOM event in the kernel log. Explain why free memory and available memory can differ.
5. **Process memory.** Choose three processes and record RSS and PSS. Explain why the sum of RSS values overstates the memory in use.
6. **Storage.** Record `df -h` and `df -i` for the root filesystem. Identify any unlinked-but-open file with `lsof +L1`. Explain the difference between block exhaustion and inode exhaustion.
7. **File descriptors.** Choose one process and record its soft and hard descriptor limits and its current descriptor count. State which condition produces `EMFILE` and which produces `ENFILE`.
8. **System calls.** Run `strace -c` on a small, safe command, and explain the three largest contributors. State why `strace` timing is not representative.
9. **Isolation (if applicable).** If the environment is a container, record the namespace list from `lsns` or `/proc/self/ns`, and the cgroup `memory.max`, `memory.current`, and `memory.events`. If it is a virtual machine, identify the hypervisor from the system information if available.
10. **Report.** Present each finding with the command that produced it, the raw or trimmed output, and one sentence of interpretation. Include a limitations section.

### Constraints

- Read-only commands only. Do not delete files, change limits, restart services, or write outside a temporary directory.
- Do not run the exercise on a production host without written authorisation.
- Redact user names, host names, IP addresses, and paths that reveal sensitive information.
- If a command is unavailable, record that fact instead of installing a package.

### Acceptance criteria

- **B1** The report contains the ten required sections and a limitations section.
- **B2** Every numeric claim is followed by the command and output that produced it.
- **B3** The load-average classification is consistent with the run-queue and CPU-time evidence; a CPU-bound claim must show high user or system time, and an I/O-bound claim must show blocked tasks or I/O wait.
- **B4** The memory section distinguishes free, available, cached, and swapped memory, and does not equate low free memory with an incident.
- **B5** The storage section checks both blocks and inodes before concluding that a filesystem is full.
- **B6** The descriptor section distinguishes the process limit from the system limit.
- **B7** The `strace` section states that the trace distorts timing.
- **B8** The container or VM section identifies at least one boundary (shared kernel or hypervisor) and one limit (cgroup or guest memory).
- **B9** No step modifies the host or exposes a secret.

### Rubric

| Criterion | Lesson that teaches it |
|---|---|
| CPU model, cores, SMT, vCPU mapping | 1 |
| Load average, run queue, memory pressure | 2, 10 |
| RSS, PSS, page cache, OOM | 2, 10 |
| Inodes, unlinked open files | 5, 10 |
| File descriptors and limits | 5, 10 |
| System calls and `strace` | 3, 10 |
| Namespaces, cgroups, container boundary | 9 |
| Evidence-based classification | 10 |

### Status

This brief has no starter code and no automated test harness in this repository. Part A can be executed by a reviewer with the commands in A6. Part B requires a Linux host and is assessed by the rubric above; it was not run as part of the rewrite.
