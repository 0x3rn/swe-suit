export interface InterviewQA {
  readonly id: number;
  readonly category: string;
  readonly question: string;
  readonly answer: string;
}

export const basicNextInterviewQuestions: readonly InterviewQA[] = [
  // --- Fundamentals & App Router Structure (1–20) ---
  {
    id: 1,
    category: "Fundamentals",
    question: "What is Next.js in plain English?",
    answer:
      "Next.js is a full-stack React framework. While React renders UI components, Next.js adds file-system routing, Server Components, streaming SSR, caching, API Route Handlers, Server Actions, image/font optimization, and production builds.",
  },
  {
    id: 2,
    category: "Fundamentals",
    question: "What is the difference between the App Router and the legacy Pages Router?",
    answer:
      "The App Router (`app/`) is modern Next.js: built on React Server Components, nested layouts, streaming Suspense, Server Actions, and `'use cache'`. The Pages Router (`pages/`) is legacy: client-first pages using `getServerSideProps` / `getStaticProps`.",
  },
  {
    id: 3,
    category: "App Router",
    question: "Which special files make a folder inside `app/` publicly routable?",
    answer:
      "Only `page.tsx` (renders UI) or `route.ts` (HTTP API handler). All other files in a folder are private/colocated and not exposed as URLs.",
  },
  {
    id: 4,
    category: "App Router",
    question: "Can you put `page.tsx` and `route.ts` in the same folder?",
    answer:
      "No! Both handle requests to the same URL segment, so putting them in the same folder creates a conflict.",
  },
  {
    id: 5,
    category: "App Router",
    question: "What is the role of the root `app/layout.tsx`?",
    answer:
      "It is required in every App Router app, wraps every page, and MUST render the `<html>` and `<body>` tags (replacing legacy `_app.tsx` and `_document.tsx`).",
  },
  {
    id: 6,
    category: "App Router",
    question: "What is the difference between `layout.tsx` and `template.tsx`?",
    answer:
      "`layout.tsx` stays mounted and preserves React state across sibling route navigations. `template.tsx` creates a brand-new remounted instance on every navigation (resetting state and re-running effects).",
  },
  {
    id: 7,
    category: "App Router",
    question: "What is a Route Group `(folder)`?",
    answer:
      "Wrapping a folder name in parentheses like `(marketing)` lets you organize files and share layouts WITHOUT adding the folder name to the URL.",
  },
  {
    id: 8,
    category: "App Router",
    question: "What is a Private Folder `_folder`?",
    answer:
      "Prefixing a folder with an underscore (`_components`) tells the Next.js router to ignore that folder and its children completely for routing.",
  },
  {
    id: 9,
    category: "App Router",
    question: "What does `loading.tsx` do automatically?",
    answer:
      "Next.js wraps the sibling `page.tsx` in a React `<Suspense fallback={<Loading />}>` boundary automatically so users see an instant skeleton while server data streams in.",
  },
  {
    id: 10,
    category: "App Router",
    question: "What does `error.tsx` do, and why must it have `'use client'`?",
    answer:
      "`error.tsx` creates a React Error Boundary for its route segment, receiving `{ error, reset }`. It must be `'use client'` because React Error Boundaries run on the client.",
  },
  {
    id: 11,
    category: "App Router",
    question: "Why doesn't `error.tsx` catch errors thrown in its sibling `layout.tsx`?",
    answer:
      "Because `layout.tsx` wraps `error.tsx`! To catch errors in a layout, place `error.tsx` in the parent segment — and use `global-error.tsx` to catch crashes in the root `layout.tsx`.",
  },
  {
    id: 12,
    category: "App Router",
    question: "How does `not-found.tsx` work?",
    answer:
      "It renders a custom HTTP 404 screen whenever a URL doesn't match any route OR whenever your code explicitly calls `notFound()` from `'next/navigation'`.",
  },
  {
    id: 13,
    category: "Dynamic Routes",
    question: "What is the difference between `[slug]`, `[...slug]`, and `[[...slug]]`?",
    answer:
      "`[slug]` matches 1 segment (`/a`), `[...slug]` matches 1+ segments (`/a/b/c`), and `[[...slug]]` (optional catch-all) matches 0 or more segments (including the bare root `/`).",
  },
  {
    id: 14,
    category: "Dynamic Routes",
    question: "How do you access `params` and `searchParams` in Next.js 15 & 16 pages?",
    answer:
      "Both are Promises! Type them as `Promise<{ slug: string }>` and `await` them inside your `async` Server Component.",
  },
  {
    id: 15,
    category: "Dynamic Routes",
    question: "What does `generateStaticParams()` do?",
    answer:
      "It returns an array of route parameter objects at build time so Next.js pre-renders those dynamic routes statically (replacing legacy `getStaticPaths`).",
  },
  {
    id: 16,
    category: "Routing",
    question: "What are Parallel Routes (`@folder`)?",
    answer:
      "Named slots (`@analytics`, `@feed`) passed as props into a shared `layout.tsx`, allowing independent sections of a page to load, stream, and handle errors separately.",
  },
  {
    id: 17,
    category: "Routing",
    question: "Why do Parallel Routes need a `default.tsx` file?",
    answer:
      "On a hard page reload, Next.js cannot recover an inactive slot's previous state and renders `default.tsx` as the fallback (avoiding a 404!).",
  },
  {
    id: 18,
    category: "Routing",
    question: "What are Intercepting Routes (`(.)`, `(..)`, `(...)`) used for?",
    answer:
      "Opening a route inside a modal during soft navigation (e.g. clicking a photo card shows a modal at `/photos/12`), while a direct URL visit or refresh renders the full `/photos/12` page.",
  },
  {
    id: 19,
    category: "Navigation",
    question: "Why use `<Link>` from `'next/link'` instead of a plain `<a>` tag?",
    answer:
      "`<Link>` performs fast client-side soft navigation (preserving shared layouts & state) and automatically prefetches linked routes in production when they enter the viewport.",
  },
  {
    id: 20,
    category: "Navigation",
    question: "What is the difference between soft navigation and hard navigation?",
    answer:
      "Soft navigation (`<Link>` / `router.push`) fetches only the changed RSC payloads and preserves layout state. Hard navigation reloads the full browser document from scratch.",
  },

  // --- Navigation Hooks & Server Helpers (21–30) ---
  {
    id: 21,
    category: "Navigation",
    question: "Which package do you import `useRouter`, `usePathname`, and `useSearchParams` from in App Router?",
    answer:
      "Always `'next/navigation'` — NEVER `'next/router'` (which belongs to the legacy Pages Router).",
  },
  {
    id: 22,
    category: "Navigation",
    question: "What does `router.refresh()` do?",
    answer:
      "It re-fetches Server Components for the current route and merges the updated server UI WITHOUT losing Client Component state or browser scroll position!",
  },
  {
    id: 23,
    category: "Navigation",
    question: "Why does `useSearchParams()` require a `<Suspense>` boundary on static pages?",
    answer:
      "Query strings are unknown at build time. Wrapping the component calling `useSearchParams()` in `<Suspense>` lets the outer page remain statically prerendered while the client subtree hydrates query params.",
  },
  {
    id: 24,
    category: "Navigation",
    question: "What is the difference between `redirect()` and `permanentRedirect()`?",
    answer:
      "`redirect()` returns HTTP 307 (or 303 inside Server Actions) for temporary redirects. `permanentRedirect()` returns HTTP 308 telling browsers and search engines the URL moved permanently.",
  },
  {
    id: 25,
    category: "Navigation",
    question: "Why should you NEVER wrap `redirect()` or `notFound()` in a `try/catch` block?",
    answer:
      "Next.js implements both by throwing a special internal error. A `try/catch` block will intercept and swallow that error unless you rethrow it.",
  },
  {
    id: 26,
    category: "Navigation",
    question: "How does `useParams()` work?",
    answer:
      "A Client Component hook from `'next/navigation'` that returns the current route's dynamic parameters (e.g. `{ slug: 'caching' }`).",
  },
  {
    id: 27,
    category: "Navigation",
    question: "How do you disable automatic prefetching on a `<Link>`?",
    answer:
      "Pass `prefetch={false}` on `<Link href='...' prefetch={false}>` — useful for huge lists with hundreds of links or links pointing to heavy routes.",
  },
  {
    id: 28,
    category: "Navigation",
    question: "How can you prevent `<Link>` from scrolling back to the top on navigation?",
    answer:
      "Pass `scroll={false}` (`<Link href='/items?page=2' scroll={false}>`) or `router.push(url, { scroll: false })`.",
  },
  {
    id: 29,
    category: "Navigation",
    question: "What is `useSelectedLayoutSegment()` useful for?",
    answer:
      "It reads the active child route segment one level below a layout — perfect for highlighting the active navigation tab in a Client Component navbar.",
  },
  {
    id: 30,
    category: "Navigation",
    question: "How do you update URL query parameters without a full page reload?",
    answer:
      "Build a `new URLSearchParams(searchParams)` in a Client Component and call `router.replace(`${pathname}?${params.toString()}`, { scroll: false })`.",
  },

  // --- Server Components vs Client Components (31–50) ---
  {
    id: 31,
    category: "Server & Client Components",
    question: "What is a React Server Component (RSC)?",
    answer:
      "A React component that executes ONLY on the server. It can be `async`, query databases directly, read secrets, and use heavy libraries — shipping ZERO JavaScript to the browser!",
  },
  {
    id: 32,
    category: "Server & Client Components",
    question: "When MUST you mark a component with `'use client'`?",
    answer:
      "When it uses React hooks (`useState`, `useEffect`, `useContext`, `useActionState`), browser event handlers (`onClick`, `onChange`), or browser-only APIs (`window`, `localStorage`, `document`).",
  },
  {
    id: 33,
    category: "Server & Client Components",
    question: "Does `'use client'` mean the component ONLY runs in the browser?",
    answer:
      "No! On the initial page load, Next.js still pre-renders Client Components to HTML on the server (SSR) for fast First Contentful Paint, then hydrates them in the browser.",
  },
  {
    id: 34,
    category: "Server & Client Components",
    question: "What is the `'use client'` boundary rule?",
    answer:
      "Once a file has `'use client'` at the top, EVERY module it imports is also pulled into the client bundle. You don't need `'use client'` on every child file — only at entry boundary files!",
  },
  {
    id: 35,
    category: "Server & Client Components",
    question: "Why should you push `'use client'` to the leaves of your component tree?",
    answer:
      "Putting `'use client'` on a tiny `<LikeButton />` instead of the whole `<ArticlePage />` keeps 95% of your page as zero-JS Server Components, dramatically reducing client bundle size.",
  },
  {
    id: 36,
    category: "Server & Client Components",
    question: "Can a Server Component import a Client Component?",
    answer:
      "Yes! That is the normal pattern: a Server Component fetches data and renders a Client Component while passing serializable props.",
  },
  {
    id: 37,
    category: "Server & Client Components",
    question: "Can a Client Component import a Server Component directly?",
    answer:
      "No — importing a Server Component inside a `'use client'` file converts it into a Client Component (or fails if it uses server-only APIs). Pass it via `children` props instead!",
  },
  {
    id: 38,
    category: "Server & Client Components",
    question: "What is the RSC Payload?",
    answer:
      "A compact binary/streamed representation of rendered Server Components, placeholders for Client Components, and the serialized props passed from server to client.",
  },
  {
    id: 39,
    category: "Server & Client Components",
    question: "What types of props can cross from a Server Component to a Client Component?",
    answer:
      "Serializable values: strings, numbers, booleans, null, undefined, plain objects, arrays, Dates, Maps, Sets, Promises, and Server Actions (`'use server'`). NOT plain functions or class instances.",
  },
  {
    id: 40,
    category: "Server & Client Components",
    question: "What does `import 'server-only'` do?",
    answer:
      "It acts as a build-time guardrail: if anyone accidentally imports that module into a `'use client'` file, `next build` immediately fails instead of leaking server code or secrets!",
  },
  {
    id: 41,
    category: "Server & Client Components",
    question: "What causes a React Hydration Mismatch error in Next.js?",
    answer:
      "When the initial HTML pre-rendered on the server differs from the first client render — commonly caused by `Date.now()`, `Math.random()`, `window.innerWidth`, or invalid nested HTML (`<p><div/></p>`).",
  },
  {
    id: 42,
    category: "Server & Client Components",
    question: "How do you fix a browser-only value (like `localStorage` or user timezone) without hydration errors?",
    answer:
      "Read browser-only values inside `useEffect` (or `useSyncExternalStore` with a server snapshot), or load a browser-only widget with `next/dynamic(..., { ssr: false })` inside a Client Component.",
  },
  {
    id: 43,
    category: "Server & Client Components",
    question: "How do you wrap your app in React Context providers (`ThemeProvider`, `QueryClientProvider`) without making the whole app `'use client'`?",
    answer:
      "Create a small `'use client'` `<Providers>{children}</Providers>` wrapper and render it inside the Server Component `app/layout.tsx`! All `children` pages remain Server Components.",
  },
  {
    id: 44,
    category: "Server & Client Components",
    question: "Can a Client Component be `async function MyComp()`?",
    answer:
      "No — only Server Components can be `async` functions. Client Components can unwrap a Promise passed from the server using React 19's `use(promise)` hook inside `<Suspense>`.",
  },
  {
    id: 45,
    category: "Server & Client Components",
    question: "Why should you NOT pass full ORM/database objects from a Server Component to a Client Component?",
    answer:
      "Every property on a prop passed to a Client Component is serialized into the HTML/RSC payload sent to the browser. Always map an explicit DTO containing only safe public fields.",
  },
  {
    id: 46,
    category: "Server & Client Components",
    question: "What is `import 'client-only'` for?",
    answer:
      "The inverse of `server-only`: marks a browser-dependent utility so importing it into a Server Component produces a clear build error.",
  },
  {
    id: 47,
    category: "Server & Client Components",
    question: "Can third-party UI components (like a carousel) that use `useState` without `'use client'` be used directly in a Server Component?",
    answer:
      "No — wrap them in your own tiny `'use client'` re-export file (`export { Carousel } from 'some-lib'`) and import your wrapper from Server Components.",
  },
  {
    id: 48,
    category: "Server & Client Components",
    question: "Are Server Components re-rendered on client state changes (like typing in an input)?",
    answer:
      "No! Client state updates only re-render Client Components. Server Components only re-run on navigation, `router.refresh()`, or Server Action revalidation.",
  },
  {
    id: 49,
    category: "Server & Client Components",
    question: "What is `next/dynamic` used for?",
    answer:
      "Lazy-loading heavy Client Components (like rich text editors, maps, or charts) into separate JS chunks so they don't bloat the initial page load.",
  },
  {
    id: 50,
    category: "Server & Client Components",
    question: "Why can you safely import a 300KB Markdown or syntax highlighter library inside a Server Component?",
    answer:
      "Because Server Component code stays on the server — the browser receives ONLY the final rendered HTML/RSC output, adding 0 KB to the client JavaScript bundle!",
  },

  // --- Data Fetching, Streaming & Mutations (51–75) ---
  {
    id: 51,
    category: "Data Fetching",
    question: "How do you fetch data in App Router Server Components?",
    answer:
      "Mark the component `async` and directly `await` your database client, ORM, SDK, or `fetch()` right inside the component (or a shared Data Access Layer module).",
  },
  {
    id: 52,
    category: "Data Fetching",
    question: "Why shouldn't a Server Component `fetch()` its own `/api/...` Route Handler?",
    answer:
      "It adds an unnecessary HTTP round trip, requires an absolute URL, loses cookies/headers unless forwarded, and breaks during `next build` when no server is listening. Call the server function directly!",
  },
  {
    id: 53,
    category: "Data Fetching",
    question: "How do you avoid data-fetching waterfalls in Next.js?",
    answer:
      "Fire independent queries concurrently with `Promise.all()`, or split slow sections into independent async child components wrapped in separate `<Suspense>` boundaries.",
  },
  {
    id: 54,
    category: "Data Fetching",
    question: "What is Request Memoization (`React.cache`)?",
    answer:
      "Wrapping a data function with `cache(async (id) => ...)` from `'react'` ensures that calling it multiple times with the same arguments during ONE server render pass executes the query only ONCE.",
  },
  {
    id: 55,
    category: "Data Fetching",
    question: "How does Streaming SSR with `<Suspense>` improve perceived speed?",
    answer:
      "Next.js sends the shell and fast content to the browser immediately, then streams slow `<Suspense>` regions over the same HTTP response as soon as their data resolves.",
  },
  {
    id: 56,
    category: "Data Fetching",
    question: "What does `after()` from `'next/server'` do?",
    answer:
      "Schedules background work (like analytics logging or cache warming) to execute AFTER the response has finished streaming to the user, without delaying page load.",
  },
  {
    id: 57,
    category: "Server Actions",
    question: "What is a Server Action (`'use server'`)?",
    answer:
      "An async server function callable directly from React `<form action={fn}>` or event handlers, handling mutations and cache revalidation in a single network round trip.",
  },
  {
    id: 58,
    category: "Server Actions",
    question: "What does React 19's `useActionState` hook give you when calling a Server Action?",
    answer:
      "`const [state, formAction, isPending] = useActionState(action, initialState)` gives you the latest returned validation/result state, a form action handler, and a built-in pending boolean!",
  },
  {
    id: 59,
    category: "Server Actions",
    question: "What does `useFormStatus()` do?",
    answer:
      "Called inside a child component of a `<form>`, it reads `{ pending, data, method, action }` so reusable `<SubmitButton />` components automatically disable and show spinners while submitting.",
  },
  {
    id: 60,
    category: "Server Actions",
    question: "What does `useOptimistic()` do with Server Actions?",
    answer:
      "Displays the expected new UI immediately while the Server Action is in flight, and automatically reconciles (or rolls back) once the server finishes.",
  },
  {
    id: 61,
    category: "Server Actions",
    question: "How should Server Actions report validation errors (like 'Title too short')?",
    answer:
      "Return a typed plain object (e.g. `{ ok: false, error: 'Title too short' }`) so `useActionState` renders an inline form message — do NOT `throw` expected validation errors!",
  },
  {
    id: 62,
    category: "Server Actions",
    question: "Should you use Server Actions for fetching/reading data?",
    answer:
      "No! Server Actions are sequential `POST` requests designed for MUTATIONS. Use Server Components or `GET` Route Handlers for reading data.",
  },
  {
    id: 63,
    category: "Route Handlers",
    question: "When should you use a Route Handler (`route.ts`) instead of a Server Action?",
    answer:
      "Use `route.ts` for third-party webhooks (Stripe/GitHub), public REST APIs consumed by mobile/external apps, OAuth callbacks, health checks, file downloads, or SSE streaming endpoints.",
  },
  {
    id: 64,
    category: "Route Handlers",
    question: "What HTTP methods can a `route.ts` file export?",
    answer:
      "`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, and `OPTIONS`. Any unexported method automatically responds with `405 Method Not Allowed`.",
  },
  {
    id: 65,
    category: "Route Handlers",
    question: "How do you read cookies and headers in App Router?",
    answer:
      "`const cookieStore = await cookies()` and `const headerList = await headers()` from `'next/headers'`. Both are async in Next.js 15/16.",
  },
  {
    id: 66,
    category: "Route Handlers",
    question: "What cookie flags should every session cookie use?",
    answer:
      "`httpOnly: true` (blocks JS XSS theft), `secure: true` (HTTPS only), `sameSite: 'lax'` (or `'strict'` for CSRF defense), plus explicit `path` and `maxAge`.",
  },
  {
    id: 67,
    category: "Route Handlers",
    question: "Can you set cookies directly inside a Server Component during rendering?",
    answer:
      "No! HTTP headers are already streaming during render. Set or mutate cookies inside a Server Action, a Route Handler, or `proxy.ts`.",
  },
  {
    id: 68,
    category: "Route Handlers",
    question: "How do you read JSON body safely in a `POST` Route Handler?",
    answer:
      "Wrap `const raw: unknown = await req.json()` in `try/catch` (for malformed JSON returning 400) and validate `raw` with a runtime schema (Zod or custom validator) before using it.",
  },
  {
    id: 69,
    category: "Route Handlers",
    question: "How do you read URL query parameters in a `GET` Route Handler?",
    answer:
      "Type the parameter as `NextRequest` and use `request.nextUrl.searchParams.get('q')` (or `new URL(request.url).searchParams`).",
  },
  {
    id: 70,
    category: "Route Handlers",
    question: "What is `draftMode()` used for?",
    answer:
      "Allows CMS editors to preview unpublished draft content securely on your live Next.js site by setting a signed bypass cookie via a protected preview Route Handler.",
  },
  {
    id: 71,
    category: "Styling & Assets",
    question: "What styling approaches does Next.js support out of the box?",
    answer:
      "Tailwind CSS (recommended), CSS Modules (`*.module.css`), Global CSS (`globals.css`), Sass, and CSS-in-JS libraries.",
  },
  {
    id: 72,
    category: "Styling & Assets",
    question: "Why is `next/image` better than a plain `<img>` tag?",
    answer:
      "It automatically serves modern WebP/AVIF formats, generates responsive `srcset` sizes, lazy-loads below-the-fold images, and prevents Cumulative Layout Shift (CLS) by reserving space.",
  },
  {
    id: 73,
    category: "Styling & Assets",
    question: "When should you pass `priority` (or `preload`) to `<Image>`?",
    answer:
      "On your above-the-fold Largest Contentful Paint (LCP) hero image so the browser fetches it immediately instead of lazy-loading it.",
  },
  {
    id: 74,
    category: "Styling & Assets",
    question: "What is the `public/` folder for?",
    answer:
      "Static assets served directly from root `/` (e.g., `public/logo.svg` is served at `/logo.svg`). Never put secrets or private files in `public/`!",
  },
  {
    id: 75,
    category: "Styling & Assets",
    question: "How does `next/script` prevent third-party scripts from slowing down your site?",
    answer:
      "It lets you pick loading strategies (`afterInteractive` for analytics, `lazyOnload` for chat widgets) and deduplicates scripts automatically across route transitions.",
  },

  // --- Metadata, SEO, Config & Basics of Caching (76–100) ---
  {
    id: 76,
    category: "Metadata & SEO",
    question: "How do you set static page titles and meta descriptions in App Router?",
    answer:
      "Export `export const metadata: Metadata = { title: '...', description: '...' }` from any `layout.tsx` or `page.tsx`.",
  },
  {
    id: 77,
    category: "Metadata & SEO",
    question: "How do you generate dynamic SEO metadata for `/products/[id]`?",
    answer:
      "Export `export async function generateMetadata({ params }): Promise<Metadata>` — Next.js deduplicates identical fetches shared between `generateMetadata` and the page!",
  },
  {
    id: 78,
    category: "Metadata & SEO",
    question: "How does `title.template` work in `app/layout.tsx`?",
    answer:
      "`title: { default: 'My App', template: '%s | My App' }` automatically formats any child page's `title: 'Pricing'` into `'Pricing | My App'`.",
  },
  {
    id: 79,
    category: "Metadata & SEO",
    question: "How do you generate `sitemap.xml` and `robots.txt` dynamically in Next.js?",
    answer:
      "Add `src/app/sitemap.ts` and `src/app/robots.ts` exporting default functions that return typed arrays/objects.",
  },
  {
    id: 80,
    category: "Metadata & SEO",
    question: "How do you generate dynamic Open Graph social preview images?",
    answer:
      "Add `opengraph-image.tsx` using `ImageResponse` from `'next/og'` to render JSX/CSS directly into PNG social cards on the fly!",
  },
  {
    id: 81,
    category: "Metadata & SEO",
    question: "Why shouldn't you rely on `robots.txt` to hide private admin URLs?",
    answer:
      "`robots.txt` is public — listing `/secret-admin` actually hands attackers a roadmap! Protect private routes with real server-side authentication instead.",
  },
  {
    id: 82,
    category: "Caching",
    question: "What is Static Rendering vs Dynamic Rendering in Next.js?",
    answer:
      "Static routes are pre-rendered at build time (or cached on CDN) for instant speed. Dynamic routes render fresh on the server for each incoming request (needed for cookies, auth, or live searchParams).",
  },
  {
    id: 83,
    category: "Caching",
    question: "What automatically makes a route Dynamic?",
    answer:
      "Calling dynamic request APIs like `cookies()`, `headers()`, `connection()`, reading `searchParams`, or using uncached fetches outside a `'use cache'` boundary.",
  },
  {
    id: 84,
    category: "Caching",
    question: "What does `revalidatePath('/blog')` do?",
    answer:
      "Purges the cached data for `/blog` on demand (usually called inside a Server Action or webhook Route Handler after data changes).",
  },
  {
    id: 85,
    category: "Caching",
    question: "What does `revalidateTag('posts', 'max')` do?",
    answer:
      "Invalidates EVERY cached fetch or `'use cache'` function tagged with `'posts'` across the entire app using stale-while-revalidate semantics!",
  },
  {
    id: 86,
    category: "Caching",
    question: "What is ISR (Incremental Static Regeneration)?",
    answer:
      "Updating static pages AFTER build time (either on a time interval like `cacheLife('minutes')` / `next: { revalidate: 60 }` or on-demand via `revalidateTag`/`revalidatePath`) without rebuilding the entire site.",
  },
  {
    id: 87,
    category: "Environment & Config",
    question: "What files can hold environment variables in Next.js?",
    answer:
      "`.env`, `.env.local` (gitignored secrets), `.env.development`, and `.env.production`. Never commit `.env.local` or production secrets to Git!",
  },
  {
    id: 88,
    category: "Environment & Config",
    question: "When are `NEXT_PUBLIC_*` environment variables evaluated?",
    answer:
      "At BUILD time! Changing a `NEXT_PUBLIC_*` variable requires rebuilding the bundle (whereas server-only env vars are read dynamically at runtime).",
  },
  {
    id: 89,
    category: "Environment & Config",
    question: "What is `next.config.ts`?",
    answer:
      "The typed configuration file at the root of your Next.js project for headers, redirects, rewrites, `images.remotePatterns`, `cacheComponents`, `output`, and `poweredByHeader: false`.",
  },
  {
    id: 90,
    category: "Environment & Config",
    question: "What is the difference between a Redirect and a Rewrite in `next.config.ts`?",
    answer:
      "A Redirect sends HTTP 307/308 and changes the browser's URL bar. A Rewrite proxies the destination invisibly while keeping the original URL in the browser bar.",
  },
  {
    id: 91,
    category: "Environment & Config",
    question: "Why should you set `poweredByHeader: false` in `next.config.ts`?",
    answer:
      "It removes the `X-Powered-By: Next.js` response header to reduce unnecessary framework fingerprinting.",
  },
  {
    id: 92,
    category: "Environment & Config",
    question: "What is `reactStrictMode: true` in `next.config.ts`?",
    answer:
      "Development-only safety check that double-invokes renders and effects to help you catch impure renders, missing effect cleanups, and race conditions early.",
  },
  {
    id: 93,
    category: "Build & Tooling",
    question: "What is Turbopack?",
    answer:
      "Next.js's incremental Rust-based bundler that replaces Webpack for dramatically faster local dev server startup, HMR, and production builds.",
  },
  {
    id: 94,
    category: "Build & Tooling",
    question: "Why must you NEVER run `next dev` in production?",
    answer:
      "`next dev` includes slow on-demand compilation, unminified bundles, verbose error stack traces, and lacks production optimizations/security hardening. Always run `next build` then `next start`.",
  },
  {
    id: 95,
    category: "Build & Tooling",
    question: "What do the `○`, `●`, and `ƒ` symbols in `next build` output mean?",
    answer:
      "`○` = Static prerendered HTML, `●` = SSG prerendered via `generateStaticParams`, and `ƒ` = Dynamic server-rendered on demand per request.",
  },
  {
    id: 96,
    category: "Build & Tooling",
    question: "What does `next-env.d.ts` do?",
    answer:
      "Auto-generated TypeScript declaration file that ensures Next.js types (images, CSS imports, route types) are picked up by `tsc`. Don't edit it manually.",
  },
  {
    id: 97,
    category: "Security",
    question: "What is `dangerouslySetInnerHTML` and why is it dangerous in Next.js?",
    answer:
      "It injects raw HTML strings into the DOM, opening Cross-Site Scripting (XSS) vulnerabilities. Avoid it, or strictly sanitize with DOMPurify and allowlisted tags.",
  },
  {
    id: 98,
    category: "Security",
    question: "How do you safely embed JSON-LD structured data in a `<script type='application/ld+json'>` tag?",
    answer:
      "Escape `<` characters (`JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')`) so user-supplied text can never break out of the `<script>` tag to run XSS!",
  },
  {
    id: 99,
    category: "Security",
    question: "What is an Open Redirect vulnerability in Next.js login flows?",
    answer:
      "Redirecting to `?next=https://evil.com` directly after login! Always validate that redirect targets start with a single `/` (relative path) and never `//evil.com`.",
  },
  {
    id: 100,
    category: "Fundamentals",
    question: "How does `next/link` handle external URLs like `https://example.com`?",
    answer:
      "It renders a standard anchor without prefetching; for external links that open in a new tab, always include `target='_blank' rel='noopener noreferrer'`.",
  },
];
