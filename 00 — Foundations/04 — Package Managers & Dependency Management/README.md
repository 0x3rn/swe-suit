# Module 04 — Package Managers and Dependency Management

This module teaches how software projects discover, resolve, verify, install, and maintain third-party packages. It covers the shared concepts (registries, manifests, lockfiles, version ranges, dependency graphs, integrity hashes), the JavaScript and Python toolchains, the main polyglot ecosystems, supply-chain security, reproducible CI, monorepos, and licensing.

The material is plain HTML plus a shared stylesheet. It requires no server, build step, or network connection to read. The labs run in the browser.

## Prerequisites

- Ability to run commands in a terminal and edit configuration files.
- Basic familiarity with JavaScript or Python syntax. No package-manager experience is assumed.
- A browser for the lessons and labs. Node.js or Python is useful for the optional project in `PROJECT.md`, but not required to read the module.

## How to use the module

1. Open `index.html` in a browser.
2. Work through Lessons 1 to 10 in order. Each lesson defines its terms, states its scope, and ends with references and review questions.
3. Use the practice arcade for a graded quiz and a bug-hunt exercise.
4. Use the interview banks for retrieval practice. They are CommonJS modules and can be loaded with `require`.

```js
const basic = require("./03 — Interview Prep/1. PackageManagersBasic.js");
const advanced = require("./03 — Interview Prep/2. PackageManagersAdvanced.js");

console.log(basic.length + advanced.length); // 200
```

## Learning path

| Step | Resource | Focus |
| --- | --- | --- |
| 1 | `01 — Core Lessons/1. whatPackageManagersDoRegistriesManifestsAndLockfiles.html` | Package, dependency, registry, manifest, lockfile, transitive dependency, integrity hash, application versus library policy |
| 2 | `01 — Core Lessons/2. semanticVersioningRangesAndBreakingChanges.html` | SemVer 2.0.0, pre-release precedence, npm ranges, `0.x` rules, PEP 440, Hyrum's law |
| 3 | `01 — Core Lessons/3. dependencyGraphsResolutionDiamondProblemAndHoisting.html` | Direct and transitive graphs, resolver strategies, diamond conflicts, hoisting, phantom dependencies, peer dependencies |
| 4 | `01 — Core Lessons/4. javascriptEcosystemNpmPnpmYarnAndBun.html` | npm, pnpm, Yarn 1 and 2+, Bun, `npm ci`, dependency fields, lifecycle scripts, package-manager pinning |
| 5 | `01 — Core Lessons/5. pythonEcosystemUvPipVenvPoetryAndWheels.html` | Virtual environments, PEP 668, `pyproject.toml`, uv and pip, `--locked` versus `--frozen`, wheels and sdists |
| 6 | `01 — Core Lessons/6. polyglotPackageManagersComposerCargoGoModMavenNugetAndOs.html` | Composer, Cargo, Go modules and minimal version selection, Maven, Gradle, NuGet, Bundler, system package managers |
| 7 | `01 — Core Lessons/7. supplyChainSecurityTyposquattingAuditsAndSbom.html` | Typosquatting, dependency confusion, install scripts, CVE/GHSA/OSV, scanners, SBOMs, Sigstore and SLSA provenance |
| 8 | `01 — Core Lessons/8. reproducibleCiBuildsCachingAndPrivateRegistries.html` | Frozen installs, pinned toolchains, Docker layer caching, BuildKit secrets, private registry routing, automated updates |
| 9 | `01 — Core Lessons/9. monoreposWorkspacesAndInternalPackages.html` | Monorepo and polyrepo trade-offs, workspace mechanics, workspace protocols, affected-only CI, remote caching |
| 10 | `01 — Core Lessons/10. dependencyHygieneUpgradesLicensingAndBuildOrBuy.html` | Pre-adoption review, build versus buy, permissive and copyleft licences, upgrade cadence, pruning |
| 11 | `02 — Practice & Challenges/interactive-pkg-challenges.html` | 20-question quiz with explanations, 10-level bug hunt, SemVer and CI command generator |
| 12 | `03 — Interview Prep/1. PackageManagersBasic.js` and `2. PackageManagersAdvanced.js` | 200 questions and answers |

## Coverage notes

Documentation consulted on 7 December 2026:

- npm CLI documentation, version 10: <https://docs.npmjs.com/cli/v10>
- pnpm documentation (current): <https://pnpm.io/>
- Yarn documentation: <https://yarnpkg.com/>
- Bun documentation: <https://bun.com/docs>
- uv documentation: <https://docs.astral.sh/uv/>
- Python Packaging User Guide and PEP 440, 621, 668, 735, 751: <https://packaging.python.org/>
- The Cargo Book: <https://doc.rust-lang.org/cargo/>
- Go modules reference: <https://go.dev/ref/mod>
- Composer documentation: <https://getcomposer.org/doc/>
- Maven dependency mechanism and Gradle dependency management documentation
- NuGet documentation and Bundler documentation
- Semantic Versioning 2.0.0: <https://semver.org/>
- Docker build cache and build secrets documentation
- SLSA, Sigstore, OSV, CycloneDX, and SPDX documentation

Coverage matrix:

| Topic | Lesson |
| --- | --- |
| Package, dependency, registry, manifest, lockfile, transitive dependency, integrity hash | 1 |
| SemVer format, pre-releases, range syntax, PEP 440, Hyrum's law | 2 |
| Resolution, deduplication, diamond problem, hoisting, phantom dependencies, peer dependencies | 3 |
| npm, pnpm, Yarn, Bun, `npm ci`, dependency fields, lifecycle scripts, Corepack | 4 |
| Python environments, `pyproject.toml`, uv, pip, lockfiles, wheels, sdists | 5 |
| Composer, Cargo, Go modules and MVS, Maven, Gradle, NuGet, Bundler, OS package managers | 6 |
| Supply-chain threats, install-time execution, advisories, scanners, SBOMs, provenance | 7 |
| Frozen installs, reproducible environments, Docker caching, BuildKit secrets, private registries, update bots | 8 |
| Monorepos, workspaces, workspace protocol, internal packages, affected-only CI | 9 |
| Dependency evaluation, build versus buy, licences, upgrade cadence, pruning | 10 |

Known gaps and decisions:

- **Registry operation is out of scope.** The module explains how clients use a registry and how to route to a private one. It does not cover running, replicating, or hardening a registry server.
- **Legal review is out of scope.** Lesson 10 summarises common licence obligations and links to the authoritative texts. It is not legal advice.
- **Resolver internals are summarised.** Lesson 3 explains the strategies and their consequences. It does not reproduce the algorithms or their proofs.
- **Build-system internals are out of scope.** The module covers what a package manager needs from a build: wheels and sdists, PEP 517 build backends, and native build requirements.
- **The practice arcade and interview banks were not rewritten in this pass.** They are usable, but they may contain older terminology or claims that have not been re-verified against the sources above. They should be reviewed separately before being treated as authoritative.
- **The labs are simulations.** They model resolution and build behaviour; they do not contact a registry, install packages, or measure real build times. Their timings and version numbers are illustrative.

## Verification status

This pass rewrote the ten lesson pages and `index.html`, and updated this guide, `AUDIT.md`, and `PROJECT.md`. The checks performed were:

- every lesson and the index have a doctype, matching opening and closing tags, and no truncated or corrupted tokens;
- each lesson has numbered sections, a References section, and 8 review questions;
- the lessons and index contain no exclamation marks, no "let's", and no marketing adjectives in the banned list;
- all internal lesson and index links point to files that exist;
- the lab element IDs referenced by each lesson's script are present in the same page.

The platform build, content index, and platform tests were not run; the module is static HTML and the parent task excluded those steps. No claim is made that every statement has been independently reproduced against a live registry. The claims about commands, lockfile formats, and flags were checked against the documentation listed above, and the known corrections are recorded in `AUDIT.md`.
