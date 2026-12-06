export interface NextQuizQuestion {
  readonly id: number;
  readonly topic: string;
  readonly prompt: string;
  readonly code?: string;
  readonly options: readonly string[];
  readonly answerIndex: number;
  readonly explanation: string;
}

export interface NextBugChallenge {
  readonly id: number;
  readonly level: string;
  readonly title: string;
  readonly code: string;
  readonly options: readonly string[];
  readonly answerIndex: number;
  readonly explanation: string;
}

export const nextQuizQuestions: readonly NextQuizQuestion[] = [
  {
    id: 1,
    topic: "App Router",
    prompt: "Which file makes a folder inside `src/app/` publicly reachable as a UI page?",
    options: ["page.tsx", "index.tsx", "layout.tsx", "component.tsx"],
    answerIndex: 0,
    explanation:
      "In the App Router, only `page.tsx` (UI) or `route.ts` (API) makes a folder publicly routable. Other files can be safely colocated inside the folder.",
  },
  {
    id: 2,
    topic: "App Router",
    prompt: "What does wrapping a folder name in parentheses like `(marketing)` do?",
    code: "src/app/(marketing)/pricing/page.tsx",
    options: [
      "Organizes routes and shares layouts WITHOUT adding `(marketing)` to the URL (`/pricing`).",
      "Hides the folder completely from the router.",
      "Creates a dynamic catch-all route.",
      "Forces the route to run only on the client.",
    ],
    answerIndex: 0,
    explanation:
      "Route Groups `(folder)` let you group pages or split root layouts cleanly without affecting the public URL path.",
  },
  {
    id: 3,
    topic: "Dynamic Routes",
    prompt: "In Next.js 15 & 16, how must you read `params` and `searchParams` in a Server Component page?",
    code: "export default async function Page({ params }: { params: Promise<{ slug: string }> })",
    options: [
      "`await params` (they are Promises in Next.js 15/16).",
      "Read `params.slug` synchronously without `await`.",
      "Call `useParams()` inside an async Server Component.",
      "Parse `window.location.pathname` on the server.",
    ],
    answerIndex: 0,
    explanation:
      "Next.js 15/16 made request-bound APIs (`params`, `searchParams`, `cookies()`, `headers()`) asynchronous Promises.",
  },
  {
    id: 4,
    topic: "Server vs Client",
    prompt: "By default, every component inside `src/app/` is what kind of component?",
    options: [
      "A React Server Component (zero client JS sent unless a child uses `'use client'`).",
      "A Client Component hydrated in the browser.",
      "An Edge-only static component.",
      "A Web Worker component.",
    ],
    answerIndex: 0,
    explanation:
      "App Router components default to Server Components. You opt into browser interactivity by placing `'use client'` at the top of a file.",
  },
  {
    id: 5,
    topic: "Server vs Client",
    prompt: "Do `'use client'` components STILL render initial HTML on the server during a fresh page load?",
    options: [
      "Yes — they SSR initial HTML for fast first paint, then hydrate in the browser.",
      "No — `'use client'` skips the server completely and renders a blank div.",
      "Only when `output: 'export'` is set.",
      "Only if they have zero hooks.",
    ],
    answerIndex: 0,
    explanation:
      "`'use client'` marks the hydration boundary, NOT 'browser-only'. Client Components still pre-render HTML on the server (so avoid touching `window` directly during render!).",
  },
  {
    id: 6,
    topic: "Composition",
    prompt: "How can you render a Server Component INSIDE a Client Component (like a modal or sidebar toggle)?",
    options: [
      "Pass the Server Component as `children` (or a ReactNode prop) from a parent Server Component.",
      "Import the Server Component directly inside the `'use client'` file.",
      "Convert the Server Component into a JSON string.",
      "It is completely impossible in Next.js.",
    ],
    answerIndex: 0,
    explanation:
      "Direct imports inside a `'use client'` file pull the module into the client bundle, whereas passing `<ServerChild />` as `children` keeps it 100% on the server!",
  },
  {
    id: 7,
    topic: "Layouts",
    prompt: "What is the key difference between `layout.tsx` and `template.tsx`?",
    options: [
      "`layout.tsx` preserves state across sibling navigations; `template.tsx` remounts a fresh instance on every navigation.",
      "`template.tsx` is only for email HTML.",
      "`layout.tsx` cannot fetch data.",
      "`template.tsx` replaces `next.config.ts`.",
    ],
    answerIndex: 0,
    explanation:
      "Use `layout.tsx` by default for persistent chrome/navigation. Use `template.tsx` only when you intentionally want state & effects to reset on every route change.",
  },
  {
    id: 8,
    topic: "Navigation",
    prompt: "Why must you NEVER call `redirect()` or `notFound()` inside a `try { ... } catch {}` block?",
    options: [
      "They work by throwing a special Next.js control-flow error — your `catch` block will accidentally swallow the redirect!",
      "They are async functions that return `false`.",
      "They only work in Client Components.",
      "They mutate `window.location` directly.",
    ],
    answerIndex: 0,
    explanation:
      "Call `redirect()` / `notFound()` AFTER `try/catch` (or rethrow Next.js redirect errors) so Next.js can intercept and execute the redirect or 404.",
  },
  {
    id: 9,
    topic: "Data Fetching",
    prompt: "How do you prevent two independent `await` queries in a Server Component from creating a slow waterfall?",
    options: [
      "Run them concurrently with `Promise.all([getUser(), getOrders()])`.",
      "Put both queries in separate `useEffect` hooks.",
      "Add `'use client'` at the top of the file.",
      "Fetch them through `http://localhost:3000/api/...`.",
    ],
    answerIndex: 0,
    explanation:
      "Sequential `await`s wait for the first query before starting the second. `Promise.all` fires both in parallel!",
  },
  {
    id: 10,
    topic: "Caching (Next.js 15/16)",
    prompt: "What is the default caching behavior for `fetch()` and Route Handlers in Next.js 15/16?",
    options: [
      "Uncached / dynamic by default — you opt into caching explicitly (`'use cache'` or `cache: 'force-cache'`).",
      "Cached forever globally unless you pass `no-store`.",
      "Cached only in `localStorage`.",
      "Always cached for 60 seconds.",
    ],
    answerIndex: 0,
    explanation:
      "Next.js 15/16 switched to explicit opt-in caching so developers are never surprised by stale data.",
  },
  {
    id: 11,
    topic: "Caching (Next.js 16)",
    prompt: "What does the `'use cache'` directive allow you to cache?",
    options: [
      "Files, React components, OR async functions (including direct DB queries!), paired with `cacheLife()` and `cacheTag()`.",
      "Only browser CSS files.",
      "Only client-side `useState` hooks.",
      "Only `proxy.ts` responses.",
    ],
    answerIndex: 0,
    explanation:
      "`'use cache'` unifies caching across routes, components, and server data functions (DB queries, SDK calls, or fetch).",
  },
  {
    id: 12,
    topic: "Server Actions",
    prompt: "What MUST every Server Action (`'use server'`) do before mutating data?",
    options: [
      "Verify authentication & authorization AND validate all incoming arguments at runtime.",
      "Trust TypeScript parameter types because Next.js strips invalid requests.",
      "Skip auth if the button is hidden in the UI.",
      "Run inside `proxy.ts`.",
    ],
    answerIndex: 0,
    explanation:
      "Server Actions compile into public HTTP POST endpoints! Anyone with `curl` can call them directly, so always enforce auth and runtime schema validation.",
  },
  {
    id: 13,
    topic: "Next.js 16 Proxy",
    prompt: "In Next.js 16, what file convention replaced `middleware.ts`?",
    options: [
      "`proxy.ts` (exporting a `proxy(request)` function).",
      "`gateway.ts`",
      "`router.ts`",
      "`edge-auth.ts`",
    ],
    answerIndex: 0,
    explanation:
      "Next.js 16 renamed `middleware.ts` to `proxy.ts` to make its network-boundary role explicit (rewrites, redirects, headers — not full auth/DB logic).",
  },
  {
    id: 14,
    topic: "Security",
    prompt: "Why is checking authentication ONLY in `layout.tsx` or `proxy.ts` a security vulnerability?",
    options: [
      "Layouts don't re-render on every navigation, and `proxy.ts` is only a coarse boundary — real auth MUST be enforced in your Data Access Layer (`server-only`) on every read/write.",
      "Because layouts cannot read cookies.",
      "Because `proxy.ts` runs in the browser.",
      "Because Next.js disables auth in production.",
    ],
    answerIndex: 0,
    explanation:
      "Defense-in-depth (Rule 2.1–2.3): verify session and object ownership inside your `server-only` Data Access Layer for every page, action, and route handler.",
  },
  {
    id: 15,
    topic: "Security",
    prompt: "What happens to any environment variable prefixed with `NEXT_PUBLIC_`?",
    options: [
      "It is statically inlined into the client browser JavaScript bundle — visible to everyone!",
      "It is encrypted automatically with AES-256.",
      "It is only available in `route.ts` files.",
      "It is deleted during `next build`.",
    ],
    answerIndex: 0,
    explanation:
      "NEVER prefix secrets, database URLs, or service-role keys with `NEXT_PUBLIC_`. Only use `NEXT_PUBLIC_` for truly public values like publishable keys.",
  },
  {
    id: 16,
    topic: "Route Handlers",
    prompt: "Why should webhook Route Handlers read `await req.text()` instead of `await req.json()`?",
    options: [
      "HMAC signature verification (Stripe, GitHub, etc.) requires the exact raw byte string before JSON parsing alters whitespace/key order.",
      "`req.json()` is deprecated in Node.js.",
      "`req.text()` automatically validates JSON schemas.",
      "`req.json()` only works on GET requests.",
    ],
    answerIndex: 0,
    explanation:
      "Verify the provider's cryptographic signature against the exact raw `await req.text()` body, then `JSON.parse()` it!",
  },
  {
    id: 17,
    topic: "Runtime",
    prompt: "Do you need `export const runtime = 'edge'` to stream responses or Server-Sent Events (SSE) in Next.js?",
    options: [
      "No! Streaming and SSE work natively on the default Node.js runtime (and Edge runtime is deprecated).",
      "Yes — Node.js cannot stream HTTP chunks.",
      "Only when using Pages Router.",
      "Only if `use client` is enabled.",
    ],
    answerIndex: 0,
    explanation:
      "Stay on the default Node.js runtime: you get full Node APIs, longer durations, and native `ReadableStream`/SSE streaming.",
  },
  {
    id: 18,
    topic: "Error Handling",
    prompt: "Why MUST `error.tsx` include `'use client'` at the top of the file?",
    options: [
      "React Error Boundaries rely on client-side recovery state and interactive `reset()` buttons.",
      "Server errors cannot be caught in JavaScript.",
      "Next.js only supports CSS inside Client Components.",
      "So it can read `process.env.DATABASE_URL`.",
    ],
    answerIndex: 0,
    explanation:
      "React Error Boundaries are inherently client-side boundaries, so `error.tsx` and `global-error.tsx` must be Client Components.",
  },
  {
    id: 19,
    topic: "Optimizations",
    prompt: "How does `next/font/google` improve performance AND privacy?",
    options: [
      "It downloads and self-hosts the font files at build time with automatic fallback metrics — zero runtime requests to Google and zero layout shift!",
      "It embeds fonts as PNG images.",
      "It loads fonts only after the user clicks.",
      "It disables custom fonts on mobile.",
    ],
    answerIndex: 0,
    explanation:
      "`next/font` self-hosts fonts right from your own domain with CSS `size-adjust` fallbacks for zero CLS.",
  },
  {
    id: 20,
    topic: "Deployment",
    prompt: "What does `output: 'standalone'` in `next.config.ts` produce?",
    options: [
      "A minimal self-contained `.next/standalone` folder with only the exact files needed for lean Docker/Node deployments.",
      "A pure static HTML-only site with no Node server.",
      "A React Native mobile bundle.",
      "A Chrome extension.",
    ],
    answerIndex: 0,
    explanation:
      "Standalone output uses Output File Tracing to copy only required dependencies, shrinking Docker images dramatically.",
  },
];

export const nextBugChallenges: readonly NextBugChallenge[] = [
  {
    id: 1,
    level: "Bug 1 — Async Params (Next.js 15/16)",
    title: "Reading `params.slug` synchronously without `await`",
    code: `export default function PostPage({ params }: { params: { slug: string } }) {
  return <h1>{params.slug}</h1>; // Breaks in Next.js 15/16!
}`,
    options: [
      "Make the component `async`, type `params: Promise<{ slug: string }>`, and `const { slug } = await params;`.",
      "Add `'use client'` and read `window.slug`.",
      "Rename `params` to `query`.",
      "Disable TypeScript strict mode.",
    ],
    answerIndex: 0,
    explanation:
      "In Next.js 15 & 16, `params` and `searchParams` are Promises and must be awaited in Server Components.",
  },
  {
    id: 2,
    level: "Bug 2 — Leaked Server Secret",
    title: "Prefixing a database secret with `NEXT_PUBLIC_`",
    code: `// .env.local
NEXT_PUBLIC_STRIPE_SECRET_KEY=sk_live_super_secret`,
    options: [
      "Remove `NEXT_PUBLIC_` -> `STRIPE_SECRET_KEY`, read it ONLY in a `server-only` module, and rotate the exposed key immediately.",
      "Move it to `public/env.json`.",
      "Wrap it in `JSON.stringify` inside a Client Component.",
      "Prefix it with `PUBLIC_` instead.",
    ],
    answerIndex: 0,
    explanation:
      "Anything starting with `NEXT_PUBLIC_` is compiled straight into browser JS. Secrets must stay server-only without `NEXT_PUBLIC_`.",
  },
  {
    id: 3,
    level: "Bug 3 — Swallowed `redirect()`",
    title: "`redirect('/dashboard')` does nothing inside `try/catch`",
    code: `export async function loginAction(fd: FormData) {
  try {
    await verifyLogin(fd);
    redirect("/dashboard"); // Caught by catch block below!
  } catch (err) {
    return { error: "Login failed" };
  }
}`,
    options: [
      "Move `redirect('/dashboard')` OUTSIDE and AFTER the `try/catch` block.",
      "Replace `redirect` with `return '/dashboard'`.",
      "Await `redirect('/dashboard')`.",
      "Delete the `try/catch` and never handle errors.",
    ],
    answerIndex: 0,
    explanation:
      "`redirect()` throws an internal `NEXT_REDIRECT` error. Calling it inside `try/catch` causes `catch` to swallow it and return `'Login failed'`!",
  },
  {
    id: 4,
    level: "Bug 4 — Unauthenticated Server Action",
    title: "Trusting `userId` from a hidden form input",
    code: `"use server";
export async function deleteAccount(formData: FormData) {
  const userId = String(formData.get("userId")); // Anyone can forge this!
  await db.user.delete({ where: { id: userId } });
}`,
    options: [
      "Ignore client-supplied `userId`; get the verified user from `const user = await requireUser()` on the server and scope the delete to `user.id`.",
      "Hide the `<input type='hidden'>` with CSS `display: none`.",
      "Base64-encode `userId` on the client.",
      "Move the check into `layout.tsx`.",
    ],
    answerIndex: 0,
    explanation:
      "Hidden form fields are trivially forged via DevTools or `curl`. Always derive identity and ownership from the server-verified session!",
  },
  {
    id: 5,
    level: "Bug 5 — Server Component Fetching Its Own API",
    title: "Unnecessary loopback HTTP call inside a Server Component",
    code: `export default async function NotesPage() {
  const res = await fetch("http://localhost:3000/api/notes"); // Fails in build & adds latency!
  const data = await res.json();
  return <NotesList notes={data.notes} />;
}`,
    options: [
      "Import and call your server data function directly (`const notes = await listNotes()`).",
      "Hardcode your production domain URL instead of localhost.",
      "Turn the page into `'use client'`.",
      "Add `runtime = 'edge'`.",
    ],
    answerIndex: 0,
    explanation:
      "Server Components already run on the server! Calling your data access function directly avoids network hops and build-time `ECONNREFUSED` failures.",
  },
  {
    id: 6,
    level: "Bug 6 — Full Database Row Leaked to Client",
    title: "Passing an entire `user` DB row into a Client Component",
    code: `const user = await db.user.findUnique({ where: { id } });
return <ProfileCard user={user} />; // Leaks passwordHash & internal tokens in RSC payload!`,
    options: [
      "Select/map a safe DTO with ONLY the fields the UI needs (`{ id: user.id, name: user.name }`) before passing across the client boundary.",
      "Type the prop as `Pick<User, 'name'>` — TypeScript will strip extra fields at runtime.",
      "Use `console.clear()` in the Client Component.",
      "Mark `passwordHash` as `private` in a TypeScript interface.",
    ],
    answerIndex: 0,
    explanation:
      "TypeScript types vanish at runtime! Passing the full object serializes EVERY key into the browser RSC payload. Always map an explicit safe DTO!",
  },
  {
    id: 7,
    level: "Bug 7 — Missing `<Suspense>` Around `useSearchParams()`",
    title: "Static page build fails when a Client Component calls `useSearchParams()`",
    code: `// src/app/search/page.tsx
export default function SearchPage() {
  return <SearchFilters />; // calls useSearchParams() internally!
}`,
    options: [
      "Wrap `<SearchFilters />` in `<Suspense fallback={<p>Loading filters...</p>}>`.",
      "Replace `useSearchParams()` with `window.location.search` during render.",
      "Remove `export default`.",
      "Add `'use server'` to `SearchFilters`.",
    ],
    answerIndex: 0,
    explanation:
      "Reading `useSearchParams()` opts that client subtree into dynamic query params; wrapping it in `<Suspense>` keeps the surrounding shell statically prerenderable!",
  },
  {
    id: 8,
    level: "Bug 8 — Publicly Caching Per-User Data",
    title: "Caching a personalized account dashboard in a shared cache",
    code: `export async function getAccountBilling() {
  "use cache"; // DANGEROUS if it reads cookies/user session!
  return fetchBillingForCurrentUser();
}`,
    options: [
      "Keep per-user data dynamic (remove `'use cache'`) and verify the session per request (or use `Cache-Control: private, no-store` on Route Handlers).",
      "Set `cacheLife('max')` so it's even faster.",
      "Add `revalidatePath('/')` inside the GET request.",
      "Switch to `output: 'export'`.",
    ],
    answerIndex: 0,
    explanation:
      "Never cache private per-user data in a shared public cache — one user's billing info could leak to another user!",
  },
  {
    id: 9,
    level: "Bug 9 — Sequential Waterfall in Server Component",
    title: "Awaiting 3 independent queries one by one",
    code: `const profile = await getProfile(id);
const notifications = await getNotifications(id);
const stats = await getStats(id);`,
    options: [
      "Await them concurrently with `const [profile, notifications, stats] = await Promise.all([...]);` (or split into independent `<Suspense>` streamed components).",
      "Put them inside a `for` loop.",
      "Wrap them in `setTimeout`.",
      "Add `'use client'` so they run in the browser.",
    ],
    answerIndex: 0,
    explanation:
      "Parallelizing independent fetches with `Promise.all` (or streaming independent async child components inside `<Suspense>`) cuts total latency dramatically.",
  },
  {
    id: 10,
    level: "Bug 10 — Wildcard `images.remotePatterns`",
    title: "Allowing any external hostname through Next.js Image Optimizer",
    code: `// next.config.ts
images: {
  remotePatterns: [{ protocol: "https", hostname: "**" }], // Too broad!
}`,
    options: [
      "Restrict `remotePatterns` to your exact trusted CDN hostnames and path prefixes (e.g. `hostname: 'cdn.example.com', pathname: '/uploads/**'`).",
      "Allow `http` as well as `https` for `**`.",
      "Remove `next/image` and disable HTTPS.",
      "Use `dangerouslyAllowSVG: true` everywhere.",
    ],
    answerIndex: 0,
    explanation:
      "Wildcard `hostname: '**'` lets attackers abuse your Next.js image optimizer endpoint as an open proxy / bandwidth drain. Always allowlist exact hosts.",
  },
];
