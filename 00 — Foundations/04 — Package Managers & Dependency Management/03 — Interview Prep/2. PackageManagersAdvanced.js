/**
 * Module 04 — Package Managers & Dependency Management
 * Interview Prep Bank 2: Advanced Systems, Security & Architecture (Questions 101–200)
 */

const packageManagersAdvanced = [
  {
    id: 101,
    topic: "Resolution Algorithms",
    question: "Why is general dependency version resolution mathematically NP-complete?",
    answer: "Because arbitrary version constraints and conflict clauses across packages can encode any 3-SAT Boolean satisfiability formula—meaning in pathological graphs, finding a valid assignment can take exponential time."
  },
  {
    id: 102,
    topic: "Resolution Algorithms",
    question: "How does the PubGrub version solver (used by uv and Dart Pub) outperform naive backtracking?",
    answer: "PubGrub uses Conflict-Driven Clause Learning (CDCL): whenever it hits a version incompatibility, it derives a general 'incompatibility clause' explaining the root cause and prunes entire branches of the search space while generating clear human-readable error explanations."
  },
  {
    id: 103,
    topic: "Resolution Algorithms",
    question: "Explain why Go's Minimal Version Selection (MVS) runs in polynomial time without needing a SAT solver.",
    answer: "Go forbids upper-bound exclusions in `go.mod` and requires breaking major versions to change import paths (`/v2`). Thus MVS simply takes the maximum of all declared minimum versions for each module—a fast, deterministic graph traversal with no backtracking."
  },
  {
    id: 104,
    topic: "Resolution Algorithms",
    question: "What is Go's 'Import Compatibility Rule' and how does it eliminate classic major-version diamond conflicts?",
    answer: "If an old package and a new package have the same import path, the new package MUST remain backward-compatible. Breaking `v2+` releases must include `/v2` in their module path, allowing v1 and v2 to coexist side by side as separate packages in one binary."
  },
  {
    id: 105,
    topic: "Resolution Algorithms",
    question: "How does Maven's 'nearest definition' dependency mediation differ from Gradle's default conflict resolution?",
    answer: "Maven picks the version closest to the root of the dependency tree (first-declared wins ties), which can silently downgrade a library to an older version that lacks methods needed by a deeper dependency. Gradle defaults to picking the highest requested compatible version."
  },
  {
    id: 106,
    topic: "Resolution Algorithms",
    question: "What happens in Python when Package A declares `urllib3<2` and Package B declares `urllib3>=2.1`?",
    answer: "Because Python loads a single flat `sys.modules` namespace per interpreter, two incompatible versions of `urllib3` cannot coexist. The resolver fails with a hard unsatisfiable conflict until one dependency is upgraded, downgraded, or replaced."
  },
  {
    id: 107,
    topic: "Resolution Algorithms",
    question: "What is the 'Upper Bound Cap' debate in Python packaging (`<2.0` vs uncapped)?",
    answer: "Preemptively adding `<2.0` upper bounds in libraries often causes false-positive resolution deadlocks when `2.0` ships with minimal breaking changes. Many Python packaging experts advise omitting speculative upper bounds unless a specific incompatibility is known, relying on lockfiles for apps."
  },
  {
    id: 108,
    topic: "Resolution Algorithms",
    question: "What is 'universal' (cross-platform) lockfile resolution in `uv.lock` or `poetry.lock`?",
    answer: "Instead of solving only for the developer's current OS/Python version, the solver evaluates PEP 508 environment markers (`sys_platform`, `python_version`) to store a single unified lockfile valid across Linux, macOS, and Windows simultaneously."
  },
  {
    id: 109,
    topic: "Resolution Algorithms",
    question: "What are `overrides` (npm), `resolutions` (Yarn), and `pnpm.overrides` used for, and what is their risk?",
    answer: "They force a specific transitive dependency version across the graph (commonly to patch a CVE before an upstream parent releases an update). The risk is forcing an incompatible version into a library that never tested against it, and forgetting to remove the override later."
  },
  {
    id: 110,
    topic: "Resolution Algorithms",
    question: "What is a peer-dependency 'peer suffix' inside pnpm's `node_modules/.pnpm/` directory?",
    answer: "When a package has peerDependencies and two consumers provide different peer versions (e.g., React 18 vs React 19), pnpm instantiates separate hard-linked directory entries keyed by peer set (e.g., `lib@1.0.0_react@18.3.1`) so each consumer gets its exact peer graph."
  },
  {
    id: 111,
    topic: "Filesystem & Node Resolution",
    question: "How do hard links differ from symbolic links (symlinks) inside pnpm's store architecture?",
    answer: "Hard links point directly to the same underlying file inode in the global content-addressable store (zero extra disk bytes, indistinguishable from regular files to Node). Symlinks wire up the `node_modules/` folder graph so Node sees only declared dependencies."
  },
  {
    id: 112,
    topic: "Filesystem & Node Resolution",
    question: "Why can pnpm's global hard-link store fail or fall back to copies across separate disk partitions or Docker volumes?",
    answer: "Operating system hard links only work within the SAME filesystem/mount point. If the pnpm store sits on a different partition than your project workspace, pnpm must fall back to copying or OS copy-on-write reflinks."
  },
  {
    id: 113,
    topic: "Filesystem & Node Resolution",
    question: "How does Node.js's `package.json` `exports` field improve package encapsulation over `main`?",
    answer: "`exports` defines an explicit public entrypoint map (supporting conditional ESM `import` vs CJS `require` and TypeScript `types`), blocking consumers from deep-importing private internal paths like `pkg/dist/internal/helper.js`."
  },
  {
    id: 114,
    topic: "Filesystem & Node Resolution",
    question: "What is the 'Dual Package Hazard' in JavaScript libraries?",
    answer: "When a package ships both CommonJS (`require`) and ESM (`import`) entrypoints and an app loads both paths—causing Node to instantiate two separate copies of the module's state/classes in memory. Mitigation: keep state in a tiny shared CJS wrapper or ship pure ESM."
  },
  {
    id: 115,
    topic: "Filesystem & Node Resolution",
    question: "Why do some legacy tools break under Yarn Plug'n'Play (PnP) or strict pnpm?",
    answer: "Tools that assume a flat hoisted `node_modules/` on disk—either by importing undeclared phantom dependencies or walking `node_modules/` manually with `fs.readFileSync` instead of `require.resolve`—fail until fixed or configured with package extensions."
  },
  {
    id: 116,
    topic: "Filesystem & Node Resolution",
    question: "What is `shamefully-hoist=true` in pnpm and why is it named that way?",
    answer: "It forces pnpm to hoist transitive dependencies to root `node_modules/` like npm. It is intentionally named 'shamefully' to discourage using it globally because it disables pnpm's phantom-dependency protection."
  },
  {
    id: 117,
    topic: "Filesystem & Node Resolution",
    question: "How does Node.js resolve `node_modules` differently when resolving through symlinks (`--preserve-symlinks`)?",
    answer: "By default, Node resolves symlinks to their realpath before walking upward for `node_modules`, which is exactly how pnpm ensures a package inside `.pnpm/pkg@1.0/node_modules/pkg` sees its own sibling transitive dependencies rather than root's."
  },
  {
    id: 118,
    topic: "Filesystem & Node Resolution",
    question: "What is `bundledDependencies` in `package.json` and when would you use it?",
    answer: "It bundles specific dependencies directly inside your published `.tgz` tarball instead of having consumers resolve them from the registry—useful for vendoring private or modified dependencies inside a CLI tool."
  },
  {
    id: 119,
    topic: "Filesystem & Node Resolution",
    question: "What is `pnpm patch` / `patch-package` and when is it appropriate?",
    answer: "It lets you apply and commit a minimal deterministic `.patch` file to a third-party dependency in `node_modules/` for urgent bugfixes while waiting for an upstream PR to merge—much safer than maintaining a whole forked package long term."
  },
  {
    id: 120,
    topic: "Filesystem & Node Resolution",
    question: "What does `npm dedupe` / `pnpm dedupe` do to an existing lockfile?",
    answer: "It re-evaluates the lockfile to collapse duplicate versions of the same package into a single shared version whenever existing manifest ranges overlap, reducing bundle size and install bloat."
  },
  {
    id: 121,
    topic: "Python Packaging Internals",
    question: "What is a PEP 517 / PEP 518 build backend in `pyproject.toml`?",
    answer: "PEP 517/518 decouples Python package building from legacy `setuptools` by letting `pyproject.toml` declare an isolated `[build-system]` (such as `hatchling`, `maturin`, `flit`, or `uv_build`) run inside a clean temporary build environment."
  },
  {
    id: 122,
    topic: "Python Packaging Internals",
    question: "How does a wheel filename like `cryptography-43.0.1-cp39-abi3-manylinux_2_28_x86_64.whl` encode compatibility?",
    answer: "It encodes package name, version, Python tag (`cp39`), stable C-API ABI tag (`abi3`, compatible with Python 3.9+), and platform tag (`manylinux_2_28_x86_64` requiring glibc >= 2.28 on x86-64 Linux)."
  },
  {
    id: 123,
    topic: "Python Packaging Internals",
    question: "What is an `abi3` (Limited API) wheel and why is it valuable for native Python extensions?",
    answer: "An `abi3` wheel compiles against Python's stable C-API subset, meaning one single compiled wheel works across Python 3.9, 3.10, 3.11, 3.12, and 3.13 without maintainers building separate wheels per Python minor release."
  },
  {
    id: 124,
    topic: "Python Packaging Internals",
    question: "What is PEP 735 `[dependency-groups]` and how does it improve upon `[project.optional-dependencies]`?",
    answer: "`optional-dependencies` (extras like `pkg[aws]`) are published as public package metadata on PyPI, whereas PEP 735 `[dependency-groups]` defines private dev/test/lint groups strictly for local development and CI—never leaking into published wheel metadata."
  },
  {
    id: 125,
    topic: "Python Packaging Internals",
    question: "What is PEP 723 inline script metadata in Python (`uv run script.py`)?",
    answer: "A standardized comment block (`# /// script`) at the top of a standalone `.py` file declaring its Python version and dependencies so `uv run script.py` automatically creates a cached ephemeral environment and executes the script with zero setup."
  },
  {
    id: 126,
    topic: "Python Packaging Internals",
    question: "How do `pip install --require-hashes` and `uv`'s lockfile hashes defend against PyPI mirror tampering?",
    answer: "Every wheel/sdist downloaded must match its pre-recorded SHA-256 digest in the lockfile; if a mirror serves altered bytes or lacks a hash for any transitive package, installation immediately aborts."
  },
  {
    id: 127,
    topic: "Python Packaging Internals",
    question: "What is the risk of `--extra-index-url` in pip and how does `uv`'s explicit index configuration prevent it?",
    answer: "pip's `--extra-index-url` treats public PyPI and private indexes as an unordered merged pool, enabling Dependency Confusion. `uv` supports explicit per-package index pinning (`[[tool.uv.index]]` + `[tool.uv.sources]`) so internal packages ONLY ever resolve from your private index."
  },
  {
    id: 128,
    topic: "Python Packaging Internals",
    question: "Why does `uv sync --frozen --no-install-project` appear in optimized Python Dockerfiles?",
    answer: "It installs all third-party dependencies into `.venv` during the cached manifest+lockfile layer WITHOUT requiring your application's `src/` code to be copied yet—maximizing Docker layer cache hits."
  },
  {
    id: 129,
    topic: "Python Packaging Internals",
    question: "What is the difference between an editable install (`pip install -e .` / `uv sync`) and a regular wheel install?",
    answer: "An editable install links `.venv` directly to your local source folder so code edits take effect immediately without reinstalling; a regular install copies a built snapshot into `site-packages/`."
  },
  {
    id: 130,
    topic: "Python Packaging Internals",
    question: "Why do Conda/Pixi exist alongside PyPI/uv in scientific computing?",
    answer: "PyPI primarily distributes Python packages, whereas Conda/Pixi manage cross-language binary stacks (CUDA toolkits, BLAS/LAPACK, GDAL, R, C++ compilers) with full non-Python native library dependency resolution."
  },
  {
    id: 131,
    topic: "Polyglot Internals",
    question: "What are Cargo feature flags (`[features]`) and what is Cargo's 'feature unification' pitfall?",
    answer: "Feature flags let crates opt into optional functionality (e.g., `serde/derive`). Cargo unifies features additively across the workspace—so if any crate enables feature X, all crates get X, meaning features MUST be strictly additive and never mutually exclusive."
  },
  {
    id: 132,
    topic: "Polyglot Internals",
    question: "Why does `cargo vendor` exist for air-gapped or high-security Rust builds?",
    answer: "`cargo vendor` downloads every dependency's source into a local `vendor/` directory and prints a `.cargo/config.toml` redirecting crates.io to disk so CI can compile completely offline with `--frozen --offline`."
  },
  {
    id: 133,
    topic: "Polyglot Internals",
    question: "What is `go.mod`'s `toolchain` directive (Go 1.21+) vs the `go` directive?",
    answer: "The `go` line sets the minimum Go language version required by the module; `toolchain` optionally suggests a newer Go compiler toolchain version for reproducible builds."
  },
  {
    id: 134,
    topic: "Polyglot Internals",
    question: "What does `go mod tidy` do and why do CI pipelines verify it leaves zero Git diff?",
    answer: "`go mod tidy` adds missing module requirements used by your source code, removes unused ones, and syncs `go.sum`. Checking `git diff --exit-code go.mod go.sum` in CI catches stale or bloated module files."
  },
  {
    id: 135,
    topic: "Polyglot Internals",
    question: "How does Go's Checksum Database (`sum.golang.org`) work cryptographically?",
    answer: "It is an append-only, auditable Merkle tree (Transparency Log) of `(module, version) -> hash` entries. Even if a Git host or module author force-pushes a Git tag, `sum.golang.org` detects the mismatch globally and refuses to serve altered code."
  },
  {
    id: 136,
    topic: "Polyglot Internals",
    question: "In Go, why must you configure `GOPRIVATE=github.com/acme/*` for internal repositories?",
    answer: "So the `go` tool bypasses the public `proxy.golang.org` and `sum.golang.org` for private internal repo paths, preventing internal repo pathnames from leaking to public servers and avoiding 404 checksum errors."
  },
  {
    id: 137,
    topic: "Polyglot Internals",
    question: "What is a BOM (Bill of Materials) POM in Maven (`<scope>import</scope>`)?",
    answer: "A curated parent dependency-management POM (like Spring Boot BOM or AWS SDK BOM) that coordinates compatible versions across dozens of related Java artifacts so consumers omit individual versions and avoid runtime `NoSuchMethodError` mismatches."
  },
  {
    id: 138,
    topic: "Polyglot Internals",
    question: "In Gradle, what is the difference between `implementation` and `api` dependency configurations?",
    answer: "`implementation` hides a dependency from downstream consumers' compile classpaths (faster incremental compiles, cleaner encapsulation), while `api` intentionally leaks types into your library's public binary interface."
  },
  {
    id: 139,
    topic: "Polyglot Internals",
    question: "What is NuGet Central Package Management (`Directory.Packages.props`) in .NET?",
    answer: "A single repo-level XML file declaring exact versions for every NuGet package across a multi-project .NET solution, preventing version skew between sibling `.csproj` files."
  },
  {
    id: 140,
    topic: "Polyglot Internals",
    question: "What does PHP Composer's `platform` config (`config.platform.php`) solve?",
    answer: "It instructs Composer to resolve dependencies as if running on your production PHP version (e.g., PHP 8.2) even if a developer's laptop runs PHP 8.4—preventing incompatible packages from entering `composer.lock`."
  },
  {
    id: 141,
    topic: "Supply-Chain Security",
    question: "Explain the mechanics of a 'Starjacking' or 'Repo-Jacking' package attack.",
    answer: "In starjacking, an attacker puts a famous legitimate GitHub URL in their malicious package's metadata so registry UIs display thousands of stars. In repo-jacking, an attacker claims an abandoned GitHub username/org referenced by older installers or Go modules."
  },
  {
    id: 142,
    topic: "Supply-Chain Security",
    question: "What is 'protestware' in open-source supply chains and how do teams mitigate its blast radius?",
    answer: "Protestware occurs when a legitimate maintainer intentionally ships destructive or disruptive payloads (e.g., wiping disks or infinite loops) in a new version. Mitigations include frozen lockfiles, Renovate release-age cooldowns, behavioral scanners (Socket), and pinning critical dependencies."
  },
  {
    id: 143,
    topic: "Supply-Chain Security",
    question: "How does reachability analysis (like Go's `govulncheck`) reduce alert fatigue compared to naive CVE lockfile scanners?",
    answer: "Naive scanners flag every CVE present anywhere in your lockfile—even if the vulnerable function is never called or only lives in a dev test runner. Reachability analysis inspects your call graph and alerts primarily on functions your application actually invokes."
  },
  {
    id: 144,
    topic: "Supply-Chain Security",
    question: "Walk through how Sigstore keyless signing (`npm publish --provenance`) works without long-lived signing keys.",
    answer: "CI (e.g., GitHub Actions) obtains a short-lived OIDC identity JWT, generates an ephemeral keypair, receives a short-lived Fulcio certificate binding the key to the repo/workflow, signs the tarball attestation, logs it permanently in the Rekor transparency log, and immediately discards the private key."
  },
  {
    id: 145,
    topic: "Supply-Chain Security",
    question: "What is SLSA (Supply-chain Levels for Software Artifacts) and how do package provenance attestations map to it?",
    answer: "SLSA is a Google-backed security framework (Levels 1–3) hardening build integrity. Publishing with CI-generated Sigstore provenance (isolated ephemeral builder + signed build attestation) achieves SLSA Build Level 2/3 verification for consumers."
  },
  {
    id: 146,
    topic: "Supply-Chain Security",
    question: "What is Trusted Publishing (OIDC) on PyPI and npm, and why does it replace static API tokens?",
    answer: "Instead of storing long-lived `PYPI_API_TOKEN` or `NPM_TOKEN` secrets in CI (which can be stolen or leaked), Trusted Publishing configures PyPI/npm to trust short-lived OIDC tokens minted strictly by your authorized GitHub/GitLab release workflow."
  },
  {
    id: 147,
    topic: "Supply-Chain Security",
    question: "What is a VEX (Vulnerability Exploitability eXchange) document paired with an SBOM?",
    answer: "An SBOM lists what components you ship; a VEX document is a machine-readable attestation declaring whether a specific CVE in one of those components is actually exploitable or 'not_affected' in your product—avoiding endless enterprise security questionnaires."
  },
  {
    id: 148,
    topic: "Supply-Chain Security",
    question: "Why should CI jobs that run `npm install` or `pip install` on untrusted PRs NEVER have access to production secrets?",
    answer: "Because an attacker can open a Pull Request adding a malicious package or editing a build script; if CI injects deployment secrets during the PR build step, the malicious install script immediately exfiltrates them."
  },
  {
    id: 149,
    topic: "Supply-Chain Security",
    question: "What happened in the 2024 `xz-utils` (CVE-2024-3094) supply-chain attack and what broader lesson does it teach?",
    answer: "A patient adversary spent years building trust as a co-maintainer of a critical compression library and slipped an obfuscated backdoor inside release tarballs (absent from Git commits!). Lesson: build from auditable source/provenance, minimize maintainer burnout, and never assume 'popular + old' equals safe."
  },
  {
    id: 150,
    topic: "Supply-Chain Security",
    question: "How does a private caching proxy registry (Artifactory / Nexus / Verdaccio / Cloudsmith) strengthen enterprise security?",
    answer: "It caches approved upstream packages (insulating CI from public registry outages), enforces quarantine/firewall policies (blocking packages younger than 72 hours or with Critical CVEs), and prevents Dependency Confusion by controlling namespace routing."
  },
  {
    id: 151,
    topic: "Supply-Chain Security",
    question: "How does pnpm v10's `onlyBuiltDependencies` setting harden JavaScript projects?",
    answer: "By default, pnpm v10 ignores ALL dependency install/build scripts. Only packages explicitly listed in `pnpm.onlyBuiltDependencies` (such as `esbuild` or `sharp`) are permitted to run postinstall scripts—requiring explicit code review whenever a new script-running package is added."
  },
  {
    id: 152,
    topic: "Supply-Chain Security",
    question: "What is a 'lockfile injection' attack in Pull Requests?",
    answer: "An attacker submits an innocent-looking PR whose massive lockfile diff quietly swaps one package's `resolved` URL and `integrity` hash to point at an attacker-hosted malicious tarball. Defense: automated lockfile-lint checks verifying all `resolved` URLs use official registry hosts over HTTPS."
  },
  {
    id: 153,
    topic: "Supply-Chain Security",
    question: "What is `lockfile-lint` and what invariants does it enforce in CI?",
    answer: "A CLI validator that scans `package-lock.json` or `yarn.lock` to verify every single resolved URL uses HTTPS, points exclusively to allowed registry hosts (e.g., `registry.npmjs.org`), and includes cryptographic integrity hashes."
  },
  {
    id: 154,
    topic: "Supply-Chain Security",
    question: "Why should you disable or restrict Git-URL dependencies (`github:user/repo#main`) in production manifests?",
    answer: "Mutable Git branch references (`#main`) bypass registry immutability and can change silently; if a Git dependency is unavoidable, pin it to a full 40-character commit SHA and verify it in your lockfile."
  },
  {
    id: 155,
    topic: "Supply-Chain Security",
    question: "How does `cargo-vet` (by Mozilla/Google) approach open-source supply-chain auditing?",
    answer: "It tracks cryptographic audits of exact third-party crate versions and lets organizations import trusted audit records from peer organizations, requiring explicit human review before any un-audited crate delta can enter the repo."
  },
  {
    id: 156,
    topic: "CI, Containers & Caching",
    question: "Design a multi-stage Dockerfile for a TypeScript Node.js app that maximizes layer caching and minimizes final image attack surface.",
    answer: "Stage 1 (`deps`): copy `package.json` + lockfile, run frozen install with BuildKit cache mount. Stage 2 (`builder`): copy source, run `npm run build`. Stage 3 (`runner`): start from slim/distroless Node base, copy ONLY production `node_modules` and `dist/`, run as non-root `USER node`."
  },
  {
    id: 157,
    topic: "CI, Containers & Caching",
    question: "Why should CI cache keys hash the lockfile (e.g., `hashFiles('**/pnpm-lock.yaml')`) instead of using a static key?",
    answer: "Hashing the lockfile guarantees an exact cache hit when dependencies are unchanged and automatically creates a clean cache key whenever any dependency upgrades—preventing stale or bloated caches."
  },
  {
    id: 158,
    topic: "CI, Containers & Caching",
    question: "In GitHub Actions, should you cache `node_modules/` directly or cache the package manager's global store (`~/.npm`, `~/.local/share/pnpm/store`, `~/.cache/uv`)?",
    answer: "Cache the package manager's global store (not `node_modules/`). Global stores are OS-safe, survive partial lockfile upgrades gracefully, avoid broken symlinks, and let `npm ci` / `pnpm install --frozen-lockfile` still verify lockfile integrity."
  },
  {
    id: 159,
    topic: "CI, Containers & Caching",
    question: "Why should Dockerfiles using `apt-get install` run `apt-get update && apt-get install -y --no-install-recommends ... && rm -rf /var/lib/apt/lists/*` in a SINGLE `RUN` layer?",
    answer: "1) Splitting `apt-get update` into its own layer caches stale package indexes; 2) `--no-install-recommends` avoids unnecessary bloat; and 3) cleaning `/var/lib/apt/lists/*` in the SAME layer actually reclaims disk space (deleting in a later layer does not shrink prior layers)."
  },
  {
    id: 160,
    topic: "CI, Containers & Caching",
    question: "How does `pnpm fetch` optimize Docker layer caching in monorepos?",
    answer: "`pnpm fetch` reads ONLY `pnpm-lock.yaml` (not even `package.json` files!) to populate the virtual store—meaning editing scripts or metadata in `package.json` does not even bust the download layer, and `pnpm install -r --offline --frozen-lockfile` links instantly afterward."
  },
  {
    id: 161,
    topic: "CI, Containers & Caching",
    question: "What is `turbo prune <app> --docker` and what monorepo Docker problem does it solve?",
    answer: "In a monorepo, copying all 30 packages' `package.json` files busts Docker cache for `apps/api` whenever `apps/mobile` adds a dependency. `turbo prune --docker` generates a pruned subset containing ONLY `apps/api`'s manifests and dependencies."
  },
  {
    id: 162,
    topic: "CI, Containers & Caching",
    question: "Why is `npm ci` sometimes SLOWER than `pnpm install --frozen-lockfile` in CI even with a warm cache?",
    answer: "`npm ci` deletes `node_modules` and unpacks/copies thousands of individual files from tarballs on every run, whereas pnpm hard-links files from its cached content-addressable store in milliseconds."
  },
  {
    id: 163,
    topic: "CI, Containers & Caching",
    question: "How can an enterprise run builds completely offline (air-gapped CI) without internet access?",
    answer: "Pre-populate an internal artifact mirror (Artifactory/Verdaccio) or vendor dependencies (`cargo vendor`, Yarn Zero-Installs zip cache, `go mod vendor`, `uv` offline wheelhouse) and pass `--offline` flags in CI."
  },
  {
    id: 164,
    topic: "CI, Containers & Caching",
    question: "How do you prevent Renovate / Dependabot from overwhelming a team with 50 PRs every Monday morning?",
    answer: "Configure scheduled windows (e.g., once weekly), group related ecosystems (`@types/*`, AWS SDK, ESLint plugins), cap `prConcurrentLimit`, enable `minimumReleaseAge` cooldowns, and auto-merge low-risk patch/dev bumps only after full CI passes."
  },
  {
    id: 165,
    topic: "CI, Containers & Caching",
    question: "Why should you pin Docker base image tags with SHA-256 digests (`node:22.12-slim@sha256:...`) in high-compliance pipelines?",
    answer: "Mutable Docker tags like `node:22-slim` change silently over time when new OS or Node patches roll out. Pinning `@sha256:...` (updated automatically via Renovate) locks both OS packages and runtime bytes reproducibly."
  },
  {
    id: 166,
    topic: "Monorepos & Workspaces",
    question: "What is the 'Single Version Policy' in monorepos and what are its trade-offs?",
    answer: "Every package in the monorepo shares the exact same version of core frameworks (React, TypeScript, Zod). Pros: zero doppelganger bugs and uniform knowledge. Cons: upgrading React requires migrating all apps together (or carefully staging upgrades)."
  },
  {
    id: 167,
    topic: "Monorepos & Workspaces",
    question: "What are pnpm Catalogs (`catalog:` protocol) in `pnpm-workspace.yaml`?",
    answer: "A centralized version table in `pnpm-workspace.yaml` letting 20 workspace packages write `\"zod\": \"catalog:\"` so upgrading Zod across the entire monorepo is a 1-line edit with zero merge conflicts."
  },
  {
    id: 168,
    topic: "Monorepos & Workspaces",
    question: "Explain the difference between 'Internal Packages' (JIT / raw TypeScript) and 'Compiled Workspace Packages' in a monorepo.",
    answer: "JIT internal packages export raw `.ts` source directly to apps whose bundlers (Next.js/Vite) transpile them—zero extra build step during dev. Compiled packages build `dist/` outputs first, improving TypeScript incremental caching and allowing external publishing."
  },
  {
    id: 169,
    topic: "Monorepos & Workspaces",
    question: "How do Changesets manage versioning and changelogs for multi-package monorepos published to npm?",
    answer: "Contributors add a small Markdown intent file per PR declaring which packages had a patch/minor/major change. At release time, Changesets computes SemVer bumps (including cascading internal dependents), generates `CHANGELOG.md`, and publishes cleanly."
  },
  {
    id: 170,
    topic: "Monorepos & Workspaces",
    question: "What happens if a Turborepo or Nx remote cache key forgets to include an environment variable (like `NEXT_PUBLIC_API_URL`)?",
    answer: "Cache poisoning! Production may silently restore a staging build artifact whose bundled API URL points to staging. Always declare every build-affecting env var explicitly in `turbo.json` (`env` / `passThroughEnv`)."
  },
  {
    id: 171,
    topic: "Monorepos & Workspaces",
    question: "Why are circular dependencies between workspace packages harmful and how do you break them?",
    answer: "Circular edges break topological build ordering (`^build` tasks deadlock) and bloat bundles. Break cycles by extracting shared interfaces/types/helpers into a new lower-level leaf package that both depend on."
  },
  {
    id: 172,
    topic: "Monorepos & Workspaces",
    question: "How does `pnpm deploy --filter=@acme/api --prod ./out` simplify deploying a single app from a pnpm monorepo?",
    answer: "It creates a standalone self-contained folder containing `@acme/api`, its resolved internal workspace siblings, and ONLY its production `node_modules`—eliminating symlink issues when copying into a lean Docker runtime image."
  },
  {
    id: 173,
    topic: "Monorepos & Workspaces",
    question: "Compare Cargo workspaces (`[workspace.dependencies]`) with pnpm Catalogs.",
    answer: "Both centralize dependency version declarations at the workspace root so member crates (`serde = { workspace = true }`) or member JS packages (`catalog:`) stay version-aligned without repeating SemVer ranges across dozens of manifests."
  },
  {
    id: 174,
    topic: "Monorepos & Workspaces",
    question: "When is a polyrepo genuinely a better choice than a monorepo?",
    answer: "When teams require strict repository-level access isolation (e.g., external contractors or regulated compliance boundaries), have completely independent tech stacks/release cycles with zero shared code, or lack investment in affected-CI tooling."
  },
  {
    id: 175,
    topic: "Monorepos & Workspaces",
    question: "What is the `go.work` rule for Git commits in Go workspaces?",
    answer: "Go's official documentation recommends NOT committing `go.work` for libraries (and being cautious in multi-module repos) so external `go get` users always resolve cleanly via each module's `go.mod`; teams use `go.work` locally for simultaneous multi-module edits."
  },
  {
    id: 176,
    topic: "Licensing & Compliance",
    question: "Explain the practical difference between LGPL-3.0 and GPL-3.0 for a commercial desktop or mobile application.",
    answer: "With LGPL, you may link a closed-source app dynamically against an unmodified LGPL library (allowing users to relink/replace the library) without open-sourcing your app. Static linking (common on iOS/Rust/Go) complicates LGPL compliance and requires legal review."
  },
  {
    id: 177,
    topic: "Licensing & Compliance",
    question: "How does MPL-2.0 (Mozilla Public License) work as a 'file-level' weak copyleft license?",
    answer: "Modifications to MPL-licensed files themselves must remain open under MPL-2.0, but you can freely combine them with your own separate proprietary source files in the same executable without infecting your proprietary code."
  },
  {
    id: 178,
    topic: "Licensing & Compliance",
    question: "What is a 'dual-licensed' open-source package (such as `MIT OR Apache-2.0` in Rust)?",
    answer: "The author grants users a choice of licenses. In Rust, `MIT OR Apache-2.0` lets downstream consumers satisfy whichever license aligns best with their organization's legal policy (combining MIT's simplicity with Apache-2.0's patent grant)."
  },
  {
    id: 179,
    topic: "Licensing & Compliance",
    question: "What is a 'Source-Available' license (like BSL / SSPL / Elastic License) and why is it NOT OSI Open Source?",
    answer: "Source-available licenses let you read the code and often run it internally, but restrict commercial competing SaaS/hosted use. Always verify whether your business model falls inside a source-available restriction before adopting it."
  },
  {
    id: 180,
    topic: "Licensing & Compliance",
    question: "How do you enforce open-source license compliance automatically in CI across a large engineering org?",
    answer: "Generate a CycloneDX/SPDX SBOM on every build and run an automated policy gate (`cargo-deny`, `license-checker`, FOSSA, or Trivy) that maintains an explicit allowlist (MIT, Apache-2.0, BSD, ISC) and fails PRs introducing GPL/AGPL/unlicensed transitive deps."
  },
  {
    id: 181,
    topic: "Licensing & Compliance",
    question: "What attribution obligations do MIT and Apache-2.0 actually impose when shipping a commercial web or mobile app?",
    answer: "Both require including the original copyright notices and license text (plus Apache-2.0 `NOTICE` files) in distributions—commonly fulfilled by auto-generating an 'Open Source Licenses / Third-Party Notices' page or file during your build pipeline."
  },
  {
    id: 182,
    topic: "Hygiene & Architecture",
    question: "How does the 'Adapter / Wrapper Pattern' reduce dependency upgrade risk?",
    answer: "Instead of importing a third-party SDK (email, analytics, HTTP client, feature flags) across 200 files, you wrap it behind one tiny internal module (`src/lib/mailer.ts`). Upgrading a breaking major version—or swapping vendors entirely—then touches only one file."
  },
  {
    id: 183,
    topic: "Hygiene & Architecture",
    question: "What is 'sideEffects: false' in a JavaScript library's `package.json`?",
    answer: "It tells bundlers (Vite, Rollup, Webpack, esbuild) that unused modules exported from the package have no global side effects when imported, unlocking aggressive dead-code elimination (tree-shaking) for smaller client bundles."
  },
  {
    id: 184,
    topic: "Hygiene & Architecture",
    question: "How do you diagnose why a frontend JavaScript bundle suddenly jumped by 300 KB after a single PR?",
    answer: "Run a bundle visualizer (`rollup-plugin-visualizer`, `@next/bundle-analyzer`, or `esbuild --metafile`) to inspect exact module sizes, check whether a non-tree-shakeable CommonJS package or full locale pack was imported, and verify no duplicate versions of a library got bundled."
  },
  {
    id: 185,
    topic: "Hygiene & Architecture",
    question: "What is 'dependency rot' and how do teams measure it?",
    answer: "Dependency rot (often measured in 'libyears'—the cumulative age gap between your installed versions and the latest releases) quantifies how far behind upstream security patches and APIs your codebase has fallen."
  },
  {
    id: 186,
    topic: "Hygiene & Architecture",
    question: "Why can upgrading a TypeScript `@types/*` package break CI even when runtime JavaScript did not change?",
    answer: "Type definitions in DefinitelyTyped evolve independently and frequently tighten parameter or return types to match real runtime behavior—causing `tsc` to flag previously hidden type bugs in consumer code."
  },
  {
    id: 187,
    topic: "Hygiene & Architecture",
    question: "What is the safest strategy for upgrading a major web framework (e.g., React 18 -> 19 or Next.js 14 -> 15) in a live production app?",
    answer: "1) First upgrade all minor/patch deps to latest within current major to surface deprecation warnings; 2) resolve all deprecations; 3) run official codemods in a dedicated branch; 4) upgrade ONLY that framework in one focused PR; 5) verify unit, integration, and E2E tests plus canary rollout."
  },
  {
    id: 188,
    topic: "Hygiene & Architecture",
    question: "How do tools like `knip` (JS/TS) or `deptry` (Python) detect dependency hygiene bugs beyond unused packages?",
    answer: "They detect four classes of bugs: 1) unused dependencies in the manifest; 2) unlisted/phantom dependencies imported in code; 3) runtime code importing packages listed only in `devDependencies`; and 4) unused exported files/symbols."
  },
  {
    id: 189,
    topic: "Hygiene & Architecture",
    question: "Why is importing a `devDependency` inside production `src/` code a subtle production crash bug?",
    answer: "Local dev and CI tests install `devDependencies`, so everything passes on laptops and test runners—until the production Docker container runs `npm ci --omit=dev` or `uv sync --no-dev` and crashes at startup with ModuleNotFoundError."
  },
  {
    id: 190,
    topic: "Hygiene & Architecture",
    question: "When does 'vendoring' a tiny open-source library directly into your codebase make more sense than depending on it?",
    answer: "When the library is small, stable, permissively licensed (keep its license header!), unmaintained upstream, or needs minor customization—eliminating registry availability risk and transitive bloat."
  },
  {
    id: 191,
    topic: "Tooling & Dev Environments",
    question: "What problem do polyglot runtime managers like `mise`, `asdf`, or `Nix` solve that package managers alone do not?",
    answer: "Package managers lock library versions, whereas `mise`/`asdf`/`Nix` pin the exact language runtimes and CLI tools themselves (Node 22.12, Python 3.12.8, Go 1.23.4, Terraform 1.10) per project directory."
  },
  {
    id: 192,
    topic: "Tooling & Dev Environments",
    question: "How does Nix achieve stronger reproducibility than traditional Dockerfiles + `apt`?",
    answer: "Nix builds every package in a sandboxed derivation whose output path is hashed from ALL inputs (compilers, C libraries, flags, source). Unlike `apt-get install foo` (which pulls whatever version is live today), a Nix flake lock guarantees identical binary graphs bit for bit."
  },
  {
    id: 193,
    topic: "Tooling & Dev Environments",
    question: "Why should teams commit `.nvmrc` / `.node-version` / `.python-version` / `rust-toolchain.toml` alongside lockfiles?",
    answer: "A lockfile pins libraries, but running those libraries on Node 18 vs Node 22 or Python 3.10 vs 3.13 can still produce completely different behavior or native addon ABI failures. Pinning the runtime closes the final reproducibility gap."
  },
  {
    id: 194,
    topic: "Tooling & Dev Environments",
    question: "What happens when a Node.js project with native C++ addons (e.g., `better-sqlite3`, `sharp`, `bcrypt`) switches Node major versions without rebuilding?",
    answer: "Native addons compiled against a specific V8/N-API ABI fail to load (`NODE_MODULE_VERSION mismatch`) unless prebuilt binaries are fetched or rebuilt for the new Node version (though modern N-API / Node-API minimizes ABI breaks)."
  },
  {
    id: 195,
    topic: "Troubleshooting & Incident Response",
    question: "You see an `EINTEGRITY` error in CI after nobody touched `package-lock.json`. What are the possible causes and correct response?",
    answer: "Causes: corrupted CI cache, broken corporate proxy/mirror, or—worst case—registry/MITM tampering. Never blindly delete the lockfile! Clear the local cache, inspect the registry metadata/hash independently, and escalate to Security if upstream bytes genuinely changed."
  },
  {
    id: 196,
    topic: "Troubleshooting & Incident Response",
    question: "A Critical zero-day CVE (like Log4Shell) is announced at 9 AM. Walk through a disciplined 5-step incident response using your dependency tooling.",
    answer: "1) Query SBOMs/lockfiles across all repos (`osv-scanner` / `pnpm why` / `uv tree`) to find every direct AND transitive occurrence; 2) check reachability/exposure; 3) bump to the patched version (or apply a temporary override); 4) rebuild fresh artifacts, verify tests + new SBOM; 5) deploy and rotate potentially exposed secrets."
  },
  {
    id: 197,
    topic: "Troubleshooting & Incident Response",
    question: "How do you safely resolve a massive Git merge conflict inside `package-lock.json` or `pnpm-lock.yaml`?",
    answer: "Never hand-edit thousands of lines of a lockfile! First resolve conflicts cleanly in `package.json`, then let the package manager regenerate/reconcile the lockfile (`npm install --package-lock-only` or `pnpm install`), inspect the diff for unexpected jumps, and run the test suite."
  },
  {
    id: 198,
    topic: "Troubleshooting & Incident Response",
    question: "CI suddenly fails with 'lockfile is out of date with manifest' even though the developer ran tests locally. What happened?",
    answer: "The developer either edited `package.json`/`pyproject.toml` by hand without running install/lock, forgot to `git add` the updated lockfile, or used a different major version of npm/pnpm than CI."
  },
  {
    id: 199,
    topic: "Troubleshooting & Incident Response",
    question: "Two engineers using the same repo get different lockfile diffs every time they run `npm install`. What is the root cause and fix?",
    answer: "They are running different major versions of npm (e.g., lockfileVersion 2 vs 3) or different Node versions. Fix by pinning `packageManager` (Corepack) + `.node-version` and enforcing `npm ci` in CI."
  },
  {
    id: 200,
    topic: "Architecture Summary",
    question: "Summarize the 'Gold Standard' dependency management architecture for a production engineering team in one concise checklist.",
    answer: "1) Declarative manifest + committed cross-platform lockfile with cryptographic hashes; 2) strict frozen CI installs (`npm ci`, `pnpm --frozen-lockfile`, `uv sync --frozen`, `cargo --locked`); 3) runtime + package manager pinned; 4) lifecycle scripts blocked by default + scoped private registries; 5) layer-cached Dockerfiles + BuildKit secret mounts; 6) automated Renovate updates with cooldown + OSV/CVE/license/SBOM CI gates."
  }
];

module.exports = packageManagersAdvanced;
