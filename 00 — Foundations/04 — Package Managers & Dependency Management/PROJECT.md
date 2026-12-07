# Project — Dependency audit dossier

## 1. Context

A team maintains a small service with a committed manifest and lockfile. Before a release, the team needs an evidence-based record of what the project installs, where it comes from, what could go wrong, and how the dependency graph will be kept current. This project produces that record and the configuration changes that support it.

The project is intentionally repository-agnostic. Use a real repository that you own and that is not production-critical, or generate a small sample project with npm, pnpm, or uv. Do not publish packages, do not run destructive registry operations, and do not install untrusted code on a machine that holds credentials.

## 2. Functional requirements

1. **Inventory.** List every direct dependency, the resolved version of each, and the number of transitive packages. Record the package manager and its version.
2. **Lockfile policy.** State whether the repository commits its lockfile, which frozen-install command CI must run, and why. For a library, state how consumers resolve the package and what is tested against fresh ranges.
3. **Supply-chain review.** Record the registry or registries in use, the routing configuration for any scoped or private package, whether dependency lifecycle scripts are enabled, and the advisory status of each direct dependency with source and date.
4. **Licence inventory.** Produce a table of every installed package, its declared licence, and whether the licence is on the project's allow-list. Flag packages with no declared licence.
5. **Reproducible build configuration.** Provide a CI install command and a Dockerfile or build script that copies the manifest and lockfile before installing, uses a secret mount if a private registry token is required, and excludes `node_modules/` and `.venv/` from the build context.
6. **SBOM.** Generate a CycloneDX or SPDX SBOM from the lockfile and store it as a build artifact.
7. **Upgrade plan.** Define the cadence for patch, minor, and major updates, the release-age delay, the criteria for auto-merge, and the process for an advisory that cannot be fixed immediately.

## 3. Constraints

- Do not modify a production repository for this exercise; use a copy or a new sample.
- Do not commit tokens, `.npmrc` credentials, or private keys.
- Record the package manager and runtime versions used to produce the evidence.
- Keep the SBOM and the inventory consistent with the same lockfile revision.
- A licence summary is not legal advice. Flag decisions that need legal review rather than deciding them silently.
- The project can be completed offline if the chosen repository's dependencies are already cached. Otherwise, use a small public sample and record that choice.

## 4. Deliverables

```
dependency-dossier/
  report.md                 Inventory, lockfile policy, and reproducibility notes
  supply-chain-review.md    Registry routing, install scripts, advisories, decisions
  licences.csv              package,version,licence,allowed,notes
  sbom.cdx.json             CycloneDX SBOM generated from the lockfile
  ci-install.txt            The exact CI command, with the tool version
  Dockerfile.snippet        Cache-friendly install and secret handling
  upgrade-plan.md           Cadence, cooldown, auto-merge rules, exception process
```

`report.md` and `supply-chain-review.md` must cite the command or source used for each factual claim. For example, an advisory entry names the advisory identifier, the affected range, the source, and the date checked.

## 5. Acceptance criteria

The criteria are executable checks. Run them from the repository root and record the command output in `report.md` or an appendix. A criterion passes only when the output matches the expected result.

### AC1 — Frozen install succeeds from the committed lockfile

```bash
# npm
npm ci
# or pnpm
pnpm install --frozen-lockfile
# or uv
uv sync --locked --no-dev
```

Expected: exit code 0, and the lockfile is unchanged (`git diff --exit-code -- package-lock.json pnpm-lock.yaml uv.lock`).

### AC2 — Frozen install detects manifest drift

In a disposable copy, add a dependency to the manifest without updating the lockfile, then run the frozen install again.

Expected: the command exits non-zero and names the lockfile or the mismatch. Record the exact message. Do not commit the modified copy.

### AC3 — Inventory matches the resolver

```bash
# npm
npm ls --all --json > /tmp/tree.json
# or pnpm
pnpm list --depth Infinity --json > /tmp/tree.json
# or Python
uv tree > tree.txt
```

Expected: the direct dependencies in the report match the manifest, and the transitive count in the report matches the number of unique packages in the tree output. State how duplicates and optional platform packages were counted.

### AC4 — Every direct dependency has a licence decision

```bash
# npm example; use the equivalent for the chosen ecosystem
npx license-checker --summary
```

Expected: `licences.csv` lists every direct dependency and its transitive licences, each row has `allowed` set to `yes`, `no`, or `review`, and every `no` or `review` row has a note and an owner. A package with no declared licence is marked `no` or `review`, never `allowed`.

### AC5 — Advisory status is recorded with a source and date

Run the ecosystem scanner and record the result.

```bash
npm audit --omit=dev --audit-level=high
pnpm audit --prod
uvx pip-audit
cargo audit
```

Expected: `supply-chain-review.md` lists every finding with its identifier, the affected package and range, the scanner and version, and the decision. A clean run is recorded as a clean run with the date and scanner version, not as proof of safety.

### AC6 — Install scripts are deliberate

```bash
npm query ':attr(scripts, [postinstall])' 2>/dev/null || true
```

Expected: `supply-chain-review.md` states whether install scripts are enabled in CI, lists the packages that need a build step, and names the allow-list mechanism used. If scripts are disabled globally, the report states how native packages are handled.

### AC7 — SBOM is generated and parseable

```bash
npm sbom --sbom-format=cyclonedx > sbom.cdx.json
python -c "import json; d=json.load(open('sbom.cdx.json')); print(d['bomFormat'], len(d.get('components', [])))"
```

Expected: the command prints `CycloneDX` and a component count greater than zero, and the count is consistent with the inventory for the same lockfile revision. For a Python project, use `uv export --format cyclonedx1.5` or an equivalent SBOM generator and record the tool version.

### AC8 — Build configuration uses layer caching and secret handling

```bash
grep -n "COPY" Dockerfile.snippet
grep -n "mount=type=secret" Dockerfile.snippet
grep -n "node_modules\|.venv" .dockerignore
```

Expected: the manifest and lockfile are copied before the install command, the source is copied after it, a secret mount is used if a private registry is required, and `node_modules/` and `.venv/` are ignored by the build context.

### AC9 — No credentials in the repository

```bash
git grep -nE "(_authToken|NODE_AUTH_TOKEN|PIP_INDEX_URL|password|secret)[[:space:]]*=" -- . ':!*.md' || true
```

Expected: no committed token value. A `${NODE_AUTH_TOKEN}` reference in `.npmrc` is acceptable; a literal token is not. Review any match manually, since the pattern can produce false positives in documentation.

### AC10 — Upgrade plan is actionable

Expected: `upgrade-plan.md` states the cadence for patch, minor, and major updates, a release-age delay, the auto-merge criteria, the person or role responsible, and the exception process for an unfixable advisory. Each statement must be specific enough that another engineer could apply it without asking a follow-up question.

## 6. Rubric

| Criterion | Evidence | Lesson |
| --- | --- | --- |
| Correct manifest and lockfile model | AC1, AC2, report | 1, 4, 5 |
| Accurate range and resolution explanation | Report explains why the resolved versions satisfy the ranges | 2, 3 |
| Ecosystem-appropriate commands | AC1, AC3, AC5 use the chosen ecosystem's commands correctly | 4, 5, 6 |
| Supply-chain review | AC5, AC6, AC9 and the review document | 7 |
| Reproducible CI and build configuration | AC1, AC7, AC8 | 8 |
| Workspace awareness (if applicable) | The report states whether the repository is a workspace and which lockfile covers it | 9 |
| Licence and maintenance judgement | AC4, AC10, and the decision notes | 10 |
| Honest reporting | Unverified claims are labelled, dates and tool versions are recorded, and clean scans are not described as proof of safety | All |

## 7. Starter state

There is no scaffolded starter in this module. The acceptance checks fail before the work begins because `report.md`, `licences.csv`, `sbom.cdx.json`, and the build configuration do not exist. The first task is to choose a repository, record its package manager and lockfile, and run AC1. The project is complete when every acceptance criterion has recorded evidence and every `review` or `no` licence or advisory decision has an owner.
