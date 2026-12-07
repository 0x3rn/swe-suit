# Module 03 — Command Line & Shell

This module teaches the terminal and the shell as a system rather than as a list of commands. It covers a POSIX-style environment (Linux and macOS) and the parts of Windows that behave differently, with PowerShell and WSL2 treated as a comparison rather than a second full curriculum.

## Scope

The module starts with the two programs behind a command line, a terminal emulator and a shell, and ends with repeatable automation. Between those points it covers:

1. terminal emulators, shells, POSIX, login and interactive start-up files, paths, and navigation;
2. file types, inodes, safe file operations, globs, hard and symbolic links, permissions, `chmod`, `chown`, and `umask`;
3. standard streams, file descriptors, redirection order, pipelines, `tee`, exit status, and command chaining;
4. content search and filename search, line and field selection, `sort` and `uniq`, `sed`, `awk`, and `jq`;
5. shell and environment variables, `PATH` resolution, expansion and quoting, aliases, functions, and `.env` handling;
6. processes, job control, signals, graceful shutdown, `nohup`, `tmux`, ports, and disk diagnostics;
7. scripts, shebangs, strict mode and its exceptions, tests, loops, functions, traps, and `shellcheck`;
8. HTTP with `curl`, DNS and reachability tools, SSH keys, client configuration, and local port forwarding;
9. archives and compression, inspection before extraction, SHA-256 checksums, signatures, and `rsync`;
10. text and object pipelines, PowerShell equivalents, WSL2, Make and just, `xargs`, idempotency, dry runs, and locking.

The lessons do not attempt full coverage of any of those tools. Each lesson states the subset it teaches. `AUDIT.md` records the documentation sections that were checked and the topics that are deliberately excluded.

## Prerequisites

A terminal, a text editor, and permission to create files in a working directory. No prior shell experience is assumed. Lessons 1 through 4 establish the vocabulary that later lessons use; lesson 5 is required before lesson 7; lesson 8 is required before the SSH material in lesson 9.

## Structure

```text
index.html                  Module overview, outcomes, lesson table, coverage notes
01 — Core Lessons/          cli-styles.css and lessons 1–10
02 — Practice & Challenges/ interactive-cli-challenges.html
03 — Interview Prep/        two JavaScript question banks
AUDIT.md                    Coverage matrix, checks performed, known gaps
PROJECT.md                  Project brief, acceptance criteria, rubric
README.md                   This document
```

Each lesson has the same shape: a scope statement, numbered sections with definitions and worked commands, an interactive lab, a failure-mode section, references to the authoritative manual, and eight review questions without answers.

## Study order

1. Read lessons 1–10 in order and run each lab in the browser.
2. Complete the quiz, the bug hunt, and the command builder in the practice page.
3. Inspect the interview question banks and answer the questions that correspond to weak areas.
4. Complete the project described in `PROJECT.md` on a real POSIX shell.

The labs are simulations. They illustrate expansion, redirection, permission modes, process signals, and command construction, but they do not execute real commands. Every command shown in a lesson should be reproduced in a disposable directory or container before it is used on a system that matters.

## Local inspection

The lessons and labs are static files and open directly through `file://`. The interview banks are CommonJS modules that export an array:

```bash
node -e "const q = require('./03 — Interview Prep/1. CliShellBasic.js'); console.log(q.length, q[0]);"
node -e "const q = require('./03 — Interview Prep/2. CliShellAdvanced.js'); console.log(q.length, q[199]);"
```

Both files export 100 question objects with `id`, `topic`, `question`, and `answer` fields. The identifiers run from 1 to 100 and from 101 to 200.

## State of this revision

- Lessons 1–10 and `index.html` were rewritten for this revision against the structure in `_PLATFORM/CONTENT_STANDARD.md`.
- The shared stylesheet `01 — Core Lessons/cli-styles.css` was not modified.
- The interactive labs, their element identifiers, and their scripts were preserved. One PowerShell recipe in lesson 10 was corrected because it used an undocumented recursive wildcard; the change is recorded in `AUDIT.md`.
- The practice page and the interview banks were not rewritten in this revision and were not re-audited for voice or accuracy. They are retained because the lessons link to them.
- The changes were checked locally with a structure script and with `node --check` on every extracted inline script. The platform build, content index, and platform tests were deliberately not run, per the task constraints.
- Commands in the lessons target GNU userland on Linux unless a lesson states otherwise. macOS and BSD differences are called out where they affect the command being taught. No command was executed against the macOS or Windows systems described in the lessons during this revision; the claim is documentation accuracy, not runtime verification on every platform.

## Known limitations

- The duration and size claims for compression and for `rg` speed are deliberately not quantified; benchmarks depend on the machine and the data.
- PowerShell examples target PowerShell 7 unless a note says otherwise. Windows PowerShell 5.1 differences are stated in lesson 10.
- The module does not include a runnable capstone directory. `PROJECT.md` gives the brief and the acceptance checks; the learner creates the project files.
