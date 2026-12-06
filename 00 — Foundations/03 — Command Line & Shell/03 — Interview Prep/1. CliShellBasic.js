const cliShellBasic = [
  // 1-10: Terminals, Shells, Bash, Zsh & PowerShell Basics
  {
    id: 1,
    topic: "Terminals & Shells",
    question: "What is the difference between a terminal emulator and a shell?",
    answer: "A terminal emulator (such as Windows Terminal, iTerm2, GNOME Terminal, or Ghostty) is the GUI application that draws text, handles fonts/colors, and captures keyboard input. A shell (such as Bash, Zsh, Fish, or PowerShell) is the command-line interpreter running inside it that parses commands, expands variables/globs, and invokes OS processes."
  },
  {
    id: 2,
    topic: "Terminals & Shells",
    question: "How do Bash, Zsh, Fish, and PowerShell primarily differ?",
    answer: "Bash is the standard Linux and CI scripting shell. Zsh is the default interactive shell on macOS with enhanced completion and theming. Fish focuses on out-of-the-box ergonomics but is not POSIX-compatible. PowerShell (pwsh) is cross-platform and passes structured .NET objects through pipes instead of raw text."
  },
  {
    id: 3,
    topic: "Terminals & Shells",
    question: "What is the difference between an absolute path and a relative path?",
    answer: "An absolute path starts from the filesystem root (`/` on POSIX, e.g. `/etc/hosts`, or a drive root like `C:\\` on Windows) and resolves identically from any directory. A relative path (e.g. `./src/app.js` or `../README.md`) is resolved relative to your Current Working Directory."
  },
  {
    id: 4,
    topic: "Terminals & Shells",
    question: "What do `.`, `..`, and `~` represent in POSIX paths?",
    answer: "`.` refers to the current directory, `..` refers to the parent directory, and `~` expands to the current user's home directory (`$HOME`, such as `/home/alice` on Linux or `/Users/alice` on macOS)."
  },
  {
    id: 5,
    topic: "Terminals & Shells",
    question: "What does `cd -` do?",
    answer: "It switches back to your immediately previous working directory (stored in `$OLDPWD`) and prints the new path, allowing rapid toggling between two folders."
  },
  {
    id: 6,
    topic: "Terminals & Shells",
    question: "Why don't files like `.env` or `.gitignore` appear when you run plain `ls`?",
    answer: "By Unix convention, filenames starting with a dot (`.`) are hidden dotfiles. Running `ls -a` (or `ls -la` for long listing with permissions and sizes, or `ls -A` to exclude `.` and `..`) reveals them."
  },
  {
    id: 7,
    topic: "Terminals & Shells",
    question: "What is the difference between a login shell and an interactive non-login shell?",
    answer: "A login shell starts when logging into a machine via SSH, console, or a new macOS Terminal window and reads profile files like `~/.bash_profile` or `~/.zprofile`. An interactive non-login shell (like opening a new terminal tab on Linux) reads `~/.bashrc` or `~/.zshrc`."
  },
  {
    id: 8,
    topic: "Terminals & Shells",
    question: "How do you apply edits made to `~/.bashrc` or `~/.zshrc` without opening a new terminal?",
    answer: "Run `source ~/.zshrc` (or POSIX shorthand `. ~/.zshrc`) to execute the config inside the current shell process, or run `exec \"$SHELL\" -l` to cleanly restart the shell."
  },
  {
    id: 9,
    topic: "Terminals & Shells",
    question: "Why do Windows CRLF (`\\r\\n`) line endings break shell scripts on Linux?",
    answer: "Linux expects LF (`\\n`). A trailing carriage return `\\r` on the shebang line makes the kernel search for an interpreter literally named `bash\\r`, failing with `bad interpreter: No such file or directory`."
  },
  {
    id: 10,
    topic: "Terminals & Shells",
    question: "What does `pwd` display, and what does `pwd -P` add?",
    answer: "`pwd` prints your Current Working Directory. `pwd -P` resolves any symbolic links in the path to display the true physical filesystem directory."
  },

  // 11-20: Files, Directories, Globs & Permissions
  {
    id: 11,
    topic: "Files & Permissions",
    question: "What does the `-p` flag do in `mkdir -p a/b/c`?",
    answer: "It creates any missing parent directories automatically and exits with status 0 (no error) if the directory already exists, making it safe and idempotent for scripts."
  },
  {
    id: 12,
    topic: "Files & Permissions",
    question: "Why is `rm -rf` particularly dangerous compared to deleting files in a desktop file manager?",
    answer: "`rm` unlinks files directly at the OS level with no Trash or Recycle Bin recovery. `-r` deletes recursively through all subdirectories and `-f` suppresses every confirmation prompt, so a typo or empty variable can destroy critical data instantaneously."
  },
  {
    id: 13,
    topic: "Files & Permissions",
    question: "What does `--` mean in commands like `rm -- \"$file\"`?",
    answer: "`--` signals the end of CLI options/flags. Anything after `--` is treated strictly as a positional filename, preventing a file named `-rf` or `--force` from being interpreted as a flag."
  },
  {
    id: 14,
    topic: "Files & Permissions",
    question: "What is the difference between `*`, `?`, and `**` in shell globbing?",
    answer: "`*` matches zero or more characters inside a single directory (not `/`). `?` matches exactly one single character. `**` (globstar, enabled by default in Zsh or via `shopt -s globstar` in Bash 4+) matches recursively across zero or more nested directories."
  },
  {
    id: 15,
    topic: "Files & Permissions",
    question: "Are shell globs expanded by the shell or by the target command on Unix/Linux?",
    answer: "On POSIX systems, the shell expands globs into a list of matching filenames BEFORE invoking the command. The command itself never sees the literal `*` unless nothing matched."
  },
  {
    id: 16,
    topic: "Files & Permissions",
    question: "What is the difference between a symbolic link (`ln -s`) and a hard link (`ln`)?",
    answer: "A symbolic link is a separate special file containing a path pointer to another file or directory; it works across filesystems and becomes dangling if the target is deleted. A hard link is an additional directory entry pointing directly to the same inode on the same filesystem; data stays alive until all hard links are deleted."
  },
  {
    id: 17,
    topic: "Files & Permissions",
    question: "How do octal Unix permission numbers like `755` and `644` translate to `rwx` bits?",
    answer: "Each digit represents Owner, Group, and Others by summing Read (4) + Write (2) + Execute (1). Thus `755` = `rwxr-xr-x` (executables/directories), `644` = `rw-r--r--` (regular files), and `600` = `rw-------` (private keys/secrets)."
  },
  {
    id: 18,
    topic: "Files & Permissions",
    question: "What does the execute (`x`) permission bit mean on a directory?",
    answer: "On a directory, `x` grants traversal (search) permission—allowing you to `cd` into it or access files inside it if you know their names. Without `x`, even a directory with `r` cannot be entered or have its files opened."
  },
  {
    id: 19,
    topic: "Files & Permissions",
    question: "What is the purpose of `chown` vs `chmod`?",
    answer: "`chmod` changes permission mode bits (read/write/execute), whereas `chown user:group file` changes who owns the file and which group it belongs to."
  },
  {
    id: 20,
    topic: "Files & Permissions",
    question: "What does `umask 022` do when new files and directories are created?",
    answer: "`umask` masks out (removes) default permission bits on newly created entries. With `022`, new files start from `666` minus `022` = `644` (`rw-r--r--`), and new directories start from `777` minus `022` = `755` (`rwxr-xr-x`)."
  },

  // 21-30: Streams, Redirection, Pipes & Exit Codes
  {
    id: 21,
    topic: "Streams & Pipes",
    question: "What are the three standard file descriptors every Unix process inherits?",
    answer: "File descriptor `0` is `stdin` (standard input), `1` is `stdout` (standard normal output), and `2` is `stderr` (standard error/diagnostic output)."
  },
  {
    id: 22,
    topic: "Streams & Pipes",
    question: "Why does Unix separate `stdout` and `stderr` instead of using one output stream?",
    answer: "Separating them lets you pipe clean program data (`stdout`) into downstream tools like `jq` or `grep` while errors, warnings, and progress messages (`stderr`) still surface on the terminal without corrupting the data stream."
  },
  {
    id: 23,
    topic: "Streams & Pipes",
    question: "What is the difference between `>` and `>>`?",
    answer: "`> file` truncates (overwrites) `file` from byte 0 before writing `stdout`. `>> file` appends `stdout` to the end of `file` without erasing existing content."
  },
  {
    id: 24,
    topic: "Streams & Pipes",
    question: "What is `/dev/null` used for?",
    answer: "`/dev/null` is a virtual null device that immediately discards all bytes written to it. Redirecting `2> /dev/null` silences noisy error output without creating a file."
  },
  {
    id: 25,
    topic: "Streams & Pipes",
    question: "How does a Unix pipe (`cmd1 | cmd2`) work?",
    answer: "It wires `cmd1`'s `stdout` (FD 1) directly into `cmd2`'s `stdin` (FD 0) through an in-memory kernel pipe buffer. Both processes run concurrently and stream data without creating temporary files."
  },
  {
    id: 26,
    topic: "Streams & Pipes",
    question: "What does the `tee` command do?",
    answer: "`tee file.log` reads `stdin` and simultaneously writes a copy to both `file.log` and `stdout`, letting you watch output live on screen while saving it to disk (use `tee -a` to append)."
  },
  {
    id: 27,
    topic: "Streams & Pipes",
    question: "What do exit code `0` and non-zero exit codes mean, and how do you inspect the last command's exit code?",
    answer: "Exit code `0` means success; any integer from `1` to `255` indicates failure or a specific error condition. You inspect the immediately preceding command's exit status with `echo $?`."
  },
  {
    id: 28,
    topic: "Streams & Pipes",
    question: "What is the difference between `cmd1 && cmd2`, `cmd1 || cmd2`, and `cmd1 ; cmd2`?",
    answer: "`&&` runs `cmd2` only if `cmd1` exits `0` (success). `||` runs `cmd2` only if `cmd1` exits non-zero (failure). `;` always runs `cmd2` unconditionally after `cmd1` finishes."
  },
  {
    id: 29,
    topic: "Streams & Pipes",
    question: "How do you redirect ONLY `stderr` to a file called `errors.log`?",
    answer: "Use `command 2> errors.log`. Standard output (`stdout`) continues going to the terminal or downstream pipe."
  },
  {
    id: 30,
    topic: "Streams & Pipes",
    question: "What does exit code `127` typically indicate in POSIX shells?",
    answer: "Exit code `127` means 'command not found'—the shell could not locate the executable in `$PATH` or at the specified path."
  },

  // 31-40: Text Processing (grep, rg, find, sed, awk, jq)
  {
    id: 31,
    topic: "Text Processing",
    question: "What is the conceptual difference between `grep` and `find`?",
    answer: "`grep` searches for text patterns INSIDE file contents. `find` searches the directory hierarchy for files matching metadata criteria such as filename, type, size, permissions, or modification time."
  },
  {
    id: 32,
    topic: "Text Processing",
    question: "What do the flags in `grep -rnEi \"error|timeout\" logs/` mean?",
    answer: "`-r` searches directories recursively, `-n` prints line numbers, `-E` enables extended regular expressions (supporting `|`, `+`, `?`), and `-i` makes matching case-insensitive."
  },
  {
    id: 33,
    topic: "Text Processing",
    question: "Why do many developers prefer `rg` (ripgrep) over `grep -r` for searching codebases?",
    answer: "`rg` is recursive by default, automatically respects `.gitignore` (skipping `node_modules/`, `.git/`, and build artifacts), skips binary files, and uses high-speed SIMD/Rust search."
  },
  {
    id: 34,
    topic: "Text Processing",
    question: "What does `tail -f /var/log/app.log` do?",
    answer: "It prints the last 10 lines of the file and keeps the file open, streaming new lines live to your terminal as the application appends them."
  },
  {
    id: 35,
    topic: "Text Processing",
    question: "Why do you always pipe through `sort` before `uniq -c`?",
    answer: "`uniq` only collapses consecutive identical lines. Sorting first groups all identical lines next to each other so `uniq -c` can accurately count total occurrences."
  },
  {
    id: 36,
    topic: "Text Processing",
    question: "What does `wc -l` calculate?",
    answer: "It counts the number of newline characters (lines) in a file or piped stream—commonly used to count search matches like `grep 'ERROR' app.log | wc -l`."
  },
  {
    id: 37,
    topic: "Text Processing",
    question: "How do you extract the 1st and 3rd columns of a comma-separated CSV file using `cut`?",
    answer: "Run `cut -d',' -f1,3 data.csv`, where `-d','` sets the delimiter to a comma and `-f1,3` selects fields 1 and 3."
  },
  {
    id: 38,
    topic: "Text Processing",
    question: "When should you reach for `sed` vs `awk`?",
    answer: "Use `sed` for straightforward line-by-line regex substitutions or printing line ranges (e.g. `sed 's/old/new/g'`). Use `awk` when working with columns/fields, numeric filters, or aggregations (e.g. `awk '$9 >= 500 {print $1, $7}'`)."
  },
  {
    id: 39,
    topic: "Text Processing",
    question: "What does the `-r` flag do in `jq -r '.users[].email' data.json`?",
    answer: "`-r` stands for raw output: it strips the surrounding JSON double quotes from string results so the clean values can be used directly by other CLI tools or shell variables."
  },
  {
    id: 40,
    topic: "Text Processing",
    question: "How do you filter a JSON array with `jq` to keep only objects where `status` is `500`?",
    answer: "Run `jq '.[] | select(.status == 500)' response.json` (or wrap in `[ ... ]` to output a valid JSON array)."
  },

  // 41-50: Environment Variables, PATH, Quoting & Config
  {
    id: 41,
    topic: "Env Vars & Quoting",
    question: "Why does `NAME = \"Alice\"` fail in Bash/Zsh?",
    answer: "POSIX shells forbid spaces around `=` in variable assignments. With spaces, the shell tries to execute a command named `NAME` with arguments `=` and `Alice`. Always write `NAME=\"Alice\"`."
  },
  {
    id: 42,
    topic: "Env Vars & Quoting",
    question: "What is the difference between `PORT=3000` and `export PORT=3000`?",
    answer: "`PORT=3000` creates a local shell variable visible only inside the current shell. `export PORT=3000` promotes it to an environment variable inherited by child processes launched from that shell."
  },
  {
    id: 43,
    topic: "Env Vars & Quoting",
    question: "How do you pass an environment variable to just one single command without setting it for your whole terminal session?",
    answer: "Prefix the command directly: `NODE_ENV=production PORT=8080 node server.js`. The variable exists only in that child process's environment."
  },
  {
    id: 44,
    topic: "Env Vars & Quoting",
    question: "How does the `$PATH` environment variable work?",
    answer: "`$PATH` is an ordered, colon-separated list of directories (semicolon-separated on Windows). When you type a bare command name like `git`, the shell scans `$PATH` from left to right and executes the first matching executable it finds."
  },
  {
    id: 45,
    topic: "Env Vars & Quoting",
    question: "Why should you prefer `command -v tool` or `type -a tool` over `which tool`?",
    answer: "`command -v` and `type` are shell builtins that understand aliases, functions, and builtins and have consistent POSIX exit codes. `which` is an external utility whose behavior and exit codes vary across Linux/macOS distributions."
  },
  {
    id: 46,
    topic: "Env Vars & Quoting",
    question: "What is the difference between single quotes (`'...'`) and double quotes (`\"...\"`) in Bash/Zsh?",
    answer: "Single quotes treat every character completely literally (no `$VAR` or `$(cmd)` expansion). Double quotes expand `$VAR` and `$(cmd)` while safely preventing word splitting and glob expansion."
  },
  {
    id: 47,
    topic: "Env Vars & Quoting",
    question: "Why is unquoted `rm $FILE` a classic bug?",
    answer: "If `FILE` contains spaces (e.g. `my notes.txt`), unquoted expansion splits it into two separate arguments (`my` and `notes.txt`). If it contains `*`, the shell also performs glob expansion! Always quote: `rm -- \"$FILE\"`."
  },
  {
    id: 48,
    topic: "Env Vars & Quoting",
    question: "When should you write a shell function instead of an `alias`?",
    answer: "Use a function whenever you need positional arguments (`$1`, `$@`), conditionals, loops, or multi-step logic (e.g. `mkcd() { mkdir -p \"$1\" && cd \"$1\"; }`). Aliases only perform simple prefix text substitution."
  },
  {
    id: 49,
    topic: "Env Vars & Quoting",
    question: "Why must you never include `.` (the current directory) in `$PATH`?",
    answer: "If `.` is in `$PATH`, navigating into a shared or untrusted directory containing a malicious file named `ls` or `git` could execute that trojan binary when you run routine commands."
  },
  {
    id: 50,
    topic: "Env Vars & Quoting",
    question: "What are two essential security rules for `.env` files?",
    answer: "Never commit `.env` to Git (add it to `.gitignore` and commit only `.env.example`), and restrict permissions on server `.env` files to owner-only (`chmod 600 .env`)."
  },

  // 51-60: Processes, Jobs, Signals & System Monitoring
  {
    id: 51,
    topic: "Processes & Monitoring",
    question: "What is the difference between pressing `Ctrl+C` and `Ctrl+Z` in a terminal?",
    answer: "`Ctrl+C` sends `SIGINT` to terminate/interrupt the foreground process. `Ctrl+Z` sends `SIGTSTP`, pausing (suspending) the process in the background without killing it so you can resume it with `fg` or `bg`."
  },
  {
    id: 52,
    topic: "Processes & Monitoring",
    question: "How do `jobs`, `fg`, and `bg` work together?",
    answer: "`jobs` lists processes suspended or running in the background of your current shell with job numbers (`%1`, `%2`). `bg %1` resumes a paused job in the background, and `fg %1` brings it back to the foreground."
  },
  {
    id: 53,
    topic: "Processes & Monitoring",
    question: "Why is `pgrep -af node` often cleaner than `ps aux | grep node`?",
    answer: "`ps aux | grep node` frequently lists the `grep node` process itself in the output and can cause accidental matches. `pgrep` searches the process table directly and excludes itself automatically."
  },
  {
    id: 54,
    topic: "Processes & Monitoring",
    question: "What is the difference between `kill <pid>` (`SIGTERM`) and `kill -9 <pid>` (`SIGKILL`)?",
    answer: "`SIGTERM` (15, the default) asks the process politely to shut down so it can finish requests, flush disk buffers, and clean up temp files. `SIGKILL` (9) is enforced immediately by the kernel and cannot be caught, risking data corruption."
  },
  {
    id: 55,
    topic: "Processes & Monitoring",
    question: "What does `nohup` do when launching a long-running command over SSH?",
    answer: "`nohup` tells the child process to ignore the `SIGHUP` (hangup) signal sent when your terminal or SSH session disconnects, keeping the process running in the background."
  },
  {
    id: 56,
    topic: "Processes & Monitoring",
    question: "Why do senior engineers prefer `tmux` over `nohup` for remote maintenance tasks?",
    answer: "`tmux` keeps an entire interactive terminal session alive on the server after you detach or lose Wi-Fi, allowing you to reattach later (`tmux attach`), view scrollback, and split panes."
  },
  {
    id: 57,
    topic: "Processes & Monitoring",
    question: "How do you diagnose `EADDRINUSE` and find which process is listening on TCP port 8080?",
    answer: "Run `lsof -i :8080` (works on macOS and Linux) or `ss -tulpn | grep :8080` (modern Linux) to display the exact PID and program name holding the socket."
  },
  {
    id: 58,
    topic: "Processes & Monitoring",
    question: "What is the difference between `df -h` and `du -sh *`?",
    answer: "`df -h` reports free and used disk space across entire mounted filesystems. `du -sh *` calculates the disk space consumed by each individual file and directory in the current folder."
  },
  {
    id: 59,
    topic: "Processes & Monitoring",
    question: "What does `SIGHUP` (`kill -HUP <pid>`) commonly trigger in server daemons like Nginx?",
    answer: "Many long-running daemons catch `SIGHUP` as a signal to reload their configuration files gracefully without dropping active connections."
  },
  {
    id: 60,
    topic: "Processes & Monitoring",
    question: "What does `ss -tulpn` show on Linux?",
    answer: "It lists listening (`-l`) TCP (`-t`) and UDP (`-u`) sockets with numeric ports (`-n`) and owning process names/PIDs (`-p`). `ss` is the modern replacement for legacy `netstat`."
  },

  // 61-70: Shell Scripting, Strict Mode, Conditionals & Loops
  {
    id: 61,
    topic: "Shell Scripting",
    question: "What is a shebang (`#!/usr/bin/env bash`), and why is it preferred over `#!/bin/bash`?",
    answer: "The shebang on line 1 tells the OS kernel which interpreter executes the script. Using `/usr/bin/env bash` locates `bash` dynamically via `$PATH`, making the script portable across Linux, macOS (Homebrew Bash), BSD, and NixOS."
  },
  {
    id: 62,
    topic: "Shell Scripting",
    question: "What does each letter in `set -euo pipefail` enforce?",
    answer: "`-e` exits immediately when a command fails; `-u` errors out when referencing an unset variable; `-o pipefail` makes a pipeline return a non-zero status if ANY command in the pipeline fails rather than only the last one."
  },
  {
    id: 63,
    topic: "Shell Scripting",
    question: "Why is `[[ ... ]]` safer than `[ ... ]` in Bash scripts?",
    answer: "`[[ ... ]]` is a Bash keyword that avoids word-splitting and pathname expansion on variables inside it, supports `&&` / `||` cleanly, supports pattern/regex matching (`=~`), and doesn't crash on empty variables."
  },
  {
    id: 64,
    topic: "Shell Scripting",
    question: "Why should you declare variables inside Bash functions using `local`?",
    answer: "All Bash variables are GLOBAL by default, even when assigned inside a function. Using `local var=\"...\"` scopes the variable strictly to that function so it cannot accidentally overwrite outer script variables."
  },
  {
    id: 65,
    topic: "Shell Scripting",
    question: "How does `trap cleanup EXIT` make scripts more reliable?",
    answer: "It registers a handler function that runs automatically whenever the script terminates—whether it succeeds normally, aborts due to `set -e`, or is interrupted—ensuring temporary directories and lock files are always cleaned up."
  },
  {
    id: 66,
    topic: "Shell Scripting",
    question: "Why is `for f in $(ls *.txt)` considered a shell scripting anti-pattern?",
    answer: "Parsing `ls` breaks whenever filenames contain spaces, newlines, or glob characters. Always iterate directly over a glob: `for f in *.txt; do ... done` (with `shopt -s nullglob` if empty matches are possible)."
  },
  {
    id: 67,
    topic: "Shell Scripting",
    question: "What is the idiomatic, safe way to read a file line-by-line in Bash?",
    answer: "Use `while IFS= read -r line; do printf '%s\\n' \"$line\"; done < file.txt`. `IFS=` preserves leading/trailing whitespace and `-r` prevents backslashes from being interpreted as escape characters."
  },
  {
    id: 68,
    topic: "Shell Scripting",
    question: "What is `shellcheck`?",
    answer: "`shellcheck` is the industry-standard static analysis linter for sh/bash/dash/ksh scripts. It detects quoting bugs, syntax traps, portability issues, and dangerous patterns before scripts ever run."
  },
  {
    id: 69,
    topic: "Shell Scripting",
    question: "What does `${VAR:-default}` do in parameter expansion?",
    answer: "If `VAR` is unset or empty, it evaluates to `default` without failing under `set -u`—ideal for optional configuration variables with safe fallbacks."
  },
  {
    id: 70,
    topic: "Shell Scripting",
    question: "What is the difference between `\"$@\"` and `\"$*\"` when forwarding function or script arguments?",
    answer: "`\"$@\"` expands each positional argument as its own separate quoted word, preserving spaces inside arguments. `\"$*\"` merges all arguments into a single string joined by the first character of `IFS`. Almost always use `\"$@\"`."
  },

  // 71-80: Networking CLI Tools (curl, dig, ss, SSH)
  {
    id: 71,
    topic: "Networking CLI",
    question: "What does `curl -fsSL <url>` mean flag-by-flag?",
    answer: "`-f` fails with a non-zero exit code on HTTP 4xx/5xx errors; `-s` silences the progress meter; `-S` still prints errors if it fails; `-L` follows HTTP 3xx redirects."
  },
  {
    id: 72,
    topic: "Networking CLI",
    question: "How do you send a JSON POST request with a Bearer token using `curl`?",
    answer: "`curl -fsSL -X POST -H \"Authorization: Bearer $TOKEN\" -H \"Content-Type: application/json\" -d '{\"key\":\"val\"}' https://api.example.com/items`."
  },
  {
    id: 73,
    topic: "Networking CLI",
    question: "What is the difference between `curl -i` and `curl -v`?",
    answer: "`-i` includes the HTTP response headers above the response body on stdout. `-v` enables full verbose diagnostics on stderr showing DNS resolution, TCP connection, TLS handshake, request headers, and response headers."
  },
  {
    id: 74,
    topic: "Networking CLI",
    question: "What is `dig` used for?",
    answer: "`dig` (Domain Information Groper) queries DNS servers to inspect A, AAAA, CNAME, MX, NS, and TXT records, TTLs, and propagation (e.g. `dig @1.1.1.1 example.com A +short`)."
  },
  {
    id: 75,
    topic: "Networking CLI",
    question: "Why can `ping` fail even when a web server or database is completely healthy?",
    answer: "`ping` uses ICMP Echo packets, which many cloud firewalls and load balancers intentionally block. Use `nc -zv host port` or `curl` to test actual TCP/HTTP reachability."
  },
  {
    id: 76,
    topic: "Networking CLI",
    question: "Why is `ssh-keygen -t ed25519` recommended over legacy RSA keys?",
    answer: "Ed25519 uses modern elliptic-curve cryptography that offers strong security with tiny key sizes, faster signing/verification, and resistance to side-channel attacks."
  },
  {
    id: 77,
    topic: "Networking CLI",
    question: "Which SSH key file do you copy to remote servers, and which file must never leave your machine?",
    answer: "Only the public key (`id_ed25519.pub`) is added to the remote server's `~/.ssh/authorized_keys`. The private key (`id_ed25519`) must stay strictly on your local machine with `chmod 600`."
  },
  {
    id: 78,
    topic: "Networking CLI",
    question: "How does `~/.ssh/config` simplify daily SSH work?",
    answer: "It defines reusable host aliases specifying `HostName`, `User`, `Port`, `IdentityFile`, and `ProxyJump`, turning long commands into `ssh prod-api` or `rsync ./dist/ prod-api:/srv/app/`."
  },
  {
    id: 79,
    topic: "Networking CLI",
    question: "What does SSH local port forwarding (`ssh -N -L 5433:127.0.0.1:5432 prod-api`) accomplish?",
    answer: "It opens port `5433` on your local machine and securely tunnels traffic over SSH to `127.0.0.1:5432` as seen from `prod-api`, letting you access private internal databases without exposing them to the public internet."
  },
  {
    id: 80,
    topic: "Networking CLI",
    question: "What does `nc -zv db.internal 5432` test?",
    answer: "Netcat (`nc`) performs a zero-I/O (`-z`) verbose (`-v`) TCP handshake check to verify whether port 5432 on `db.internal` is reachable and accepting connections."
  },

  // 81-90: Archives, Compression, Checksums & File Transfer
  {
    id: 81,
    topic: "Archives & Transfer",
    question: "Why do Unix archives often have two extensions like `.tar.gz` or `.tar.zst`?",
    answer: "`tar` bundles multiple files, folders, and POSIX permissions into a single uncompressed archive stream, and then a stream compressor like `gzip` or `zstd` compresses that single stream."
  },
  {
    id: 82,
    topic: "Archives & Transfer",
    question: "What do the flags in `tar -czf app.tar.gz dist/` mean?",
    answer: "`-c` creates a new archive, `-z` compresses it with `gzip`, and `-f` specifies the output archive filename (which must immediately follow `-f`)."
  },
  {
    id: 83,
    topic: "Archives & Transfer",
    question: "How do you inspect a `.tar.gz` file before extracting it, and why should you?",
    answer: "Run `tar -tf archive.tar.gz` to list every entry first. This prevents a 'tarbomb' from dumping hundreds of loose files into your current directory (use `-C target_dir` to extract safely)."
  },
  {
    id: 84,
    topic: "Archives & Transfer",
    question: "Why is `zstd` (`zstandard`) replacing `gzip` in many modern workflows?",
    answer: "`zstd` delivers comparable or better compression ratios than `gzip` while compressing and decompressing 3x–5x faster and supporting multi-threading."
  },
  {
    id: 85,
    topic: "Archives & Transfer",
    question: "How do you verify a file's SHA-256 checksum on Linux vs macOS?",
    answer: "On Linux use `sha256sum file.tar.gz` (or `sha256sum -c SHA256SUMS.txt`). On macOS use `shasum -a 256 file.tar.gz` (or `shasum -a 256 -c SHA256SUMS.txt`)."
  },
  {
    id: 86,
    topic: "Archives & Transfer",
    question: "Why is `rsync` generally superior to `scp` for syncing directories to a server?",
    answer: "`rsync` performs delta transfers—skipping unchanged files and sending only modified blocks—supports compression (`-z`), preserves permissions/symlinks (`-a`), supports `--exclude`, and can resume interrupted transfers."
  },
  {
    id: 87,
    topic: "Archives & Transfer",
    question: "What does the `-a` flag in `rsync -avz` stand for?",
    answer: "`-a` is archive mode (equivalent to `-rlptgoD`), which copies recursively while preserving symlinks, permissions, modification times, group, owner, and special files."
  },
  {
    id: 88,
    topic: "Archives & Transfer",
    question: "What is the trailing-slash rule in `rsync`?",
    answer: "`rsync -a src/ dest/` (with trailing slash) copies the CONTENTS of `src` into `dest/`. `rsync -a src dest/` (without trailing slash) creates `dest/src/`."
  },
  {
    id: 89,
    topic: "Archives & Transfer",
    question: "Why should you ALWAYS pair `rsync --delete` with `--dry-run` first?",
    answer: "`--delete` removes files on the destination that are absent from the source. Running `--dry-run` (`-n`) previews every deletion without touching disk so a wrong path cannot wipe production."
  },
  {
    id: 90,
    topic: "Archives & Transfer",
    question: "When is `.zip` preferable to `.tar.gz`?",
    answer: "`.zip` is best when sharing archives with Windows/macOS non-technical users or systems that need random-access extraction of individual files without decompressing the entire archive."
  },

  // 91-100: Modern CLI Workflows, PowerShell & Automation
  {
    id: 91,
    topic: "Modern CLI & PowerShell",
    question: "How does PowerShell's pipeline fundamentally differ from Bash/Unix pipelines?",
    answer: "Unix pipes stream untyped plain text/bytes that downstream tools parse with `awk`/`cut`. PowerShell pipes pass strongly typed .NET objects whose properties (e.g. `$_.Length`, `$_.Name`) can be filtered directly via `Where-Object` and `Select-Object`."
  },
  {
    id: 92,
    topic: "Modern CLI & PowerShell",
    question: "What is the PowerShell Verb-Noun naming convention?",
    answer: "PowerShell cmdlets use standardized `Verb-Noun` names like `Get-ChildItem`, `Set-Location`, `Select-String`, and `Invoke-RestMethod`, making commands predictable and discoverable via `Get-Command`."
  },
  {
    id: 93,
    topic: "Modern CLI & PowerShell",
    question: "Why should you run `curl.exe` instead of `curl` inside legacy Windows PowerShell 5.1?",
    answer: "In Windows PowerShell 5.1, `curl` is a built-in alias for `Invoke-WebRequest`, which does not accept standard curl flags like `-fsSL` or `-X`. Typing `curl.exe` invokes the real Windows-bundled curl binary."
  },
  {
    id: 94,
    topic: "Modern CLI & PowerShell",
    question: "What is WSL2 on Windows, and where should you store Git repositories when using it?",
    answer: "WSL2 runs a real Linux kernel inside a lightweight VM on Windows. Store repos inside the Linux filesystem (e.g. `~/projects`) rather than `/mnt/c/` because cross-OS filesystem translation makes `/mnt/c/` drastically slower."
  },
  {
    id: 95,
    topic: "Modern CLI & PowerShell",
    question: "What problem does `xargs` solve, and why pair it with `-0`?",
    answer: "`xargs` turns lines from `stdin` into command-line arguments for tools that don't read `stdin` (like `rm` or `cp`). Pairing `find -print0 | xargs -0` uses NUL delimiters so filenames with spaces, quotes, or newlines never break."
  },
  {
    id: 96,
    topic: "Modern CLI & PowerShell",
    question: "Why do teams put a `Makefile` or `justfile` at the root of a repository?",
    answer: "They document and standardize repeatable project tasks (`make dev`, `just test`, `just migrate`) into short memorable commands so every developer and CI runner executes identical steps."
  },
  {
    id: 97,
    topic: "Modern CLI & PowerShell",
    question: "What is `.PHONY` in a `Makefile`?",
    answer: "`.PHONY: build test clean` tells `make` that those targets are task names rather than output filenames, so `make clean` still runs even if a file literally named `clean` exists in the folder."
  },
  {
    id: 98,
    topic: "Modern CLI & PowerShell",
    question: "Why do some teams choose `justfile` (`just`) over `Makefile`?",
    answer: "`just` is purpose-built as a command runner (not a C build tool): it accepts spaces or tabs cleanly, supports `.env` auto-loading, passes recipe arguments naturally, and works identically on Windows, macOS, and Linux."
  },
  {
    id: 99,
    topic: "Modern CLI & PowerShell",
    question: "What does it mean for a shell script or automation task to be idempotent?",
    answer: "Running it once or running it ten times in a row produces the exact same final system state without errors, duplicated config lines, or unintended side effects."
  },
  {
    id: 100,
    topic: "Modern CLI & PowerShell",
    question: "What is a `--dry-run` pattern in CLI engineering?",
    answer: "A preview flag (built into tools like `rsync --dry-run`, `git clean -n`, or custom scripts) that prints every change or deletion it would make without modifying files or remote state."
  }
];

module.exports = cliShellBasic;
