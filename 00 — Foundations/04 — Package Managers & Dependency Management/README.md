# Module 04 — Package Managers & Dependency Management

A self-contained, zero-setup, plain-English learning hub covering how modern software teams discover, resolve, verify, secure, cache, and maintain dependencies across every major programming ecosystem.

## Quick Start (100% Offline)

1. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari)—no build step, server, or internet connection required.
2. Work through **Lessons 1–10** inside `01 — Core Lessons/`, experimenting with each lesson's built-in interactive simulator.
3. Test your judgment in `02 — Practice & Challenges/interactive-pkg-challenges.html` (20-question quiz, 10-level bug hunt, and live SemVer + polyglot CI generator).
4. Drill interview mastery using the 200 structured Q&As in `03 — Interview Prep/`.

## Recommended Learning Path

| Step | Resource | Focus & Interactive Lab |
| --- | --- | --- |
| 1 | `01 — Core Lessons/1. whatPackageManagersDoRegistriesManifestsAndLockfiles.html` | Registries, manifests, lockfiles, SHA-512 hashes, apps vs libraries + **Manifest vs. Lockfile Diff Simulator** |
| 2 | `01 — Core Lessons/2. semanticVersioningRangesAndBreakingChanges.html` | SemVer 2.0.0, pre-releases, `0.x.y` rules, `^` vs `~` vs exact, Hyrum's Law + **SemVer Range Matcher Lab** |
| 3 | `01 — Core Lessons/3. dependencyGraphsResolutionDiamondProblemAndHoisting.html` | DAGs, SAT/PubGrub solvers, Diamond Problem, hoisting vs pnpm symlinks + **Phantom Dep Detector** |
| 4 | `01 — Core Lessons/4. javascriptEcosystemNpmPnpmYarnAndBun.html` | `npm ci`, pnpm hardlinks, Yarn Berry, Corepack, Bun, `peerDependencies` + **JS Package Manager Selector** |
| 5 | `01 — Core Lessons/5. pythonEcosystemUvPipVenvPoetryAndWheels.html` | `.venv`, Rust-powered `uv`, `uv.lock`, PEP 621 `pyproject.toml`, `.whl` vs `.tar.gz` + **`uv` Workflow Explorer** |
| 6 | `01 — Core Lessons/6. polyglotPackageManagersComposerCargoGoModMavenNugetAndOs.html` | Composer, Cargo, Go MVS & `go.sum`, Maven/Gradle, NuGet, Bundler, OS tools + **Cross-Ecosystem Command Translator** |
| 7 | `01 — Core Lessons/7. supplyChainSecurityTyposquattingAuditsAndSbom.html` | Typosquatting, dependency confusion, `--ignore-scripts`, OSV/CVE, SBOMs, Sigstore + **Supply-Chain Threat Auditor** |
| 8 | `01 — Core Lessons/8. reproducibleCiBuildsCachingAndPrivateRegistries.html` | Frozen CI installs, Docker layer caching, BuildKit secrets, `.npmrc`, Renovate + **Dockerfile Layer Cache Simulator** |
| 9 | `01 — Core Lessons/9. monoreposWorkspacesAndInternalPackages.html` | Monorepo vs polyrepo, workspaces, `workspace:*`, Turborepo/Nx affected CI + **Workspace Graph Visualizer** |
| 10 | `01 — Core Lessons/10. dependencyHygieneUpgradesLicensingAndBuildOrBuy.html` | Pre-install evaluation, MIT/Apache-2.0 vs GPL/AGPL, upgrade cadences, micro-packages + **License & Adoption Checker** |
| 11 | `02 — Practice & Challenges/interactive-pkg-challenges.html` | 20-Q Mastery Quiz, 10-Level Bug Hunt, Live SemVer + Polyglot CI Generator |
| 12 | `03 — Interview Prep/1. PackageManagersBasic.js` & `2. PackageManagersAdvanced.js` | 200 structured interview questions & plain-English answers (`module.exports`) |

## Using the Interview Q&A Banks in Node.js

```js
const basic = require("./03 — Interview Prep/1. PackageManagersBasic.js");
const advanced = require("./03 — Interview Prep/2. PackageManagersAdvanced.js");

console.log(`Loaded ${basic.length + advanced.length} Q&As`);
console.log(basic[0]);
```
