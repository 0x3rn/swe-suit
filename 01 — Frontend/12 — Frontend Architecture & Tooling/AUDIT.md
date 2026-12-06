# Audit & 100% Coverage Matrix — 12 Frontend Architecture & Tooling

Verified against current 2025/2026 official documentation and standards:
- Vite 8 + Rolldown 1.0 (`vite.dev`, `vite.dev/guide/rolldown`) & VoidZero unified toolchain
- Turbopack (`nextjs.org`) & Rspack (`rspack.dev`)
- pnpm Workspaces (`pnpm.io`) & Turborepo v2 (`turborepo.org`)
- Biome v2 (`biomejs.dev`), Oxlint (`oxc.rs`), ESLint v9 Flat Config (`eslint.org`)
- Lightning CSS (`lightningcss.dev`) & Tailwind CSS v4 (`tailwindcss.com`)
- Vitest (`vitest.dev`), Testing Library, MSW (`mswjs.io`), Playwright (`playwright.dev`), Storybook (`storybook.js.org`)
- Feature-Sliced Design (`feature-sliced.design`), OpenAPI/Zod/tRPC, OpenTelemetry & Sentry best practices

## Coverage Matrix

| Domain | Lesson(s) | Interactive Practice | Interview Prep |
| :--- | :--- | :--- | :--- |
| Folder Structure, Colocation, FSD, Barrels | Lesson 1 | Quiz + Bug Hunt | Basic Q1–18, Adv Q101–112 |
| Component Architecture, Compound APIs, Headless UI, `asChild` | Lesson 2 | Quiz + Bug Hunt | Basic Q19–35, Adv Q113–124 |
| Bundlers (Vite 8/Rolldown, Turbopack, Rspack, ESM/CJS, HMR, Tree Shaking) | Lesson 3 | Quiz + Bug Hunt + Recommender | Basic Q36–55, Adv Q125–138 |
| Package Managers (pnpm, SemVer, Lockfiles) & Monorepos (Turborepo) | Lesson 4 | Quiz + Bug Hunt + Recommender | Basic Q56–72, Adv Q139–152 |
| Linting, Formatting (Biome v2, Oxlint, ESLint v9), Git Hooks | Lesson 5 | Quiz + Bug Hunt | Basic Q73–86, Adv Q153–162 |
| CSS Pipelines (Lightning CSS, CSS Modules, Tailwind v4) & Assets | Lesson 6 | Quiz + Bug Hunt | Basic Q87–100, Adv Q163–170 |
| Testing Trophy (Vitest, Testing Library, MSW, Playwright, Storybook, Visual Diffs) | Lesson 7 | Quiz + Bug Hunt | Adv Q171–180 |
| Microfrontends (Multi-Zones, Module Federation), BFF & API Contracts | Lesson 8 | Quiz + Bug Hunt + Recommender | Adv Q181–188 |
| Env Vars, Secrets, Feature Flags & CI/CD Pipelines | Lesson 9 | Quiz + Bug Hunt | Adv Q189–194 |
| Observability (Sentry, OTel), ADRs, Codemods & Strangler Fig Migrations | Lesson 10 | Quiz + Bug Hunt | Adv Q195–200 |
