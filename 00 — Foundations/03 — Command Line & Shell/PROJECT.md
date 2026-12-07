# Module 03 — Command Line & Shell · Project brief

## Context

A small team deploys a static site and a Node.js API from a build machine. The team currently runs commands copied from a wiki, and two incidents followed: a deployment deleted files that were not in the build, and a release archive was extracted without being inspected. This project replaces the copied commands with four reviewed shell scripts, a task-runner entry point, and an acceptance test suite.

The project is performed on a POSIX system (Linux or macOS) in a disposable directory or container. It uses no network access and requires no elevated privileges.

## Deliverables

```text
project/
  bin/
    release.sh        create a compressed release archive and its SHA-256 file
    log-report.sh     summarize an access log in the simplified five-field format
    backup.sh         archive a directory and verify the archive
    deploy.sh         synchronize a directory to a local or SSH destination
  tests/
    acceptance.sh     executable acceptance tests
    fixtures/
      access.log      a log with valid, blank, and malformed lines
      site/           a small directory tree, including a file with spaces in its name
  Makefile            targets: test, lint, release
  README.md           usage, dependencies, and the exact commands to reproduce a release
```

## Functional requirements

### FR-1 — Script conventions

Every script in `bin/` starts with `#!/usr/bin/env bash`, enables `set -euo pipefail`, quotes all path and variable expansions, and passes `shellcheck -S warning`.

### FR-2 — `release.sh`

```text
release.sh --source DIR --out DIR --name NAME [--dry-run]
```

- Validates that all three options are present, that `--source` is a non-empty directory, and that `--name` contains only letters, digits, dots, dashes, and underscores. A validation failure writes a usage message to standard error and exits 2.
- Creates `OUT/NAME.tar.gz` containing the contents of `DIR` under a single top-level directory named `NAME`.
- Writes `OUT/NAME.tar.gz.sha256` in the format accepted by `sha256sum -c`.
- Creates the output with a temporary name and renames it into place, so a failed run does not leave a partial archive at the final path.
- With `--dry-run`, prints the commands it would run and creates no files.
- Re-running with the same arguments succeeds and replaces the two output files.
- A file name containing spaces or a leading dash is archived and checksummed correctly.

### FR-3 — `log-report.sh`

```text
log-report.sh FILE
```

The input uses the simplified format from lesson 4: `<client-ip> <method> <path> <status> <latency-ms>`, one record per line.

- Exits 2 with a usage message if the argument count is wrong or the file is not readable.
- Skips blank lines silently.
- Writes a warning to standard error for each malformed line and continues.
- Writes to standard output: the number of valid records, the number of records with status 500–599, and the three most frequent client IP addresses with their counts, ordered by descending count and then by IP address ascending.
- Exits 0 when the file was read, even if it contained no valid records.

### FR-4 — `backup.sh`

```text
backup.sh --dir DIR [--dry-run]
```

- Creates `DIR.tar.gz` next to the directory, plus a `.sha256` file.
- Verifies the created archive with `sha256sum -c` before exiting 0.
- Refuses to run when `DIR` is missing, empty, or `/`.
- With `--dry-run`, prints the planned paths and exits 0 without creating files.

### FR-5 — `deploy.sh`

```text
deploy.sh --source DIR --destination DEST [--delete] [--apply]
```

- Without `--apply`, runs `rsync` with `--dry-run` and prints the change list. No file is modified.
- With `--apply`, performs the synchronization.
- Refuses `--delete` unless `--apply` is also present and the environment variable `CONFIRM_DELETE` equals `yes`.
- Takes an exclusive lock with `flock` so that two concurrent runs cannot deploy at the same time.
- Exits 1 with a diagnostic when the lock is held or when the source is missing.

### FR-6 — Task runner

`Makefile` provides `make test`, `make lint`, and `make release NAME=... SOURCE=...`. Recipes use tabs. `make test` runs `bash tests/acceptance.sh`.

## Constraints

- POSIX or Linux userland with Bash, GNU coreutils or equivalent BSD tools, `tar`, `gzip`, and `rsync`. `shellcheck` is required for `make lint` but not for `make test`.
- No network access; the deploy test uses a local destination directory.
- No `sudo`, no writes outside the project directory and a temporary directory.
- All scripts are idempotent where the requirements say so. Deletion requires the explicit confirmation variable.
- Secrets are not written into scripts, test fixtures, or the repository.

## Acceptance criteria

The criteria are executed by `tests/acceptance.sh`. Each check exits non-zero on failure. The suite must be runnable before the scripts exist: it reports the missing file and fails, rather than passing by skipping.

```bash
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
fail=0
check() { if "$@"; then printf 'PASS %s\n' "$*"; else printf 'FAIL %s\n' "$*"; fail=1; fi; }
expect_status() {
  local want="$1"; shift
  local got=0
  "$@" >/dev/null 2>&1 || got=$?
  [ "$got" -eq "$want" ]
}

for f in bin/release.sh bin/log-report.sh bin/backup.sh bin/deploy.sh tests/fixtures/access.log; do
  check test -e "$f"
done

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

# AC-1 release: dry run creates nothing.
mkdir -p "$work/src" "$work/out"
printf 'hello\n' > "$work/src/index.html"
printf 'spaced\n' > "$work/src/file with spaces.txt"
check expect_status 0 bin/release.sh --source "$work/src" --out "$work/out" --name demo --dry-run
check test ! -e "$work/out/demo.tar.gz"

# AC-2 release: archive and checksum are created, verify, and contain the files.
check expect_status 0 bin/release.sh --source "$work/src" --out "$work/out" --name demo
check test -e "$work/out/demo.tar.gz"
check test -e "$work/out/demo.tar.gz.sha256"
check bash -c "cd '$work/out' && sha256sum -c demo.tar.gz.sha256"
check bash -c "tar -tzf '$work/out/demo.tar.gz' | grep -qx 'demo/file with spaces.txt'"

# AC-3 release: invalid arguments exit 2 and create nothing.
check expect_status 2 bin/release.sh --source "$work/src" --out "$work/out"
check expect_status 2 bin/release.sh --source "$work/nope" --out "$work/out" --name demo
check expect_status 2 bin/release.sh --source "$work/src" --out "$work/out" --name '../escape'

# AC-4 release: a second run succeeds and the checksum still verifies.
check expect_status 0 bin/release.sh --source "$work/src" --out "$work/out" --name demo
check bash -c "cd '$work/out' && sha256sum -c demo.tar.gz.sha256"

# AC-5 log report: malformed lines warn, valid counts are exact.
cat > "$work/access.log" <<'LOG'
10.0.1.14 GET /a 200 10

10.0.1.88 POST /b 500 20
10.0.1.14 GET /c 200 30
not-a-record
10.0.1.88 POST /d 503 40
10.0.1.22 GET /e 200 50
LOG
check expect_status 0 bin/log-report.sh "$work/access.log"
check bash -c "bin/log-report.sh '$work/access.log' 2>/dev/null | grep -q 'valid records: 5'"
check bash -c "bin/log-report.sh '$work/access.log' 2>/dev/null | grep -q '5xx: 2'"
check bash -c "bin/log-report.sh '$work/access.log' 2>/dev/null | grep -q '10.0.1.14'"
check expect_status 2 bin/log-report.sh "$work/missing.log"

# AC-6 backup: archive verifies, dry run creates nothing, dangerous targets refused.
mkdir -p "$work/data" "$work/empty"; printf 'x\n' > "$work/data/record.txt"
check expect_status 0 bin/backup.sh --dir "$work/data" --dry-run
check test ! -e "$work/data.tar.gz"
check expect_status 0 bin/backup.sh --dir "$work/data"
check bash -c "cd '$work' && sha256sum -c data.tar.gz.sha256"
check expect_status 1 bin/backup.sh --dir /
check expect_status 1 bin/backup.sh --dir "$work/empty"

# AC-7 deploy: dry run changes nothing, apply copies, second apply is stable.
mkdir -p "$work/site" "$work/target"
printf 'index\n' > "$work/site/index.html"
bin/deploy.sh --source "$work/site" --destination "$work/target" --apply
check test -e "$work/target/index.html"
bin/deploy.sh --source "$work/site" --destination "$work/target" --apply
check test -e "$work/target/index.html"
check expect_status 1 bin/deploy.sh --source "$work/site" --destination "$work/target" --delete
check expect_status 1 env CONFIRM_DELETE=no bin/deploy.sh --source "$work/site" --destination "$work/target" --delete --apply

[ "$fail" -eq 0 ] && printf 'ALL ACCEPTANCE CHECKS PASSED\n'
exit "$fail"
```

Make the suite executable with `chmod +x tests/acceptance.sh`, then run `make test`.

## Rubric

| Criterion | Evidence | Lesson |
| :--- | :--- | :--- |
| Paths, quoting, and safe deletion | `release.sh` and `backup.sh` reject empty or dangerous targets; paths with spaces work | 2, 3, 5 |
| Streams, exit status, and chaining | usage errors exit 2; failures are visible; pipelines do not hide a failing stage | 3, 7 |
| Text processing correctness | `log-report.sh` handles blank and malformed lines and orders ties deterministically | 4 |
| Environment and configuration | `deploy.sh` reads `CONFIRM_DELETE` from the environment, not from a hardcoded value | 5 |
| Signals and locking | concurrent `deploy.sh` runs are serialized by `flock`; the lock is released on exit | 6 |
| Strict-mode scripting | shebangs, `set -euo pipefail`, functions, `mktemp`, and `trap cleanup EXIT` | 7 |
| Remote transfer | `deploy.sh` supports a local destination and an SSH destination; dry run is the default | 8, 9 |
| Archives and integrity | the archive contains one top-level directory; the `.sha256` file verifies | 9 |
| Automation safety | `--dry-run` and `--apply` are explicit; repeated runs converge to the same state | 10 |
| Task runner | `make test` and `make lint` run the suite and `shellcheck` | 10 |

## Out of scope

Container builds, remote server provisioning, database migrations, secret storage, and CI configuration. The project tests the command-line properties that the lessons teach, not a complete release platform.
