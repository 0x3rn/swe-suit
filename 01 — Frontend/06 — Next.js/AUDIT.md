# Next.js Module — Content Audit

Scope: the Next.js App Router as taught by twelve lessons and exercised by a
runnable Next.js 16 application. This audit records what the module teaches,
which documentation areas it covers, what it deliberately omits, and what was
checked. It is a coverage map, not a claim of complete coverage.

Reference documents:

- Next.js documentation: https://nextjs.org/docs (the site reported v16.5.0
  when checked on 7 December 2026).
- Installed framework version: `next@16.4.6` (`node_modules/next/package.json`).
  Version-specific behavior was checked against the installed version where the
  published documentation and the installed version could differ.
- Next.js security guidance: https://nextjs.org/docs/app/guides/data-security
- Proxy file convention: https://nextjs.org/docs/app/api-reference/file-conventions/proxy
- Cache Components: https://nextjs.org/docs/app/api-reference/directives/use-cache

Status values:

- **Covered** — taught with working code, failure modes, and references.
- **Partial** — the main mechanism is taught, but a named subtopic is described
  only or not exercised.
- **Described** — named and explained, but not implemented or exercised.
- **Out of scope** — deliberately excluded and covered elsewhere or by reference.

## Coverage matrix

| Area (official documentation) | Status | Lessons | Notes |
| --- | --- | --- | --- |
| Project structure and file conventions | Covered | 1 | `layout`, `page`, `loading`, `error`, `not-found`, `template`, route groups, private folders, `route`. |
| Layouts, pages, and templates | Covered | 1 | Persistence across navigation and remount behavior are distinguished. |
| Dynamic, catch-all, and optional catch-all routes | Covered | 2 | Async `params`/`searchParams`; `generateStaticParams`. |
| Parallel and intercepting routes | Covered | 2 | `@slot`, `(.)`, `(..)`, `default.tsx`, hard-refresh behavior. |
| Linking, prefetching, and navigation hooks | Covered | 3 | `<Link>`, `useRouter`, `usePathname`, `useSearchParams`, `useParams`, redirects, `notFound`. |
| Server and Client Components | Covered | 4 | Boundary rules, composition with `children`, serialization, `server-only`. |
| Data fetching, streaming, and Suspense | Covered | 5 | Waterfalls, `Promise.all`/`allSettled`, `loading`, `<Suspense>`, `React.cache`, `after`. |
| Caching, Cache Components, and revalidation | Covered | 6 | Two models; `use cache`, `cacheLife`, `cacheTag`, `revalidatePath`, `revalidateTag`, `updateTag`, `connection`. |
| Server Actions and forms | Covered | 7 | `'use server'`, validation, `useActionState`, `useOptimistic`, origin checks, 1 MB body limit, action encryption. |
| Route Handlers and HTTP APIs | Covered | 8 | Method exports, 405 behavior, `NextRequest`/`NextResponse`, async `cookies()`/`headers()`, webhooks, SSE. |
| Proxy (`proxy.ts`) and authorization | Covered | 9 | Matchers, redirects, headers; proxy is not an authorization boundary. |
| Data access layer and secret handling | Covered | 9 | `server-only`, `React.cache` for session lookup, `NEXT_PUBLIC_*` rules. |
| Security headers | Partial | 9; `next.config.ts` | Implements `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `poweredByHeader: false`; Content Security Policy is not covered. |
| Metadata and file-based SEO routes | Covered | 10 | `metadata`, `generateMetadata`, merge rules, `title.template`, `robots.ts`, `sitemap.ts`, Open Graph images. |
| Images, fonts, and scripts | Covered | 10 | `next/image` and `remotePatterns`, `next/font`, `next/script` strategies. |
| Error handling and instrumentation | Covered | 11 | `error.tsx`, `global-error.tsx`, `not-found`, digests, `instrumentation.ts`, `onRequestError`. |
| Testing | Partial | 11 | Vitest is configured and exercised for domain logic, Route Handlers, and content integrity; Playwright is described but not set up. |
| Production builds | Partial | 12 | `next build` phases, route-table symbols, Turbopack, `output: 'standalone'`, static export limits; the build was not run in this documentation pass. |
| Deployment targets | Described | 12 | Node server, container, static export, and platform adapters; no deployment was exercised. |
| Pages Router reference | Described | 12 | Data-fetching function mappings only; not a Pages Router course. |
| Edge runtime | Described | 8; challenge; advanced interview bank | Lesson 8, challenge quiz question 2, and an advanced interview entry say or imply that the Edge runtime is deprecated in Next.js 16; the official documentation still documents it and limits the change to `proxy.ts`. Flagged as overbroad; not corrected in this pass. |
| Internationalization, MDX, AMP, draft mode, custom server | Out of scope | — | Not taught. |
| Database, queues, rate limiting, durable jobs | Out of scope | — | The notes store is in memory; production persistence is out of scope. |
| Authentication providers and session implementation | Out of scope | — | The module teaches the authorization boundary and DAL pattern, not a provider integration. |
| Styling systems | Out of scope | — | Tailwind CSS is Frontend module 07. |
| React fundamentals | Out of scope | — | Frontend module 05. |
| Every `next.config` option and adapter-specific behavior | Out of scope | — | Only options used by the lessons are taught. |

## Accuracy corrections made during the rebuild

The rebuilt lessons replace the earlier analogy-driven narration. The corrections
below are visible in the lesson text and are consistent with the references
above:

- Template behavior was corrected: a template remounts when its segment or
  dynamic parameters change; navigation within a deeper segment does not remount
  a higher-level template. The earlier text said every navigation remounts it.
- The claim that a layout wraps "every page" was narrowed to the root layout and
  its subtree; layouts persist and do not rerender for child routes, so a layout
  check is not an authorization boundary.
- `params`, `searchParams`, `cookies()`, and `headers()` are taught as asynchronous
  in Next.js 15 and later, with the `await` requirement in Server Components.
- Middleware was updated to the Next.js 16 `proxy.ts` convention: Node.js runtime,
  matcher behavior, and the rule that directives such as `use cache` and
  `use server` have no effect inside it.
- Server Action protections were made precise: Origin/Host comparison, the 1 MB
  default body limit, encrypted action identifiers, and the requirement for a
  stable `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` in multi-instance deployments.
  These are framework protections, not authorization.
- Route Handlers are stated to be uncached by default; a method that is not
  exported returns 405, and a route file cannot share a segment with a page file.
- Metadata merging was corrected to shallow merging: a child field replaces the
  parent value, and nested objects such as `openGraph` are replaced rather than
  deep-merged. `title.template` requires `title.default`.
- Caching was corrected from one model to two: without Cache Components, `fetch`
  is uncached by default and caching is explicit; with `cacheComponents` enabled,
  `'use cache'` and Partial Prerendering apply. Cache Components are opt-in in
  16.x, not the framework default.
- Static export limitations were added: Server Actions, Proxy, cookies, ISR,
  request-dependent Route Handlers, and intercepting routes are unavailable.
- The earlier claim of full official documentation coverage was removed from
  the module overview and this audit. Coverage is now scoped in the table above.

## Verification steps

1. Ran `npm test` in the module. All 7 tests passed on 7 December 2026. The
   suite verifies:
   - the notes domain layer (validation, create, list, delete);
   - `GET /api/health` (200, `Cache-Control: no-store`, Node runtime);
   - `GET`/`POST /api/notes` (private/no-store headers, 400 on malformed JSON
     and invalid payloads, 201 on a valid note);
   - curriculum integrity: 12 sequential lessons with unique slugs, 20 quiz
     items, 10 bug-hunt levels, and 200 sequentially numbered interviews.
2. Ran `npm run typecheck` (`tsc --noEmit`). It completed without errors.
3. Inspected `package.json` and `node_modules/next/package.json` to confirm the
   installed version (`16.4.6`) and the scripts named in the README.
4. Not run during this documentation pass: `npm run build`, `npm run dev`, the
   browser labs, the challenge viewer, the interview viewer, and Playwright.
   No visual or end-to-end behavior is claimed here.

## Known gaps and remaining work

- Correct or qualify the Edge runtime statements in Lesson 8, the challenge, and
  the advanced interview bank; the official documentation still supports Edge,
  while `proxy.ts` is Node.js only.
- Add a Playwright configuration and at least one end-to-end flow (lessons,
  labs, search) if the testing lesson is to be exercised rather than described.
- Run the production build and record the route table in this audit.
- Add Content Security Policy guidance and a nonce-based example, or state
  explicitly that CSP is out of scope in the lesson.
- Tag quiz items to lesson objectives and align the challenge/interview copy
  with the content standard's voice.
- Add a runnable capstone with automated checks. [PROJECT.md](./PROJECT.md) is
  currently a specification.
- Replace the in-memory notes store with a persistent repository if the module
  is to demonstrate production data access.
- Recheck version-specific statements at each Next.js minor release; the
  documentation site may run ahead of the installed version.
