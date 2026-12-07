# React Module — Content Audit

Scope: React 19 and the react-dom APIs used by application code, including the
integration topics the module covers (Next.js, routing, state and data
libraries, testing tools). This audit records what the module teaches, what it
references, and what it does not cover.

Reference documents:

- react.dev Learn: https://react.dev/learn
- react.dev Reference: https://react.dev/reference/react
- react-dom Reference: https://react.dev/reference/react-dom
- Next.js App Router: https://nextjs.org/docs/app

## Coverage matrix

| react.dev area | Status | Phase | Notes |
| --- | --- | --- | --- |
| Describing the UI / JSX | Covered | 1 | Components, props, children, lists, keys. |
| Adding interactivity / state | Covered | 1, 2 | State, events, forms, controlled inputs. |
| Escape hatches / effects | Covered | 2, 9 | Effects, refs, cleanup, when not to use effects. |
| Managing state | Covered | 3, 9 | Context, reducers, snapshots, immutable updates. |
| Rendering model and purity | Covered | 9 | Render/commit, batching, state reset, purity. |
| Rules of React / hooks | Covered | 9 | Hook order, purity, component boundaries. |
| react-dom APIs | Covered | 11 | Portals, hydration, metadata, preload hints, `flushSync`. |
| React 19 actions and optimistic UI | Covered | 8 | `useActionState`, `useOptimistic`, `useFormStatus`. |
| Specialized hooks | Covered | 10 | Transitions, deferred values, `useId`, layout effects, external stores, `useEffectEvent`, `use()`. |
| Server rendering and hydration | Covered | 11 | `renderToString`, streaming, `hydrateRoot`, mismatches. |
| Accessibility | Covered | 11 | Native semantics, labels, dialogs, live regions. |
| Next.js and Server Components | Covered | 6 | File routing, server/client components, actions, metadata. |
| TypeScript integration | Covered | 5 | Props, state, events, context, generics. |
| Testing | Covered | 7 | Vitest, Testing Library, user-event, MSW, Playwright. |
| Ecosystem libraries | Covered | 4 | Router, styling, Zustand, TanStack Query. |
| React Compiler | Described | 8 | Concept and caveats; not configured in the module. |
| React Native | Out of scope | — | Covered elsewhere. |
| Server Components runtime | Conceptual | 6 | Explained; no server runtime in this module. |

## Accuracy checks performed

- Sucrase parses every edited JSX lesson; the content build renders them.
- The module test suite renders the Phase 9/10/11 demos and the challenge game;
  all pass.
- Claims that were previously overstated were corrected: "not a simulation",
  "no more useMemo", "100% official coverage", "modern standard" labels, and
  security statements about token storage.
- The security section now states that client route guards are not an
  authorization boundary and that cookie-based auth requires CSRF protection.

## Verification steps

1. `npx vitest run` in this folder.
2. `node _PLATFORM/scripts/build-content-index.mjs` regenerates the lesson pages.
3. `npm run verify` in `_PLATFORM/app` runs typecheck, tests, and the build.

## Remaining work

- The 15-question quiz and the challenge set are retained; a line-by-line review
  is pending.
- Project briefs and acceptance criteria are documented in `PROJECT.md`; the
  capstone is a specification rather than an executable lab.
- The React Compiler can be added as an optional configuration exercise.
