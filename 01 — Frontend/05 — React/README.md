# React

This module teaches React 19 from first principles: rendering, components, state,
effects, composition patterns, typing, testing, and the surrounding ecosystem. It
assumes JavaScript (Frontend 03) and ideally TypeScript (Frontend 04).

## Prerequisites

- JavaScript: modules, closures, promises, destructuring.
- Node.js and npm.
- TypeScript is helpful for phase 5 but not required for the other phases.

## Learning outcomes

After this module, a learner can:

1. Explain the render/commit lifecycle and write pure components.
2. Build components with props, state, effects, refs, and forms.
3. Share state with context and reducers, and apply memoization correctly.
4. Use routing, styling, client state, and server-state libraries.
5. Type components, props, events, and context.
6. Structure test coverage with unit, component, and end-to-end tests.
7. Use React 19 form actions, optimistic state, and the remaining hooks.
8. Explain server rendering, hydration, and the boundaries of client-side auth.

## Lessons

Lessons use the structure defined in
[CONTENT_STANDARD.md](../../CONTENT_STANDARD.md): scope, numbered sections,
failure modes, references, and review questions.

| Phase | Lesson | Main topics |
| --- | --- | --- |
| 0 | Development environment | terminal, Node.js, package managers, Git |
| 1 | Fundamentals | Vite, rendering model, JSX, props, state, events, lists, task-list project |
| 2 | Effects and forms | `useEffect`, `useRef`, controlled/uncontrolled forms, custom hooks |
| 3 | Shared state | context, reducers, memoization, portals, Suspense, error boundaries |
| 4 | Ecosystem | routing, styling, Zustand, TanStack Query, store project |
| 5 | TypeScript | props, state, events, context, generics |
| 6 | Next.js | file routing, server/client components, data fetching, server actions, metadata |
| 7 | Testing | Vitest, Testing Library, user-event, MSW, Playwright |
| 8 | React 19 features | compiler, `useActionState`, `useOptimistic`, StrictMode, auth boundaries |
| 9 | Rendering model | snapshots, batching, immutable updates, state reset, effects |
| 10 | Remaining hooks | transitions, deferred values, `useId`, layout effects, external stores, `useEffectEvent`, `use()` |
| 11 | Components and DOM | `Activity`, Profiler, error boundaries, React 19 DOM features, SSR, accessibility |

## Practice

- `src/challenges/ReactChallenges.jsx` — 12 interactive challenges, each with a
  runnable solution.
- The browser quiz and bug-hunt game in the module's challenges view
  (15 questions).
- `src/interview/` — 200 React interview questions (100 core, 100 advanced).
- Milestone projects are embedded in phases 1, 2, 3, 4, 5, 6, 9, 10, and 11 as
  live components.

## Coverage against the official documentation

The module covers the react.dev Learn and Reference topics listed in
[AUDIT.md](./AUDIT.md). Coverage is scoped to React itself; routing, data
libraries, Next.js, and testing tools are covered only as integrations.

Known gaps, recorded deliberately:

- The React Compiler is described but not configured in this module.
- Server Components are explained conceptually and in Next.js; the module does
  not ship a server runtime.
- The quiz and challenge set are retained; a line-by-line review is pending.
- React Native and React Server Components deployment are out of scope.

## Verification

```bash
npx vitest run    # module tests (phases 9-11 demos, challenges, interviews)
```

The platform build (`_PLATFORM/app`) regenerates the lesson pages and runs its
own typecheck, tests, and production build.
