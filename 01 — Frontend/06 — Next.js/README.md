# Next.js

This module teaches the Next.js App Router as a runnable application rather than
as reference prose. The module itself is a Next.js 16 project (`next@16.4.6`,
React 19, TypeScript): the lessons are data rendered by the app, and the routes,
Server Actions, Route Handlers, proxy, and security headers that the lessons
describe also exist as working code in `src/`.

## Prerequisites

- React 19 fundamentals: components, props, state, and hooks (Frontend module
  05).
- TypeScript at the level of typing props, function parameters, and return
  values (Frontend module 04).
- Node.js 20.9 or later and npm.
- HTML, CSS, and HTTP basics.

## Learning outcomes

After this module, a learner can:

1. Explain how the `app` directory maps folders and special files to routes,
   layouts, and segments.
2. Use dynamic, catch-all, parallel, and intercepting routes, and read `params`
   and `searchParams` as promises.
3. Choose between Server and Client Components and pass data across the boundary
   safely.
4. Fetch data without request waterfalls, stream with Suspense, and use
   request-scoped memoization.
5. Explain the two Next.js caching models and revalidate data by path or tag.
6. Implement Server Actions with validation, authorization, and form state.
7. Write Route Handlers for APIs and webhooks, including raw-body signature
   verification and streaming responses.
8. Place authorization in a data access layer, keep secrets server-side, and set
   security headers.
9. Generate metadata and file-based SEO routes, and use `next/image`,
   `next/font`, and `next/script`.
10. Handle errors with boundaries, instrument server errors, and test domain
    logic, Route Handlers, and content integrity.

## Lessons

Lessons are rendered at `/lessons` and `/lessons/[slug]`. Source:
`src/content/lessonsPart1.ts` (Lessons 1–6) and `lessonsPart2.ts` (Lessons 7–12).
Each lesson has a mental model, numbered sections, code, a failure-mode note,
references, review questions, and takeaways.

| # | Lesson | Main topics |
| --- | --- | --- |
| 1 | Mental model and App Router foundations | route segments, `layout`, `page`, `loading`, `error`, `not-found`, `template`, route groups, private folders, Pages Router boundary |
| 2 | Dynamic, parallel, and intercepting routes | `[slug]`, `[...slug]`, `[[...slug]]`, async `params`, `generateStaticParams`, `@slot`, `(.)`, `default.tsx` |
| 3 | Navigation, prefetching, and routing hooks | `<Link>`, prefetching, `useRouter`, `usePathname`, `useSearchParams`, `redirect`, `permanentRedirect`, `notFound` |
| 4 | Server Components and Client Components | the `'use client'` boundary, composition with `children`, serialization, `server-only` |
| 5 | Data fetching, streaming, and Suspense | sequential vs parallel fetching, `Promise.all`, `loading`, `<Suspense>`, `React.cache`, `after` |
| 6 | Caching, `'use cache'`, and revalidation | static/dynamic rendering, Cache Components and partial prerendering, `cacheLife`, `cacheTag`, `revalidatePath`, `revalidateTag`, `updateTag` |
| 7 | Server Actions, forms, and mutations | `'use server'`, validation, `useActionState`, `useOptimistic`, origin checks, body limits, encryption keys |
| 8 | Route Handlers, cookies, and streaming APIs | HTTP method exports, 405 behavior, async `cookies()`/`headers()`, webhook raw bodies, SSE |
| 9 | Proxy, auth, and security architecture | `proxy.ts`, matchers, data access layer, `NEXT_PUBLIC_*`, security headers, `poweredByHeader` |
| 10 | Metadata, SEO, images, fonts, and scripts | `metadata`, `generateMetadata`, merge rules, `robots.ts`, `sitemap.ts`, `next/image`, `next/font`, `next/script` |
| 11 | Error handling, instrumentation, and testing | `error.tsx`, `global-error.tsx`, `not-found`, `instrumentation.ts`, Vitest vs Playwright |
| 12 | Production builds, deployment, and Pages Router reference | `next build` phases and route table, Turbopack, `output: 'standalone'`, static export limits, Pages Router mapping |

## Practice and assessment

- `/labs` contains live labs: a Server Action form with validation and
  `useActionState`, a Route Handler tester for `/api/health` and `/api/notes`
  that displays proxy headers, and a Server-Component-inside-Client-Component
  composition demo.
- `/challenges` and `challenges/interactive-nextjs-challenges.html` contain a
  20-question quiz and a 10-level production bug hunt. The offline file runs
  without a server.
- `/interviews` contains 200 questions and answers in
  `src/content/interviewBasic.ts` (Q1–100) and `interviewAdvanced.ts`
  (Q101–200).
- `src/__tests__/nextjs.test.ts` verifies the notes domain layer, both Route
  Handlers, and curriculum integrity (12 lessons, 20 quiz items, 10 bug-hunt
  levels, 200 interviews).
- The capstone brief with observable acceptance criteria is in
  [PROJECT.md](./PROJECT.md).

## Coverage

Coverage was checked against the Next.js 16 documentation (`nextjs.org/docs`
reported v16.5.0 during the review) and the installed framework version 16.4.6,
in December 2026. The mapping from documentation area to lesson is recorded in
[AUDIT.md](./AUDIT.md). Coverage is scoped to the App Router and the production
concerns the twelve lessons teach; it is not a complete reference for every
Next.js API, configuration option, or deployment adapter.

Known gaps, recorded deliberately:

- Testing is taught as a strategy: Vitest is configured and exercised, while
  Playwright end-to-end testing is described but not set up in this module.
- The production build is described and the build command is available, but it
  was not run during the documentation pass. Deployment targets, including
  Vercel-specific behavior, are described rather than exercised.
- Only security headers are implemented in `next.config.ts`; Content Security
  Policy is not covered.
- The notes store is in memory. Database persistence, queues, rate limiting, and
  multi-instance cache backends are out of scope.
- Lesson 8, the challenge quiz, and one advanced interview entry state or imply
  that the Edge runtime is deprecated in Next.js 16. The official documentation
  still documents the Edge Runtime and says `proxy.ts` runs on Node.js; the
  general deprecation wording is broader than the source and should be corrected
  to "`proxy.ts` does not support the Edge runtime; keep `middleware.ts` if Edge
  is required." The lesson and challenge were not edited in this documentation
  pass.
- The Pages Router is covered as a migration reference, not as a full course.
- The challenge and interview copy retains some earlier phrasing that does not
  fully follow the content standard's voice; the lessons were rebuilt, those
  assets were not.
- The package description in `package.json` still describes the module as fully
  covering the documentation; it is outside the documentation scope and is not
  a coverage claim made by this README.
- There is no `04 — Runnable Capstone` folder; [PROJECT.md](./PROJECT.md) is a
  specification, not a graded lab.

## Verification

Run from `01 — Frontend/06 — Next.js`:

```bash
npm install
npm run typecheck   # tsc --noEmit
npm test            # Vitest: 7 tests
npm run build       # production Next.js build
npm run dev         # development server at http://localhost:3000
```

The test suite and the type check passed on 7 December 2026: 7 tests in
`src/__tests__/nextjs.test.ts` covered the notes domain layer, the
`/api/health` and `/api/notes` handlers, and the curriculum counts. The
production build, the development server, and the browser flows at `/labs`,
`/challenges`, and `/interviews` were not run during the documentation pass, so
no visual or runtime behavior is claimed here.
