# Module 03 — Command Line & Shell · Syllabus Coverage Audit

This document verifies 100% syllabus coverage across all 10 lessons, 10 interactive labs, the 3-tab Practice Arcade, and the 200-question Interview Prep bank.

## Deliverable Inventory

| Deliverable | Path | Status |
| :--- | :--- | :--- |
| Visual Hub Dashboard | `index.html` | Included |
| Plain-English Study Guide | `README.md` | Included |
| Coverage Audit | `AUDIT.md` | Included |
| Responsive Theme Stylesheet | `01 — Core Lessons/cli-styles.css` | Included |
| Core Lessons (1–10) | `01 — Core Lessons/1.*.html` – `10.*.html` | Included (10/10) |
| Interactive Arcade (3 Tabs) | `02 — Practice & Challenges/interactive-cli-challenges.html` | Included |
| Interview Prep Basic (Q1–100) | `03 — Interview Prep/1. CliShellBasic.js` | Included (100 Q&As) |
| Interview Prep Advanced (Q101–200) | `03 — Interview Prep/2. CliShellAdvanced.js` | Included (100 Q&As) |

## Syllabus Coverage Matrix

| # | Domain & Required Concepts | Core Lesson | Interactive Browser Lab | Arcade & Interview Prep |
| :-: | :--- | :--- | :--- | :--- |
| 01 | Terminal emulator vs Shell (`bash`, `zsh`, `fish`, `pwsh`), POSIX vs Windows, login vs interactive shells, `.bashrc`/`.zshrc`, `pwd`, `cd`, `ls -la`, `tree`, absolute vs relative paths | `1. terminalsShellsBashZshAndPowershellBasics.html` | Interactive Terminal Navigation Simulator | Quiz Q1–Q2 · Basic Q1–10 · Adv Q101–110 |
| 02 | `mkdir -p`, `cp -r`, `mv`, `rm` (`rm -rf` hazards), globs (`*`, `?`, `[...]`, `**`), symlinks (`ln -s`), `chmod`, `chown`, `umask`, `stat` | `2. filesDirectoriesGlobsAndPermissions.html` | Interactive Glob & Path Matcher + `chmod` Calculator | Quiz Q3–Q4 · Bug Hunt L1, L8 · Basic Q11–20 · Adv Q111–120 |
| 03 | File descriptors `0`/`1`/`2`, redirection (`>`, `>>`, `2>`, `2>&1`, `&>`, `/dev/null`), pipes (`|`), `tee`, exit codes (`$?`), short-circuiting (`&&`, `||`, `;`) | `3. streamsRedirectionPipesAndExitCodes.html` | Interactive Stream & Pipe Simulator | Quiz Q5–Q6 · Bug Hunt L5, L6 · Pipeline Builder · Basic Q21–30 · Adv Q121–130 |
| 04 | `grep -rnE`, `rg` (ripgrep), `find`, `fd`, `head`, `tail -f`, `cut`, `sort`, `uniq -c`, `wc`, `sed`, `awk`, `jq` | `4. textProcessingGrepRipgrepSedAwkAndJq.html` | Interactive Log & `jq` Pipeline Playground | Quiz Q7–Q8 · Pipeline Builder · Basic Q31–40 · Adv Q131–140 |
| 05 | Shell vs exported `env` vars, `PATH` (`which`, `command -v`, `type`), `'single'` vs `"double"` vs unquoted word-splitting, aliases vs functions, `.env` safety | `5. environmentVariablesPathAliasesAndShellConfig.html` | Interactive Quoting & Expansion Tester | Quiz Q9–Q10 · Bug Hunt L2, L7 · Basic Q41–50 · Adv Q141–150 |
| 06 | Foreground/background jobs (`&`, `Ctrl+Z`, `bg`, `fg`, `jobs`), `ps aux`, `pgrep`, `pkill`, `kill -TERM` vs `kill -9`, `nohup`, `tmux`, `lsof -i :PORT`, `ss`/`netstat`, `df -h`, `du -sh` | `6. processesJobsSignalsAndSystemMonitoring.html` | Interactive Process & Port Troubleshooting Lab | Quiz Q11–Q12 · Bug Hunt L10 · Basic Q51–60 · Adv Q151–160 |
| 07 | Shebang (`#!/usr/bin/env bash`), `set -euo pipefail`, `IFS`, `[[ ... ]]` vs `[ ... ]`, quoting `"$var"`, loops, functions, `local`, `trap ... EXIT`, `shellcheck` | `7. shellScriptingStrictModeConditionalsAndLoops.html` | Interactive Strict-Mode Script Auditor | Quiz Q13–Q14 · Bug Hunt L2, L3 · Basic Q61–70 · Adv Q161–170 |
| 08 | `curl -fsSL`, `-X`, `-H`, `-d`, `-i`, `-v`, HTTPie, `dig`, `nslookup`, `ping`, `traceroute`, `nc`, `ssh-keygen -t ed25519`, `~/.ssh/config`, `scp`/`rsync`, SSH tunneling (`-L`) | `8. networkingCliToolsCurlDigSsAndSsh.html` | Interactive `curl` & SSH Command Builder | Quiz Q15–Q16 · Bug Hunt L4 · Live `curl` Builder · Basic Q71–80 · Adv Q171–180 |
| 09 | `tar -czf`/`-xzf`, `gzip`, `zstd`, `zip`/`unzip`, `sha256sum`, `shasum -a 256`, `rsync -avz --delete --dry-run` | `9. archivesCompressionChecksumsAndFileTransfer.html` | Interactive `tar` & `rsync` Command Generator | Quiz Q17–Q18 · Bug Hunt L9 · Live `tar` Builder · Basic Q81–90 · Adv Q181–190 |
| 10 | PowerShell object pipelines (`Get-ChildItem`, `Where-Object`, `Select-Object`) vs Unix text streams, WSL2, Makefiles / `justfile`, `xargs -0`, `--dry-run`, idempotency | `10. modernCliWorkflowsPowershellCrossPlatformAndAutomation.html` | Interactive Bash ↔ PowerShell Command Translator | Quiz Q19–Q20 · Basic Q91–100 · Adv Q191–200 |

## Automated Quality Checks Enforced

- `htmlChecked === 12` (`index.html`, 10 lessons, Arcade) with valid `<!DOCTYPE html>`, `<html lang="en">`, `<meta charset="UTF-8">`, `<title>`, and balanced `<style>` braces
- `cssChecked === 1` (`cli-styles.css`) with balanced `{}` braces
- `scriptChecked === 11` (all 10 lessons + Arcade inline scripts parsed cleanly with `new Function(...)`)
- `0` broken relative `<a href>` / `<link href>` targets
- `qaTotal === 200` (`id: 1..100` in Basic, `id: 101..200` in Advanced) with non-empty `topic`, `question`, and `answer`
