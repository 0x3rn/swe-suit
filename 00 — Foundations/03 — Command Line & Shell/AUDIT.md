# Module 03 — Command Line & Shell · Coverage audit

This audit records what the module teaches, which documentation sections the lessons were checked against, which claims were corrected in this revision, and which checks were actually performed. It does not claim complete coverage of any tool.

## Documentation checked

| Source | Version | URL |
| :--- | :--- | :--- |
| GNU Bash Reference Manual | 5.2 | https://www.gnu.org/software/bash/manual/bash.html |
| POSIX.1-2017, Shell Command Language | IEEE Std 1003.1-2017 | https://pubs.opengroup.org/onlinepubs/9699919799/utilities/V3_chap02.html |
| POSIX.1-2017 utilities (grep, sed, sort, chmod, ln, rm, sh) | IEEE Std 1003.1-2017 | https://pubs.opengroup.org/onlinepubs/9699919799/utilities/ |
| GNU Coreutils Manual | 9.x | https://www.gnu.org/software/coreutils/manual/coreutils.html |
| GNU Findutils, grep, sed, gawk manuals | current | https://www.gnu.org/software/ |
| curl manual and Everything curl | 8.x | https://curl.se/docs/ |
| OpenSSH manual pages (ssh, ssh_config, ssh-keygen, scp) | 9.x | https://www.openssh.com/manual.html |
| Linux man-pages (signal, kill, proc, pipe, inode, symlink, environ, path_resolution) | 6.x | https://man7.org/linux/man-pages/ |
| jq manual | 1.7 | https://jqlang.github.io/jq/manual/ |
| rsync manual | 3.x | https://man7.org/linux/man-pages/man1/rsync.1.html |
| GNU tar, gzip, Zstandard documentation | current | https://www.gnu.org/software/tar/manual/ |
| PowerShell documentation | 7.4 | https://learn.microsoft.com/powershell/ |
| WSL documentation | current | https://learn.microsoft.com/windows/wsl/ |

The check was against the sections named in the matrix, not a page-by-page comparison of every subsection. Doc versions are the current published manuals at the time of the revision.

## Coverage matrix

| Documentation area | Specific sections used | Lesson and section |
| :--- | :--- | :--- |
| Bash start-up files | Bash Startup Files | 1 §4 |
| Zsh start-up files | Zsh Manual, Files | 1 §4 |
| Shell Command Language: lexical structure, quoting, expansions, redirection, exit status, pipelines | POSIX Chapter 2 | 1 §2, 3 §§1–4, 5 §§1–3, 7 §§2–3 |
| Pathname resolution | path_resolution(7) | 1 §5, 2 §1 |
| File utilities: mkdir, cp, mv, rm, ln, chmod, chown, stat, umask | GNU Coreutils; POSIX chmod/chown/ln/rm | 2 §§2–5 |
| Inodes and symbolic links | inode(7), symlink(7) | 2 §§1, 4 |
| Globbing and brace expansion | Bash Filename Expansion; glob(7) | 2 §3 |
| Standard streams and redirections | POSIX 2.7; Bash Redirections; dup(2) | 3 §§1–2 |
| Pipelines, `tee`, SIGPIPE | POSIX 2.9.2; pipe(7); tee(1) | 3 §3 |
| Exit status and chaining | POSIX 2.8.2; Bash Exit Status | 3 §4 |
| grep, find, sed, awk, sort, uniq | GNU manuals; POSIX utilities | 4 §§1–3 |
| jq filters and exit status | jq manual | 4 §4 |
| Shell parameters and expansions | POSIX 2.5–2.6; Bash Shell Parameter Expansion | 5 §§1, 3 |
| Command search and `PATH` | Bash Command Search and Execution; environ(7) | 5 §2 |
| Start-up configuration, aliases, functions | Bash Aliases; Shell Functions | 5 §4 |
| Environment and process inheritance | environ(7) | 5 §1 |
| Process model, PID, process group, session | proc(5); POSIX process concepts | 6 §1 |
| Job control | Bash Job Control | 6 §2 |
| Signals and default actions | signal(7); kill(2) | 6 §3 |
| Ports, sockets, `ss`, `lsof` | ss(8), lsof(8) | 6 §4 |
| Disk and inode usage, deleted open files | df(1), du(1), lsof(8) | 6 §4 |
| `set` options, errexit, nounset, pipefail | Bash The Set Builtin | 7 §2 |
| Conditional expressions and `test` | Bash Conditional Expressions; POSIX test | 7 §3 |
| Loops, functions, trap | Bash Looping Constructs; Shell Functions; Bourne Shell Builtins (trap) | 7 §4 |
| Static analysis | ShellCheck wiki (SC2045, SC2086, SC2115) | 7 §5 |
| HTTP semantics | RFC 9110; curl manual | 8 §1 |
| DNS records and queries | RFC 1035; dig(1) | 8 §2 |
| SSH authentication, configuration, forwarding | ssh(1), ssh_config(5), ssh-keygen(1), ssh-copy-id(1) | 8 §3 |
| tar, gzip, zstd, zip | GNU tar manual; gzip manual; Zstandard docs; Info-ZIP | 9 §§1–2 |
| SHA-256 and checksum verification | Coreutils sha2 utilities; GnuPG manual | 9 §3 |
| rsync algorithm, options, exit status | rsync(1) | 9 §4 |
| PowerShell pipelines and operators | about_Pipelines, about_Operators | 10 §§1–2 |
| WSL2 filesystem and process model | WSL documentation | 10 §3 |
| Make, just, xargs | GNU make manual; just manual; GNU Findutils xargs | 10 §4 |
| Idempotency, locking, dry runs | flock(1); POSIX xargs | 10 §5 |

## Claims corrected or qualified in this revision

The previous revision contained several overstatements and several statements that mixed different log formats or platform behaviours. The following were changed:

1. **Lesson 1** — `$SHELL` is the preferred login shell, not the running shell; the current shell is identified through the process table. Non-interactive Bash reads `BASH_ENV`, not `.bashrc`. The claim that a shell provides `/bin/sh` was qualified: POSIX requires a conforming `sh`, conventionally at that path.
2. **Lesson 2** — The claim that an empty variable turns `rm -rf "$DIR"/` into a machine-destroying `rm -rf /` was qualified: GNU `rm` refuses `/` without `--no-preserve-root`, while BSD `rm` has no such guard. Deletion was placed on the correct permission model (write permission on the containing directory). The `[!.]*` pattern claim was corrected, and the trailing-slash sentence for symbolic links was replaced with an unambiguous rule.
3. **Lesson 3** — The exit-status table was rewritten; the earlier text contained a self-correcting aside about `false`. The interaction between `pipefail` and SIGPIPE is stated, as is the rule that a redirection truncates the target before the command runs.
4. **Lesson 4** — The lessons no longer mix the simplified five-field demo log with the Nginx combined format. Both are defined, with their field numbers stated. The unquantified “10× faster” claim for ripgrep was removed. `jq` is described as a compiled program that is still a dependency, not as zero-dependency. `grep`'s three exit statuses and the `uniq` adjacency rule are explicit.
5. **Lesson 5** — The command-search order and the alias limitation are stated precisely; aliases append arguments rather than inserting them. `.env` is described as a convention, not a standard, and `source .env` is described as executing shell code.
6. **Lesson 6** — Signal numbers are described as platform-dependent, with names as the portable form. The escalation from SIGTERM to SIGKILL is stated, along with the cases in which SIGKILL is justified. `nohup` is not presented as a service manager. Socket ownership visibility is limited by privileges.
7. **Lesson 7** — `set -e` is documented with its exceptions rather than as a general failure handler. The `local value=$(command)` status-masking problem and the `((i++))` return status are stated. `IFS=$'\n\t'` is presented as optional and with its side effects.
8. **Lesson 8** — `-X POST` is marked redundant with `-d`. `curl` is not described as able to test browser CORS enforcement. The private-key and configuration permissions are stated. `scp` is described as using SFTP since OpenSSH 9.0.
9. **Lesson 9** — Archive extraction describes the ownership and permission behaviour instead of claiming universal preservation. The checksum-versus-signature distinction is explicit. `rsync`'s quick check (size and modification time) and its exit statuses 23 and 24 are stated.
10. **Lesson 10** — PowerShell 5.1 is distinguished from 7 for `&&` and `||`. The `curl` alias issue is scoped to Windows PowerShell 5.1. The WSL2 filesystem claim is scoped to the Linux filesystem versus `/mnt`. `xargs -r` is identified as a GNU extension. The lab recipe that used `Select-String -Path 'src\**\*'` was replaced with `Get-ChildItem -Path 'src' -Recurse -File | Select-String`, because `**` is not a documented recursive wildcard for that parameter.

## Checks performed on this revision

The checks were run locally against the module directory. The platform build, content index, and platform test suite were deliberately not run, per the task constraints.

| Check | Method | Result |
| :--- | :--- | :--- |
| Required structure | A Node script verified doctype, `lang`, charset, title, stylesheet link, and balanced `section`, `div`, `pre`, `table`, `ul`, `ol`, `script`, `main`, and `nav` tags in `index.html` and all ten lessons. | Passed |
| Inline scripts parse | Every inline `<script>` was extracted to a temporary file and checked with `node --check`. | Passed; 10 scripts |
| Scripts and demos preserved | The inline script of each lesson was compared with the pre-rewrite copy in a temporary backup. Every element `id` present before the rewrite was checked for presence afterwards. | Passed; 9 scripts byte-identical, one intentional correction in lesson 10, no identifier lost |
| Local links | Every relative `href` and `src` in the lessons and `index.html` was resolved against the filesystem. | Passed |
| Scope, references, review questions | Each lesson has a scope statement, a numbered References section with at least eight entries, and a numbered Review questions section with 6–8 items. | Passed |
| Voice scan | Visible text was stripped of `script`, `style`, `pre`, and `code` content and checked for banned marketing phrases, “let's”, “you asked”, “welcome”, and exclamation marks. | Passed; no hits |
| Interview bank shape | `require` on both interview modules returned arrays of 100 objects with `id`, `topic`, `question`, and `answer`. Identifiers run 1–100 and 101–200. | Passed |

Not performed: browser automation, screenshots, external-link sweeps, execution of commands on macOS or Windows, and execution of the PowerShell examples. The browser labs are simulations and were verified by script parsing and identifier preservation, not by clicking every control.

## Known gaps and decisions

| Gap | Decision |
| :--- | :--- |
| The practice page and interview banks were not rewritten in this revision. | Retained, because the lessons link to them. They were not re-audited for voice, and some of their wording retains the earlier style. This is recorded so the module is not described as uniformly rewritten. |
| There is no `04 — Runnable Capstone/` directory. | `PROJECT.md` supplies the brief and an executable acceptance script. The learner creates the project files. |
| macOS and BSD utilities are covered by notes, not by execution. | Out of scope for this revision. Differences that change the taught command are stated in the lesson. |
| PowerShell is covered as a comparison, not as a complete language reference. | Deliberate. The module is a command-line and POSIX shell module; lesson 10 gives the working subset. |
| The labs simulate expansion, redirection, permissions, signals, and command construction. | They are teaching aids with fixed inputs. Each lesson states that the commands should be reproduced on a real shell. |
| External links were not fetched during the revision. | The links point to stable manual locations. A future revision should run a link check and record the HTTP results. |
| No execution on Windows was performed, so the WSL2 and PowerShell statements rest on documentation. | Stated as a limitation in `README.md` and here. |
