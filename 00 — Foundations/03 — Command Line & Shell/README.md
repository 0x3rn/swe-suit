# Module 03 — Command Line & Shell

A 100% plain-English, zero-setup, offline-ready learning hub for mastering the command line across Linux, macOS, and Windows (PowerShell & WSL2).

## What You Will Master

1. **Terminals, Shells & Navigation** — Terminal emulators vs shells (`bash`, `zsh`, `fish`, `pwsh`), POSIX vs Windows path conventions, login vs interactive startup files (`.bashrc`, `.zshrc`, `.bash_profile`), and core navigation (`pwd`, `cd`, `ls -la`, `tree`).
2. **Files, Directories, Globs & Permissions** — Safe file manipulation (`mkdir -p`, `cp -r`, `mv`, `rm`), glob expansion (`*`, `?`, `[...]`, `**`), symbolic vs hard links (`ln -s`), `chmod`, `chown`, `umask`, and `stat`.
3. **Streams, Redirection, Pipes & Exit Codes** — File descriptors `0` (stdin), `1` (stdout), `2` (stderr), redirection (`>`, `>>`, `2>`, `2>&1`, `&>`, `/dev/null`), pipelines (`|`), `tee`, exit status (`$?`), and short-circuit chaining (`&&`, `||`, `;`).
4. **Text Processing & JSON Wrangling** — Searching with `grep -rnE` and `rg` (ripgrep), file discovery with `find` and `fd`, slicing/aggregating with `head`, `tail -f`, `cut`, `sort`, `uniq -c`, `wc`, transforming with `sed` & `awk`, and querying JSON with `jq`.
5. **Environment Variables, `PATH`, Quoting & Config** — Local shell variables vs exported environment variables, `PATH` command resolution (`which`, `command -v`, `type`), `'single'` vs `"double"` vs unquoted word-splitting traps, aliases vs functions, and `.env` hygiene.
6. **Processes, Jobs, Signals & System Monitoring** — Foreground/background jobs (`&`, `Ctrl+Z`, `bg`, `fg`, `jobs`), `ps aux`, `pgrep`/`pkill`, `SIGTERM` vs `SIGKILL`, `nohup`, `tmux`, `lsof -i :PORT`, `ss`/`netstat`, `df -h`, and `du -sh`.
7. **Defensive Shell Scripting** — Portable shebangs (`#!/usr/bin/env bash`), strict mode (`set -euo pipefail`, `IFS`), `[[ ... ]]` vs `[ ... ]`, quoting `"$var"`, loops, `local` function variables, `trap ... EXIT` cleanup, and `shellcheck`.
8. **Networking CLI Tools** — `curl -fsSL`, methods/headers/JSON payloads, HTTPie, DNS debugging (`dig`, `nslookup`), reachability (`ping`, `traceroute`, `nc`), Ed25519 SSH keys, `~/.ssh/config`, `scp`/`rsync`, and SSH local port forwarding (`-L`).
9. **Archives, Compression, Checksums & File Transfer** — `tar` with `gzip`/`zstd`, `zip`/`unzip`, SHA-256 verification (`sha256sum` / `shasum -a 256`), and safe incremental syncs with `rsync -avz --delete --dry-run`.
10. **Modern Cross-Platform Workflows & Automation** — PowerShell object pipelines (`Get-ChildItem`, `Where-Object`, `Select-Object`) vs Unix text streams, WSL2, `Makefile` & `justfile` task runners, NUL-delimited `xargs -0`, and idempotent `--dry-run` safety patterns.

## Folder Structure

- `index.html` — Visual learning hub dashboard (open directly in any modern browser via `file://`).
- `01 — Core Lessons/` — Shared stylesheet (`cli-styles.css`) + 10 deep plain-English lessons, each with a built-in interactive simulator or builder.
- `02 — Practice & Challenges/interactive-cli-challenges.html` — 3-tab offline arcade:
  - **20-Question Mastery Quiz** with instant scoring and plain-English explanations
  - **10-Level Dangerous Shell Bug Hunt** (real production traps like `rm -rf $DIR/`, `2>&1 > file`, unquoted `$var`, and `curl | sh`)
  - **Live Shell Pipeline / `curl` / `tar` Command Builder**
- `03 — Interview Prep/1. CliShellBasic.js` — 100 foundational interview Q&As (`id: 1..100`).
- `03 — Interview Prep/2. CliShellAdvanced.js` — 100 senior/production interview Q&As (`id: 101..200`).
- `AUDIT.md` — Syllabus coverage verification matrix.

## Offline Study Workflow

1. Double-click `index.html` to open the dashboard in your browser — no build step, server, or internet connection required.
2. Read Lessons 1–10 in order and experiment with every interactive lab before moving on.
3. Complete all 3 tabs of the Practice Arcade to test your reflexes on dangerous shell bugs.
4. Load the interview decks in Node or read them directly to quiz yourself:
   ```bash
   node -e "const q = require('./03 — Interview Prep/1. CliShellBasic.js'); console.log(q.length, q[0]);"
   ```
