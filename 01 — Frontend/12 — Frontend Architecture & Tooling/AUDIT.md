# Content and coverage audit — Frontend Architecture and Tooling

Audit date: 2026-12-07. Scope: `index.html`, the ten lessons in `01 — Core Lessons/`, `README.md`, and `PROJECT.md`. The practice file and the two interview banks are outside this audit and are not described as verified content.

## 1. Structure and voice

Every lesson follows the same skeleton: title, scope, numbered sections and subsections, a failure-modes section, references, review questions, and previous/next navigation. Every lesson keeps the shared style sheet and its original demonstration identifiers.

| Lesson | Numbered sections | Subsections | References | Review questions | Failure modes |
|---|---:|---:|---:|---:|---|
| 1. Folder structure, colocation, and feature slicing | 9 | 11 | 7 | 7 | Yes |
| 2. Component architecture and design systems | 9 | 14 | 8 | 8 | Yes |
| 3. Bundlers: Vite, Rolldown, and Turbopack | 9 | 13 | 10 | 8 | Yes |
| 4. Package managers, monorepos, and workspaces | 9 | 11 | 9 | 8 | Yes |
| 5. Linting, formatting, and quality gates | 9 | 14 | 9 | 8 | Yes |
| 6. CSS pipelines and asset tooling | 8 | 13 | 10 | 8 | Yes |
| 7. Testing, Storybook, and visual regression | 10 | 16 | 9 | 8 | Yes |
| 8. Microfrontends, BFF, and API contracts | 9 | 13 | 8 | 8 | Yes |
| 9. Environment configuration, feature flags, and CI/CD | 9 | 16 | 8 | 8 | Yes |
| 10. Observability, ADRs, and incremental migrations | 9 | 14 | 8 | 8 | Yes |
| **Total** | **90** | **135** | **86** | **79** | **10/10** |

The overview links to all ten lessons, the practice file, and both interview banks. It states prerequisites, learning outcomes, a consolidation exercise with acceptance criteria, a coverage table, and the out-of-scope topics.

Voice checks, applied to prose with code, preformatted text, and script blocks excluded:

- 0 exclamation marks.
- 0 occurrences of the contracted first-person hortative.
- 0 occurrences of the banned marketing adjectives listed in `CONTENT_STANDARD.md`.
- No rhetorical questions in lesson prose; questions appear only in the review sections.
- No analogies carried across a lesson; comparisons are stated as comparisons.
- Code examples state their effect, and all ten demonstrations were executed to confirm their initial and boundary output.

## 2. Coverage matrix

Status values: **Covered** means the lesson teaches the mechanism and its failure modes; **Partial** means the mechanism is taught but an adjacent area is deliberately excluded; **Out of scope** means the topic is excluded and named in the overview.

| Documentation area | Authoritative source | Lesson | Status |
|---|---|---|---|
| Layer-based, feature-based, and Feature-Sliced Design organization | [FSD layers](https://feature-sliced.design/docs/reference/layers) | 1 | Covered |
| FSD import rule, slices, segments, public API | [FSD public API](https://feature-sliced.design/docs/reference/public-api) | 1 | Covered |
| Barrel-file costs and direct imports | [Vite performance guide](https://vite.dev/guide/performance#avoid-barrel-files) | 1 | Covered |
| Import restriction and boundary enforcement | [ESLint `no-restricted-imports`](https://eslint.org/docs/latest/rules/no-restricted-imports) | 1 | Covered |
| Props, composition, compound components, slots | [React props](https://react.dev/learn/passing-props-to-a-component) | 2 | Covered |
| Headless primitives and `asChild` | [Radix composition](https://www.radix-ui.com/primitives/docs/guides/composition) | 2 | Covered |
| Design-token layers and token format | [W3C Design Tokens format](https://design-tokens.github.io/community-group/format/) | 2 | Covered |
| Module graph, ESM and CJS, tree shaking, code splitting | [MDN modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) | 3 | Covered |
| Vite 8 and Rolldown | [Vite 8 announcement](https://vite.dev/blog/announcing-vite8) | 3 | Covered |
| HMR, dependency pre-bundling, source maps | [Vite HMR](https://vite.dev/guide/api-hmr), [Vite pre-bundling](https://vite.dev/guide/dep-pre-bundling) | 3 | Covered |
| Turbopack, Rspack, and esbuild roles | [Turbopack](https://nextjs.org/docs/app/api-reference/turbopack), [Rspack](https://rspack.dev/), [esbuild](https://esbuild.github.io/) | 3 | Covered |
| SemVer ranges, lockfiles, frozen installs | [SemVer](https://semver.org/), [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci) | 4 | Covered |
| npm, pnpm, Yarn, and Bun storage models | [pnpm workspaces](https://pnpm.io/workspaces), [Yarn workspaces](https://yarnpkg.com/features/workspaces) | 4 | Covered |
| Phantom dependencies and strict linking | [pnpm workspaces](https://pnpm.io/workspaces) | 4 | Covered |
| Workspace protocol and task graphs | [pnpm workspaces](https://pnpm.io/workspaces), [Turborepo caching](https://turborepo.dev/docs/crafting-your-repository/caching) | 4 | Covered |
| Formatter, linter, and type checker distinction | [Prettier](https://prettier.io/docs/), [ESLint](https://eslint.org/docs/latest/use/configure/configuration-files) | 5 | Covered |
| ESLint 10 flat configuration | [ESLint configuration files](https://eslint.org/docs/latest/use/configure/configuration-files) | 5 | Covered |
| Biome and Oxlint capabilities | [Biome](https://biomejs.dev/), [Oxlint](https://oxc.rs/docs/guide/usage/linter) | 5 | Partial: rule coverage changes between releases |
| Prettier integration and conflict avoidance | [Prettier](https://prettier.io/docs/) | 5 | Covered |
| Git hooks, lint-staged, Conventional Commits | [Husky](https://typicode.github.io/husky/), [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) | 5 | Covered |
| CSS parsing, prefixing, lowering, minification | [Lightning CSS](https://lightningcss.dev/) | 6 | Covered |
| Tailwind CSS v4 and content detection | [Tailwind v4](https://tailwindcss.com/blog/tailwindcss-v4) | 6 | Covered |
| CSS Modules and runtime CSS-in-JS trade-offs | [Vite CSS Modules](https://vite.dev/guide/features#css-modules) | 6 | Covered |
| Content hashing and HTTP cache policy | [MDN HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) | 6 | Covered |
| Images, fonts, SVG delivery | [MDN responsive images](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images), [MDN `font-display`](https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/font-display) | 6 | Partial: no encoding pipeline |
| Testing pyramid and testing trophy | [Kent C. Dodds](https://kentcdodds.com/blog/write-tests) | 7 | Covered |
| Component tests and accessible queries | [Testing Library](https://testing-library.com/docs/queries/about/) | 7 | Covered |
| Network-boundary mocking with MSW | [MSW](https://mswjs.io/docs/quick-start) | 7 | Covered |
| End-to-end tests and visual comparisons | [Playwright](https://playwright.dev/docs/intro), [visual comparisons](https://playwright.dev/docs/test-snapshots) | 7 | Covered |
| Storybook stories, play functions, a11y addon | [Storybook](https://storybook.js.org/docs) | 7 | Partial: no hosted review configuration |
| Microfrontend composition models | [Martin Fowler](https://martinfowler.com/articles/micro-frontends.html) | 8 | Covered |
| Next.js Multi-Zones | [Next.js Multi-Zones](https://nextjs.org/docs/app/guides/multi-zones) | 8 | Covered |
| Module Federation | [Module Federation](https://module-federation.io/) | 8 | Covered |
| Backend for Frontend pattern | [Sam Newman](https://samnewman.io/patterns/architectural/bff/) | 8 | Covered |
| OpenAPI, tRPC, runtime schema validation | [OpenAPI](https://spec.openapis.org/oas/latest.html), [tRPC](https://trpc.io/), [Zod](https://zod.dev/) | 8 | Partial: no full contract-testing platform |
| Public and secret configuration in Vite and Next.js | [Vite env](https://vite.dev/guide/env-and-mode), [Next.js env](https://nextjs.org/docs/app/guides/environment-variables) | 9 | Covered |
| Startup validation and environment parity | [Zod](https://zod.dev/), [12-factor config](https://12factor.net/config) | 9 | Covered |
| Feature flags, rollout, kill switch, flag debt | [Flags SDK](https://flags-sdk.dev/) | 9 | Partial: no vendor configuration |
| CI/CD stages, previews, rollback, required checks | [GitHub Actions hardening](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions) | 9 | Partial: no provider-specific deployment configuration |
| Error tracking, release context, source maps | [Sentry source maps](https://docs.sentry.io/platforms/javascript/sourcemaps/) | 10 | Partial: no live project configured |
| OpenTelemetry traces and W3C Trace Context | [OpenTelemetry browser](https://opentelemetry.io/docs/languages/js/getting-started/browser/), [W3C Trace Context](https://www.w3.org/TR/trace-context/) | 10 | Partial: no collector deployed |
| Architecture Decision Records | [Michael Nygard](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) | 10 | Covered |
| Strangler Fig, codemods, ratcheting | [Martin Fowler](https://martinfowler.com/bliki/StranglerFigApplication.html), [jscodeshift](https://jscodeshift.com/) | 10 | Covered |

Deliberately out of scope, as stated in `index.html`: backend service architecture beyond the BFF contract, database design and migration tooling, cloud and Kubernetes configuration, visual design and brand governance, framework internals other than the React examples, full accessibility conformance testing, vendor-specific monitoring and flag-platform configuration, and benchmark comparisons between tools.

## 3. Claim verification

Version and mechanism claims were checked against the cited sources on 2026-12-07. The lessons avoid benchmark numbers that depend on a particular device, network, or codebase. Where a vendor benchmark is cited, the lesson labels it as a vendor claim and gives the project-specific caveat.

| Claim | Value stated in the lessons | Source |
|---|---|---|
| Vite 8 stable release | 12 March 2026 | [Vite 8 announcement](https://vite.dev/blog/announcing-vite8) |
| Vite 8 bundler pipeline | Rolldown replaces the esbuild-dev and Rollup-production pair | [Vite 8 announcement](https://vite.dev/blog/announcing-vite8) |
| Rolldown 1.0 | 7 May 2026 | [Rolldown 1.0](https://voidzero.dev/posts/announcing-rolldown-1-0) |
| Vite 8 build claim | Up to 10–30x faster than Rollup in Vite's benchmarks; labelled a vendor claim | [Vite 8 announcement](https://vite.dev/blog/announcing-vite8) |
| Vite 8 Node.js requirement | 20.19+, 22.12+ | [Vite 8 announcement](https://vite.dev/blog/announcing-vite8) |
| Vite dependency pre-bundling | Rolldown, development mode only | [Vite pre-bundling](https://vite.dev/guide/dep-pre-bundling) |
| Turbopack status | Default bundler in Next.js 16, stable for development and production builds | [Turbopack](https://nextjs.org/docs/app/api-reference/turbopack) |
| Turbopack properties | Rust, unified graph, function-level cache persisted to disk, lazy bundling | [Turbopack](https://nextjs.org/docs/app/api-reference/turbopack) |
| ESLint current major | ESLint 10; flat config only; eslintrc removed | [ESLint v10 release](https://eslint.org/blog/2026/02/eslint-v10.0.0-released/) |
| Prettier version | 3.10.2 at audit | [Prettier releases](https://github.com/prettier/prettier/releases) |
| Biome version and type-aware rules | 2.6.10; type inference without the TypeScript compiler, not a full type checker | [Biome v2](https://biomejs.dev/blog/biome-v2/) |
| Oxlint version | 1.96.0 at audit; no speed multiplier claimed in the lesson | [Oxlint documentation](https://oxc.rs/docs/guide/usage/linter) |
| pnpm version and frozen install | 12.26.0 at audit; frozen lockfile by default in CI | [pnpm install](https://pnpm.io/cli/install) |
| npm `ci` behavior | Requires a lockfile, removes `node_modules`, does not write the lockfile | [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci) |
| Turborepo version and cache model | 2.11.14 at audit; input hash, task graph, remote cache | [Turborepo caching](https://turborepo.dev/docs/crafting-your-repository/caching) |
| Vitest version | 5.1.2 at audit | [Vitest documentation](https://vitest.dev/) |
| MSW version and handler model | 3.0.9 at audit; `http` and `HttpResponse`, `setupServer` | [MSW quick start](https://mswjs.io/docs/quick-start) |
| Playwright version and browsers | 1.65.2 at audit; Chromium, WebKit, Firefox | [Playwright](https://playwright.dev/docs/intro) |
| Storybook version | 11.0.2 at audit | [Storybook releases](https://storybook.js.org/releases/11.0) |
| Tailwind CSS version and Lightning CSS use | v4.3 at audit; v4 uses Lightning CSS for prefixing and transforms | [Tailwind v4](https://tailwindcss.com/blog/tailwindcss-v4) |
| FSD layer count and deprecation | Seven layers; `processes` is deprecated; App and Shared are layer-and-slice exceptions | [FSD layers](https://feature-sliced.design/docs/reference/layers) |
| FSD import rule | A slice may import only slices on layers strictly below it; same-layer cross-slice imports are forbidden | [FSD layers](https://feature-sliced.design/docs/reference/layers) |
| SemVer caret and tilde | `^4.12.3` = `>=4.12.3 <5.0.0`; `~4.12.3` = `>=4.12.3 <4.13.0` | [SemVer](https://semver.org/) |
| SemVer zero-major caret | `^0.2.3` = `>=0.2.3 <0.3.0`; `^0.0.3` = `>=0.0.3 <0.0.4` | [npm semver](https://docs.npmjs.com/cli/v11/configuring-npm/package-json#dependencies) |
| Conventional Commits breaking markers | `!` before the colon or a `BREAKING CHANGE:` footer; `feat` = MINOR, `fix` = PATCH | [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) |
| Next.js Multi-Zones navigation | Soft navigation within a zone; hard navigation between zones | [Next.js Multi-Zones](https://nextjs.org/docs/app/guides/multi-zones) |
| Immutable cache example | `Cache-Control: public, max-age=31536000, immutable` for content-hashed assets | [MDN caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) |
| `traceparent` fields | Version, trace ID, parent ID, trace flags | [W3C Trace Context](https://www.w3.org/TR/trace-context/) |
| ADR format and origin | Title, status, context, decision, consequences; described by Michael Nygard | [Nygard](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) |
| Strangler Fig | Incremental replacement behind a routing layer | [Fowler](https://martinfowler.com/bliki/StranglerFigApplication.html) |
| Testing trophy | Static-analysis base, integration tests as the largest layer, E2E on top | [Dodds](https://kentcdodds.com/blog/write-tests) |

The lessons do not assert a specific build-time or bundle-size improvement for a real application. The Lesson 3 and Lesson 4 demonstrations use fixed inputs and are labelled as models, not measurements.

## 4. Reference link check

A temporary link checker requested every external `<a>` in the overview and the ten lessons. On 2026-12-07, 83 of 83 unique URLs returned an HTTP status in the 2xx or 3xx range after redirects. Reachability does not prove that a page still contains the cited statement; the statements above were checked against the page content during the same pass.

## 5. Verification results

A temporary Node verifier (not retained in the module) ran on 2026-12-07:

- 11 of 11 HTML files (the overview and ten lessons) passed tag balance, numbered-section, failure-mode, reference-count, review-question-count, style-sheet, title, voice, identifier, local-link, and inline-script syntax checks.
- All ten demonstrations executed against a DOM stub and passed their assertions. The suite covers valid headers, an invalid commit header, layer-rule outcomes, requirement accumulation and reset, a changed hash, dependency propagation through the task graph, a large-organization branch, a kill switch, and an ADR status.
- The external check passed with 83 of 83 URLs reachable.

All 11 HTML pages (the overview and ten lessons) were rendered in headless Chrome 158 at a viewport of 1280 × 2600 on 2026-12-07. Every page loaded the shared style sheet, the header and card layout rendered, and each demonstration displayed its initial output. The screenshots were inspected visually; they are not part of the repository.

Not run in this pass, by instruction: the platform content-index rebuild, the platform `verify` command, and the platform application build and tests.

## 6. Known gaps and decisions

| Gap | Decision | Reason |
|---|---|---|
| Practice quiz, architecture bug hunt, and interview banks contain legacy voice and unverified claims | Defer; label them as supporting material | Rewriting them is outside this pass and would expand the audit to files the task did not assign |
| No `04 — Runnable Capstone` directory | Defer; provide a consolidation exercise in `index.html` | A runnable capstone needs starter files and executable acceptance tests, which are a separate deliverable |
| Demonstrations were executed with a DOM stub, not scripted in a browser | All 11 pages were rendered in headless Chrome and inspected; keyboard focus and pointer interaction remain manual | The verifier proves the model logic and the render proves the layout, not focus order or screen-reader behavior |
| Browser support statements and tool versions are date-sensitive | Recheck at implementation time | Support and release status change faster than the audit cycle; each lesson links to the relevant documentation |
| No automated accessibility audit of the lesson pages | Not run | The pages use semantic headings, tables, labels, a skip-free navigation pattern, and no custom widgets; an axe pass was not performed |
| No visual regression of the curriculum pages | Not run | The style sheet and structure were preserved, but the rewrite was not compared screenshot by screenshot |
| No retained automated verifier | Temporary script used for this audit and removed after the pass | The results are recorded above, but a future pass must recreate the checks |
| No live Sentry, OpenTelemetry, LaunchDarkly, or CI provider configuration | Not tested | The lessons describe the integration contracts; no accounts or services were supplied |
| No real repository benchmark or full migration was run | Not applicable | The lessons explain mechanisms and use illustrative models; a benchmark depends on the specific repository |
| Platform content-index rebuild, platform `verify`, and platform application tests | Not run, by instruction | They are outside this module and were explicitly excluded from the task |
| Framework coverage is React-based | Out of scope | The lessons use React syntax for component examples; Vue, Angular, and Svelte are not covered |

## 7. Changes in this pass

- Rewrote `index.html` as a module overview with purpose, prerequisites, outcomes, lesson table, supporting assets, a consolidation exercise, a coverage table, out-of-scope notes, and demonstration notes. All original lesson, practice, and interview references are retained.
- Rewrote all ten lessons to the documentation standard: numbered sections and subsections, neutral voice, definitions, tables, code examples, failure modes, authoritative references, and six to eight review questions each.
- Preserved all original demonstration identifiers and inline scripts, and preserved the previous/next navigation and the shared style sheet.
- Reworked demonstration output strings to remove exclamations, marketing language, and unsupported multipliers while keeping the logic. Lesson 10 now marks the generated ADR as proposed rather than accepted; Lesson 8 retains its decision tree with the thresholds explicitly labelled as teaching values.
- Corrected version-sensitive claims: ESLint 9 to ESLint 10, Vite 8 and Rolldown release status, Turbopack as the Next.js 16 default, Storybook 11, Biome 2.6, pnpm 12, and Turborepo 2.11.
- Removed unsupported or over-precise claims, including the Oxlint 50–100x multiplier, the Lightning CSS 100x multiplier, the font-subset 60–80% range, the Turborepo "50 ms" figure, the ADR "40% less boilerplate" figure, and the claim that Vite 8 eliminates all dev/production mismatch.
- Replaced the previous full-coverage claim in the README and audit with a scoped coverage matrix and a gaps table.
- Added `PROJECT.md`.
