# Module 04 — Syllabus Coverage Audit (`AUDIT.md`)

**Module:** `04 — Package Managers & Dependency Management`  
**Theme:** Warm Amber / Burnt Orange (`#9a3412`, `#ea580c`, `#c2410c`)  
**Stylesheet:** `01 — Core Lessons/pkg-styles.css`  
**Status:** 100% Complete & Verified

## 1. Core Lesson Coverage Matrix (10 / 10)

| # | File | Core Syllabus Topics Verified | Interactive Lab Verified |
| --- | --- | --- | --- |
| 1 | `1. whatPackageManagersDoRegistriesManifestsAndLockfiles.html` | Public registries (npm, PyPI, Packagist, crates.io, Maven, NuGet, RubyGems, Go proxy), manifests vs lockfiles, SHA-512 SRI hashes, app vs library lockfile policy | Manifest vs. Lockfile Diff Simulator |
| 2 | `2. semanticVersioningRangesAndBreakingChanges.html` | SemVer 2.0.0 `MAJOR.MINOR.PATCH`, pre-releases (`-alpha.1`), `0.x.y` caret rules, `^` vs `~` vs exact pins, PEP 440 note, Hyrum's Law | Live SemVer Range & Version Matcher Lab |
| 3 | `3. dependencyGraphsResolutionDiamondProblemAndHoisting.html` | Direct vs transitive DAGs, SAT/PubGrub/MVS solvers, Diamond Dependency Problem, npm hoisting vs pnpm content-addressable symlinks, phantom dependencies | Dependency Graph & Phantom Dep Detector |
| 4 | `4. javascriptEcosystemNpmPnpmYarnAndBun.html` | `npm ci` vs `npm install`, pnpm hardlinks, Yarn Berry PnP, Corepack `packageManager`, Bun speed, `dependencies`/`devDependencies`/`peerDependencies`/`optionalDependencies`, workspaces | JavaScript Package Manager Selector |
| 5 | `5. pythonEcosystemUvPipVenvPoetryAndWheels.html` | `.venv` isolation & PEP 668, `uv` (`uv init`, `uv add`, `uv sync --frozen`, `uv.lock`, `uvx`), `pyproject.toml` (PEP 621 & PEP 735), wheels (`.whl`) vs sdists (`.tar.gz`), `manylinux` vs Alpine `musl` | Python `uv` Workflow Explorer |
| 6 | `6. polyglotPackageManagersComposerCargoGoModMavenNugetAndOs.html` | Composer (`composer.lock`), Cargo (`Cargo.lock`), Go modules (`go.mod`, `go.sum`, Minimal Version Selection), Maven/Gradle wrappers, NuGet, Bundler, OS managers (`apt`, `brew`, `winget`, `choco`, `apk`) | Cross-Ecosystem Command Translator |
| 7 | `7. supplyChainSecurityTyposquattingAuditsAndSbom.html` | Typosquatting & slopsquatting, dependency confusion (scoped registries), malicious `postinstall` (`--ignore-scripts`), `npm audit`/`composer audit`/`pip-audit`/`govulncheck`, OSV/CVE, CycloneDX/SPDX SBOMs, Sigstore/npm provenance | Supply-Chain Threat Auditor |
| 8 | `8. reproducibleCiBuildsCachingAndPrivateRegistries.html` | Frozen CI installs across ecosystems, Docker layer caching (copy manifest+lockfile BEFORE source), BuildKit caches & secret mounts, `.npmrc` env token routing, Renovate & Dependabot cooldowns | Dockerfile Layer Cache Simulator |
| 9 | `9. monoreposWorkspacesAndInternalPackages.html` | Monorepo vs polyrepo trade-offs, npm/pnpm/uv/Cargo/Go workspaces, `workspace:*` protocol, affected-only CI & remote caching (Turborepo/Nx), shared internal configs, circular dep avoidance | Workspace Dependency & Affected-CI Visualizer |
| 10 | `10. dependencyHygieneUpgradesLicensingAndBuildOrBuy.html` | Pre-install checklist (maintenance, transitive bloat, bundle size, CVE history), MIT/Apache-2.0/BSD vs LGPL/MPL vs GPL/AGPL vs unlicensed, safe upgrade cadences, avoiding micro-package bloat | Package Evaluation & License Risk Checker |

## 2. Practice Arcade Coverage (`02 — Practice & Challenges/interactive-pkg-challenges.html`)

- **Tab 1 — 20-Question Mastery Quiz:** 20 graded questions spanning Lessons 1–10 with live score tracking, progress bar, reset control, and plain-English explanations.
- **Tab 2 — 10-Level Dependency & Supply-Chain Bug Hunt:** 10 realistic buggy configs (`.gitignore`, Docker cache order, leaked `NPM_TOKEN`, phantom dep, React `peerDependencies`, `0.x` caret, `--extra-index-url` dependency confusion, `npm audit fix --force`, AGPL-3.0 SaaS trap, mutable `npm install` in CI) with revealable diagnosis & fix.
- **Tab 3 — Live SemVer Range + Polyglot CI Install Command Generator:** Interactive SemVer 2.0.0 range calculator + polyglot CI & layer-cached Dockerfile snippet generator covering 9 ecosystems.

## 3. Interview Prep Coverage (`03 — Interview Prep/`)

- `1. PackageManagersBasic.js`: 100 structured Q&As (`id: 1..100`) covering core concepts, registries, SemVer, dependency graphs, JS, Python, polyglot tools, security, CI/Docker, monorepos, hygiene, and licensing.
- `2. PackageManagersAdvanced.js`: 100 structured Q&As (`id: 101..200`) covering SAT/PubGrub/MVS algorithms, pnpm hardlinks/symlinks & dual package hazard, PEP 517/723/735 & `abi3` wheels, Cargo/Go/Maven/NuGet internals, Sigstore/SLSA/OIDC/VEX/lockfile-lint security, BuildKit/`turbo prune`/`pnpm fetch`, pnpm catalogs/Changesets, LGPL/MPL/BSL licensing, and incident response.
