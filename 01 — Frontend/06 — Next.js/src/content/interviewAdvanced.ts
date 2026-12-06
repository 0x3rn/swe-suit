import type { InterviewQA } from "./interviewBasic";

export const advancedNextInterviewQuestions: readonly InterviewQA[] = [
  // --- Caching, `'use cache'`, Cache Components & PPR (101–125) ---
  {
    id: 101,
    category: "Caching & PPR",
    question: "What is Partial Prerendering (PPR) / Cache Components (`cacheComponents: true`) in Next.js 16?",
    answer:
      "It lets ONE single route combine a blazing-fast static HTML shell (cached at build/edge) with streamed dynamic `<Suspense>` holes (like personalized user data) — no all-or-nothing choice between static and dynamic!",
  },
  {
    id: 102,
    category: "Caching & PPR",
    question: "How does `'use cache'` construct its cache key?",
    answer:
      "Next.js automatically builds the cache key from the Build ID, function ID, serialized function arguments, and any closed-over serializable variables — so `getPost('a')` and `getPost('b')` cache independently!",
  },
  {
    id: 103,
    category: "Caching & PPR",
    question: "What is the difference between `revalidateTag(tag, profile)` and `updateTag(tag)` in Next.js 16?",
    answer:
      "`revalidateTag(tag, 'max')` marks cached entries stale and serves stale-while-revalidate (great for background updates). `updateTag(tag)` (callable in Server Actions) expires the cache IMMEDIATELY so the user sees their own mutation right away (read-your-own-writes).",
  },
  {
    id: 104,
    category: "Caching & PPR",
    question: "What does `cacheLife()` control inside a `'use cache'` scope?",
    answer:
      "It configures `stale` (client cache time), `revalidate` (server refresh cadence), and `expire` (max lifetime) using presets like `'seconds'`, `'minutes'`, `'hours'`, `'days'`, `'max'`, or custom profiles in `next.config.ts`.",
  },
  {
    id: 105,
    category: "Caching & PPR",
    question: "Why can't you read `cookies()` or `headers()` directly inside a standard `'use cache'` function?",
    answer:
      "Standard `'use cache'` is a shared cache across users! Extract request values outside the cached function and pass ONLY non-sensitive arguments in (or keep per-user queries uncached / `'use cache: private'` where appropriate).",
  },
  {
    id: 106,
    category: "Caching & PPR",
    question: "What is `connection()` from `'next/server'` used for?",
    answer:
      "Calling `await connection()` explicitly signals to Next.js that rendering must wait for an incoming request (dynamic rendering), replacing the older `unstable_noStore()`.",
  },
  {
    id: 107,
    category: "Caching & PPR",
    question: "What are the 4 conceptual caching layers historically discussed in Next.js?",
    answer:
      "1) Request Memoization (React per-request dedupe), 2) Data Cache / `'use cache'` (persistent across requests), 3) Full Route Cache (prerendered HTML + RSC payload), and 4) Client Router Cache (in-memory visited segments).",
  },
  {
    id: 108,
    category: "Caching & PPR",
    question: "How does `React.cache` differ from `'use cache'`?",
    answer:
      "`React.cache` ONLY deduplicates calls within ONE single HTTP request (and is wiped immediately after). `'use cache'` persists cached results ACROSS multiple requests and users!",
  },
  {
    id: 109,
    category: "Caching & PPR",
    question: "What is `refresh()` from `'next/cache'` (Next.js 16) used for inside Server Actions?",
    answer:
      "Refreshes uncached dynamic data on the current page from a Server Action without invalidating cached `'use cache'` entries.",
  },
  {
    id: 110,
    category: "Caching & PPR",
    question: "How do you prevent CDN / browser caching on a private per-user Route Handler?",
    answer:
      "Return `Cache-Control: private, no-store` header on the `NextResponse` and ensure no shared cache directive wraps per-user queries.",
  },
  {
    id: 111,
    category: "Caching & PPR",
    question: "What happens if you pass a non-serializable argument (like a function or DB client) to a `'use cache'` function?",
    answer:
      "Next.js errors because cache keys must be deterministic and serializable. Pass primitive IDs/options, or pass opaque `children` ReactNodes which are passed through without becoming part of the cache key.",
  },
  {
    id: 112,
    category: "Caching & PPR",
    question: "How does on-demand webhook revalidation work with a headless CMS?",
    answer:
      "The CMS sends a signed POST webhook to `/api/revalidate`. Your Route Handler verifies the HMAC secret, validates the payload, and calls `revalidateTag(slug, 'max')` or `revalidatePath(...)`.",
  },
  {
    id: 113,
    category: "Caching & PPR",
    question: "What is Cache Stampede (Thundering Herd) and how does stale-while-revalidate help?",
    answer:
      "When a hot cache entry expires and 1,000 requests hit the DB simultaneously. Stale-while-revalidate (`revalidateTag(..., 'max')`) serves the slightly stale cached copy immediately while ONE background refresh updates the cache.",
  },
  {
    id: 114,
    category: "Caching & PPR",
    question: "What is `'use cache: remote'` vs `'use cache: private'`?",
    answer:
      "`'use cache: remote'` stores entries in a shared external/platform cache handler across server instances. `'use cache: private'` allows caching personalized results scoped to a single user/request context without leaking across users.",
  },
  {
    id: 115,
    category: "Caching & PPR",
    question: "Why can self-hosting Next.js across multiple Node containers cause inconsistent ISR/cache behavior?",
    answer:
      "By default, Next.js caches to local container disk/memory. In multi-replica self-hosted clusters, configure a shared `cacheHandler` (e.g., backed by Redis) in `next.config.ts`!",
  },
  {
    id: 116,
    category: "Caching & PPR",
    question: "What does `export const dynamicParams = false` do on a route with `generateStaticParams`?",
    answer:
      "Any slug NOT returned by `generateStaticParams` immediately returns a 404 instead of being dynamically rendered on demand.",
  },
  {
    id: 117,
    category: "Caching & PPR",
    question: "What does `Vary` header mishandling do to CDN caching?",
    answer:
      "If a route returns different HTML based on `Cookie` or `Accept-Language` without proper `Vary` / `private` cache headers, a CDN can serve User A's response to User B!",
  },
  {
    id: 118,
    category: "Caching & PPR",
    question: "When should you tag caches coarsely (`'products'`) vs finely (`'product-123'`)?",
    answer:
      "Use BOTH! Tag list queries with `'products'` and detail queries with `'product-123'` so editing one product only invalidates what actually changed.",
  },
  {
    id: 119,
    category: "Caching & PPR",
    question: "How does the Client-side Router Cache behave for dynamic pages in Next.js 15/16?",
    answer:
      "Unlike Next.js 14 (which cached dynamic pages for 30s on the client), Next.js 15/16 sets `staleTimes.dynamic = 0` by default so navigating back fetches fresh data immediately.",
  },
  {
    id: 120,
    category: "Caching & PPR",
    question: "What is the `revalidatePath('/blog/[slug]', 'page')` second argument for?",
    answer:
      "When passing a dynamic route pattern (like `'/blog/[slug]'`), you MUST pass `'page'` or `'layout'` as the second argument to tell Next.js whether to revalidate matching pages or layouts.",
  },
  {
    id: 121,
    category: "Caching & PPR",
    question: "Why shouldn't you put `revalidatePath('/')` on every single minor mutation?",
    answer:
      "Over-invalidating the root layout wipes caches across your entire app unnecessarily, spiking database load. Target the narrowest tag (`updateTag('user-notes')`) or path.",
  },
  {
    id: 122,
    category: "Caching & PPR",
    question: "How do you debug whether a Vercel/Next.js page was served from cache or rendered dynamically?",
    answer:
      "Inspect response headers (`x-nextjs-cache`, `x-vercel-cache`, `cache-control`), inspect `next build` route symbols, and use Next.js dev server logging (`logging: { fetches: { fullUrl: true } }`).",
  },
  {
    id: 123,
    category: "Caching & PPR",
    question: "Does `fetch` inside a Route Handler default to cached or uncached in Next.js 15/16?",
    answer:
      "Uncached by default (`GET` Route Handlers are also dynamic by default unless you export `export const dynamic = 'force-static'`).",
  },
  {
    id: 124,
    category: "Caching & PPR",
    question: "Can you nest a dynamic `<Suspense>` component inside a cached `'use cache'` component?",
    answer:
      "Yes — via the composition (`children`) pattern! Pass the dynamic `<Suspense>` subtree as `children` into the cached wrapper so the outer shell stays cached while the hole streams.",
  },
  {
    id: 125,
    category: "Caching & PPR",
    question: "Why does `generateMetadata` sharing a `fetch()` with `page.tsx` NOT double-hit your API?",
    answer:
      "Next.js/React automatically memoizes identical `GET` `fetch()` calls (and `React.cache` wrapped DB queries) within the same render pass!",
  },

  // --- Proxy (`proxy.ts`), Security & Auth Architecture (126–155) ---
  {
    id: 126,
    category: "Proxy & Security",
    question: "Why did Next.js 16 rename `middleware.ts` to `proxy.ts`?",
    answer:
      "To make it unmistakably clear that the file is a lightweight network boundary (rewrites, redirects, headers, locale routing) and NOT an Express-style middleware chain or full authentication layer.",
  },
  {
    id: 127,
    category: "Proxy & Security",
    question: "What runtime does `proxy.ts` run on in Next.js 16?",
    answer:
      "Node.js by default (giving access to full Node APIs without legacy Edge runtime restrictions).",
  },
  {
    id: 128,
    category: "Proxy & Security",
    question: "Why is `config.matcher` critical in `proxy.ts`?",
    answer:
      "Without a `matcher` excluding `/_next/static`, `/_next/image`, and `favicon.ico`, `proxy.ts` runs on EVERY single JS chunk, CSS file, and image request — wasting compute and latency!",
  },
  {
    id: 129,
    category: "Proxy & Security",
    question: "What was CVE-2025-29927 and what architectural lesson does it teach?",
    answer:
      "An internal `x-middleware-subrequest` header could bypass Next.js middleware authorization checks in unpatched versions. Lesson: stay patched, strip that header at your reverse proxy, AND NEVER rely on middleware/proxy as your sole auth gate!",
  },
  {
    id: 130,
    category: "Proxy & Security",
    question: "What is a Data Access Layer (DAL) in Next.js?",
    answer:
      "A centralized `import 'server-only'` layer (e.g. `src/lib/dal.ts` + `src/lib/data/*`) that EVERY page, Server Action, and Route Handler calls to verify the session, enforce object-level ownership, and return minimal safe DTOs.",
  },
  {
    id: 131,
    category: "Proxy & Security",
    question: "What is Object-Level Authorization (BOLA / IDOR) and how do you prevent it in Next.js?",
    answer:
      "Checking not just 'is the user logged in?', but 'does THIS user own `/orders/[id]`?'. Always scope DB queries by BOTH `id` AND `userId: session.user.id` from the server session.",
  },
  {
    id: 132,
    category: "Proxy & Security",
    question: "How does Next.js protect Server Actions against CSRF?",
    answer:
      "Server Actions only accept `POST` and compare the request `Origin` header against `Host` / `X-Forwarded-Host`, rejecting mismatched cross-origin submissions.",
  },
  {
    id: 133,
    category: "Proxy & Security",
    question: "Why shouldn't you capture secrets inside an inline `'use server'` closure inside a Server Component?",
    answer:
      "Closed-over variables in inline Server Actions are encrypted and sent back and forth across the client boundary. Prefer top-level `'use server'` functions in a dedicated file with explicit, validated parameters!",
  },
  {
    id: 134,
    category: "Proxy & Security",
    question: "How do you implement a strict nonce-based Content-Security-Policy (CSP) in Next.js?",
    answer:
      "Generate a fresh cryptographic random nonce per request in `proxy.ts`, set `Content-Security-Policy` with `'nonce-${nonce}' 'strict-dynamic'` on both request and response headers, and note that nonce-based CSP requires dynamic rendering.",
  },
  {
    id: 135,
    category: "Proxy & Security",
    question: "How do you handle CORS safely in a Next.js Route Handler?",
    answer:
      "Check the incoming `Origin` against an explicit allowlist array — NEVER return `Access-Control-Allow-Origin: *` alongside `Access-Control-Allow-Credentials: true`, and never blindly echo arbitrary `Origin` headers!",
  },
  {
    id: 136,
    category: "Proxy & Security",
    question: "What is SSRF in Next.js and how can `fetch(userUrl)` trigger it?",
    answer:
      "Server-Side Request Forgery occurs when your server fetches a user-supplied URL pointing to internal IPs (`127.0.0.1`, `169.254.169.254` cloud metadata). Always allowlist domains/protocols and block private/loopback IP ranges (even after redirects!).",
  },
  {
    id: 137,
    category: "Proxy & Security",
    question: "Why should you set `productionBrowserSourceMaps: false` in `next.config.ts`?",
    answer:
      "Leaving public browser source maps enabled exposes your full original TypeScript client source code to anyone inspecting DevTools. Upload source maps privately to Sentry instead.",
  },
  {
    id: 138,
    category: "Proxy & Security",
    question: "Why does rate limiting in Next.js fail if you store counters in a JS `Map`?",
    answer:
      "Serverless/Fluid Compute instances scale horizontally and recycle memory — an in-memory `Map` isn't shared across instances. Use a shared distributed store (like Redis / Upstash) or WAF rate limiting.",
  },
  {
    id: 139,
    category: "Proxy & Security",
    question: "Why is `experimental.taintUniqueValue` / React Taint API useful?",
    answer:
      "It lets you mark sensitive values (like a session token or API key) so React throws an error if any code accidentally tries to pass that value into a Client Component!",
  },
  {
    id: 140,
    category: "Proxy & Security",
    question: "What happens if an unauthenticated user sends a direct `POST` to a Server Action URL?",
    answer:
      "Next.js invokes the Server Action! If your action doesn't check `requireUser()` at the top, the unauthenticated attacker executes the mutation.",
  },
  {
    id: 141,
    category: "Proxy & Security",
    question: "What is the safest way to handle file uploads larger than 4.5 MB in Next.js on Vercel?",
    answer:
      "Don't proxy giant files through a Next.js Function (4.5 MB body limit). Instead, have an authenticated Route Handler issue a short-lived signed upload token and upload directly from browser -> Blob/S3 storage!",
  },
  {
    id: 142,
    category: "Proxy & Security",
    question: "Why should you validate `process.env` at startup with a schema (e.g. Zod)?",
    answer:
      "Fail fast! Missing `AUTH_SECRET` or malformed `DATABASE_URL` crashes immediately on boot with a clear message instead of silently falling back to insecure defaults in production.",
  },
  {
    id: 143,
    category: "Proxy & Security",
    question: "Why is `experimental.serverActions.bodySizeLimit` important?",
    answer:
      "Defaults to `1mb` to protect against memory exhaustion / DoS attacks from oversized payloads. Only raise it on routes that genuinely require larger payloads.",
  },
  {
    id: 144,
    category: "Proxy & Security",
    question: "Why shouldn't Route Handlers return raw `err.stack` or SQL error messages in JSON responses?",
    answer:
      "Internal stack traces and SQL errors leak table names, file paths, and library versions to attackers. Log the detailed error server-side and return a clean generic message + request ID to the client.",
  },
  {
    id: 145,
    category: "Proxy & Security",
    question: "How should webhook Route Handlers handle duplicate deliveries?",
    answer:
      "Design them to be **idempotent** — record the provider's unique `event.id` with a database UNIQUE constraint so replayed/retried webhooks never double-charge or double-fulfill!",
  },
  {
    id: 146,
    category: "Proxy & Security",
    question: "Why should `images.remotePatterns` specify both exact `hostname` AND `pathname`?",
    answer:
      "Restricts Next.js's `/_next/image` optimizer strictly to your own asset bucket/folder instead of letting arbitrary external images burn your compute and bandwidth.",
  },
  {
    id: 147,
    category: "Proxy & Security",
    question: "What should a reverse proxy (Nginx/Caddy/Cloudflare) always do in front of self-hosted Next.js?",
    answer:
      "Terminate TLS, redirect HTTP -> HTTPS, strip untrusted `x-middleware-subrequest` headers, set trustworthy `X-Forwarded-*` headers, and block direct access to `.next/`.",
  },
  {
    id: 148,
    category: "Proxy & Security",
    question: "Why is `SameSite=Lax` preferred over `SameSite=None` for session cookies?",
    answer:
      "`SameSite=Lax` blocks cross-site POST/fetch CSRF requests while still allowing top-level GET navigations (clicking a link to your site). `SameSite=None` sends cookies on every cross-site request.",
  },
  {
    id: 149,
    category: "Proxy & Security",
    question: "How do you validate user-provided `href` links in React/Next.js?",
    answer:
      "Parse with `new URL(input)` and strictly allow only `https:` / `http:` / `mailto:` protocols — rejecting `javascript:` and `data:` XSS URLs!",
  },
  {
    id: 150,
    category: "Proxy & Security",
    question: "Why shouldn't you use `proxy.ts` for database queries?",
    answer:
      "`proxy.ts` runs in front of every matching request on the critical latency path. Keep it ultra-fast (cookie presence check, redirect, header tweak) and do DB lookups inside your DAL.",
  },
  {
    id: 151,
    category: "Proxy & Security",
    question: "How do you prevent secret leaks into `.next/static` during CI?",
    answer:
      "Combine `import 'server-only'`, code review rules against `NEXT_PUBLIC_` secrets, and an automated CI scan (`grep` / gitleaks) over `.next/static` after `next build`.",
  },
  {
    id: 152,
    category: "Proxy & Security",
    question: "What does `unauthorized()` and `forbidden()` (experimental `authInterrupts`) aim to provide?",
    answer:
      "First-class Next.js navigation helpers alongside `notFound()` that trigger dedicated `unauthorized.tsx` (401) and `forbidden.tsx` (403) error UIs.",
  },
  {
    id: 153,
    category: "Proxy & Security",
    question: "Why should JWT/session callbacks in Auth.js only expose minimal fields?",
    answer:
      "Anything placed in the client-accessible session object is exposed to browser JS. Keep internal flags, audit fields, and tokens server-side.",
  },
  {
    id: 154,
    category: "Proxy & Security",
    question: "What happens if an admin revokes a user's role when using stateless JWT cookies?",
    answer:
      "The old JWT remains valid until it expires! Mitigate with short JWT lifetimes, DB-backed session revocation checks in your DAL, or a token version/revocation check.",
  },
  {
    id: 155,
    category: "Proxy & Security",
    question: "How do you protect Preview deployments from Google indexing?",
    answer:
      "Enable deployment protection (SSO/password) AND send `X-Robots-Tag: noindex, nofollow` on non-production environments.",
  },

  // --- Performance, Observability, Testing & Architecture (156–185) ---
  {
    id: 156,
    category: "Observability",
    question: "What is `src/instrumentation.ts` in Next.js?",
    answer:
      "A special startup hook file exporting `register()` (runs once when the Next.js server initializes, ideal for OpenTelemetry / `@vercel/otel`) and `onRequestError()` for centralized server error tracking.",
  },
  {
    id: 157,
    category: "Observability",
    question: "What does `instrumentation-client.ts` (Next.js 15.3+) do?",
    answer:
      "Runs early client-side monitoring/analytics setup before React hydration completes, replacing ad-hoc script hacks.",
  },
  {
    id: 158,
    category: "Performance",
    question: "How do you analyze and shrink your Next.js client JavaScript bundle?",
    answer:
      "Use `@next/bundle-analyzer` (or Next.js 16 bundle analysis), push `'use client'` to leaf components, lazy-load heavy widgets with `next/dynamic`, and use `optimizePackageImports` for large icon libraries.",
  },
  {
    id: 159,
    category: "Performance",
    question: "Why can barrel files (`export * from './a'; export * from './b'`) hurt Next.js build & runtime performance?",
    answer:
      "Importing one small icon from a giant barrel file can force bundlers to parse thousands of unused modules. Import directly from submodules or add the package to `experimental.optimizePackageImports`.",
  },
  {
    id: 160,
    category: "Performance",
    question: "How do you stream Server-Sent Events (SSE) or AI tokens from a Next.js Route Handler?",
    answer:
      "Return `new Response(readableStream, { headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform' } })` on the default Node.js runtime!",
  },
  {
    id: 161,
    category: "Performance",
    question: "How do you prevent duplicate database connections in `next dev` HMR?",
    answer:
      "Cache the DB client (Prisma/Drizzle/pg pool) on `globalThis` during development so Hot Module Replacement doesn't open a new connection pool on every file save!",
  },
  {
    id: 162,
    category: "Performance",
    question: "What is `serverExternalPackages` in `next.config.ts`?",
    answer:
      "Tells Next.js NOT to bundle specific native Node.js packages (like `sharp`, `bcrypt`, `better-sqlite3`, or `playwright`) and instead load them natively from `node_modules` at runtime.",
  },
  {
    id: 163,
    category: "Performance",
    question: "How does `typedRoutes: true` improve refactoring safety?",
    answer:
      "Generates strict TypeScript types for every valid route in your app so `<Link href='/typo' />` becomes a compile-time error!",
  },
  {
    id: 164,
    category: "Performance",
    question: "What Core Web Vitals does Next.js directly help optimize?",
    answer:
      "LCP (SSR + `<Image priority>` + static shells), CLS (`next/font` + `<Image>` dimensions), and INP (smaller client bundles via Server Components + non-blocking `<Script>`).",
  },
  {
    id: 165,
    category: "Testing",
    question: "Why can't Vitest + React Testing Library directly render `async` Server Components cleanly in unit tests?",
    answer:
      "Async Server Components depend on the Next.js server runtime (`cookies`, `headers`, RSC streaming). Test pure domain/DAL functions in Vitest and test full async Server Component pages with Playwright E2E!",
  },
  {
    id: 166,
    category: "Testing",
    question: "What should your Next.js CI release gate check before deploying to production?",
    answer:
      "`tsc --noEmit`, ESLint (`eslint-config-next`), unit/integration tests (Vitest), production `next build`, Playwright critical-flow E2E tests, and `npm audit --omit=dev`.",
  },
  {
    id: 167,
    category: "Deployment",
    question: "What is Vercel Fluid Compute and how does it change how Next.js runs?",
    answer:
      "Fluid Compute reuses warm Node.js function instances across concurrent requests (drastically cutting cold starts), supports 300s default timeouts, graceful shutdown, streaming, WebSockets, and Active CPU pricing.",
  },
  {
    id: 168,
    category: "Deployment",
    question: "Why is the Edge runtime deprecated for most Next.js apps today?",
    answer:
      "Modern Node.js on Fluid Compute already handles streaming, SSE, low cold starts, and full Node.js APIs without the Node-compatibility headaches of the Edge runtime.",
  },
  {
    id: 169,
    category: "Deployment",
    question: "How do you configure a production Dockerfile for self-hosted Next.js?",
    answer:
      "Use a multi-stage Docker build: install deps -> run `next build` with `output: 'standalone'` -> copy ONLY `.next/standalone`, `.next/static`, and `public` into a minimal non-root Node alpine/slim runner image.",
  },
  {
    id: 170,
    category: "Deployment",
    question: "What happens if you use `output: 'export'` (Static Export)?",
    answer:
      "Next.js emits pure static HTML/CSS/JS files into `out/`. Dynamic features that require a Node server (`proxy.ts`, Server Actions, dynamic Route Handlers, `cookies()`, on-demand ISR) are NOT supported.",
  },
  {
    id: 171,
    category: "Deployment",
    question: "What is `vercel.ts`?",
    answer:
      "The modern TypeScript replacement for `vercel.json` (via `@vercel/config/v1`) supporting typed rewrites, redirects, cache headers, and environment-aware config.",
  },
  {
    id: 172,
    category: "Deployment",
    question: "What are Rolling Releases / Skew Protection in Next.js deployments?",
    answer:
      "Rolling Releases gradually shift traffic (canary rollout). Skew Protection pins an active user's browser session to the matching deployment version so lazy-loaded JS chunks and Server Action IDs never mismatch mid-deploy!",
  },
  {
    id: 173,
    category: "Architecture",
    question: "What are Microfrontends / Multi-Zones in Next.js?",
    answer:
      "Running multiple independently deployed Next.js apps under ONE domain (e.g., `/docs` on App A, `/app` on App B) routed via rewrites or `@vercel/microfrontends`.",
  },
  {
    id: 174,
    category: "Architecture",
    question: "How do you implement Internationalization (i18n) in the App Router?",
    answer:
      "Use a dynamic `[lang]` root segment (`app/[lang]/...`), detect preferred locale in `proxy.ts` to redirect `/` -> `/en` or `/fr`, and load translation dictionaries on the server!",
  },
  {
    id: 175,
    category: "Architecture",
    question: "How does `next/form` (`<Form>`) improve upon a plain HTML `<form>` for search pages?",
    answer:
      "When submitting a GET form (`<Form action='/search'>`), Next.js prefetches the destination route, updates the URL query string via soft client navigation (no full reload!), and preserves shared layouts.",
  },
  {
    id: 176,
    category: "Architecture",
    question: "What is the React Compiler (`reactCompiler: true`) integration in Next.js 16?",
    answer:
      "Automatically memoizes React components and hooks at build time so you rarely need manual `useMemo`, `useCallback`, or `React.memo`!",
  },
  {
    id: 177,
    category: "Architecture",
    question: "Why does Next.js 16 bundle version-matched docs inside `node_modules/next/dist/docs/`?",
    answer:
      "So developers and AI coding agents always reference the EXACT APIs for the installed Next.js version instead of outdated patterns from older major versions.",
  },
  {
    id: 178,
    category: "Architecture",
    question: "How do you run WebSockets with Next.js on Vercel?",
    answer:
      "Use `upgradeWebSocket()` from `@vercel/functions` (3.10.0+) on Fluid Compute, or a dedicated WebSocket/realtime service.",
  },
  {
    id: 179,
    category: "Architecture",
    question: "What is the difference between `next/headers` `draftMode()` and normal authentication?",
    answer:
      "`draftMode()` only toggles whether CMS draft previews bypass static caching; it is NOT a user authentication system and must still be protected by a secret token or editor auth!",
  },
  {
    id: 180,
    category: "Architecture",
    question: "How should you structure a large production Next.js App Router repository?",
    answer:
      "Keep `src/app/` thin (routing, layouts, loading/error boundaries), put UI primitives in `src/components/`, pure domain logic & validators in `src/lib/`, and `server-only` auth/DB access in `src/lib/dal/`.",
  },
  {
    id: 181,
    category: "Architecture",
    question: "What happens if an error happens inside a streamed `<Suspense>` component?",
    answer:
      "The closest `error.tsx` (or custom React ErrorBoundary wrapping that `<Suspense>`) catches ONLY that section while the rest of the streamed page stays intact!",
  },
  {
    id: 182,
    category: "Architecture",
    question: "How do you pass a Promise from a Server Component to a Client Component without blocking initial render?",
    answer:
      "Start the async function WITHOUT `await`ing it (`const commentsPromise = getComments(id)`), pass `commentsPromise` as a prop to a Client Component wrapped in `<Suspense>`, and unwrap it with React 19's `use(commentsPromise)`!",
  },
  {
    id: 183,
    category: "Architecture",
    question: "What is `generateViewport` / `viewport` export?",
    answer:
      "Separate from `metadata`, exporting `viewport: Viewport` controls `<meta name='viewport'>`, `themeColor`, and `colorScheme` cleanly without blocking static metadata.",
  },
  {
    id: 184,
    category: "Architecture",
    question: "What is the `onNavigate` prop on `<Link>` (Next.js 15.3+)?",
    answer:
      "An event handler fired on client-side navigation that lets you run cleanup or even call `e.preventDefault()` (e.g., warning about unsaved form changes).",
  },
  {
    id: 185,
    category: "Architecture",
    question: "What is the `useLinkStatus()` hook (Next.js 15.3+)?",
    answer:
      "Called inside a child of `<Link>`, it exposes `{ pending }` so you can show a subtle inline loading spinner right inside the clicked link on slow networks!",
  },

  // --- Pages Router Reference & Migration (186–200) ---
  {
    id: 186,
    category: "Pages Router & Migration",
    question: "In the legacy Pages Router, what was `getStaticProps`?",
    answer:
      "A build-time server function exporting props for Static Site Generation (SSG). In App Router, replace it with an `async` Server Component + `'use cache'`.",
  },
  {
    id: 187,
    category: "Pages Router & Migration",
    question: "In the legacy Pages Router, what was `getServerSideProps`?",
    answer:
      "A per-request server function for SSR on every page visit. In App Router, replace it with a dynamic `async` Server Component.",
  },
  {
    id: 188,
    category: "Pages Router & Migration",
    question: "In the legacy Pages Router, what was `getStaticPaths` and its `fallback` option?",
    answer:
      "Defined which dynamic routes to prerender at build time (`fallback: false | true | 'blocking'`). In App Router, replaced by `generateStaticParams` + `dynamicParams`.",
  },
  {
    id: 189,
    category: "Pages Router & Migration",
    question: "What replaced `_app.tsx` and `_document.tsx` in the App Router?",
    answer:
      "Root `app/layout.tsx` replaces BOTH! It controls `<html>`/`<body>` (formerly `_document.tsx`) AND global providers/styles (formerly `_app.tsx`).",
  },
  {
    id: 190,
    category: "Pages Router & Migration",
    question: "Can `pages/` and `app/` coexist in the same Next.js project during migration?",
    answer:
      "Yes! Next.js supports incremental migration route by route — as long as two routes don't resolve to the exact same URL path (`app/` takes priority or conflicts at build time).",
  },
  {
    id: 191,
    category: "Pages Router & Migration",
    question: "How did Pages Router API routes (`pages/api/users.ts`) differ from App Router Route Handlers (`app/api/users/route.ts`)?",
    answer:
      "Pages API routes exported one default `(req: NextApiRequest, res: NextApiResponse)` Node-style handler. App Router exports Web-standard HTTP verb functions (`GET`, `POST`, etc.) returning `Response`/`NextResponse`.",
  },
  {
    id: 192,
    category: "Pages Router & Migration",
    question: "Why couldn't Pages Router easily do nested persistent layouts?",
    answer:
      "Pages Router only had one global `_app.tsx` wrapper, requiring manual `Component.getLayout` workarounds. App Router makes nested layouts a built-in filesystem primitive.",
  },
  {
    id: 193,
    category: "Pages Router & Migration",
    question: "What replaced `next/head` (`<Head>`) in the App Router?",
    answer:
      "The typed Metadata API (`export const metadata` and `generateMetadata`), which automatically streams, deduplicates, and merges `<head>` tags cleanly.",
  },
  {
    id: 194,
    category: "Pages Router & Migration",
    question: "How do you migrate `router.events` (from `next/router`) to the App Router?",
    answer:
      "App Router's `useRouter()` doesn't expose `router.events`. Instead, observe route changes via `usePathname()` + `useSearchParams()` in `useEffect`, or use `<Link onNavigate>` and `useLinkStatus()`.",
  },
  {
    id: 195,
    category: "Pages Router & Migration",
    question: "What happens if you try to import `next/router` inside an App Router component?",
    answer:
      "It throws a runtime error ('NextRouter was not mounted'). Always import from `'next/navigation'` in App Router!",
  },
  {
    id: 196,
    category: "Pages Router & Migration",
    question: "How do Next.js codemods help when upgrading major versions?",
    answer:
      "Running official `@next/codemod` transforms (e.g. async request APIs, `middleware` -> `proxy`) automates mechanical refactors safely — always preview and review the git diff!",
  },
  {
    id: 197,
    category: "Pages Router & Migration",
    question: "Why does App Router reduce client JavaScript compared to Pages Router?",
    answer:
      "In Pages Router, EVERY page component and all its imported libraries shipped to the browser for hydration. In App Router, Server Components stay strictly on the server!",
  },
  {
    id: 198,
    category: "Pages Router & Migration",
    question: "What is the biggest mental shift when moving from SPA React (Vite) to Next.js App Router?",
    answer:
      "Think 'server-first': fetch data in async Server Components instead of `useEffect`, keep URL state in `searchParams` instead of global stores, mutate via Server Actions, and isolate `'use client'` to interactive leaves.",
  },
  {
    id: 199,
    category: "Architecture",
    question: "When is a plain Vite React SPA actually a BETTER fit than Next.js?",
    answer:
      "Highly interactive behind-login desktop-like tools (canvas editors, offline-first PWAs, embedded widgets) that need zero SEO, zero server rendering, and want pure static CDN hosting.",
  },
  {
    id: 200,
    category: "Architecture",
    question: "What is the golden checklist for a production-ready Next.js 16 application?",
    answer:
      "Server-first RSC architecture, `server-only` DAL with object-level auth on every read/write, runtime input validation on every Action & Route Handler, explicit caching (`'use cache'`) never leaking private data, strict security headers & `remotePatterns`, clean `next build`, and automated tests.",
  },
];
