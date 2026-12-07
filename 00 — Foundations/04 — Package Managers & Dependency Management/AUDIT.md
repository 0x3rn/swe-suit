# Module 04 — Coverage and verification record

**Module:** `04 — Package Managers & Dependency Management`
**Pass:** content rewrite of the ten lessons and the module index
**Status:** rewritten and structurally checked. This is not a certification, and it does not claim complete coverage of any ecosystem.

## 1. What changed in this pass

- All ten lesson pages were rewritten in a neutral instructional voice with numbered sections, definitions on first use, failure-mode sections, references, and review questions.
- `index.html` was rewritten with purpose, prerequisites, learning outcomes, a lesson table, the practice and interview materials, coverage notes, and explicit out-of-scope topics.
- `README.md` was rewritten with a study path, documentation coverage notes, known gaps, and an honest verification statement.
- `PROJECT.md` was added with a project brief, constraints, and acceptance criteria.
- `AUDIT.md` (this file) replaced the previous "100% complete" claim with a coverage matrix and a correction log.

The practice arcade, the interview question banks, and the stylesheet were not rewritten. They remain usable, but their claims were not re-verified in this pass.

## 2. Lesson coverage matrix

| # | Lesson | Concepts covered | Lab | Review questions |
| --- | --- | --- | --- | --- |
| 1 | What package managers do | Package, dependency, registry, manifest, lockfile, transitive dependency, integrity hash, application versus library lockfile policy, reproducibility limits | Manifest and lockfile diff simulator | 8 |
| 2 | Semantic versioning and ranges | SemVer 2.0.0 format, build metadata, pre-release precedence, npm range grammar, `0.x` caret rules, pre-release matching, dist-tags, PEP 440 | SemVer range matcher | 8 |
| 3 | Dependency graphs and hoisting | Direct and transitive graphs, DAG assumption, constraint solving, resolver strategies, diamond conflicts per runtime, peer dependencies, hoisting, pnpm layout, phantom dependencies | Hoisted and strict layout inspector | 8 |
| 4 | JavaScript ecosystem | npm, pnpm, Yarn 1, Yarn 2+, Bun, lockfiles, `npm ci`, workspace support, dependency fields, peer dependencies, lifecycle scripts, Corepack, local binaries | Package manager selector | 8 |
| 5 | Python ecosystem | Environment isolation, PEP 668, `venv`, pip, pip-tools, Poetry, uv, `pyproject.toml` (PEP 621), dependency groups (PEP 735), `--locked` versus `--frozen`, wheels and sdists, wheel tags, hashes | uv workflow walkthrough | 8 |
| 6 | Polyglot package managers | Composer, Cargo, Go modules and MVS, `go.sum`, Maven nearest definition, Gradle locking, NuGet lock files, Bundler, system package managers | Cross-ecosystem command reference | 8 |
| 7 | Supply-chain security | Supply chain, typosquatting and slopsquatting, dependency confusion, account takeover, install scripts, allow-lists, Python build execution, CVE/GHSA/OSV, scanners, `npm audit fix --force`, SBOMs, provenance, SLSA and Sigstore, incident response | Supply-chain triage | 8 |
| 8 | Reproducible CI and private registries | Frozen installs per ecosystem, pinned toolchains, Docker layer caching, BuildKit cache mounts, multi-stage builds, `.npmrc` routing, BuildKit secrets, Python index configuration, update bots, release-age delays, cache correctness | Docker build cache simulator | 8 |
| 8 | Monorepos and workspaces | Monorepo versus polyrepo, workspace mechanics per ecosystem, workspace protocol, internal packages, publishing internal packages, affected-only CI, content hashing, remote caching, circular dependencies | Workspace graph and affected-package plan | 8 |
| 10 | Hygiene, upgrades, and licensing | Pre-adoption review, build versus buy, permissive and copyleft licence families, compatibility, distribution and network triggers, licence automation, upgrade cadence, pruning | Dependency evaluation checklist | 8 |

Every lesson has a References section with links to primary documentation. The review questions state recall, code-reading, and edge-case questions without answers.

## 3. Corrections made to earlier claims

| Earlier claim | Correction | Reason |
| --- | --- | --- |
| "A lockfile makes builds 100% deterministic." | A lockfile fixes the resolved graph and hashes for a given package-manager version and platform assumptions. Optional platform packages and native builds still vary. | The stronger claim is false across operating systems and tool versions. |
| "Without a lockfile, npm has no hash at all." | npm verifies against hashes supplied by the registry when no lockfile exists. The weakness is that the expected value is not independently recorded. | The registry response includes integrity data; the attack is a compromised registry or proxy. |
| "A committed lockfile eliminates this entire class of failure." | It removes version drift between installs that use the same lockfile. It does not prevent an unreviewed lockfile change or a malicious package. | Reproducibility and security are separate properties. |
| "`latest` is a range." | `latest` is a mutable dist-tag. `*` is a range. | The two resolve differently and fail differently. |
| "`^0.2.3` allows `0.3.0`." | It does not. Caret locks the leftmost non-zero digit. | npm and Cargo implement the `0.x` boundary this way. |
| "Python, PHP, and Java all fail on a diamond conflict." | Python and Composer fail resolution; Maven silently selects by nearest definition; Gradle selects the highest version. | Different runtimes have different conflict behaviour. |
| "Go picks the oldest version that satisfies all constraints." | Go selects the maximum of the declared minimum versions. | MVS is not "oldest available"; it is the highest minimum. |
| "`go.sum` is a lockfile." | `go.sum` records hashes. Versions come from `go.mod` and MVS. | Conflating the two misstates Go's model. |
| "npm supports the `workspace:` protocol." | npm links workspaces by a standard version range and does not implement `workspace:`. pnpm, Yarn, and Bun support the protocol. | npm documentation shows the standard range. |
| "`uv sync --frozen` checks that the lockfile matches `pyproject.toml`." | `--locked` performs that check. `--frozen` uses the lockfile without checking. | The two flags have different purposes and are often confused. |
| "`pip freeze` is a lockfile." | It records installed versions on one machine, without dependency provenance, hashes by default, or cross-platform markers. `pip-compile --generate-hashes` plus `--require-hashes` adds hash checking. | The difference affects reproducibility claims. |
| "pnpm v10 blocks dependency build scripts; the setting is `onlyBuiltDependencies`." | Recent pnpm versions block unlisted dependency build scripts. The key has changed across releases (`onlyBuiltDependencies`, later `allowBuilds` in `pnpm-workspace.yaml`). | The setting name is version-dependent; the lesson states the behaviour and the version caveat. |
| "A SHA-512 hash proves where a package came from." | An integrity hash proves the bytes match the recorded digest. Provenance attestations make claims about the build. | The two controls answer different questions. |
| "A Sigstore attestation guarantees safety." | It links an artifact to an identity and build. A compromised build can produce a valid attestation. | Provenance is evidence, not a security certification. |
| "`npm audit fix --force` is a way to clear findings." | It can install incompatible major versions. Use targeted upgrades and tests. | Forcing changes trades a finding for an untested graph. |
| "Composer installs from the lockfile when present" was correct but underspecified. | `composer install` uses the lockfile when present and generates it when absent. `composer update` rewrites it. | The distinction matters in CI. |
| "Gradle resolves the highest compatible version" was underspecified. | Gradle selects the highest requested version unless constrained; locking and verification are opt-in. | Compatibility is not the same as "highest". |
| "Zero-config" and speed claims about tools. | Removed. The lessons describe mechanisms and trade-offs and avoid unmeasured performance claims. | The content standard bans marketing language. |

## 4. Documentation consulted

- npm CLI documentation, version 10: commands, `package.json`, workspaces, scripts, `.npmrc`, `npm ci`, `npm sbom`, provenance, `npm audit`.
- pnpm documentation: install flags, CI behaviour, workspaces, store and symlinked layout, build-script settings.
- Yarn documentation: install flags including `--immutable`, workspaces, Plug'n'Play, Corepack setup.
- Bun documentation: `bun install`, lockfile format, workspaces, lifecycle scripts and `trustedDependencies`.
- uv documentation: project layout, locking and syncing (`--locked`, `--frozen`), workspaces, indexes, SBOM export.
- Python Packaging User Guide and PEP 440, 621, 668, 735, 751; pip documentation for hash-checking mode and `pip freeze`.
- The Cargo Book: `Cargo.toml` versus `Cargo.lock`, resolver behaviour, workspaces.
- Go modules reference: `go.mod`, `go.sum`, minimal version selection, checksum database, workspaces.
- Composer, Maven, Gradle, NuGet, and Bundler documentation for lockfiles, mediation, locking, and deployment mode.
- Semantic Versioning 2.0.0.
- Docker documentation for build cache, cache mounts, secrets, and multi-stage builds.
- OSV, SLSA, Sigstore, CycloneDX, SPDX, NIST SP 800-218, and OpenSSF material for the security lesson.
- Licence texts and FAQ: MIT, BSD, Apache-2.0, MPL-2.0, LGPL, GPL, AGPL, and the SPDX licence list.

Accessed 7 December 2026. Commands and defaults change; the version installed in a specific project should be checked before applying a command.

## 5. Checks performed

- **Structure:** each lesson and the index parse as HTML with a doctype, a single `<html>`, `<head>`, `<body>`, and closing tags. The check was a static parse, not a visual browser review.
- **Sections and questions:** each lesson has numbered `<h2>` sections, a References section, and 8 review questions. The index has the required overview sections.
- **Voice:** a text search found no exclamation marks in prose, no "let's", and no banned marketing adjectives in the rewritten pages. Code and HTML syntax such as `!=` and `<!DOCTYPE>` are excluded from that statement.
- **Links:** navigation links in the lessons point to the existing numbered lesson files and `index.html`; the index cards point to the existing lesson, arcade, interview, README, AUDIT, and PROJECT files. This was checked by construction and a targeted existence check, not a full external link crawl.
- **Lab wiring:** for each lesson, the element IDs used by its script are present in the page markup. The scripts were not executed in a browser in this pass.
- **Not run:** the platform build, `content-index.json` generation, platform tests, and any browser automation. The parent task excluded them, and this module is static content.

## 6. Known gaps and remaining risks

- **The labs are simulations.** They were not executed in a browser during this pass. A script error would not have been detected by the static checks. The next verification step is to open each lesson and exercise each lab control.
- **The practice arcade and the interview banks were not reviewed.** They may use older terminology or contain claims that conflict with the corrected lessons.
- **Package-manager versions move.** Defaults such as pnpm's CI `frozen-lockfile` behaviour, pnpm's build-script setting name, Corepack availability, and Bun's lockfile format change between releases. The lessons state the behaviour and note where a version check is required.
- **Legal statements are summaries.** Licence obligations depend on jurisdiction, the exact licence version, and how the software is combined and distributed. Lesson 10 is not legal advice.
- **No live registry verification.** Command outputs in the lessons are described, and lab outputs are illustrative. No command was executed against a registry to confirm the exact text of an error or the current version of a package.
- **External references can move.** The links target stable documentation sites, but pages are reorganised over time. The README records the documentation consulted on the pass date.
