# 10 — Development Environments, Reproducibility & Tooling

This module explains why the same source code can behave differently on two machines and how to make the environment explicit. It covers runtime pinning, editors and language servers, debuggers, code-quality tools, configuration and secrets, containers and dev containers, task runners, local databases, cross-platform filesystems, and CI parity.

The material is static HTML. It requires no build step and no server; open `index.html` in a browser.

## Contents

| Path | Purpose |
| :--- | :--- |
| `index.html` | Module overview, prerequisites, outcomes, lesson links, practice links, and scope notes. |
| `01 — Core Lessons/` | Ten lessons and the shared stylesheet `devenv-styles.css`. |
| `02 — Practice & Challenges/interactive-devenv-challenges.html` | Twenty-question quiz, ten-level bug hunt, and reproducibility-kit generator. |
| `03 — Interview Prep/` | Two Node-loadable question banks: `1. DevEnvToolingBasic.js` (Q1–100) and `2. DevEnvToolingAdvanced.js` (Q101–200). |
| `PROJECT.md` | Applied project brief with terminal acceptance checks and a rubric mapped to the lessons. |
| `AUDIT.md` | Topic coverage, claim review, verification performed, and known gaps. |

## Lessons

1. Why "Works on My Machine" happens and reproducibility principles
2. Runtime version managers (`mise`, `asdf`, `nvm`, `pyenv`) and toolchain pinning
3. Editors, LSP, debuggers and breakpoints
4. Linters, formatters, static analyzers and `.editorconfig`
5. Environment variables, `.env`, secrets and startup config validation
6. Containers, Docker Compose and dev containers
7. Task runners, Makefiles, `justfile`s and build pipelines
8. Local databases, seeding, migrations and fixtures
9. Cross-platform development, WSL2, line endings and path safety
10. Onboarding docs, runbooks, CI parity and tooling hygiene

Each lesson has numbered sections and subsections, a browser-based lab, a failure-modes section, a References section, and 6–8 review questions. Terms and acronyms are defined on first use.

## How to use the module

1. Open `index.html` in a browser.
2. Read Lessons 1–10 in order, or use the lesson links in the overview.
3. Run each lab after its lesson. The labs are static HTML and JavaScript and do not call a server.
4. Use `02 — Practice & Challenges/interactive-devenv-challenges.html` for retrieval practice.
5. Use the interview banks from Node.js, for example:

   ```bash
   node -e "const b = require('./03 — Interview Prep/1. DevEnvToolingBasic.js'); console.log(b.length, b[0].question);"
   ```

6. Complete the applied work described in `PROJECT.md` if you want a repo-level exercise.

## Scope and assumptions

The module assumes that the reader can run commands in a terminal, use Git for basic operations, and install software on their own machine. It assumes familiarity with at least one programming language and its package manager.

The module is scoped to development-environment practice, not to a complete reference for any tool. It names a small set of tools (mise, asdf, nvm, pyenv, Docker Compose, just, GNU Make, ESLint, Biome, Ruff, and others) and points to their documentation. Commands and version numbers are examples; check the current vendor documentation before pinning a version or copying a command.

Out of scope: container orchestration at scale, cloud provisioning, production incident command, and language tutorials beyond the toolchain examples.

## Verification status

The ten lessons were checked with a local static inspection script for:

- a doctype and a closing `</html>` tag;
- balanced block-level tags and matching `<script>` tags;
- unique element IDs, and script references to IDs that exist;
- numbered `h2` sections, with References and Review Questions present;
- required vocabulary defined in Lesson 1;
- banned marketing language and exclamation marks in visible prose;
- no replacement characters or double-escaped entities.

The interactive labs were **not** exercised in a browser or with browser automation as part of this rewrite. The demo logic and element IDs were preserved, while display strings were edited for neutral voice. The inline scripts were compile-checked and their element references verified, but their runtime behavior was not re-verified. External links were not crawled or checked over the network. The practice quiz and interview banks were retained from the previous version and were not part of this rewrite.

See `AUDIT.md` for the detailed record.

## Source documentation consulted

- Reproducible Builds documentation
- The Twelve-Factor App (Dependencies, Config, Dev/prod parity)
- Microsoft Learn: Windows Subsystem for Linux
- Visual Studio Code documentation: debugging, Dev Containers, workspace trust
- Language Server Protocol and Debug Adapter Protocol specifications
- containers.dev: Development Container Specification
- Docker documentation: Compose, build cache, multi-platform builds
- mise, asdf, nvm, pyenv, uv, Corepack, and rustup documentation
- GNU Make manual, just manual, npm scripts documentation
- Prisma Migrate, Alembic, Drizzle Kit, and golang-migrate documentation
- Git documentation: `gitattributes`, `core.autocrlf`, `core.ignoreCase`
- RFC 2606 (reserved domain names)
- GitHub Actions documentation and `actions/setup-node`
