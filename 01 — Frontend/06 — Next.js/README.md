# 06 — Next.js 16 (100% Complete Learning Hub)

A real, runnable **Next.js 16 App Router + React 19 + TypeScript + Tailwind CSS v4** learning hub covering 100% of the official Next.js documentation in plain English — complete with Live Full-Stack Labs, 30 interactive challenges, an offline browser arcade, and 200 searchable interview Q&As.

---

## Quick Commands

Run from `01 — Frontend/06 — Next.js`:

```bash
npm run dev        # Start the live Next.js 16 learning hub at http://localhost:3000
npm run typecheck  # Run strict TypeScript checking (tsc --noEmit)
npm test           # Run Vitest unit & Route Handler integration tests
npm run build      # Build the full production Next.js bundle (static + dynamic routes)
```

Want to play the interactive challenges **without** starting a dev server? Double-click:
- `challenges/interactive-nextjs-challenges.html`

---

## What's Inside

1. **12 Plain-English Core Lessons** (`/lessons` & `/lessons/[slug]`, source in `src/content/lessonsPart1.ts` & `lessonsPart2.ts`):
   - Lesson 1: Mental Model & App Router Foundations (`layout`, `page`, `loading`, `error`, `not-found`, `template`, `(group)`, `_private`)
   - Lesson 2: Dynamic (`[slug]`, `[...slug]`, `[[...slug]]`), Parallel (`@slot`) & Intercepting Routes (`(.)`) + async `await params`
   - Lesson 3: Navigation, Prefetching, `next/navigation` Hooks, `redirect()`, `notFound()`
   - Lesson 4: Server Components vs Client Components (RSC), Composition (`children`), `import 'server-only'`
   - Lesson 5: Data Fetching, Eliminating Waterfalls (`Promise.all`), `<Suspense>` Streaming, `React.cache()`, `after()`
   - Lesson 6: Caching, `'use cache'`, Cache Components / PPR, `cacheLife()`, `cacheTag()`, `revalidatePath()`, `revalidateTag()`, `updateTag()`
   - Lesson 7: Server Actions (`'use server'`), React 19 `useActionState` / `useFormStatus` / `useOptimistic`, Auth & Validation
   - Lesson 8: Route Handlers (`route.ts`), Async `cookies()` / `headers()`, Webhooks (`req.text()`), Streaming/SSE on Node.js
   - Lesson 9: Next.js 16 `proxy.ts`, Data Access Layer (DAL) Auth, Secrets (`NEXT_PUBLIC_*`), CSP & Security Headers
   - Lesson 10: Metadata API, `generateMetadata`, `sitemap.ts`, `robots.ts`, `next/image`, `next/font`, `next/script`
   - Lesson 11: Error Boundaries (`error.tsx`, `global-error.tsx`), `instrumentation.ts`, Vitest + Playwright Testing
   - Lesson 12: Production Builds, Turbopack, `output: 'standalone'`, Vercel Fluid Compute, & Pages Router Reference
2. **Live Full-Stack Labs** (`/labs`):
   - Live validated Server Action form (`src/app/actions.ts` + `useActionState`)
   - Live Route Handler API tester (`/api/health`, `/api/notes`) inspecting `src/proxy.ts` headers
   - Live Server-Component-inside-Client-Component composition demo
3. **Interactive Challenges** (`/challenges` AND offline `challenges/interactive-nextjs-challenges.html`):
   - 20-Question Mastery Quiz + 10-Level Production Bug-Hunt Arena
4. **200 Searchable Interview Q&As** (`/interviews`, `src/content/interviewBasic.ts` & `interviewAdvanced.ts`)
5. **Coverage Audit**: `AUDIT.md`
