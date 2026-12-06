# 05 — React (Complete React 19.2 Learning Hub)

Your self-contained, **100% official `react.dev` learning hub** (React 19.2.6 + Vite 8 + Vitest + React Testing Library) with plain-English explanations, live interactive demos, 12 hands-on challenges, and 200 searchable interview questions & answers.

## Quick Start

```bash
cd "01 — Frontend/05 — React"
npm run dev       # Launch the interactive React Learning Hub in your browser
npm test          # Run automated Vitest + React Testing Library tests
npm run lint      # Check React Hooks & code quality rules with ESLint
npm run build     # Verify production Vite bundle
```

---

## Curriculum Map (`src/`)

### 1. Core Lessons (`src/lessons/`) — Phases 0 to 11
- **`0. PhaseZero.jsx`** — Dev Environment & Tools (Terminal, Node.js, npm/npx, Git & GitHub)
- **`1. PhaseOne.jsx`** — React Fundamentals (Vite, Virtual DOM, JSX, Components, Props & `children`, `useState`, Events, Conditional Rendering, Lists & Keys + Live To-Do App)
- **`2. PhaseTwo.jsx`** — Intermediate React (`useEffect` + `AbortController` cleanup, `useRef`, Controlled vs Uncontrolled Forms, React Hook Form, Custom Hooks + Live User Fetcher)
- **`3. PhaseThree.jsx`** — Advanced State & Performance (Context API, `useReducer`, `React.memo`/`useMemo`/`useCallback`, Portals, `lazy`/`Suspense`, Error Boundaries + Live Cart App)
- **`4. PhaseFour.jsx`** — Modern React Ecosystem (React Router, Tailwind CSS & shadcn/ui, Zustand, TanStack Query + Live E-Commerce Simulation)
- **`5. PhaseFive.jsx`** — TypeScript with React (Typing Props, State, Events, Context, Generic Components + Live Task Tracker)
- **`6. PhaseSix.jsx`** — Frameworks & Server Components (Next.js App Router, RSC, Server Actions, SEO Metadata + Live Simulation)
- **`7. PhaseSeven.jsx`** — Testing in React (Vitest, React Testing Library, `user-event`, MSW, Playwright + Interactive Test Runner)
- **`8. PhaseEight.jsx`** — React 19 Actions & Patterns (React Compiler, REAL live `useActionState`, `useFormStatus`, `useOptimistic`, Compound Components, StrictMode & Auth)
- **`9. PhaseNine.jsx`** — **React Mental Model, Purity & "You Might Not Need an Effect"** (Render → Commit → Paint, State as a Snapshot & Batching, Immutable updates, Preserving vs Resetting State with `key`, Rules of React & Hooks, Synthetic Events, Derived State vs Effects + Live Demos)
- **`10. PhaseTen.jsx`** — **Complete Official Hooks Reference (React 19.2)** (`useTransition`, `useDeferredValue`, `useId`, `useLayoutEffect`, `useInsertionEffect`, `useImperativeHandle`, `useSyncExternalStore`, `useDebugValue`, `useEffectEvent`, `use()` with Promises & conditional Context + Live Demos)
- **`11. PhaseEleven.jsx`** — **React 19.2 Components, `react-dom`, SSR & Accessibility** (`<Activity mode="visible|hidden">`, `<Profiler>`, keyed `<Fragment>`, REAL `createPortal` Modal, REAL Class `ErrorBoundary`, `ref` as prop & ref cleanup callbacks, `<Context value>`, Document Metadata & Resource Preloading, `flushSync`, `cache()`, SSR & Hydration, Accessibility checklist + Live Demos)

### 2. Hands-On Challenges (`src/challenges/`)
- **`ReactChallenges.jsx`** — 12 interactive challenges (Beginner → Intermediate → Advanced → React 19) with prompts, hints, and toggleable working solutions.

### 3. Interview Prep (`src/interview/`)
- **`1. ReactInterviewQuestionsBasic.js`** — Questions 1–100 (Core React, JSX, Props, State, Lists/Keys, Events, Forms, Hooks & Effects)
- **`2. ReactInterviewQuestionsAdvanced.js`** — Questions 101–200 (Fiber, Reconciliation, Concurrent Rendering, React 19.2, Compiler, RSC, SSR/Hydration, Testing, Security & Architecture)
- **`InterviewPrepViewer.jsx`** — Searchable, category-filtered viewer built directly into the Hub!

### 4. Automated Verification (`src/__tests__/`)
- **`LearningHub.test.jsx`** — Vitest + React Testing Library tests covering the Hub navigation, Phase 9–11 interactive demos, Error Boundary recovery, Challenges, and all 200 interview Q&As.
