const cliShellAdvanced = [
  // 101-110: Deep Terminal, PTY & Shell Execution Internals
  {
    id: 101,
    topic: "Shell Internals",
    question: "How does a terminal emulator communicate with a shell under the hood on Unix?",
    answer: "Via a pseudoterminal (PTY) pair: the terminal emulator holds the PTY master file descriptor, while the shell and its foreground jobs attach their stdin/stdout/stderr to the PTY slave device (`/dev/pts/N`), enabling line discipline, job control signals (`Ctrl+C`), and ANSI escape sequences."
  },
  {
    id: 102,
    topic: "Shell Internals",
    question: "Why does a program sometimes behave differently when piped (`ls | cat` or `python app.py | tee log`) compared to running interactively?",
    answer: "Programs call `isatty(1)` to detect if stdout is a terminal. On a TTY, stdout uses line-buffering and color codes; when redirected to a pipe or file, libc switches to block-buffering (4–8 KB) and disables color, causing delayed logs unless flushed (e.g. `stdbuf -oL` or `python -u`)."
  },
  {
    id: 103,
    topic: "Shell Internals",
    question: "Why must `cd` and `export` be shell builtins rather than external binaries like `/bin/cd`?",
    answer: "Each process has its own private Current Working Directory and environment block in the kernel. An external child process can only change its own CWD/env and immediately exits, leaving the parent shell unchanged."
  },
  {
    id: 104,
    topic: "Shell Internals",
    question: "What happens internally when you execute `exec myserver` at the end of a Docker entrypoint shell script?",
    answer: "`exec` replaces the current shell process image in-place with `myserver` (keeping PID 1) instead of forking a child. This ensures Docker's `SIGTERM` signals reach `myserver` directly rather than being swallowed by an intermediate shell."
  },
  {
    id: 105,
    topic: "Shell Internals",
    question: "Why does `bash -c 'echo $PATH'` over non-interactive SSH often miss tools installed via Homebrew, nvm, or pyenv?",
    answer: "Non-interactive, non-login shells skip both `~/.bash_profile` and `~/.bashrc` (and interactive guards like `[ -z \"$PS1\" ] && return`). Automation over SSH must either use full executable paths, set `PATH` explicitly, or invoke a login shell (`bash -lc`)."
  },
  {
    id: 106,
    topic: "Shell Internals",
    question: "What subtle trap exists when running Bash scripts on macOS's default `/bin/bash`?",
    answer: "Apple froze `/bin/bash` at GPLv2 version 3.2 (from 2007), which lacks Bash 4+ features like associative arrays (`declare -A`), `globstar` (`**`), `|&`, `mapfile`/`readarray`, and case-modification expansions (`${var,,}`)."
  },
  {
    id: 107,
    topic: "Shell Internals",
    question: "How does Zsh array indexing differ from Bash array indexing?",
    answer: "Zsh arrays are 1-indexed by default (`arr[1]` is the first element) unless `KSH_ARRAYS` is set, whereas Bash arrays are 0-indexed (`${arr[0]}`). Mixing scripts between Bash and Zsh without a proper shebang causes off-by-one bugs."
  },
  {
    id: 108,
    topic: "Shell Internals",
    question: "What is the exact Bash command-resolution precedence order when you type a command without a slash?",
    answer: "1) Aliases (interactive shells) -> 2) Shell reserved keywords (`if`, `[[`) -> 3) Shell functions -> 4) Shell builtins (`cd`, `echo`) -> 5) Hash table cache (`hash`) -> 6) `$PATH` directory scan left-to-right."
  },
  {
    id: 109,
    topic: "Shell Internals",
    question: "What does the Bash command hash table do, and when can it cause confusion?",
    answer: "Bash caches the full path of previously executed `$PATH` binaries in memory (`hash`). If you install a newer version earlier in `$PATH`, Bash may keep calling the cached old path until you run `hash -r`."
  },
  {
    id: 110,
    topic: "Shell Internals",
    question: "What is the difference between `source script.sh` and `./script.sh`?",
    answer: "`source` (or `.`) executes commands inside the CURRENT shell process (sharing and mutating its variables, functions, and CWD; an `exit` inside it closes your terminal!). `./script.sh` forks a brand-new sub-process using the script's shebang."
  },

  // 111-120: Filesystems, Inodes, Special Permission Bits & Globs
  {
    id: 111,
    topic: "Advanced Filesystems",
    question: "Why can deleting a 30 GB log file with `rm` fail to immediately reclaim disk space shown by `df -h`?",
    answer: "`rm` only unlinks the directory entry. If a running daemon still holds an open file descriptor to that inode, the kernel keeps the disk blocks allocated until the process closes the FD or restarts (visible via `lsof +L1`). Truncating with `: > app.log` frees blocks immediately."
  },
  {
    id: 112,
    topic: "Advanced Filesystems",
    question: "How can a Linux server throw `No space left on device` when `df -h` reports 40% free space?",
    answer: "The filesystem has exhausted its **inodes** (check with `df -i`), usually caused by millions of tiny session, cache, or mail-queue files consuming every available inode entry."
  },
  {
    id: 113,
    topic: "Advanced Filesystems",
    question: "What are the SetUID (`4000`), SetGID (`2000`), and Sticky Bit (`1000`) special permission bits?",
    answer: "SetUID runs an executable with the file owner's privileges (e.g. `/usr/bin/passwd`). SetGID on a directory makes newly created files inherit the directory's group. Sticky Bit on a directory (like `/tmp`, mode `1777`) prevents users from deleting files they do not own."
  },
  {
    id: 114,
    topic: "Advanced Filesystems",
    question: "Why does `mv file1 file2` behave atomically on the same filesystem, and why does that matter for deployments?",
    answer: "On the same filesystem, `mv` issues a single `rename(2)` syscall that swaps directory pointers atomically without copying bytes. Readers see either the complete old file or the complete new file—never a half-written file."
  },
  {
    id: 115,
    topic: "Advanced Filesystems",
    question: "How do you perform an atomic zero-downtime symlink swap for a web release?",
    answer: "Create a temporary symlink pointing to the new release (`ln -s releases/v2 current.tmp`) and atomically move it over the live symlink (`mv -Tf current.tmp current`). Note that `ln -sfn` itself performs an unlink-then-symlink, leaving a brief race window!"
  },
  {
    id: 116,
    topic: "Advanced Filesystems",
    question: "What happens in Bash vs Zsh when a glob like `*.xyz` matches zero files?",
    answer: "By default, Bash leaves the literal string `*.xyz` untouched (which can cause bugs in `for f in *.xyz`), whereas Zsh aborts with `no matches found`. In Bash, enable `shopt -s nullglob` (expand to empty) or `failglob` (error out)."
  },
  {
    id: 117,
    topic: "Advanced Filesystems",
    question: "Why can `rm *.log` fail with `Argument list too long` (`E2BIG`) in a huge directory, and how do you fix it?",
    answer: "The OS kernel limits the total size of `argv` + `envp` (`ARG_MAX`). Because the shell expands `*.log` into one giant argument list, it exceeds `ARG_MAX`. Fix it with `find . -maxdepth 1 -name '*.log' -delete` or `find ... -print0 | xargs -0 rm --`."
  },
  {
    id: 118,
    topic: "Advanced Filesystems",
    question: "What is the difference between `mtime`, `ctime`, and `atime` reported by `stat`?",
    answer: "`mtime` updates when file CONTENTS change; `ctime` updates when inode METADATA changes (permissions, owner, link count, or contents); `atime` updates when the file is read (often throttled via `relatime`/`noatime` mount options)."
  },
  {
    id: 119,
    topic: "Advanced Filesystems",
    question: "Why does `chmod +x` or `rm` on a symlink behave differently than you might expect?",
    answer: "`chmod` modifies the TARGET file that the symlink points to (symlinks themselves always show `lrwxrwxrwx`), whereas `rm symlink` removes only the symlink entry without deleting the target."
  },
  {
    id: 120,
    topic: "Advanced Filesystems",
    question: "What does `chmod -R a+rX dir/` (capital `X`) do?",
    answer: "Capital `X` adds execute permission ONLY to directories and to files that ALREADY have at least one execute bit set—making an entire folder tree traversable without accidentally marking regular `.txt`/`.html` files executable."
  },

  // 121-130: Redirection Internals, Subshells, Process Substitution & Pipes
  {
    id: 121,
    topic: "Advanced Streams & Pipes",
    question: "Explain step-by-step why `cmd 2>&1 > out.log` fails to capture stderr in `out.log`, while `cmd > out.log 2>&1` succeeds.",
    answer: "Redirections execute left-to-right. In `2>&1 > out.log`, FD 2 duplicates FD 1 while FD 1 still points to the terminal, then FD 1 is redirected to `out.log`—leaving FD 2 pointing to the terminal. In `> out.log 2>&1`, FD 1 opens `out.log` first, and FD 2 duplicates that same file description."
  },
  {
    id: 122,
    topic: "Advanced Streams & Pipes",
    question: "Why does `cat file.txt | grep foo > file.txt` destroy `file.txt`?",
    answer: "The shell evaluates the output redirection `> file.txt` and truncates the file to 0 bytes BEFORE starting `cat` and `grep`! Write to a temp file first (`grep foo file.txt > file.tmp && mv file.tmp file.txt`) or use `sponge` from `moreutils`."
  },
  {
    id: 123,
    topic: "Advanced Streams & Pipes",
    question: "Why does `count=0; seq 5 | while read -r n; do ((count++)); done; echo $count` print `0` in Bash?",
    answer: "In Bash, every stage of a pipeline runs in a separate subshell by default. The `while` loop increments `count` inside the child subshell, which vanishes when the pipeline finishes! Fix it with process substitution (`while read -r n; do ...; done < <(seq 5)`) or `shopt -s lastpipe`."
  },
  {
    id: 124,
    topic: "Advanced Streams & Pipes",
    question: "What is Process Substitution (`<(cmd)`), and give a high-value production example?",
    answer: "Process substitution runs `cmd` asynchronously and exposes its output as a virtual file path (like `/dev/fd/63`) to tools that expect filenames. Example: `diff -u <(sort server1.env) <(sort server2.env)` compares sorted outputs without creating temp files."
  },
  {
    id: 125,
    topic: "Advanced Streams & Pipes",
    question: "How do you inspect the individual exit codes of EVERY stage in a Bash pipeline?",
    answer: "Inspect the `${PIPESTATUS[@]}` array immediately after the pipeline completes (in Zsh, `$pipestatus`). For example, `${PIPESTATUS[0]}` gives the exit status of the first command even if later commands succeeded."
  },
  {
    id: 126,
    topic: "Advanced Streams & Pipes",
    question: "What causes a `SIGPIPE` (exit code 141) failure when `set -o pipefail` is enabled?",
    answer: "When a downstream command closes stdin early (e.g. `yes | head -n 1` or `cat big.log | grep -q ERROR`), the kernel sends `SIGPIPE` (signal 13 -> exit 128+13=141) to the upstream writer. Under `set -euo pipefail`, this aborts the script unless handled deliberately."
  },
  {
    id: 127,
    topic: "Advanced Streams & Pipes",
    question: "What is the difference between a Here-Document (`<<EOF`) and a Quoted Here-Document (`<<'EOF'`)?",
    answer: "An unquoted `<<EOF` expands `$VARS` and `$(cmds)` inside the block. A quoted `<<'EOF'` disables all expansion, treating the entire multi-line block literally (ideal for embedding config templates or scripts)."
  },
  {
    id: 128,
    topic: "Advanced Streams & Pipes",
    question: "How can you open a custom file descriptor (like FD 3) in Bash to read from two files simultaneously or separate structured output from logs?",
    answer: "Use `exec 3>result.json` to open FD 3 for writing, send clean output with `echo '{}' >&3`, and close it with `exec 3>&-`. That keeps FD 1 free for human status logs."
  },
  {
    id: 129,
    topic: "Advanced Streams & Pipes",
    question: "Why does `set -o noclobber` exist, and how do you override it intentionally?",
    answer: "`set -o noclobber` (`set -C`) prevents `>` from accidentally overwriting an existing file. When enabled, you explicitly force overwrite with `>| file`."
  },
  {
    id: 130,
    topic: "Advanced Streams & Pipes",
    question: "Explain why `cmd1 && cmd2 || cmd3` is NOT a safe replacement for `if cmd1; then cmd2; else cmd3; fi`.",
    answer: "If `cmd1` succeeds (0) and `cmd2` FAILS (non-zero), `|| cmd3` ALSO executes! That means both the 'then' branch and the 'else' branch ran. Always use a real `if / then / else / fi` block when mutual exclusion matters."
  },

  // 131-140: Advanced grep, sed, awk & jq Engineering
  {
    id: 131,
    topic: "Advanced Text Processing",
    question: "How do you make `grep` search for a literal string containing regex metacharacters like `.`, `[`, or `*` safely?",
    answer: "Pass `-F` (`--fixed-strings`) and `-e` (or `--`) so the pattern isn't parsed as regex or a flag: `grep -Fn -- \"$user_query\" app.log`."
  },
  {
    id: 132,
    topic: "Advanced Text Processing",
    question: "How do you safely inject a shell variable into a `jq` filter without JSON-injection bugs?",
    answer: "Never interpolate `\"$VAR\"` inside a `jq` filter string! Pass it with `--arg` (strings) or `--argjson` (numbers/booleans/JSON): `jq --arg env \"$ENV\" '.[] | select(.env == $env)' data.json`."
  },
  {
    id: 133,
    topic: "Advanced Text Processing",
    question: "How do you pass a shell variable cleanly into `awk`?",
    answer: "Use `-v`: `awk -v min=\"$THRESHOLD\" '$5 > min { print $1, $5 }' access.log`, avoiding messy quote-breaking interpolation inside the awk program."
  },
  {
    id: 134,
    topic: "Advanced Text Processing",
    question: "How do you deduplicate lines in a file while preserving their ORIGINAL order (without sorting)?",
    answer: "Use `awk '!seen[$0]++' file.txt`. The associative array `seen` tracks each line's count; `!seen[$0]++` is true only on the very first occurrence."
  },
  {
    id: 135,
    topic: "Advanced Text Processing",
    question: "How do you group and count items by a key in `jq` or aggregate totals in `awk`?",
    answer: "In `awk`: `awk '{ sum[$1] += $5 } END { for (k in sum) print k, sum[k] }' log`. In `jq`: `jq 'group_by(.service) | map({service: .[0].service, count: length})'`."
  },
  {
    id: 136,
    topic: "Advanced Text Processing",
    question: "Why does `tail -F` outperform `tail -f` on production Linux servers?",
    answer: "`tail -f` tracks an open file descriptor (inode), so when `logrotate` renames `app.log` to `app.log.1` and creates a new `app.log`, `tail -f` goes silent! `tail -F` follows by filename and automatically reopens the newly rotated file."
  },
  {
    id: 137,
    topic: "Advanced Text Processing",
    question: "How do you stream-process newline-delimited JSON (NDJSON / JSONL) logs in `jq` without loading the entire 10 GB file into RAM?",
    answer: "By default `jq` processes one JSON value per line in streaming mode! Avoid `-s` (`--slurp`), which loads the entire input into a single array in memory. For huge single JSON documents, use `jq --stream`."
  },
  {
    id: 138,
    topic: "Advanced Text Processing",
    question: "How does GNU `sed -i` differ from macOS BSD `sed -i`, and how do you write portable in-place edits?",
    answer: "GNU `sed` takes an optional suffix attached directly (`-i.bak` or `-i`), while BSD `sed` requires a mandatory argument (`-i ''`). For portable scripts, redirect to a temp file created with `mktemp` and `mv` it over the original."
  },
  {
    id: 139,
    topic: "Advanced Text Processing",
    question: "Why is `find . -name '*.log' -exec rm {} +` dramatically faster than `-exec rm {} \\;`?",
    answer: "`\\;` forks a brand-new `rm` process for EVERY single matched file (10,000 files = 10,000 forks). `+` batches as many filenames as fit into each `rm` invocation (similar to `xargs`), cutting execution time by orders of magnitude."
  },
  {
    id: 140,
    topic: "Advanced Text Processing",
    question: "How can you use `LC_ALL=C` to dramatically accelerate `sort` and `grep` on giant ASCII logs?",
    answer: "`LC_ALL=C` forces byte-order (ASCII) collation instead of expensive Unicode locale collation rules, frequently making `sort` and `grep` 3x–10x faster and deterministic across servers."
  },

  // 141-150: Advanced Quoting, Expansion, Env & Security
  {
    id: 141,
    topic: "Advanced Quoting & Env",
    question: "Explain the exact order of Bash word expansions on a command line.",
    answer: "1) Brace expansion (`{a,b}`) -> 2) Tilde (`~`) -> 3) Parameter/variable (`$var`), command substitution (`$(cmd)`), and arithmetic (`$((1+1))`) -> 4) Word splitting (`IFS`) -> 5) Pathname globbing (`*`) -> 6) Quote removal."
  },
  {
    id: 142,
    topic: "Advanced Quoting & Env",
    question: "Why does `eval` create severe command-injection vulnerabilities in shell scripts?",
    answer: "`eval` feeds a string back through the full shell parser a second time. If any user-controlled input contains `; rm -rf /` or `$(whoami)`, the shell executes it as code. Use Bash arrays (`cmd=(curl -fsSL \"$url\"); \"${cmd[@]}\"`) instead of `eval`."
  },
  {
    id: 143,
    topic: "Advanced Quoting & Env",
    question: "Why is storing a command with spaces or flags in a plain string variable (`OPTS=\"-H 'A: B'\"; curl $OPTS`) broken, and what is the right Bash pattern?",
    answer: "Quotes inside a string variable are NOT parsed as shell quotes—word splitting breaks them apart literally. Always store dynamic command flags in a Bash array: `args=(-H \"A: B\" -fsSL); curl \"${args[@]}\" \"$url\"`."
  },
  {
    id: 144,
    topic: "Advanced Quoting & Env",
    question: "What is the security danger of passing API keys or database passwords directly on the command line (e.g. `mysql -pMySecret`)?",
    answer: "On multi-user Linux systems, command-line arguments (`argv`) are publicly visible to other users via `/proc/<pid>/cmdline` and `ps aux`. Pass secrets via stdin, protected `chmod 600` config files (`.my.cnf`, `.pgpass`), or environment variables."
  },
  {
    id: 145,
    topic: "Advanced Quoting & Env",
    question: "How do `set -a; source .env; set +a` work, and what risk remains?",
    answer: "`set -a` (`allexport`) automatically exports every variable assigned while sourcing `.env`, and `set +a` turns it back off. Risk: `source` still executes arbitrary shell commands if `.env` is untrusted!"
  },
  {
    id: 146,
    topic: "Advanced Quoting & Env",
    question: "What do the four Bash parameter-slicing operators `${path#*/}`, `${path##*/}`, `${path%/*}`, and `${path%%.*}` do?",
    answer: "`#` strips shortest prefix; `##` strips longest prefix (so `${path##*/}` acts like `basename`); `%` strips shortest suffix (`${path%/*}` acts like `dirname`); `%%` strips longest suffix—all in-process with zero subshell fork!"
  },
  {
    id: 147,
    topic: "Advanced Quoting & Env",
    question: "How do you safely strip trailing newlines vs preserve them in `$(command)`?",
    answer: "Command substitution `$(...)` automatically strips ALL trailing newlines. If exact trailing newlines matter (e.g. binary/crypto tokens), append a sentinel character (`x=$(cmd; printf x); x=${x%x}`) or avoid shell variables and use pipes/files."
  },
  {
    id: 148,
    topic: "Advanced Quoting & Env",
    question: "What does `env -i PATH=/usr/bin:/bin ./script.sh` test?",
    answer: "`env -i` launches the script with a completely clean/empty environment—invaluable for reproducing cron or CI failures caused by hidden reliance on local shell variables."
  },
  {
    id: 149,
    topic: "Advanced Quoting & Env",
    question: "Why does `sudo` strip your custom `$PATH` and environment variables by default?",
    answer: "For security (`env_reset` and `secure_path` in `/etc/sudoers`), preventing a user from injecting a malicious `PATH` or `LD_PRELOAD` library into a root process. Use `sudo --preserve-env=VAR` only for specific safe variables."
  },
  {
    id: 150,
    topic: "Advanced Quoting & Env",
    question: "How do you inspect the exact environment variables of an ALREADY running process on Linux?",
    answer: "Read `/proc/<pid>/environ` formatted cleanly: `tr '\\0' '\\n' < /proc/<pid>/environ` (requires owning the process or `sudo`)."
  },

  // 151-160: Process Groups, Zombies, Signals & System Observability
  {
    id: 151,
    topic: "Advanced Processes",
    question: "What is a Zombie process (`Z` / `<defunct>` in `ps aux`), and why can't `kill -9` remove it?",
    answer: "A zombie is an ALREADY-DEAD process whose exit code hasn't been reaped (`wait()`) by its parent yet. Because it's already dead, `kill -9` does nothing—you must fix or restart its parent PID (PPID) so PID 1 adopts and reaps it."
  },
  {
    id: 152,
    topic: "Advanced Processes",
    question: "What is an Uninterruptible Sleep (`D` state) process, and why does `kill -9` not kill it immediately?",
    answer: "A process in `D` state is blocked inside a kernel I/O syscall (e.g. hung NFS mount or failing disk). Signals are only delivered when returning from kernel space, so `SIGKILL` remains pending until the I/O finishes or times out."
  },
  {
    id: 153,
    topic: "Advanced Processes",
    question: "How do you signal an entire process group (parent + all its child workers) at once?",
    answer: "Pass the negative Process Group ID (`PGID`): `kill -TERM -- -$PGID`. This prevents orphaned grandchild workers from staying alive after a wrapper script exits."
  },
  {
    id: 154,
    topic: "Advanced Processes",
    question: "What does Linux exit code `137` in Docker or Kubernetes usually indicate?",
    answer: "`137` = `128 + 9` (`SIGKILL`). In containers, it is most commonly caused by the Linux OOM Killer terminating the process for exceeding its cgroup memory limit (check `dmesg` or container `OOMKilled: true`)."
  },
  {
    id: 155,
    topic: "Advanced Processes",
    question: "What is the difference between `ulimit -n` soft limits and hard limits?",
    answer: "`ulimit -n` controls max open file descriptors (including network sockets!). Any user can raise their soft limit (`-Sn`) up to the hard limit (`-Hn`), whereas raising the hard limit requires root privileges or systemd `LimitNOFILE=`."
  },
  {
    id: 156,
    topic: "Advanced Processes",
    question: "How do you interpret Linux load average (e.g. `4.20, 3.80, 2.10` from `uptime`) on an 8-core machine vs a 2-core machine?",
    answer: "Load average measures the average number of runnable + uninterruptible-I/O tasks over 1, 5, and 15 minutes. A load of `4.2` is comfortable (~52%) on an 8-core box, but heavily overloaded (2x queued) on a 2-core box."
  },
  {
    id: 157,
    topic: "Advanced Processes",
    question: "How can `strace -f -e trace=openat,connect -p <pid>` help debug a mysterious failing binary?",
    answer: "`strace` intercepts and prints every Linux system call a process makes in real time—instantly revealing which missing config file it tried to open (`ENOENT`), permission errors (`EACCES`), or hanging network sockets."
  },
  {
    id: 158,
    topic: "Advanced Processes",
    question: "What is the difference between `nohup`, `disown`, and `setsid`?",
    answer: "`nohup` ignores `SIGHUP` before launch and redirects output to `nohup.out`. `disown` removes an ALREADY-started background job from the shell's job table so it won't receive `SIGHUP` on exit. `setsid` launches the command in a brand-new session detached from the controlling terminal."
  },
  {
    id: 159,
    topic: "Advanced Processes",
    question: "How do you find which process is consuming the most open file descriptors or sockets?",
    answer: "Count entries per PID in `/proc/<pid>/fd` or run `lsof -n | awk '{print $1,$2}' | sort | uniq -c | sort -rn | head` to spot file-descriptor leaks fast."
  },
  {
    id: 160,
    topic: "Advanced Processes",
    question: "Why does `ps aux` show both `VSZ` and `RSS`, and which reflects actual physical RAM usage?",
    answer: "`VSZ` (Virtual Size) counts all mapped address space including shared libraries and uncommitted reservations (often huge and misleading). `RSS` (Resident Set Size) measures physical RAM pages actually loaded for that process."
  },

  // 161-170: Defensive Scripting Pitfalls & Strict Mode Subtleties
  {
    id: 161,
    topic: "Advanced Scripting",
    question: "Name two subtle gotchas of `set -e` (`errexit`) in Bash that surprise even senior engineers.",
    answer: "1) `(( i++ ))` exits with status `1` when `i` starts at `0`, immediately crashing a `set -e` script! Use `(( ++i ))` or `i=$((i + 1))`. 2) `set -e` is silently DISABLED inside functions called within an `if` condition or `&&`/`||` chain!"
  },
  {
    id: 162,
    topic: "Advanced Scripting",
    question: "Why does `local out=$(failing_cmd)` bypass `set -e`?",
    answer: "`local` is a command itself whose exit status (`0`) masks the non-zero exit code of the command substitution `$(failing_cmd)`. Always split declaration and assignment: `local out; out=$(failing_cmd)`!"
  },
  {
    id: 163,
    topic: "Advanced Scripting",
    question: "How do you safely check an array that might be empty under `set -u` in older Bash 3.2/4.3?",
    answer: "In Bash < 4.4, `\"${arr[@]}\"` triggers an unbound variable error under `set -u` if `arr=()`. Guard it with `${arr[@]+\"${arr[@]}\"}` or check `(( ${#arr[@]} > 0 ))` first."
  },
  {
    id: 164,
    topic: "Advanced Scripting",
    question: "How does `flock` prevent two overlapping cron runs of the same shell script from corrupting data?",
    answer: "Wrapping the job with `flock -n /var/lock/myjob.lock /path/to/job.sh` acquires an exclusive kernel file lock; if the previous run is still active, `-n` (non-blocking) exits immediately instead of running twice simultaneously."
  },
  {
    id: 165,
    topic: "Advanced Scripting",
    question: "How do you reliably locate the directory where a Bash script itself resides (so it works regardless of caller CWD)?",
    answer: "Use `SCRIPT_DIR=\"$(cd -- \"$(dirname -- \"${BASH_SOURCE[0]}\")\" && pwd -P)\"` and reference bundled assets via `\"$SCRIPT_DIR/config.json\"`."
  },
  {
    id: 166,
    topic: "Advanced Scripting",
    question: "Why is `printf '%s\\n' \"$var\"` strictly preferred over `echo \"$var\"` in portable scripts?",
    answer: "`echo` behaves inconsistently across shells when `$var` starts with `-n`, `-e`, or contains backslashes (`\\t`). `printf` is 100% predictable across POSIX sh, Bash, Zsh, and Dash."
  },
  {
    id: 167,
    topic: "Advanced Scripting",
    question: "How do you debug a failing shell script line-by-line with file and line numbers?",
    answer: "Enable trace mode (`bash -x script.sh` or `set -x`) and enrich the trace prompt with `export PS4='+(${BASH_SOURCE}:${LINENO}): ${FUNCNAME[0]:+${FUNCNAME[0]}(): }'` (never enable `set -x` around secrets!)."
  },
  {
    id: 168,
    topic: "Advanced Scripting",
    question: "Why is `[[ \"$str\" =~ $regex ]]` written WITHOUT quotes around `$regex`?",
    answer: "In Bash, quoting the right-hand side of `=~` forces literal string matching instead of regex matching! Store the regex in a variable (`re='^[0-9]+$'`) and leave it unquoted: `[[ $str =~ $re ]]`."
  },
  {
    id: 169,
    topic: "Advanced Scripting",
    question: "When should you STOP writing a Bash script and switch to Python, Go, or Node?",
    answer: "Once a script exceeds ~100–150 lines, requires complex nested data structures, concurrent HTTP/API orchestration, rich unit testing, or cross-platform Windows/POSIX support without WSL."
  },
  {
    id: 170,
    topic: "Advanced Scripting",
    question: "What does `set -o errtrace` (`set -E`) add to `trap ... ERR`?",
    answer: "By default, an `ERR` trap is not inherited by shell functions, command substitutions, or subshells. Enabling `set -E` ensures your centralized error reporter fires even when a failure happens inside a helper function."
  },

  // 171-180: Advanced Networking CLI, curl, TLS & SSH
  {
    id: 171,
    topic: "Advanced Networking CLI",
    question: "How can you measure exact DNS, TCP, TLS, TTFB, and total request latency breakdown using `curl`?",
    answer: "Use `-w` (`--write-out`): `curl -o /dev/null -s -w 'dns:%{time_namelookup} tcp:%{time_connect} tls:%{time_appconnect} ttfb:%{time_starttransfer} total:%{time_total}\\n' https://example.com`."
  },
  {
    id: 172,
    topic: "Advanced Networking CLI",
    question: "How do you test a virtual host or CDN edge IP with `curl` WITHOUT editing `/etc/hosts` while still preserving valid TLS SNI?",
    answer: "Use `--resolve example.com:443:203.0.113.10 https://example.com`. Unlike passing an IP in the URL with `-H Host:`, `--resolve` sends the proper TLS SNI hostname and verifies the certificate cleanly."
  },
  {
    id: 173,
    topic: "Advanced Networking CLI",
    question: "Why is `curl --retry 3 --retry-all-errors --connect-timeout 5 --max-time 30` critical in CI/CD scripts?",
    answer: "Without explicit timeouts, `curl` can hang indefinitely on a half-open TCP socket and stall a CI pipeline for hours. Explicit connect/max timeouts plus bounded retries make automation resilient."
  },
  {
    id: 174,
    topic: "Advanced Networking CLI",
    question: "What is the difference between SSH `ProxyJump` (`-J`) and legacy `ForwardAgent` (`-A`), and why is `ProxyJump` much safer?",
    answer: "`ForwardAgent` exposes your local SSH agent socket on the bastion host—a compromised bastion root user can hijack your keys to log into other servers. `ProxyJump` (`ssh -J bastion internal-host`) tunnels an end-to-end encrypted SSH connection directly from your laptop without exposing your agent on the bastion."
  },
  {
    id: 175,
    topic: "Advanced Networking CLI",
    question: "How do SSH Local (`-L`), Remote (`-R`), and Dynamic SOCKS (`-D`) port forwarding differ?",
    answer: "`-L` forwards a local port to a remote destination (access private DB from laptop). `-R` exposes a local service on a remote server port (webhook testing). `-D 1080` spins up a local SOCKS5 proxy routing browser/CLI traffic through the SSH server."
  },
  {
    id: 176,
    topic: "Advanced Networking CLI",
    question: "How do you diagnose whether a TLS certificate is expired or missing an intermediate CA from the CLI?",
    answer: "Run `openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null | openssl x509 -noout -dates -subject -issuer` to inspect exact expiry dates and certificate chain details."
  },
  {
    id: 177,
    topic: "Advanced Networking CLI",
    question: "What does `curl --fail-with-body` (curl 7.76+) improve over `-f` (`--fail`)?",
    answer: "Plain `-f` discards the HTTP response body on 4xx/5xx, hiding useful JSON API error messages. `--fail-with-body` still returns a non-zero exit code (22) while preserving the server's error payload for debugging."
  },
  {
    id: 178,
    topic: "Advanced Networking CLI",
    question: "How do you securely pass sensitive `curl` headers or tokens so they never appear in `ps aux`?",
    answer: "Pass headers via a `chmod 600` config file or stdin using `curl -K - <<< \"header = \\\"Authorization: Bearer $TOKEN\\\"\"` (or `--netrc-file`), keeping the secret out of process `argv`."
  },
  {
    id: 179,
    topic: "Advanced Networking CLI",
    question: "How can `dig +trace example.com` diagnose a broken DNS delegation?",
    answer: "`+trace` bypasses recursive caches and walks the entire DNS hierarchy live from the root servers (`.`) -> TLD nameservers (`.com`) -> authoritative nameservers, pinpointing exactly where resolution fails."
  },
  {
    id: 180,
    topic: "Advanced Networking CLI",
    question: "What does SSH `ControlMaster auto` / `ControlPersist 10m` do in `~/.ssh/config`?",
    answer: "It multiplexes subsequent `ssh`, `scp`, and `rsync` connections over a single already-authenticated TCP/SSH socket—making repeated SSH commands finish in ~20 ms instead of repeating the full handshake every time."
  },

  // 181-190: Advanced Archives, Streaming Transfer & Integrity
  {
    id: 181,
    topic: "Advanced Archives & Transfer",
    question: "How do you stream a compressed backup directly from a remote server to your local disk without needing free disk space on the remote server?",
    answer: "Stream over SSH stdio: `ssh prod-api 'tar --zstd -cf - /var/www/uploads' > uploads-backup.tar.zst`. Using `-` as the filename tells `tar` to write directly to stdout."
  },
  {
    id: 182,
    topic: "Advanced Archives & Transfer",
    question: "What is a Zip Slip / Tar path-traversal vulnerability when extracting untrusted archives?",
    answer: "A malicious archive can contain paths like `../../../../etc/cron.d/pwn` or symlinks pointing outside the extraction directory. Modern GNU `tar` strips leading `/` and rejects `..` by default, and untrusted archives should always be audited with `-t` and extracted inside isolated directories/containers."
  },
  {
    id: 183,
    topic: "Advanced Archives & Transfer",
    question: "How does `tar --strip-components=1 -xzf release.tar.gz -C /opt/app` simplify deployments?",
    answer: "Many GitHub release tarballs wrap files inside a versioned top-level directory (`app-v2.4.0/...`). `--strip-components=1` removes that leading folder level during extraction so files land directly in `/opt/app`."
  },
  {
    id: 184,
    topic: "Advanced Archives & Transfer",
    question: "Why might `rsync` re-transfer files whose contents didn't change, and how does `--checksum` (`-c`) vs `--size-only` help?",
    answer: "By default `rsync` checks file size + modification timestamp (`mtime`). In CI builds where timestamps reset every run, `rsync` thinks every file changed; `-c` compares content hashes instead (more CPU, far less network bandwidth)."
  },
  {
    id: 185,
    topic: "Advanced Archives & Transfer",
    question: "How do you resume a huge interrupted `rsync` transfer and limit bandwidth so you don't saturate production links?",
    answer: "Use `rsync -avz --partial --progress --bwlimit=5000 src/ prod:/dst/` (`--partial` or `-P` keeps partially transferred files for resuming; `--bwlimit=5000` caps transfer at 5,000 KB/s)."
  },
  {
    id: 186,
    topic: "Advanced Archives & Transfer",
    question: "Why does `gzip` not utilize multiple CPU cores, and what are the parallel alternatives?",
    answer: "Classic `gzip` is single-threaded. Use `pigz` (parallel gzip drop-in) or `zstd -T0` (auto-detect all CPU cores) via `tar -I 'zstd -T0' -cf out.tar.zst dir/` for massive speedups on multi-core servers."
  },
  {
    id: 187,
    topic: "Advanced Archives & Transfer",
    question: "Why can `tar` create non-deterministic archives (different SHA-256 hashes every run) even from identical files, and how do reproducible builds fix it?",
    answer: "`tar` embeds file timestamps, UID/GID, and filesystem traversal order. Reproducible builds pass `--sort=name --mtime='UTC 2020-01-01' --owner=0 --group=0 --numeric-owner` and `gzip -n` (omit gzip header timestamp)."
  },
  {
    id: 188,
    topic: "Advanced Archives & Transfer",
    question: "What does `rsync --itemize-changes` (`-i`) show during a `--dry-run`?",
    answer: "It prints an exact 11-character diff code for every entry (e.g. `>f..t......` means transferred file due to timestamp change; `*deleting` means deletion), letting you verify WHY each file would be touched."
  },
  {
    id: 189,
    topic: "Advanced Archives & Transfer",
    question: "Why is verifying a SHA-256 hash downloaded from the SAME compromised mirror insufficient on its own?",
    answer: "An attacker who compromises the mirror can replace both the binary and its `SHA256SUMS` file. True supply-chain verification checks a cryptographic signature (GPG or Sigstore/Cosign) against an independently trusted public key."
  },
  {
    id: 190,
    topic: "Advanced Archives & Transfer",
    question: "What does `rsync --link-dest=../prev-backup` enable for backup systems?",
    answer: "It creates space-efficient snapshot backups: unchanged files are hard-linked to the previous snapshot directory (taking zero extra disk space), while every dated folder still looks like a complete standalone full backup."
  },

  // 191-200: Advanced Cross-Platform, PowerShell & Automation Architecture
  {
    id: 191,
    topic: "Advanced PowerShell & Automation",
    question: "What is the PowerShell equivalent of Bash's `set -euo pipefail`?",
    answer: "Set `$ErrorActionPreference = 'Stop'` and `Set-StrictMode -Version Latest` at the top of the script. Note that native external executables (like `git` or `docker`) require checking `$LASTEXITCODE` (or `$PSNativeCommandUseErrorActionPreference = $true` in PowerShell 7.4+)."
  },
  {
    id: 192,
    topic: "Advanced PowerShell & Automation",
    question: "Why does `Get-Content big.json | ConvertFrom-Json` fail in older PowerShell unless you pass `-Raw`?",
    answer: "Without `-Raw`, `Get-Content` emits an array of separate line strings instead of one single document string. `Get-Content -Raw big.json | ConvertFrom-Json` reads the whole file as one string cleanly."
  },
  {
    id: 193,
    topic: "Advanced PowerShell & Automation",
    question: "What is the difference between PowerShell's `Write-Output` and `Write-Host`?",
    answer: "`Write-Output` sends objects down the pipeline (like Unix `stdout`) so downstream commands can capture or filter them. `Write-Host` writes directly to the console display stream, bypassing the data pipeline (similar to status logs)."
  },
  {
    id: 194,
    topic: "Advanced PowerShell & Automation",
    question: "How does `xargs -0 -P $(nproc) -n 1` turn a serial CLI task into parallel multi-core execution?",
    answer: "`-P $(nproc)` spawns up to one concurrent worker per CPU core, and `-n 1` hands one NUL-delimited input item to each worker—turning slow sequential image, lint, or test loops into parallel batch jobs."
  },
  {
    id: 195,
    topic: "Advanced PowerShell & Automation",
    question: "Why do Makefiles fail mysteriously when edited with an editor that converts tabs to spaces, and how do `.ONESHELL:` and `SHELL := /usr/bin/env bash` harden Makefiles?",
    answer: "Classic Make strictly requires literal TAB characters (`\\t`) to indent recipe lines. Setting `SHELL := /usr/bin/env bash` and `.SHELLFLAGS := -euo pipefail -c` enforces Bash strict mode across every recipe; `.ONESHELL:` runs multi-line recipes in a single shell so variables and `cd` persist across lines."
  },
  {
    id: 196,
    topic: "Advanced PowerShell & Automation",
    question: "How do you prevent WSL2 and Windows Git from fighting over file permissions (`chmod`) and line endings (`CRLF` vs `LF`)?",
    answer: "Store repos strictly inside WSL2's Linux filesystem (`~/...`), enforce LF for shell scripts via `.gitattributes` (`*.sh text eol=lf`), and avoid editing the same working tree simultaneously from both Windows Git and Linux Git."
  },
  {
    id: 197,
    topic: "Advanced PowerShell & Automation",
    question: "What is the PowerShell equivalent of Bash's `$(...)` vs single/double quoting?",
    answer: "PowerShell uses `'single'` for literal strings, `\"double\"` for variable interpolation (`$var` and `$($obj.Prop)` subexpressions), and backtick `` ` `` instead of backslash `\\` as the escape character!"
  },
  {
    id: 198,
    topic: "Advanced PowerShell & Automation",
    question: "How do you write an idempotent config-line updater in POSIX shell without duplicating lines on re-runs?",
    answer: "Check exact full-line presence first: `grep -qxF \"$LINE\" \"$FILE\" || printf '%s\\n' \"$LINE\" >> \"$FILE\"`. `-q` silences output, `-x` matches the entire line, and `-F` treats `$LINE` as a literal fixed string."
  },
  {
    id: 199,
    topic: "Advanced PowerShell & Automation",
    question: "Why should CLI tools written for automation respect `NO_COLOR`, stdout-vs-stderr separation, and exit codes?",
    answer: "Respecting `NO_COLOR` (and non-TTY detection) prevents ANSI escape garbage from polluting logs/JSON; sending diagnostics to `stderr` keeps `stdout` machine-parseable; and deterministic exit codes let callers compose tools reliably with `&&`, `||`, and `set -e`."
  },
  {
    id: 200,
    topic: "Advanced PowerShell & Automation",
    question: "How do you design a safe, observable production CLI script from scratch?",
    answer: "Start with `#!/usr/bin/env bash` and `set -euo pipefail`, parse explicit flags (`--dry-run`, `--help`), validate required env vars (`${VAR:?}`), quote every expansion, use `mktemp` + `trap cleanup EXIT`, make operations idempotent, log structured timestamps to stderr, and enforce `shellcheck` in CI."
  }
];

module.exports = cliShellAdvanced;
