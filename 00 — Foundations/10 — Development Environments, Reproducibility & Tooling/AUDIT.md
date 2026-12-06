# 10 — Development Environments, Reproducibility & Tooling Coverage Audit

## Curriculum Coverage Matrix

| Domain | Core Concepts Covered | Location | Status |
| :--- | :--- | :--- | :--- |
| **Reproducibility** | Implicit ambient state, OS/arch/locale/case-sensitivity drift, deterministic builds, 12-Factor Dev/Prod parity | Lesson 1, Q1–15 | Covered |
| **Version Pinning** | `mise.toml`, `.tool-versions`, `.nvmrc`, `.python-version`, `rust-toolchain.toml`, project-local vs global binaries | Lesson 2, Q16–30 | Covered |
| **Editors & Debugging** | Language Server Protocol (LSP), Debug Adapter Protocol (DAP), conditional breakpoints, call stacks, watch expressions | Lesson 3, Q31–45 | Covered |
| **Code Quality Tools** | Formatters vs linters vs static type checkers (Prettier, Biome, Ruff, ESLint, `tsc`, `pyright`, PHPStan), `.editorconfig`, pre-commit vs CI | Lesson 4, Q46–60 | Covered |
| **Config & Secrets** | `.env` vs `.env.example`, startup schema validation (Zod, `pydantic-settings`), secret managers (1Password/Doppler/Vault), `direnv` | Lesson 5, Q61–75 | Covered |
| **Containers & DevParity** | `compose.yaml`, healthchecks (`service_healthy`), bind mounts vs named volumes, `devcontainer.json`, Nix/Flakes | Lesson 6, Q76–105 | Covered |
| **Task Runners** | Single-command onboarding, `Makefile` (`.PHONY`, tab rule) vs `justfile`, build pipelines, watch modes | Lesson 7, Q106–125 | Covered |
| **Local Data & Seeding** | Idempotent seed scripts, realistic synthetic fixtures, never copying production PII to laptops, migration drift detection | Lesson 8, Q126–150 | Covered |
| **Cross-Platform Safety** | WSL2 ext4 vs `/mnt/c` I/O trap, `.gitattributes` `eol=lf`, `path.join`/`pathlib.Path`, ARM64 vs `linux/amd64` Docker images | Lesson 9, Q151–175 | Covered |
| **Onboarding & CI Parity** | 5-minute clone-to-test standard, READMEs & runbooks, local-vs-CI command parity, avoiding tool sprawl | Lesson 10, Q176–200 | Covered |

## Deliverables Verified
- `index.html`, `README.md`, `AUDIT.md`
- `01 — Core Lessons/devenv-styles.css` + 10 interactive lessons (`1.`–`10.`)
- `02 — Practice & Challenges/interactive-devenv-challenges.html` (20-Q Quiz, 10-Level Bug Hunt, Live Reproducibility Kit Generator)
- `03 — Interview Prep/1. DevEnvToolingBasic.js` (Q1–100) + `2. DevEnvToolingAdvanced.js` (Q101–200)
