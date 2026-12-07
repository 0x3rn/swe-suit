# Module 10 — Coverage and Verification Audit

Scope: `00 — Foundations / 10 — Development Environments, Reproducibility & Tooling`.
Audit date: 2026-12-07.

This audit describes what the module covers, which claims were reviewed, what was actually verified, and what remains unverified. It does not claim complete coverage of any tool or of the field.

## 1. Topic coverage

| Topic | Lesson | Coverage notes |
| :--- | :--- | :--- |
| Environment drift and reproducible builds | 1 | Hidden inputs, case sensitivity, lockfiles, architecture, line endings, time zone, behavioral versus bit-for-bit reproducibility, twelve-factor parity. |
| Runtime version managers and pinning | 2 | PATH activation versus shims, `mise`, `asdf`, `nvm`, `fnm`, `pyenv`, `uv`, `rustup`, `engines`, `packageManager`, project-local binaries. |
| Editors, LSP, and debuggers | 3 | Editor versus IDE, LSP message flow and limits, DAP, breakpoints, logpoints, stepping, call stack, debug console, shared editor configuration. |
| Formatters, linters, static analysis | 4 | The three jobs, automatic-fix caveats, `.editorconfig` support and limits, pre-commit hooks versus CI, ecosystem examples. |
| Configuration and secrets | 5 | Environment variables, `.env` and `.env.example`, secret exposure and rotation, startup validation with Zod and pydantic-settings, secret managers, public client prefixes. |
| Containers and dev containers | 6 | Containers versus VMs, images and tags, Compose services and healthchecks, storage types, dev container metadata, Nix comparison. |
| Task runners and build pipelines | 7 | Standard command interface, `just`, GNU Make, package scripts, mise tasks, Task, shell safety, build modes, build-cache correctness. |
| Local databases | 8 | Migration immutability, forward-only versus down migrations, idempotent seeds, deterministic fixtures, test isolation, PII and synthetic data, drift checks. |
| Cross-platform development | 9 | WSL2 filesystem boundary, case sensitivity, LF and CRLF, `.gitattributes`, path APIs, shell portability, ARM64 and x86-64 images. |
| Onboarding and CI parity | 10 | Clone-to-test measurement, shared task commands, runtime pinning in CI, `act` limits, workflow security, runbooks, tooling hygiene. |

## 2. Claim review

The rewrite corrected or qualified the following claims from the previous lessons:

- **Version-manager mechanics.** PATH activation runs through a shell hook and may not reach a GUI editor or a non-interactive process; shims exist for that case. The previous claim that PATH activation has "zero shim overhead" was corrected, and the lesson now states that mise documentation recommends shims for editors and scripts.
- **asdf version.** asdf 0.16 and later is a Go rewrite, not only a set of Bash scripts.
- **node/npm version facts.** `fetch` was not used as a Node 18 example, because Node 18 already exposes it. `toSorted` is correctly attributed to Node.js 20 and later.
- **Corepack.** Corepack is no longer distributed with Node.js starting at version 25. The lesson states the cutoff instead of implying it is always bundled.
- **`engines`.** The field is advisory unless strict engine checking is enabled; it is not an enforcement mechanism by itself.
- **Formatter semantics.** A formatter is designed to preserve behavior but can surface latent parsing or semicolon-insertion issues. The lesson no longer says it can "never" change behavior.
- **`.editorconfig` support.** VS Code requires the EditorConfig extension; support is not native. The previous wording was contradictory.
- **Docker Compose file format.** Compose v2 ignores the top-level `version` field. It is not required, but "obsolete" was softened to what the documentation actually says.
- **Compose startup.** `depends_on` does not wait for readiness; `condition: service_healthy` with a healthcheck does. Healthchecks still do not replace application retries.
- **Container storage.** Named volumes live inside the Docker Desktop VM on macOS and Windows, not on the native host filesystem. Bind-mount performance crosses the VM boundary.
- **Dev containers.** The specification standardizes metadata; it does not make the container reproducible by itself. The lesson names the spec, the file, and several implementations.
- **Nix.** Nix is a package manager with content-addressed store paths, not a container and not an isolation boundary by itself. Its reproducibility depends on pinned inputs and binary caches.
- **Make diagnostics.** The missing-separator failure, `.PHONY` behavior, default goal, and shell selection were stated precisely. The destructive `rm -rf` example now notes that GNU `rm` refuses `/` by default, while other implementations may not.
- **Python encoding.** The default text encoding is platform-dependent; the lesson requires an explicit `encoding="utf-8"` rather than claiming a universal code page.
- **WSL2.** `/mnt/c` crosses a filesystem boundary and can be slower and less reliable for file watching. The lesson removes fixed "5x–20x" multipliers, which are workload-dependent.
- **Architecture.** Emulation works for compatibility checks but is not representative for performance; build images for the target platform.
- **Drizzle Kit `check`.** It verifies migration journal consistency, not a full model-to-database diff. The lesson states the limit.
- **Down migrations.** A successful down migration does not restore dropped data. The lesson recommends backups and forward-only migrations.
- **`act`.** It runs workflows locally but is not the hosted GitHub Actions runner; service, permission, cache, and architecture differences remain.

## 3. Verification performed

A local Node.js script inspected all ten lesson files. It checked:

- `<!DOCTYPE html>` at the start and `</html>` at the end;
- no replacement characters and no double-escaped entities;
- balanced block-level tags, excluding script and style contents;
- matching `<script>` and `</script>` counts;
- unique IDs and existence of every ID referenced by `getElementById` and `querySelector*`;
- at least six numbered `h2` sections;
- presence of References and Review Questions sections;
- required vocabulary in Lesson 1 (`editor`, `IDE`, `LSP`, `formatter`, `linter`, `debugger`, `breakpoint`, `REPL`, `terminal`, `environment variable`, `dotfile`, `devcontainer`, `container`, `reproducible build`, `lockfile`, `CI`, `cache`);
- banned marketing language and exclamation marks in visible prose.

Command:

```bash
node C:/Users/ernes/AppData/Local/Temp/devenv-check.mjs
```

Result: all ten lessons passed after adding the missing glossary rows for formatter, linter, and static analysis in Lesson 1. The check exempts code and pre blocks from the exclamation-mark test so shebang lines such as `#!/bin/bash` are allowed. A separate local-link check confirmed that every `href` in the module's index and lessons resolves to an existing local file or anchor; it did not request any external URL.

Not performed:

- no browser automation, screenshot review, or manual click-through of the labs;
- no HTTP crawling or external-link validation;
- no rebuild of the platform content index and no run of platform build or test commands.

## 4. Known gaps and limitations

- **No runnable capstone.** `PROJECT.md` is an applied brief with terminal acceptance checks; the module does not ship starter code or an automated test suite for that project. The standard module layout names a `04 — Runnable Capstone/` folder, which this module does not have.
- **Labs are unverified at runtime.** Their logic and element IDs are preserved (display strings were edited for neutral voice), the inline scripts compile, and their ID references are consistent, but their behavior after the rewrite was not exercised in a browser.
- **Practice and interview banks were not rewritten.** They remain from the previous version and were not re-audited for voice or factual accuracy in this pass.
- **Examples use fixed versions.** Node.js 22.14, Python 3.12.9, and other versions are illustrations. Tool versions, commands, and defaults change.
- **No accessibility audit.** The lessons use semantic HTML, labels, and focusable controls, but no automated accessibility or keyboard test was run.
- **Coverage is scoped.** The module does not cover every runtime manager, every CI provider, every database migration tool, or the full Compose specification. The references point to the authoritative documentation.

## 5. Documentation sources checked

Reproducible Builds; The Twelve-Factor App; Microsoft Learn WSL; VS Code debugging, Dev Containers, and Workspace Trust documentation; LSP and DAP specifications; containers.dev; Docker Compose, build cache, and multi-platform documentation; mise, asdf, nvm, pyenv, uv, Corepack, and rustup documentation; GNU Make and just manuals; npm scripts documentation; Prisma Migrate, Alembic, Drizzle Kit, and golang-migrate documentation; Git `gitattributes`, `core.autocrlf`, and `core.ignoreCase`; RFC 2606; GitHub Actions documentation.
