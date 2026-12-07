# Applied Project — Reproducible Development Environment Kit

This is an optional applied project for Module 10. It asks the learner to assemble a small repository that another person can clone and run with a short, documented sequence of commands. The module does not ship starter code; the brief defines the target and the acceptance checks.

## 1. Context

A team has a service that runs in production but is difficult to set up locally. New contributors install different runtimes, copy undocumented `.env` files, start a database by hand, and discover failures only in CI. The team wants a repository whose development environment is declared, versioned, and testable from a terminal.

## 2. Goal

Build a repository that satisfies all of the following:

- one documented command installs the pinned toolchain;
- one command starts the required backing services;
- one command prepares configuration, dependencies, schema, and synthetic seed data;
- one command runs the quality gate used by CI;
- configuration fails fast when a required variable is missing;
- the same task commands run locally and in CI;
- no real personal data or production secret is present in the repository or the local database.

The application can be small. A single HTTP endpoint that reads from one table and returns JSON is sufficient; the project is about the environment, not the feature set.

## 3. Deliverables

The repository contains at least:

| File | Purpose |
| :--- | :--- |
| `README.md` | Prerequisites, supported operating systems, quickstart, test command, troubleshooting. |
| `mise.toml` or `.tool-versions` | Exact runtime versions. |
| Lockfile | Exact dependency versions for the chosen package manager. |
| `.env.example` | Every required variable with safe placeholders. |
| `.gitignore` | Ignores `.env`, build output, and local data. |
| `compose.yaml` | Pinned backing services with healthchecks. |
| `justfile` or `Makefile` | `setup`, `dev`, `check`, `test`, and `build` targets. |
| Validation module | Startup schema validation for environment variables. |
| Migration files | Ordered, committed schema migrations. |
| Seed script | Idempotent synthetic data with deterministic identifiers. |
| `docs/TROUBLESHOOTING.md` | At least three symptom, cause, diagnosis, and fix entries. |
| CI workflow | Runs the same quality-gate command and reads the runtime pin. |

## 4. Functional requirements

1. The runtime and tool versions are declared in a committed file, and CI reads that file rather than a hard-coded version.
2. Dependency installation uses the committed lockfile and a frozen install command.
3. `compose.yaml` starts the database and any other required service, with a healthcheck and a localhost-bound port.
4. The application validates its configuration once at startup and exits non-zero with the missing key name when a required variable is absent.
5. Migrations apply from an empty database and are immutable after they are shared.
6. The seed script is idempotent, uses synthetic data, and uses reserved domains such as `example.test`.
7. Tests use a database isolated from development and do not depend on execution order.
8. The task runner exposes one command for the CI gate; the workflow invokes that command.
9. The README quickstart works from a clean machine or a fresh hosted workspace.
10. No secret, production dump, or real personal data is committed or loaded.

## 5. Constraints

- Use one supported operating system combination, and state it. A Linux CI runner plus a documented macOS or WSL2 local path is acceptable.
- Do not require a paid service. The project must run with local containers and free tooling.
- Do not commit a real credential. Use placeholders and local-only values.
- Do not copy production data. Generate synthetic rows.
- Keep the repository small enough that a clean setup completes in a few minutes on a normal connection.

## 6. Acceptance checks

Run these checks from a terminal in the repository root. Commands assume Bash on Linux, macOS, or WSL2; adapt the environment-variable syntax for Windows shells.

### AC1 — Pinned toolchain installs

```bash
mise install
test "$(node --version)" = "v$(mise current node)"
echo "AC1 passed"
```

Expected: `mise install` exits 0, and the installed Node.js version matches the pinned version. Replace `node` with the runtime the project uses.

### AC2 — Compose services start and become healthy

```bash
docker compose config --quiet
docker compose up -d --wait
docker compose ps --format json | jq -e 'all(.[]; .Health == "healthy" or .State == "running")'
echo "AC2 passed"
```

Expected: the configuration parses, `up --wait` exits 0, and every service is running or healthy. `jq` is required for the second check; a manual `docker compose ps` is an acceptable substitute if the output is recorded.

### AC3 — Setup is idempotent

```bash
just setup
just setup
psql "$DATABASE_URL" -tAc "select count(*) from users where email = 'admin@example.test'"
```

Expected: both setup runs exit 0, and the count is `1`, not `2`. The seed must not duplicate the row.

### AC4 — Local quality gate passes

```bash
just check
just test
just ci
echo "AC4 passed"
```

Expected: all commands exit 0. `just ci` must run the same checks as the workflow.

### AC5 — Configuration fails fast

```bash
env -u JWT_SECRET just dev
```

Expected: the process exits non-zero before listening on a port, and the error names `JWT_SECRET`. The output must not print the value of any other secret.

### AC6 — Secrets are not tracked

```bash
git ls-files --error-unmatch .env && echo "FAIL: .env is tracked" || echo "AC6 passed"
git ls-files --error-unmatch .env.example
```

Expected: the first command does not find `.env`, and `.env.example` is tracked.

### AC7 — Line endings are enforced

```bash
git ls-files --eol -- '*.sh' '*.yml' '*.yaml' 'Dockerfile'
```

Expected: `i/lf` and `w/lf` for text files that must use LF. A `w/crlf` result on a committed script is a failure unless the file is intentionally a Windows batch file.

### AC8 — CI uses the shared gate and the pin

```bash
grep -R "just ci" .github/workflows
grep -R "mise.toml\|.tool-versions\|node-version-file" .github/workflows
```

Expected: the workflow invokes the shared gate and reads a committed version file. A hard-coded runtime version that contradicts the pin is a failure.

### AC9 — Quickstart measured on a clean machine

```bash
# In a fresh VM, container, or hosted workspace:
git clone <repository-url> kit
cd kit
time mise install
time just setup
time just test
```

Expected: the commands in the README match the commands that were run, and the measured time is recorded in the README. A five-minute target is a goal, not a requirement; document the actual result and any manual prerequisites.

### AC10 — Runbook entry works

```bash
docker compose stop postgres
just dev
# Follow docs/TROUBLESHOOTING.md for the observed failure.
docker compose start postgres
just dev
```

Expected: the documented symptom matches the observed error, the diagnosis confirms the cause, and the fix restores the development server. Record the check in the runbook or the project notes.

## 7. Rubric

| Criterion | Points | Lessons |
| :--- | :--- | :--- |
| Pinned runtime, frozen dependencies, committed lockfile | 15 | 1, 2 |
| Working editor/debug configuration or documented debug workflow | 5 | 3 |
| Formatter, linter, and type check configured; CI check mode | 10 | 4 |
| `.env.example`, startup validation, no committed secret | 15 | 5 |
| Compose services with healthchecks and correct storage | 10 | 6 |
| One task interface for setup, dev, check, test, build | 10 | 7 |
| Ordered migrations, idempotent synthetic seed, isolated tests | 15 | 8 |
| LF enforcement, portable paths and commands | 5 | 9 |
| README quickstart, runbook, CI parity, cache correctness | 10 | 10 |
| Reproducibility check: clean build twice and compare hashes | 5 | 1, 7 |
| **Total** | **100** | |

A passing project scores at least 70 and satisfies AC1, AC2, AC3, AC4, AC5, AC6, and AC8. The remaining checks may be documented as known limitations with a remediation plan.

## 8. Submission and verification

Submit the repository and a short record containing:

- the operating systems and architectures tested;
- the measured setup and test times;
- the output of AC1–AC10;
- any check that could not be run, with the reason;
- the two build hashes from the reproducibility check, if the stack produces a single artifact.

The instructor or reviewer repeats AC1–AC8 from a clean clone. A check that was not run is not a pass; record it as unverified.

## 9. Out of scope

- Production deployment, cloud provisioning, and Kubernetes.
- High availability, load testing, and capacity planning.
- A complete application feature set.
- A full security review of the sample application.
- Supporting every operating system and shell.

## 10. Notes

The module does not include a starter repository or an automated test harness for this brief. The acceptance checks are terminal commands with stated expectations. A team adopting the project can automate them in CI, but the commands above are the source of truth for the first version.
