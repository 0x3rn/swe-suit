# 10 — Development Environments, Reproducibility & Tooling

Welcome to the plain-English, zero-setup learning hub for **Development Environments, Reproducibility & Tooling** (`00 — Foundations`). Every lesson is designed to permanently eliminate *"it works on my machine"* failures by turning hidden laptop state into explicit, versioned, reproducible engineering contracts.

---

## What Is Inside

- **`index.html`** — Visual dashboard linking all 10 interactive lessons, the Offline Arcade, and 200 Interview Q&As.
- **`AUDIT.md`** — Full syllabus audit confirming 100% topic, interactive lab, and Q&A coverage.
- **`01 — Core Lessons/`** — Shared clean stylesheet (`devenv-styles.css`) + **10 interactive plain-English lessons**:
  1. Why "Works on My Machine" Happens & Reproducibility Principles
  2. Runtime Version Managers (`mise`, `asdf`, `nvm`, `pyenv`) & Toolchain Pinning
  3. Editors, LSP, Debuggers, Breakpoints & Developer Productivity
  4. Linters, Formatters, Static Analyzers & `.editorconfig`
  5. Environment Variables, `.env`, Secrets & Config Validation
  6. Containers, Docker Compose & Dev Containers (`devcontainer.json`)
  7. Task Runners, Makefiles, `justfile` & Build Pipelines
  8. Local Databases, Seeding, Migrations & Fixtures
  9. Cross-Platform Development, WSL2, Line Endings (`LF`/`CRLF`) & Path Safety
  10. Onboarding Docs, Runbooks, CI Parity & Tooling Hygiene
- **`02 — Practice & Challenges/interactive-devenv-challenges.html`** — Offline Arcade with a **20-Question Mastery Quiz**, **10-Level "Works on My Machine" Bug Hunt**, and a **Live Project Reproducibility Kit Generator** (`.editorconfig`, `.gitattributes`, `mise.toml`, `compose.yaml`).
- **`03 — Interview Prep/`** — 200 structured Node-loadable Q&As (`1. DevEnvToolingBasic.js` Q1–100 and `2. DevEnvToolingAdvanced.js` Q101–200).

---

## Quick Start

1. Open **`index.html`** directly in any browser (works 100% offline).
2. Work through Lessons 1–10 in order and run each embedded simulator.
3. Test your mastery in **`02 — Practice & Challenges/interactive-devenv-challenges.html`**.
4. Drill interview readiness in Node:
   ```bash
   node -e "const b = require('./03 — Interview Prep/1. DevEnvToolingBasic.js'); console.log(b.length, b[0].question);"
   ```
