export interface LessonSection {
  readonly heading: string;
  readonly plainEnglish: string;
  readonly code?: string;
  readonly gotcha?: string;
}

export interface NextLesson {
  readonly number: number;
  readonly slug: string;
  readonly title: string;
  readonly subtitle: string;
  readonly mentalModel: string;
  readonly sections: readonly LessonSection[];
  readonly takeaways: readonly string[];
}

export const lessonsPart1: readonly NextLesson[] = [
  {
    number: 1,
    slug: "app-router-foundations",
    title: "Mental Model & App Router Foundations",
    subtitle: "How Next.js turns folders into URLs, layouts, loading states, and full-stack routes.",
    mentalModel:
      "React alone is a UI library that draws components. Next.js is a full-stack React framework: it gives you a file-system router, server rendering, streaming, API endpoints, caching, image/font optimization, and production builds out of the box.",
    sections: [
      {
        heading: "1. Folders = URLs, Special Files = Behavior",
        plainEnglish:
          "Inside `src/app/`, every folder represents a URL segment. A folder is NOT publicly reachable until you drop a `page.tsx` (for UI) or `route.ts` (for an API) inside it. That means you can safely colocate helper files, components, and tests right next to your pages!",
        code: `src/app/
  layout.tsx        // Root shell (<html> + <body>) — wraps EVERY page
  page.tsx          // Matches "/"
  loading.tsx       // Instant Suspense fallback while page loads
  error.tsx         // Error boundary ("use client") for crashes
  not-found.tsx     // Custom 404 screen
  (marketing)/      // Route Group: organizes files WITHOUT changing URL!
    about/page.tsx  // Matches "/about" (NOT "/marketing/about")
  _components/      // Private folder: ignored by the router`,
        gotcha:
          "Never put BOTH `page.tsx` and `route.ts` in the exact same folder — Next.js wouldn't know whether to serve HTML UI or an API response!",
      },
      {
        heading: "2. `layout.tsx` vs `template.tsx`",
        plainEnglish:
          "A `layout.tsx` stays mounted and preserves React state (like a sidebar search input or scroll position) when you navigate between sibling pages. A `template.tsx` looks identical, EXCEPT it unmounts and creates a brand-new instance on every navigation (useful for enter animations or per-page analytics).",
        code: `// src/app/dashboard/layout.tsx
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[240px_1fr]">
      <aside>Persistent Sidebar</aside>
      <main>{children}</main>
    </div>
  );
}`,
        gotcha:
          "Because layouts do NOT re-render on every child route change, NEVER rely on a layout alone as your authentication gate!",
      },
      {
        heading: "3. App Router vs Legacy Pages Router",
        plainEnglish:
          "Modern Next.js uses the App Router (`app/`), which supports React Server Components, nested layouts, streaming Suspense, Server Actions, and `'use cache'`. Older projects may still use the Pages Router (`pages/` with `getServerSideProps`/`getStaticProps`), which you'll still see in interviews (covered in Lesson 12).",
      },
    ],
    takeaways: [
      "Only `page.tsx` or `route.ts` makes a folder publicly routable.",
      "Use `(group)` folders to share layouts without changing URLs, and `_private` folders to opt out of routing.",
      "Layouts persist across navigations; templates remount on every navigation.",
    ],
  },
  {
    number: 2,
    slug: "dynamic-parallel-intercepting-routes",
    title: "Dynamic, Parallel & Intercepting Routes",
    subtitle: "Handling variable URLs, multi-slot dashboards, and Instagram-style route modals.",
    mentalModel:
      "Square brackets `[slug]` act like URL blanks that Next.js fills in for you. Notice the major Next.js 15/16 rule: `params` and `searchParams` are now Promises — you MUST `await` them!",
    sections: [
      {
        heading: "1. Dynamic Segments (`[slug]`, `[...slug]`, `[[...slug]]`)",
        plainEnglish:
          "- `[slug]` matches ONE segment (`/lessons/routing`).\n- `[...slug]` (Catch-all) matches 1+ segments (`/docs/a/b/c` -> `['a', 'b', 'c']`).\n- `[[...slug]]` (Optional catch-all) ALSO matches the bare root (`/docs` -> `undefined`).",
        code: `// src/app/lessons/[slug]/page.tsx
export default async function LessonPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { slug } = await params;
  const { tab } = await searchParams;
  return <h1>Lesson: {slug} (tab: {tab ?? "guide"})</h1>;
}`,
        gotcha:
          "In Next.js 15+, reading `params.slug` synchronously without `await` is removed/deprecated. Always type `params` as `Promise<...>` and `await` it!",
      },
      {
        heading: "2. Pre-building Dynamic Pages with `generateStaticParams`",
        plainEnglish:
          "Return an array of known parameter objects (like every lesson slug or blog post ID) so Next.js pre-renders those pages at build time for instant loads — just like this very Learning Hub does for `/lessons/[slug]`!",
        code: `export function generateStaticParams() {
  return [{ slug: "app-router-foundations" }, { slug: "caching-and-revalidation" }];
}`,
      },
      {
        heading: "3. Parallel Routes (`@slot`) & Intercepting Routes (`(.)`)",
        plainEnglish:
          "- **Parallel Routes (`@analytics`, `@team`)** render multiple independent pages side-by-side inside one layout, each with its own `loading.tsx` and `error.tsx`. Always add a `default.tsx` fallback for unmatched slots on hard refresh!\n- **Intercepting Routes (`(.)photo`)** let clicking a photo open a modal over the current page (soft navigation) while keeping a real shareable URL `/photo/42` that opens the full page on refresh!",
      },
    ],
    takeaways: [
      "`params` and `searchParams` are Promises in Next.js 15/16 — always `await` them.",
      "`generateStaticParams` pre-renders dynamic segments at build time.",
      "Combine `@modal` (Parallel Route) + `(.)item/[id]` (Intercepting Route) + `default.tsx` for URL-backed modals.",
    ],
  },
  {
    number: 3,
    slug: "navigation-and-routing-hooks",
    title: "Navigation, Prefetching & Routing Hooks",
    subtitle: "Instant client transitions, URL state, and server redirects.",
    mentalModel:
      "Think of `<Link>` as a teleport beam: instead of downloading the entire page from scratch like a plain `<a>` tag, Next.js prefetches the destination route in the background and swaps ONLY the changed segments while keeping shared layouts alive!",
    sections: [
      {
        heading: "1. `<Link>` & Automatic Prefetching",
        plainEnglish:
          "Always use `import Link from 'next/link'` for internal navigation. In production, Next.js prefetches visible `<Link>` destinations in the viewport so clicking feels instantaneous.",
        code: `import Link from "next/link";

<Link href="/lessons/server-vs-client-components" prefetch={true}>
  Read Server vs Client Components
</Link>`,
      },
      {
        heading: "2. Client Navigation Hooks (`next/navigation`)",
        plainEnglish:
          "Inside Client Components (`'use client'`), import hooks from `'next/navigation'` (NEVER `'next/router'`, which is Pages Router only!):\n- `useRouter()` -> `router.push('/url')`, `router.replace('/url')`, `router.refresh()` (re-fetches Server Components without losing client state!)\n- `usePathname()` -> current path like `'/lessons/routing'`\n- `useSearchParams()` -> read `?q=hooks&page=2`\n- `useParams()` -> read dynamic route params in a client child",
        gotcha:
          "Wrap Client Components that call `useSearchParams()` inside a `<Suspense>` boundary on statically rendered pages, or `next build` will warn/fail!",
      },
      {
        heading: "3. Server-Side `redirect()`, `permanentRedirect()`, and `notFound()`",
        plainEnglish:
          "In Server Components, Server Actions, and Route Handlers, call `redirect('/login')` (307/303 temporary), `permanentRedirect('/new-url')` (308 permanent), or `notFound()` (renders the closest `not-found.tsx` with HTTP 404).",
        gotcha:
          "`redirect()` and `notFound()` work by throwing a special internal Next.js error — NEVER call them inside a `try { ... } catch {}` block or your `catch` will swallow the redirect!",
      },
    ],
    takeaways: [
      "Always import navigation hooks from `next/navigation` in App Router.",
      "`router.refresh()` re-runs Server Components on the current route without wiping Client Component state.",
      "Never wrap `redirect()` or `notFound()` inside `try/catch`.",
    ],
  },
  {
    number: 4,
    slug: "server-vs-client-components",
    title: "Server Components vs Client Components (RSC)",
    subtitle: "The single most important concept in modern Next.js.",
    mentalModel:
      "Every component in `app/` is a **Server Component by default**. Think of Server Components as the kitchen (direct DB access, API keys, heavy libraries — ZERO JavaScript shipped to the customer's browser!) and Client Components (`'use client'`) as the interactive buttons on the table (clicks, typing, `useState`, `useEffect`).",
    sections: [
      {
        heading: "1. When to Use Which?",
        plainEnglish:
          "- **Server Component (default):** Fetching data, reading secrets/env vars, querying databases, rendering Markdown/syntax highlighting, keeping bundle size tiny.\n- **Client Component (`'use client'` at line 1):** Event listeners (`onClick`, `onChange`), React hooks (`useState`, `useEffect`, `useActionState`), browser APIs (`window`, `localStorage`, `IntersectionObserver`).",
        code: `// Server Component (NO directive needed!)
import "server-only"; // Guarantees this module can NEVER leak to browser
import { InteractiveLikeButton } from "./InteractiveLikeButton";

export default async function ArticlePage() {
  const post = await getPostFromDb(); // Runs ONLY on the server!
  return (
    <article>
      <h1>{post.title}</h1>
      {/* Pass ONLY serializable plain data across the boundary! */}
      <InteractiveLikeButton postId={post.id} initialLikes={post.likes} />
    </article>
  );
}`,
        gotcha:
          "Client Components STILL pre-render HTML on the server for the initial page load (SSR) and then hydrate in the browser! `'use client'` does NOT mean 'never runs on the server'.",
      },
      {
        heading: "2. The Composition Pattern (Server INSIDE Client!)",
        plainEnglish:
          "You CANNOT directly `import` a Server Component inside a `'use client'` file. Instead, pass the Server Component as `children` (or a prop) from a parent Server Component — it stays 100% on the server!",
        code: `// ParentServer.tsx (Server Component)
<ClientModal>
  <HeavyServerReport /> {/* Runs on the server, rendered inside ClientModal! */}
</ClientModal>`,
      },
      {
        heading: "3. Serialization & Preventing Secret Leaks",
        plainEnglish:
          "Props passed from a Server Component to a Client Component travel over the network in the **RSC Payload** (visible in browser DevTools!). You can pass strings, numbers, plain objects, arrays, Dates, and Promises — NEVER functions (except Server Actions) or class instances, and NEVER pass full database rows containing password hashes or private tokens!",
      },
    ],
    takeaways: [
      "Push `'use client'` as far down the component tree (leaves) as possible.",
      "Use `import 'server-only'` in database/auth modules so accidental client imports fail the build.",
      "Pass Server Components into Client Components via `children` props.",
    ],
  },
  {
    number: 5,
    slug: "data-fetching-and-streaming",
    title: "Data Fetching, Streaming & Suspense",
    subtitle: "Fetching in parallel, eliminating waterfalls, and streaming slow UI smoothly.",
    mentalModel:
      "Instead of making users stare at a blank white screen while the slowest database query finishes, Next.js streams your page in chunks: the navbar and fast content appear in 50ms, while slow widgets show skeletons and pop in the instant they resolve!",
    sections: [
      {
        heading: "1. Avoid Request Waterfalls with `Promise.all`",
        plainEnglish:
          "Writing two `await` lines back-to-back runs them one after another (slow waterfall). Start independent fetches at the same time with `Promise.all`!",
        code: `// SLOW (sequential waterfall: 300ms + 300ms = 600ms)
// const user = await getUser(id);
// const orders = await getOrders(id);

// FAST (parallel: max(300ms, 300ms) = 300ms)
const [user, orders] = await Promise.all([getUser(id), getOrders(id)]);`,
      },
      {
        heading: "2. Streaming with `loading.tsx` and `<Suspense>`",
        plainEnglish:
          "`loading.tsx` wraps the entire `page.tsx` in a `<Suspense>` boundary automatically. For even better UX, wrap ONLY the slow sub-component in `<Suspense fallback={<Skeleton />}>` so the rest of the page renders immediately!",
        code: `import { Suspense } from "react";

export default function DashboardPage() {
  return (
    <section>
      <h1>Instant Header</h1>
      <Suspense fallback={<p>Loading revenue chart...</p>}>
        <SlowRevenueChart />
      </Suspense>
    </section>
  );
}`,
      },
      {
        heading: "3. Request Memoization (`React.cache`) & Post-Response `after()`",
        plainEnglish:
          "- Wrap database helpers (like `getCurrentUser`) in `cache()` from `'react'` so calling it in both `layout.tsx` and `page.tsx` during the SAME request only hits the database ONCE!\n- Use `after()` from `'next/server'` to schedule non-blocking work (like logging analytics) AFTER the response has already been sent to the user.",
      },
    ],
    takeaways: [
      "Use `Promise.all` for independent fetches to eliminate waterfalls.",
      "Use fine-grained `<Suspense>` boundaries so fast content renders immediately.",
      "Use React `cache()` to deduplicate identical DB/auth reads within a single request.",
    ],
  },
  {
    number: 6,
    slug: "caching-and-revalidation",
    title: "Caching, `'use cache'` & Revalidation",
    subtitle: "Next.js 15/16 explicit opt-in caching, Cache Components (PPR), and fresh data.",
    mentalModel:
      "In older Next.js 14, almost everything was cached by default (which surprised developers with stale data). In **Next.js 15 & 16**, caching is **EXPLICIT and OPT-IN**: dynamic by default, and when you want blazing-fast caching you explicitly opt in with `'use cache'` (or `fetch(..., { cache: 'force-cache' })`) and invalidate precisely with tags!",
    sections: [
      {
        heading: "1. Static vs Dynamic Rendering & Partial Prerendering (Cache Components)",
        plainEnglish:
          "- **Static:** Rendered at build time (or revalidated periodically) — served instantly from CDN.\n- **Dynamic:** Rendered fresh per request (triggered automatically when you call `cookies()`, `headers()`, `connection()`, or read `searchParams`).\n- **Cache Components (`cacheComponents: true` / PPR):** Combines BOTH in one route! Next.js serves an instant static shell while streaming dynamic `<Suspense>` holes (like a user's cart badge) in parallel.",
      },
      {
        heading: "2. The `'use cache'` Directive + `cacheLife` + `cacheTag`",
        plainEnglish:
          "Mark a function, component, or whole file with `'use cache'` to cache its output cleanly (works for database queries AND `fetch`!). Control freshness with `cacheLife('hours')` and label it with `cacheTag('products')`.",
        code: `import { cacheLife, cacheTag } from "next/cache";

export async function getFeaturedProducts() {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  return db.product.findMany({ where: { featured: true } });
}`,
        gotcha:
          "NEVER cache user-specific private data in a shared public cache! Per-user data must stay dynamic (or use `'use cache: private'` where supported and appropriate).",
      },
      {
        heading: "3. On-Demand Invalidation: `revalidatePath`, `revalidateTag`, `updateTag`",
        plainEnglish:
          "- `revalidatePath('/lessons')` — invalidates cached data for that route path.\n- `revalidateTag('products', 'max')` — stale-while-revalidate invalidation for everything tagged `'products'`.\n- `updateTag('products')` (inside Server Actions, Next.js 16) — immediate read-your-own-writes expiration so the user sees their own edit right away!",
      },
    ],
    takeaways: [
      "Next.js 15/16 is dynamic/uncached by default — opt into caching explicitly.",
      "`'use cache'` works on database queries too, not just `fetch()`.",
      "Use `updateTag()` / `revalidateTag()` / `revalidatePath()` right after mutations.",
    ],
  },
];
