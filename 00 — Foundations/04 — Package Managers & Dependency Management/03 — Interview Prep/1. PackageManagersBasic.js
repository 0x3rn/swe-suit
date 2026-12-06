/**
 * Module 04 — Package Managers & Dependency Management
 * Interview Prep Bank 1: Core Fundamentals (Questions 1–100)
 */

const packageManagersBasic = [
  {
    id: 1,
    topic: "Core Concepts",
    question: "What problem does a package manager solve in modern software engineering?",
    answer: "A package manager automates discovering, resolving, cryptographically verifying, downloading, isolating, and updating reusable third-party libraries and their transitive dependencies so teams never manage library archives by hand."
  },
  {
    id: 2,
    topic: "Core Concepts",
    question: "What is a package registry?",
    answer: "A package registry is a central HTTP catalog and immutable artifact store (such as npmjs.org, PyPI, crates.io, or Packagist) that hosts package metadata, version lists, and downloadable archives."
  },
  {
    id: 3,
    topic: "Core Concepts",
    question: "What is the difference between a manifest file and a lockfile?",
    answer: "A manifest (package.json, pyproject.toml, Cargo.toml) is human-edited and declares high-level intent using version ranges. A lockfile (package-lock.json, uv.lock, Cargo.lock) is machine-generated and records the exact resolved versions, download URLs, and cryptographic hashes of every direct and transitive package."
  },
  {
    id: 4,
    topic: "Core Concepts",
    question: "Why should deployable applications always commit their lockfile to Git?",
    answer: "Committing the lockfile guarantees every developer laptop, CI runner, and production deployment installs the exact same byte-for-byte dependency tree instead of drifting whenever upstream packages release new versions."
  },
  {
    id: 5,
    topic: "Core Concepts",
    question: "Why do published libraries generally not rely on lockfiles for downstream consumers?",
    answer: "Registries ignore a library's lockfile when consumers install it; the top-level application's resolver controls the final graph. Library CI should test against fresh versions inside declared manifest ranges to catch breaking upstream releases early."
  },
  {
    id: 6,
    topic: "Core Concepts",
    question: "What is a cryptographic integrity hash (e.g., sha512-...) in a lockfile?",
    answer: "It is a Subresource Integrity (SRI) digest of the exact package archive bytes. On install, the package manager hashes the downloaded tarball and aborts with an integrity error if even one bit differs, protecting against corruption and tampering."
  },
  {
    id: 7,
    topic: "Core Concepts",
    question: "If you pin exact versions in package.json (no ^ or ~), do you still need a lockfile?",
    answer: "Yes. Pinning exact versions in your manifest only fixes direct dependencies; their transitive sub-dependencies still use version ranges and can silently change unless frozen by a lockfile."
  },
  {
    id: 8,
    topic: "Core Concepts",
    question: "What is a direct dependency versus a transitive dependency?",
    answer: "A direct dependency is explicitly declared in your project's manifest. A transitive (indirect) dependency is a package required by one of your direct dependencies—or recursively by another transitive dependency."
  },
  {
    id: 9,
    topic: "Core Concepts",
    question: "What should NEVER be committed to Git in a standard JavaScript or Python project: the lockfile or the installed dependency folder?",
    answer: "Always commit the lockfile (for apps) and add installed dependency folders (node_modules/, .venv/, vendor/) to .gitignore because installed artifacts are large, OS/architecture-specific, and fully reproducible from the lockfile."
  },
  {
    id: 10,
    topic: "Core Concepts",
    question: "What does 'reproducible build' mean in the context of dependency management?",
    answer: "It means running the build command on any machine today or six months from now produces the exact same dependency versions and verified artifact bytes."
  },
  {
    id: 11,
    topic: "Registries",
    question: "Name the primary public package registries for JavaScript, Python, PHP, Rust, Go, Java, .NET, and Ruby.",
    answer: "npm (registry.npmjs.org), PyPI (pypi.org), Packagist (packagist.org), crates.io, Go Module Proxy (proxy.golang.org), Maven Central, NuGet (nuget.org), and RubyGems (rubygems.org)."
  },
  {
    id: 12,
    topic: "Registries",
    question: "Why do most public registries enforce package version immutability?",
    answer: "Once version 1.2.3 is published, allowing anyone to overwrite its bytes would break lockfile SHA-512 verification worldwide and create a massive backdoor vector. Fixes must always be published under a new version number (e.g., 1.2.4)."
  },
  {
    id: 13,
    topic: "Registries",
    question: "What happened during the 2016 npm 'left-pad' incident and how did registries change afterward?",
    answer: "Unpublishing an 11-line npm package broke thousands of builds worldwide. In response, npm restricted unpublishing packages older than 72 hours or depended upon by others, introducing deprecation notices instead."
  },
  {
    id: 14,
    topic: "Registries",
    question: "What is the difference between deprecating a package version and unpublishing it?",
    answer: "Deprecating leaves the version downloadable so existing lockfiles and production builds never break, while printing a warning encouraging maintainers to upgrade. Unpublishing deletes the artifact and breaks downstream installs."
  },
  {
    id: 15,
    topic: "Registries",
    question: "What is a scoped package in npm (e.g., @acme/ui)?",
    answer: "A scoped package lives under an organization or user namespace (@scope/). Scopes prevent name collisions on public npm and allow routing private internal packages exclusively to a private registry."
  },
  {
    id: 16,
    topic: "SemVer",
    question: "What do the three numbers in Semantic Versioning (MAJOR.MINOR.PATCH) mean?",
    answer: "MAJOR increments for incompatible breaking API changes; MINOR increments for backward-compatible new features; PATCH increments for backward-compatible bug fixes and security patches."
  },
  {
    id: 17,
    topic: "SemVer",
    question: "In SemVer 2.0.0, what happens to MINOR and PATCH when MAJOR increments?",
    answer: "Both MINOR and PATCH reset to 0 (e.g., 2.14.3 becomes 3.0.0). Similarly, PATCH resets to 0 when MINOR increments."
  },
  {
    id: 18,
    topic: "SemVer",
    question: "What does a caret range like ^1.2.3 allow?",
    answer: "For versions >= 1.0.0, ^1.2.3 allows any MINOR or PATCH upgrade up to, but not including, the next MAJOR version: >=1.2.3 and <2.0.0."
  },
  {
    id: 19,
    topic: "SemVer",
    question: "What does a tilde range like ~1.2.3 allow?",
    answer: "Tilde ~1.2.3 allows PATCH updates only, locking both MAJOR and MINOR: >=1.2.3 and <1.3.0."
  },
  {
    id: 20,
    topic: "SemVer",
    question: "What is the special 0.x.y rule for caret (^) ranges in SemVer?",
    answer: "Caret locks the leftmost non-zero digit. Therefore ^0.2.3 means >=0.2.3 and <0.3.0 (treating MINOR as breaking), and ^0.0.3 means exact match >=0.0.3 and <0.0.4."
  },
  {
    id: 21,
    topic: "SemVer",
    question: "How are pre-release versions like 2.0.0-alpha.1 or 2.0.0-rc.1 ordered relative to 2.0.0?",
    answer: "Pre-releases always have LOWER precedence than the final release they precede: 2.0.0-alpha.1 < 2.0.0-beta.1 < 2.0.0-rc.1 < 2.0.0."
  },
  {
    id: 22,
    topic: "SemVer",
    question: "Does ^1.2.0 automatically match 1.5.0-beta.1?",
    answer: "No. Standard SemVer range resolvers exclude pre-release versions unless the range explicitly includes a pre-release tag on that exact MAJOR.MINOR.PATCH tuple."
  },
  {
    id: 23,
    topic: "SemVer",
    question: "What is build metadata in SemVer (e.g., 1.0.0+20260115) and how does it affect precedence?",
    answer: "Characters after a plus sign (+) carry build metadata such as a commit SHA or timestamp. SemVer 2.0.0 explicitly specifies that build metadata MUST be ignored when determining version precedence."
  },
  {
    id: 24,
    topic: "SemVer",
    question: "Why is putting '*' or 'latest' as a dependency version in package.json an anti-pattern?",
    answer: "Unbounded ranges permit breaking MAJOR releases to install automatically whenever dependencies resolve fresh, causing sudden unpredictable build failures."
  },
  {
    id: 25,
    topic: "SemVer",
    question: "What is Hyrum's Law and why does it matter for SemVer?",
    answer: "Hyrum's Law states that with enough users, every observable behavior of an API—including bugs and edge quirks—will be depended upon by someone. Thus even a strictly compliant PATCH release can break real consumers, making lockfiles and CI tests indispensable."
  },
  {
    id: 26,
    topic: "SemVer",
    question: "What is CalVer (Calendar Versioning) and when do projects choose it over SemVer?",
    answer: "CalVer uses release dates such as YYYY.MM (e.g., Ubuntu 24.04 or pip 25.0). Projects with time-boxed release trains or rolling support windows often prefer CalVer when a single 'breaking vs non-breaking' line is hard to draw."
  },
  {
    id: 27,
    topic: "SemVer",
    question: "How does Python's PEP 440 compatible release operator (~=) work?",
    answer: "~=1.4.2 means >=1.4.2, ==1.4.* (like npm's tilde), while ~=1.4 means >=1.4, ==1.* (like npm's caret). The last segment given is allowed to increment."
  },
  {
    id: 28,
    topic: "SemVer",
    question: "Why should published libraries prefer wider SemVer ranges (like ^) over exact pins (1.2.3)?",
    answer: "Exact pins in a library force every consumer onto one exact sub-dependency version, creating frequent Diamond Dependency conflicts and preventing consumers from receiving security patches."
  },
  {
    id: 29,
    topic: "Dependency Graphs",
    question: "What data structure represents a project's dependencies?",
    answer: "A Directed Acyclic Graph (DAG), where nodes are specific package versions and directed edges represent 'depends on' relationships."
  },
  {
    id: 30,
    topic: "Dependency Graphs",
    question: "What is the Diamond Dependency Problem?",
    answer: "It occurs when your app depends on Package A and Package B, and both depend on Package C. If A and B require compatible ranges of C, C is deduplicated; if they require incompatible major versions of C, flat runtimes fail to resolve while Node/Cargo must isolate two copies."
  },
  {
    id: 31,
    topic: "Dependency Graphs",
    question: "What is dependency hoisting in npm?",
    answer: "Hoisting lifts transitive dependencies up to the top-level node_modules/ directory so they can be shared across packages and avoid deeply nested directory paths."
  },
  {
    id: 32,
    topic: "Dependency Graphs",
    question: "What is a phantom dependency?",
    answer: "A package your own code imports even though it is NOT listed in your package.json. It works by accident under hoisted npm layouts because another dependency hoisted it, and breaks unexpectedly if that parent updates or drops it."
  },
  {
    id: 33,
    topic: "Dependency Graphs",
    question: "How does pnpm eliminate phantom dependencies?",
    answer: "pnpm places symlinks in top-level node_modules/ ONLY for packages explicitly declared in package.json. Transitive dependencies stay hidden inside node_modules/.pnpm/ where only their actual declaring parents can resolve them."
  },
  {
    id: 34,
    topic: "Dependency Graphs",
    question: "What is a 'doppelganger' dependency in Node.js?",
    answer: "When two copies of the exact same package (or two different versions of it) end up loaded into memory simultaneously—breaking instanceof checks, shared caches, or React Context/Hooks singletons."
  },
  {
    id: 35,
    topic: "Dependency Graphs",
    question: "What is a version solver in a package manager?",
    answer: "A constraint-satisfaction algorithm (often SAT or PubGrub) that searches available registry versions to find a single consistent assignment satisfying every manifest constraint in the graph."
  },
  {
    id: 36,
    topic: "JavaScript Ecosystem",
    question: "What is the exact difference between `npm install` and `npm ci`?",
    answer: "`npm install` can modify package-lock.json and updates node_modules incrementally. `npm ci` deletes node_modules first, installs strictly from package-lock.json without editing it, and fails if package.json and package-lock.json disagree."
  },
  {
    id: 37,
    topic: "JavaScript Ecosystem",
    question: "What is the difference between `dependencies` and `devDependencies` in package.json?",
    answer: "`dependencies` are required by your application at production runtime. `devDependencies` are only needed during development, building, linting, or testing (like Vitest, ESLint, TypeScript) and can be omitted in production containers."
  },
  {
    id: 38,
    topic: "JavaScript Ecosystem",
    question: "What are `peerDependencies` used for in package.json?",
    answer: "Libraries use peerDependencies to declare that the host application must provide a compatible version of a shared framework or plugin host (such as react or eslint) so only one singleton instance exists."
  },
  {
    id: 39,
    topic: "JavaScript Ecosystem",
    question: "What are `optionalDependencies` in package.json?",
    answer: "Dependencies that enhance functionality or provide platform-specific native binaries (like fsevents on macOS) whose installation failure will NOT abort the overall install."
  },
  {
    id: 40,
    topic: "JavaScript Ecosystem",
    question: "How does pnpm achieve massive disk space savings compared to npm?",
    answer: "pnpm stores every version of every file once in a single global content-addressable store on your machine and hard-links those files into each project's node_modules/.pnpm/ directory."
  },
  {
    id: 41,
    topic: "JavaScript Ecosystem",
    question: "What is the purpose of the `packageManager` field in package.json?",
    answer: "A field like \"packageManager\": \"pnpm@9.15.0\" tells Corepack and version managers the exact package manager and version the repo expects, preventing lockfile format churn across teammates."
  },
  {
    id: 42,
    topic: "JavaScript Ecosystem",
    question: "What is Corepack in Node.js?",
    answer: "Corepack is a lightweight shim manager that inspects the `packageManager` field in package.json and automatically downloads and runs the pinned version of Yarn or pnpm."
  },
  {
    id: 43,
    topic: "JavaScript Ecosystem",
    question: "What is Yarn Plug'n'Play (PnP)?",
    answer: "Yarn Berry's resolution strategy that eliminates node_modules/ altogether, storing packages as zip archives and generating a `.pnp.cjs` map so Node resolves imports strictly with zero phantom dependencies."
  },
  {
    id: 44,
    topic: "JavaScript Ecosystem",
    question: "Why is Bun's package manager significantly faster than traditional npm?",
    answer: "Bun is written in Zig, uses a global module cache, resolves and extracts in parallel, and leverages OS copy-on-write syscalls (clonefile on macOS, hardlinks on Linux) instead of copying files one by one."
  },
  {
    id: 45,
    topic: "JavaScript Ecosystem",
    question: "What is the difference between `npx` / `pnpm dlx` and `pnpm exec`?",
    answer: "`pnpm dlx` downloads and runs a one-off CLI package from the registry into a temporary location. `pnpm exec` strictly executes a binary already installed in your local project's node_modules/.bin/ and never fetches from the internet."
  },
  {
    id: 46,
    topic: "JavaScript Ecosystem",
    question: "How do you install production-only dependencies with npm, pnpm, and Bun?",
    answer: "`npm ci --omit=dev`, `pnpm install --frozen-lockfile --prod`, and `bun install --frozen-lockfile --production`."
  },
  {
    id: 47,
    topic: "JavaScript Ecosystem",
    question: "What does `npm explain <pkg>` or `pnpm why <pkg>` show you?",
    answer: "It prints the exact dependency chain explaining which direct or transitive packages caused `<pkg>` to be installed into your project."
  },
  {
    id: 48,
    topic: "JavaScript Ecosystem",
    question: "What is the `node_modules/.bin` directory?",
    answer: "A folder containing executable shims/symlinks for CLIs exposed by installed packages (like vitest, tsc, eslint). Package managers automatically prepend `node_modules/.bin` to PATH when running `package.json` scripts."
  },
  {
    id: 49,
    topic: "JavaScript Ecosystem",
    question: "What file format is Bun's modern lockfile (`bun.lock`)?",
    answer: "Since Bun 1.2, `bun.lock` is a human-readable JSONC text lockfile (replacing the older binary `bun.lockb`), making Git diffs and PR reviews easy."
  },
  {
    id: 50,
    topic: "JavaScript Ecosystem",
    question: "Why should you avoid mixing npm, Yarn, and pnpm lockfiles in the same repository?",
    answer: "Each tool reads only its own lockfile, so having both package-lock.json and pnpm-lock.yaml causes silent version divergence between developers and CI."
  },
  {
    id: 51,
    topic: "Python Ecosystem",
    question: "Why are virtual environments (`.venv`) essential in Python projects?",
    answer: "Python installs packages into an interpreter's `site-packages/` directory. Without per-project virtual environments, different projects overwrite each other's library versions and can even break OS-level Python scripts."
  },
  {
    id: 52,
    topic: "Python Ecosystem",
    question: "What is PEP 668 (`externally-managed-environment`) on modern Linux systems?",
    answer: "A safety standard preventing bare global `pip install` from mutating the OS-managed Python installation, nudging developers to use project virtual environments (`.venv`) or `uv`/`pipx`."
  },
  {
    id: 53,
    topic: "Python Ecosystem",
    question: "What is `pyproject.toml` (PEP 621)?",
    answer: "The modern standardized declarative manifest for Python projects—holding project metadata, `requires-python`, runtime `dependencies`, build-system configuration, and tool settings in one file."
  },
  {
    id: 54,
    topic: "Python Ecosystem",
    question: "Why did `uv` quickly become the modern standard for Python dependency management?",
    answer: "Written in Rust by Astral, `uv` unifies Python version installation, virtualenvs, fast PubGrub resolution, cross-platform `uv.lock`, wheel caching, and CLI tool running (`uvx`) in one single binary that runs 10–100x faster than legacy pip stacks."
  },
  {
    id: 55,
    topic: "Python Ecosystem",
    question: "What are the three major flaws of `pip freeze > requirements.txt` compared to `uv.lock`?",
    answer: "1) It mixes direct and transitive packages flatly; 2) it is platform-specific (Windows freezes break Linux CI); and 3) it omits cryptographic SHA-256 hashes by default."
  },
  {
    id: 56,
    topic: "Python Ecosystem",
    question: "What is the difference between a Python Wheel (`.whl`) and a Source Distribution (`.tar.gz` / sdist)?",
    answer: "A wheel is a pre-built archive containing ready-to-import Python files and pre-compiled C/Rust native extensions. An sdist contains raw source code that must be compiled locally during installation."
  },
  {
    id: 57,
    topic: "Python Ecosystem",
    question: "Why do wheels install faster and more securely than sdists?",
    answer: "Wheels simply unzip into `site-packages/` without invoking C/Rust compilers or executing arbitrary build scripts like `setup.py` at install time."
  },
  {
    id: 58,
    topic: "Python Ecosystem",
    question: "What does `uv sync --frozen --no-dev` do in a production Docker build?",
    answer: "It installs exact runtime dependencies strictly from `uv.lock`, fails if `uv.lock` is out of sync with `pyproject.toml`, verifies hashes, and omits development/test dependency groups."
  },
  {
    id: 59,
    topic: "Python Ecosystem",
    question: "What is the benefit of `uv run pytest` over manually activating `.venv`?",
    answer: "`uv run` ensures `.venv` is synced with `uv.lock` and executes the command inside the project environment automatically across Windows, macOS, and Linux without shell-specific activation scripts."
  },
  {
    id: 60,
    topic: "Python Ecosystem",
    question: "Why do many Python teams prefer `python:3.12-slim` (Debian glibc) over `python:3.12-alpine` (musl) in Docker?",
    answer: "Most PyPI pre-built Linux wheels target `manylinux` (`glibc`). Alpine uses `musl`, which often forces slow, error-prone local C/Rust compilation from sdists when `musllinux` wheels aren't available."
  },
  {
    id: 61,
    topic: "Polyglot Managers",
    question: "What is the difference between `composer install` and `composer update` in PHP?",
    answer: "`composer install` reads `composer.lock` and installs exact locked versions without modifying the lockfile. `composer update` re-resolves `composer.json` against Packagist and writes a new `composer.lock`."
  },
  {
    id: 62,
    topic: "Polyglot Managers",
    question: "What does `--optimize-autoloader` do in PHP Composer production deploys?",
    answer: "It converts dynamic PSR-4 directory scanning into a pre-computed PHP classmap array so PHP locates classes immediately without repeated filesystem stat calls."
  },
  {
    id: 63,
    topic: "Polyglot Managers",
    question: "How do you enforce a frozen lockfile build in Rust's Cargo?",
    answer: "Pass the `--locked` flag (`cargo build --release --locked`), which fails immediately if `Cargo.lock` would need to be modified."
  },
  {
    id: 64,
    topic: "Polyglot Managers",
    question: "Can a single Rust binary compiled by Cargo contain two different major versions of the same crate?",
    answer: "Yes! Cargo compiles crates with version-mangled symbols so Crate A can use `rand 0.8` while Crate B uses `rand 0.9` cleanly inside the same binary (unless they expose each other's types publicly)."
  },
  {
    id: 65,
    topic: "Polyglot Managers",
    question: "What is Minimal Version Selection (MVS) in Go modules?",
    answer: "Instead of picking the newest available version like npm or Cargo, Go deterministically selects the OLDEST version that satisfies the minimum requirements of every module in the build list."
  },
  {
    id: 66,
    topic: "Polyglot Managers",
    question: "What is the role of `go.sum` compared to `go.mod`?",
    answer: "`go.mod` specifies module version requirements used by MVS; `go.sum` stores cryptographic SHA-256 hashes of every module's contents verified against Go's global transparency log (`sum.golang.org`)."
  },
  {
    id: 67,
    topic: "Polyglot Managers",
    question: "Why do Java Maven and Gradle projects commit `./mvnw` or `./gradlew` wrapper scripts?",
    answer: "Wrapper scripts automatically download and execute the exact pinned version of Maven or Gradle declared by the repo, ensuring every developer and CI runner uses the identical build tool."
  },
  {
    id: 68,
    topic: "Polyglot Managers",
    question: "How do .NET projects enforce locked dependency restores with NuGet?",
    answer: "Enable lockfile generation (`RestorePackagesWithLockFile`) to produce `packages.lock.json` and run `dotnet restore --locked-mode` in CI."
  },
  {
    id: 69,
    topic: "Polyglot Managers",
    question: "What is the historical significance of Ruby's Bundler (`Gemfile` / `Gemfile.lock`)?",
    answer: "Bundler pioneered the modern manifest-plus-lockfile workflow and deterministic dependency isolation pattern later adopted across JavaScript, Rust, PHP, and Python."
  },
  {
    id: 70,
    topic: "Polyglot Managers",
    question: "How do OS package managers (`apt`, `brew`, `winget`, `apk`) differ from language package managers?",
    answer: "OS package managers install system-wide binaries, compilers, and C libraries for the operating system or container, whereas language package managers manage project-scoped code libraries tied to a specific repo and lockfile."
  },
  {
    id: 71,
    topic: "Supply-Chain Security",
    question: "What is typosquatting in package registries?",
    answer: "An attack where malicious actors publish packages with names almost identical to popular libraries (such as `crossenv` instead of `cross-env`) hoping developers mistype an install command."
  },
  {
    id: 72,
    topic: "Supply-Chain Security",
    question: "What is slopsquatting?",
    answer: "A modern supply-chain attack where adversaries register package names frequently hallucinated by AI coding assistants so developers who copy-paste AI install commands pull malware."
  },
  {
    id: 73,
    topic: "Supply-Chain Security",
    question: "What is a Dependency Confusion attack?",
    answer: "An attacker discovers the unscoped name of a company's private internal package and publishes a higher version (e.g., 99.0.0) on a public registry. Misconfigured installers compare versions across both registries and download the attacker's public malware."
  },
  {
    id: 74,
    topic: "Supply-Chain Security",
    question: "How do you prevent Dependency Confusion in npm?",
    answer: "Use an organization scope (like `@acme/internal-sdk`), register `@acme` on public npm, and map `@acme:registry=https://your-private-registry` in `.npmrc` so npm never looks up `@acme/*` publicly."
  },
  {
    id: 75,
    topic: "Supply-Chain Security",
    question: "Why are `preinstall` and `postinstall` lifecycle scripts dangerous?",
    answer: "They execute arbitrary shell commands automatically the moment you run `npm install`—allowing compromised packages to steal environment variables, SSH keys, and cloud tokens before you ever run your app."
  },
  {
    id: 76,
    topic: "Supply-Chain Security",
    question: "How can you protect against malicious install-time scripts in JavaScript?",
    answer: "Pass `--ignore-scripts` (or configure `ignore-scripts=true` in `.npmrc`), or use pnpm v10+, which blocks dependency lifecycle scripts by default unless explicitly allow-listed."
  },
  {
    id: 77,
    topic: "Supply-Chain Security",
    question: "What is a CVE and what is OSV?",
    answer: "CVE (Common Vulnerabilities and Exposures) is a standardized identifier for publicly disclosed security flaws. OSV (Open Source Vulnerabilities, osv.dev) is a machine-readable, ecosystem-accurate vulnerability database mapped directly to exact package versions across registries."
  },
  {
    id: 78,
    topic: "Supply-Chain Security",
    question: "Why is running `npm audit fix --force` blindly dangerous?",
    answer: "The `--force` flag jumps across breaking MAJOR versions automatically without updating your code, frequently breaking production features or introducing unexpected graph regressions."
  },
  {
    id: 79,
    topic: "Supply-Chain Security",
    question: "What is an SBOM (Software Bill of Materials) and what are its two main standards?",
    answer: "An SBOM is a machine-readable inventory of every direct and transitive software component, version, license, and hash inside a release. The two main standards are CycloneDX (OWASP) and SPDX (Linux Foundation)."
  },
  {
    id: 80,
    topic: "Supply-Chain Security",
    question: "What problem does npm Provenance / Sigstore solve beyond SHA-512 lockfile hashes?",
    answer: "SHA-512 proves a tarball wasn't modified after upload; Sigstore Provenance cryptographically attests that the published tarball was genuinely built from a specific public Git commit inside a trusted CI workflow."
  },
  {
    id: 81,
    topic: "CI & Docker Caching",
    question: "Why should you copy `package.json` and `package-lock.json` and run `npm ci` BEFORE `COPY . .` in a Dockerfile?",
    answer: "Docker invalidates every layer after the first changed COPY. Copying manifests first keeps the slow dependency install layer cached whenever developers only edit application source code."
  },
  {
    id: 82,
    topic: "CI & Docker Caching",
    question: "Why should `node_modules/` and `.venv/` always be listed in `.dockerignore`?",
    answer: "To prevent Docker from wasting time uploading gigabytes of local dependencies into the build context and overwriting Linux container binaries with incompatible macOS/Windows native binaries."
  },
  {
    id: 83,
    topic: "CI & Docker Caching",
    question: "Why must you NEVER pass a private registry token using Docker `ARG` or `ENV`?",
    answer: "`ARG` and `ENV` values persist in Docker image metadata and layer history, exposing your secret token to anyone who pulls or inspects the container image. Use BuildKit `--mount=type=secret` instead."
  },
  {
    id: 84,
    topic: "CI & Docker Caching",
    question: "How do you safely reference a private registry auth token in a committed `.npmrc` file?",
    answer: "Use an environment variable placeholder like `//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}` so the routing config lives in Git while the actual secret is injected only at runtime."
  },
  {
    id: 85,
    topic: "CI & Docker Caching",
    question: "What is the purpose of Renovate or Dependabot?",
    answer: "They automatically monitor your manifests and lockfiles, opening small, testable Pull Requests when new versions or security patches ship—preventing painful multi-year upgrade cliffs."
  },
  {
    id: 86,
    topic: "CI & Docker Caching",
    question: "What is a 'minimum release age' (cooldown) setting in Renovate?",
    answer: "A policy (e.g., 3–7 days) that delays adopting brand-new package versions automatically, giving the community time to detect and yank compromised or broken releases before your repo pulls them."
  },
  {
    id: 87,
    topic: "Monorepos & Workspaces",
    question: "What is a workspace in npm, pnpm, uv, or Cargo?",
    answer: "A built-in package-manager feature managing multiple related packages inside one repository with a single shared root lockfile and local linking between internal sibling packages."
  },
  {
    id: 88,
    topic: "Monorepos & Workspaces",
    question: "What is the biggest day-to-day advantage of a monorepo over a polyrepo?",
    answer: "Atomic cross-package refactors: you can update a shared schema or UI component and all consuming apps in a single Pull Request and CI run instead of publishing and bumping multiple repos sequentially."
  },
  {
    id: 89,
    topic: "Monorepos & Workspaces",
    question: "What does `\"@acme/shared\": \"workspace:*\"` mean in pnpm or Yarn?",
    answer: "It guarantees the package always links to the local monorepo sibling (never fetching from a remote registry) and automatically rewrites to a real SemVer range if the package is published."
  },
  {
    id: 90,
    topic: "Monorepos & Workspaces",
    question: "Why do monorepos use tools like Turborepo or Nx for CI?",
    answer: "To analyze the workspace dependency graph and run builds/tests ONLY on packages affected by a Pull Request, while restoring unchanged packages instantaneously from content-hashed remote caches."
  },
  {
    id: 91,
    topic: "Hygiene & Licensing",
    question: "What are five signals you should inspect before installing a new open-source dependency?",
    answer: "1) Maintenance health and responsiveness; 2) transitive dependency count; 3) bundle size and tree-shaking; 4) CVE/security history and install scripts; and 5) open-source license compatibility."
  },
  {
    id: 92,
    topic: "Hygiene & Licensing",
    question: "When should you write a helper function yourself instead of installing a package?",
    answer: "When the logic is trivial (10–30 lines like string padding, simple debounce, or array chunking) or already exists in the language's standard library (`padStart`, `structuredClone`, `randomUUID`)."
  },
  {
    id: 93,
    topic: "Hygiene & Licensing",
    question: "When should you ALWAYS prefer a battle-tested library over writing your own?",
    answer: "For security-critical or deeply subtle domains such as cryptography, password hashing, OAuth/JWT verification, HTML sanitization, SQL drivers, and IANA timezone date math."
  },
  {
    id: 94,
    topic: "Hygiene & Licensing",
    question: "What is a permissive open-source license? Give three examples.",
    answer: "A license allowing commercial, closed-source use and modification with minimal obligations (typically keeping copyright notices). Examples: MIT, ISC, BSD-2-Clause/BSD-3-Clause, and Apache-2.0."
  },
  {
    id: 95,
    topic: "Hygiene & Licensing",
    question: "What key legal protection does Apache-2.0 provide that MIT does not explicitly spell out?",
    answer: "Apache-2.0 includes an explicit patent license grant from contributors (with a patent retaliation clause), offering stronger legal protection for commercial organizations."
  },
  {
    id: 96,
    topic: "Hygiene & Licensing",
    question: "How does a strong copyleft license (GPL-3.0) differ from MIT?",
    answer: "If you distribute software linked with GPL-licensed code, the entire combined work generally must also be licensed under the GPL with source code made available."
  },
  {
    id: 97,
    topic: "Hygiene & Licensing",
    question: "Why is AGPL-3.0 especially risky for closed-source commercial SaaS backends?",
    answer: "AGPL-3.0 closes the SaaS loophole: even if you never distribute binaries and only host the software over a network, you must offer the full source code to network users unless you purchase a commercial license."
  },
  {
    id: 98,
    topic: "Hygiene & Licensing",
    question: "If a public GitHub repository has NO license file at all, can you legally use it in your product?",
    answer: "No. Under copyright law, the absence of a license means 'All Rights Reserved'—you have zero legal permission to copy, modify, or redistribute the code."
  },
  {
    id: 99,
    topic: "Hygiene & Licensing",
    question: "Why is pruning unused dependencies important even if your bundler tree-shakes them?",
    answer: "Unused packages still slow down installs, enlarge lockfiles and CI caches, trigger noisy CVE alerts, and expose your developer laptops and CI runners to install-time supply-chain attacks."
  },
  {
    id: 100,
    topic: "Hygiene & Licensing",
    question: "Why should major dependency upgrades be performed one package per Pull Request?",
    answer: "Isolating one major upgrade per PR makes test failures and production regressions trivial to diagnose and revert without untangling unrelated framework changes."
  }
];

module.exports = packageManagersBasic;
