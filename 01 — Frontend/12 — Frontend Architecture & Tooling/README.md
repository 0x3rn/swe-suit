# Frontend Architecture and Tooling

Module 12 of the Frontend track. Ten lessons on the decisions that shape a frontend codebase: folder boundaries and feature slicing, component and design-system APIs, bundlers, package managers and monorepos, linting and formatting, CSS and asset pipelines, test strategy, microfrontends and API contracts, configuration and CI/CD, and production observability and migrations.

## Status

A documentation-standard pass was completed on 2026-12-07 for the module overview, the ten lessons, this README, `AUDIT.md`, and `PROJECT.md`.

The supporting practice file (`02 — Practice & Challenges/interactive-arch-challenges.html`) and the two interview banks (`03 — Interview Prep/`) were not rewritten in that pass. They remain available as revision material and are not described as audited lesson content.

## Contents

| Path | Contents |
|---|---|
| `index.html` | Module overview: purpose, prerequisites, outcomes, lesson table, supporting assets, consolidation exercise, coverage table, out-of-scope notes |
| `01 — Core Lessons/` | Ten lessons, one shared style sheet, and one interactive demonstration per lesson |
| `02 — Practice & Challenges/` | 20-question quiz, 10-case architecture bug hunt, and a stack and tooling recommender |
| `03 — Interview Prep/` | Two 100-question interview banks (basic and advanced) |
| `AUDIT.md` | Structure, voice, coverage, claim, and link audit with known gaps |
| `PROJECT.md` | Deliverables, acceptance criteria, verification procedure, rubric |

## How to use

Open `index.html` from the file system. No server, package installation, or build step is required.

Each lesson in `01 — Core Lessons/` ends with references and review questions. The inline demonstrations apply a small model to reader-supplied values; they do not measure the application or call a network service:

- Lesson 1 checks an import against the FSD layer order.
- Lesson 2 compares a boolean-prop API with a compound composition API.
- Lesson 3 models tree shaking, code splitting, and wire compression.
- Lesson 4 models a Turborepo task graph and cache.
- Lesson 5 validates a Conventional Commits header.
- Lesson 6 computes an illustrative content hash and a cache header.
- Lesson 7 maps a scenario to a test layer.
- Lesson 8 applies a heuristic architecture decision model.
- Lesson 9 evaluates a percentage rollout and a kill switch.
- Lesson 10 formats an ADR template.

The quiz and interview banks are revision material. Their questions and claims are not part of the audited lesson content.

## Coverage

Coverage was checked on 2026-12-07 against these sources:

- Feature-Sliced Design v2.1 documentation (layers, slices, public API);
- Vite 8.4.1 documentation and the Vite 8.0 announcement, Rolldown 1.x documentation;
- Next.js 16.5.0 documentation for Turbopack and Multi-Zones;
- npm CLI v11 documentation, pnpm 12.26 workspaces and install documentation, Yarn workspaces, Bun workspaces, and Turborepo 2.11 caching documentation;
- ESLint 10.16 flat-configuration documentation, Prettier 3.10, Biome 2.6, and Oxlint 1.96 documentation;
- Tailwind CSS v4 documentation and the v4.0 announcement, Lightning CSS documentation;
- Vitest 5.1, Testing Library, MSW 3.0, Playwright 1.65, Storybook 11.0, and Chromatic documentation;
- OpenAPI Specification, tRPC, Zod, OpenTelemetry JavaScript, W3C Trace Context, Semantic Versioning 2.0.0, and Conventional Commits 1.0.0;
- MDN and web.dev for HTTP caching, responsive images, font loading, and CORS behavior.

The coverage matrix, the claim-level verification, and the list of deliberate gaps are in `AUDIT.md`. The module does not claim full coverage of any tool. It is scoped to the architecture and tooling decisions needed to organize, build, test, release, and observe a frontend application.

Deliberately out of scope: backend service architecture beyond the BFF contract, database design and migration tooling, cloud and Kubernetes configuration, visual design and brand governance, framework internals other than the React examples, full accessibility conformance testing, vendor-specific monitoring and flag-platform configuration, and benchmark comparisons between tools.

## Verification

The 2026-12-07 pass used a temporary Node verifier that was not retained in the module. It checked the overview and all ten lessons for tag balance, numbered sections, a failure-modes section, references, review questions, the shared style sheet, the title, banned voice patterns (with code and preformatted blocks excluded), preserved demonstration identifiers, script-referenced identifiers, and local links. It compiled each inline script and executed all ten demonstrations against a DOM stub, with assertions for valid input, invalid input, boundary values, reset, dependency propagation, and a changed hash.

Results on 2026-12-07: the structural, voice, identifier, local-link, and demonstration checks passed for the overview and ten lessons, and 83 of 83 external links returned 2xx or 3xx. All 11 pages were rendered in headless Chrome 158 at 1280 × 2600 and inspected for missing styles, broken layout, and initial demonstration output.

A future pass that needs an automated check should recreate the checks described in `AUDIT.md`; the module does not retain a verifier file.

Not run in this pass, by instruction: the platform content-index rebuild, the platform `verify` command, and the platform application build and tests.

## Known gaps

- The practice quiz, architecture bug hunt, and interview banks are legacy material. Their claims were not re-verified, and their voice was not rewritten.
- The module has no `04 — Runnable Capstone` directory. A consolidation exercise with acceptance criteria is included in `index.html`; a runnable capstone with starter files is deferred.
- The demonstrations were executed in Node with a DOM stub. The overview and all ten lessons were rendered in headless Chrome and inspected; keyboard focus, screen-reader behavior, and pointer interaction were not automated.
- Browser support statements and tool versions are date-sensitive. Each lesson links to the compatibility or release documentation, and support should be checked again at implementation time.
- External reference URLs can move. The link check proves reachability on the audit date, not permanence.
- The module does not include a screenshot baseline for its own lesson pages, so a visual-regression check of the curriculum pages was not performed.
