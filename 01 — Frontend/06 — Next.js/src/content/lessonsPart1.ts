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
    subtitle:
      "How folders inside `app/` turn into URLs, which special filenames add UI or API endpoints, and how layouts differ from templates.",
    mentalModel:
      "Every folder inside `app/` represents a piece of a URL, and Next.js gives a few filenames special jobs (like `page.tsx` for a screen or `route.ts` for an API). A folder only becomes a real URL once it has one of those two files, so you can keep helpers and tests right next to your routes without exposing them.",
    sections: [
      {
        heading: "1. Route segments and special files",
        plainEnglish:
          "Think of `app/` as a map of your website's URLs. A folder like `app/about/` is a route segment (one slice of a URL path), and it stays private until you put either `page.tsx` (a UI screen) or `route.ts` (an HTTP endpoint) inside it.\n\nBecause other files in the folder are ignored by the router, you can colocate components and tests right beside the pages that use them. The root `app/layout.tsx` file is mandatory and renders the outer `<html>` and `<body>` tags for your whole app.\n\nHere are the special filenames you will use most often:",
        code: `src/app/
  layout.tsx        // Root layout: contains <html> and <body>
  page.tsx          // Route for "/"
  loading.tsx       // Suspense fallback for the segment
  error.tsx         // Client Component error boundary for the segment
  not-found.tsx     // UI rendered for notFound() or an unmatched URL
  (marketing)/      // Route group: omitted from the URL
    about/page.tsx  // Route for "/about"
  _components/      // Private folder: excluded from routing`,
        gotcha:
          "Do not put both `page.tsx` and `route.ts` in the same folder. One URL cannot return both a React page and a raw HTTP response at the same time, so the build rejects it.",
      },
      {
        heading: "2. Layouts and templates",
        plainEnglish:
          "A `layout.tsx` wraps a page and its child folders with shared UI, such as a sidebar or top navigation bar. When a user clicks between pages inside that folder, Next.js keeps the layout mounted: it does not rerender, and any React state inside it (like scroll position or a search box value) stays intact.\n\nA `template.tsx` wraps a segment in a similar way, except Next.js creates a fresh instance whenever its segment or dynamic URL parameter changes. That resets client state and re-runs effects on navigation—useful for per-page analytics or enter animations.\n\nNote that navigating inside deeper child folders does not remount a template higher up the tree.",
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
          "Because a layout does not rerender between child pages, an auth check inside `layout.tsx` will not run again on every child navigation. Enforce authorization inside your data-fetching functions or inside each page that reads protected data.",
      },
      {
        heading: "3. App Router and Pages Router",
        plainEnglish:
          "Next.js has two routing systems. The modern **App Router** lives in `app/` and supports React Server Components, nested layouts, streaming, and Server Actions.\n\nThe older **Pages Router** lives in `pages/` and uses functions like `getStaticProps`, `getServerSideProps`, and `getStaticPaths`. Both routers can live side by side in the same project while you migrate, and the Pages Router remains supported for existing apps.",
      },
      {
        heading: "References",
        plainEnglish:
          "Next.js documentation: Project structure and organization\nhttps://nextjs.org/docs/app/getting-started/project-structure\n\nNext.js documentation: Layouts and pages\nhttps://nextjs.org/docs/app/getting-started/layouts-and-pages\n\nNext.js documentation: template.js\nhttps://nextjs.org/docs/app/api-reference/file-conventions/template\n\nNext.js documentation: Route groups\nhttps://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
      },
      {
        heading: "Review questions",
        plainEnglish:
          "1. Which files make a directory segment publicly routable?\n2. How does a layout differ from a template during client-side navigation?\n3. What is omitted from the URL when a folder name is wrapped in parentheses?\n4. Why is a layout unsuitable as the only authorization check?\n5. What happens when page.tsx and route.ts occupy the same segment?\n6. Which directory does the Pages Router use, and which data-fetching functions does it provide?",
      },
    ],
    takeaways: [
      "A folder under `app/` only becomes a URL when it contains `page.tsx` or `route.ts`.",
      "Layouts stay mounted and preserve state across child navigation; templates remount and reset state.",
      "Parenthesized route groups `(name)` organize files without changing the URL, and `_folder` stays private.",
    ],
  },
  {
    number: 2,
    slug: "dynamic-parallel-intercepting-routes",
    title: "Dynamic, Parallel & Intercepting Routes",
    subtitle:
      "How to match variable URLs like `/lessons/routing`, pre-build known pages, and render multiple slots or URL-backed modals inside one layout.",
    mentalModel:
      "When you do not know every URL name ahead of time, wrap a folder name in square brackets so Next.js captures that URL piece into `params`. In Next.js 15+, both `params` and `searchParams` are Promises—`await` them in Server Components, or unwrap them with React's `use()` in Client Components.",
    sections: [
      {
        heading: "1. Dynamic and catch-all segments",
        plainEnglish:
          "Instead of creating a folder for every blog post or product, put brackets around a folder name to match variable path segments:\n- `[slug]` matches one segment. `/lessons/routing` passes `{ slug: 'routing' }`.\n- `[...slug]` (catch-all) matches one or more segments. `/docs/a/b` passes `{ slug: ['a', 'b'] }`.\n- `[[...slug]]` (optional catch-all) also matches the parent path itself. `/docs` passes `{ slug: undefined }`.\n\nIn Next.js 15 and later, `params` and `searchParams` (the `?key=value` query string) are Promises. A Server Component reads them with `await`. A Client Component page can unwrap them with React's `use()` API or call `useParams()`.",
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
          "Reading `params.slug` synchronously without `await` is deprecated. Always type `params` and `searchParams` as Promises and await them.",
      },
      {
        heading: "2. Prerendering with generateStaticParams",
        plainEnglish:
          "Prerendering means generating HTML ahead of time during `next build` instead of waiting for a visitor's request. Export `generateStaticParams()` to tell Next.js which parameter values you already know.\n\nEach object you return builds one static HTML page. Values you do not return are still allowed—by default, Next.js renders them on demand when someone visits them. If Cache Components is enabled, `generateStaticParams` must return at least one item; an empty array causes a build error.",
        code: `export function generateStaticParams() {
  return [{ slug: "app-router-foundations" }, { slug: "caching-and-revalidation" }];
}`,
        gotcha:
          "Code inside `generateStaticParams` and prerendered pages runs during the build, so any database or API it reads must be reachable from your build environment.",
      },
      {
        heading: "3. Parallel and intercepting routes",
        plainEnglish:
          "A **parallel route** lets one layout display two or more independent pages at the same time (for example, a dashboard feed alongside a notifications panel). Name a folder with an `@` prefix, such as `@analytics`; Next.js passes it to the parent layout as an `analytics` prop without changing the URL.\n\nEach parallel slot can have its own `loading.tsx` and `error.tsx`. If a slot might not match the current URL, add a `default.tsx` fallback file—otherwise the build fails.\n\nAn **intercepting route** lets you show another route inside your current layout while keeping the real destination URL in the address bar. This is how photo galleries open a modal at `/photos/42` on click, yet render the full standalone page on a direct visit or refresh. Use `(.)` for the same folder level, `(..)` for one level up, and `(...)` for the `app/` root.",
        gotcha:
          "Even if a layout conditionally hides a parallel slot in JSX, the server can still render that slot and run its data fetches. Every parallel slot must check its own authorization.",
      },
      {
        heading: "References",
        plainEnglish:
          "Next.js documentation: Dynamic route segments\nhttps://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes\n\nNext.js documentation: generateStaticParams\nhttps://nextjs.org/docs/app/api-reference/functions/generate-static-params\n\nNext.js documentation: Parallel routes\nhttps://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes\n\nNext.js documentation: Intercepting routes\nhttps://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
      },
      {
        heading: "Review questions",
        plainEnglish:
          "1. What value does params contain for a catch-all segment, and how does an optional catch-all differ?\n2. Why is params typed as a promise in Next.js 15 and later?\n3. What does generateStaticParams control at build time?\n4. Which file is required for a named parallel slot that can be unmatched?\n5. What does an intercepting route change, and what does it leave unchanged?\n6. Why can a conditional layout not serve as the authorization boundary for parallel slots?",
      },
    ],
    takeaways: [
      "In Next.js 15+, `params` and `searchParams` are Promises—await them in Server Components.",
      "`generateStaticParams` lists the dynamic parameter combinations to pre-render during `next build`.",
      "Named parallel slots (`@slot`) need a `default.tsx` file when they can be unmatched.",
      "Intercepting routes render a route inside the current layout on soft navigation, and show the full page on refresh.",
    ],
  },
  {
    number: 3,
    slug: "navigation-and-routing-hooks",
    title: "Navigation, Prefetching & Routing Hooks",
    subtitle:
      "Moving users between pages quickly with `<Link>`, reading URL info inside Client Components, and redirecting from the server.",
    mentalModel:
      "Next.js `<Link>` swaps pages without a full browser reload and quietly downloads upcoming pages in production when a link scrolls into view. Client Components inspect or change the URL with hooks from `next/navigation`, while server code stops rendering and redirects using `redirect()`, `permanentRedirect()`, or `notFound()`.",
    sections: [
      {
        heading: "1. Link and prefetching",
        plainEnglish:
          "Always use `<Link>` from `next/link` for internal pages instead of a plain `<a>` tag. It renders a normal anchor element for accessibility and SEO, but intercepts clicks to navigate smoothly on the client.\n\nIn production builds, `<Link>` prefetches (downloads in the background) the target page as soon as the link enters the viewport:\n- **Static routes** are prefetched in full.\n- **Dynamic routes** are prefetched down to the nearest `loading.tsx` boundary.\n- Pass `prefetch={true}` if you want to prefetch the entire route either way.",
        code: `import Link from "next/link";

<Link href="/lessons/server-vs-client-components" prefetch={true}>
  Read Server vs Client Components
</Link>`,
        gotcha:
          "Because prefetching runs before the user clicks, never point `<Link>` at a Route Handler or download URL that triggers a side effect (like logging out or deleting a record). Use a plain `<a>` tag or a button calling an action instead.",
      },
      {
        heading: "2. Navigation hooks",
        plainEnglish:
          "Inside Client Components, import routing hooks from `next/navigation` (not the older `next/router`):\n- `useRouter()` gives you `push`, `replace`, `refresh`, and `back`. Calling `router.refresh()` re-fetches fresh server data for the current page without throwing away unrelated client state like open modals or form inputs.\n- `usePathname()` returns the current path, such as `/lessons/routing`.\n- `useSearchParams()` returns a read-only `URLSearchParams` object for query strings like `?tab=quiz`.\n- `useParams()` returns the current dynamic route params.",
        gotcha:
          "On a static route, any Client Component calling `useSearchParams()` must sit inside a `<Suspense>` boundary, or `next build` will fail. `next dev` renders on demand, so you might miss this bug until you build for production.",
      },
      {
        heading: "3. redirect, permanentRedirect, and notFound",
        plainEnglish:
          "When server code needs to send the visitor somewhere else or show a 404 screen, call one of three helper functions:\n- `redirect('/login')` sends a temporary redirect (HTTP `307` in Server Components and Route Handlers, or `303` for non-JS form submissions in Server Actions). When JavaScript is enabled, a Server Action redirects smoothly on the client.\n- `permanentRedirect('/new-url')` sends a permanent HTTP `308` redirect.\n- `notFound()` stops rendering, returns HTTP `404`, and shows the closest `not-found.tsx` file.\n\nNone of these helpers return a value—they halt execution right where you call them.",
        gotcha:
          "Under the hood, `redirect()` and `notFound()` work by throwing a special internal error. If you wrap them in a `try/catch` block, your `catch` swallows the redirect and breaks it. Keep them outside `try/catch`.",
      },
      {
        heading: "References",
        plainEnglish:
          "Next.js documentation: Linking and navigating\nhttps://nextjs.org/docs/app/getting-started/linking-and-navigating\n\nNext.js documentation: Link component\nhttps://nextjs.org/docs/app/api-reference/components/link\n\nNext.js documentation: useSearchParams\nhttps://nextjs.org/docs/app/api-reference/functions/use-search-params\n\nNext.js documentation: redirect\nhttps://nextjs.org/docs/app/api-reference/functions/redirect\n\nNext.js documentation: notFound\nhttps://nextjs.org/docs/app/api-reference/functions/not-found",
      },
      {
        heading: "Review questions",
        plainEnglish:
          "1. When does Link prefetching run, and what does the default prefetch cover for a dynamic route?\n2. Which module exports the App Router navigation hooks?\n3. What does router.refresh preserve, and what does it re-fetch?\n4. Which status codes do redirect and permanentRedirect return?\n5. Why is useSearchParams wrapped in a Suspense boundary on a statically rendered route?\n6. Why do redirect and notFound belong outside a try/catch block?",
      },
    ],
    takeaways: [
      "`<Link>` prefetches internal routes in production as soon as they scroll into view.",
      "Import App Router navigation hooks from `next/navigation` in Client Components.",
      "`redirect` returns 307 (or 303 for progressive-enhancement forms); `permanentRedirect` returns 308.",
      "Call `redirect()` and `notFound()` outside `try/catch` blocks so they are not accidentally swallowed.",
    ],
  },
  {
    number: 4,
    slug: "server-vs-client-components",
    title: "Server Components vs Client Components (RSC)",
    subtitle:
      "Deciding what runs only on the server versus what ships to the browser, and passing data safely between the two.",
    mentalModel:
      "Every layout and page in `app/` is a Server Component by default—it runs on the server and sends zero JavaScript for itself to the browser. Add `\"use client\"` at the top of a file only when you need interactivity (clicks, state, effects, or browser APIs); that directive draws the boundary between server-only code and the browser bundle.",
    sections: [
      {
        heading: "1. Choosing a component type",
        plainEnglish:
          "Server Components run strictly on the server, so they can talk straight to databases, read private API keys, and use large libraries without adding bytes to the browser download.\n\nClient Components handle anything interactive: `useState`, `useEffect`, click handlers, browser APIs like `localStorage`, and custom hooks. Adding `\"use client\"` at the top of a file marks it as an entry point—both that file and everything it imports get bundled for the browser.\n\nTo keep pages fast, push `\"use client\"` as far down the component tree as possible (for example, around a like button rather than the whole article page).",
        code: `// Server Component (no directive required)
import "server-only"; // Build-time guard against client imports
import { InteractiveLikeButton } from "./InteractiveLikeButton";

export default async function ArticlePage() {
  const post = await getPostFromDb(); // Runs on the server
  return (
    <article>
      <h1>{post.title}</h1>
      {/* Props passed to Client Components are serialized. */}
      <InteractiveLikeButton postId={post.id} initialLikes={post.likes} />
    </article>
  );
}`,
        gotcha:
          "Client Components do not skip the server completely. On the first page load, Next.js still pre-renders them to HTML on the server and then hydrates them in the browser (attaching event listeners so buttons become interactive).",
      },
      {
        heading: "2. Composition across the boundary",
        plainEnglish:
          "A Client Component cannot `import` a Server Component directly, because that import would pull server-only code into the browser bundle.\n\nInstead, pass a Server Component into a Client Component as a prop—most often `children`. The Server Component renders on the server first, and Next.js hands the finished UI result (inside the RSC payload, React's compact format for describing rendered UI) to the Client Component.",
        code: `// ParentServer.tsx (Server Component)
<ClientModal>
  <HeavyServerReport /> {/* Rendered on the server inside ClientModal. */}
</ClientModal>`,
      },
      {
        heading: "3. Serialization and server-only modules",
        plainEnglish:
          "Every prop passed from a Server Component to a Client Component must be serializable—meaning React can convert it into plain text data (strings, numbers, arrays, plain objects, Dates) to send over the network.\n\nRegular functions cannot cross this boundary because code cannot be turned into JSON; the one exception is a Server Action (`\"use server\"`).\n\nIf you have a helper file that reads secrets or touches the database, add `import \"server-only\"` at the top. If a Client Component accidentally imports it, the build fails immediately instead of leaking server code.",
        gotcha:
          "Props passed to a Client Component appear in the page payload and are readable by anyone inspecting the browser. Pass only the fields the UI needs (like `{ id, title }`), never a full database user row with password hashes or private tokens.",
      },
      {
        heading: "References",
        plainEnglish:
          "Next.js documentation: Server and Client Components\nhttps://nextjs.org/docs/app/getting-started/server-and-client-components\n\nNext.js documentation: use client\nhttps://nextjs.org/docs/app/api-reference/directives/use-client\n\nNext.js documentation: Data security\nhttps://nextjs.org/docs/app/guides/data-security\n\nReact documentation: Server Functions and serializable values\nhttps://react.dev/reference/rsc/use-server#serializable-parameters-and-return-values",
      },
      {
        heading: "Review questions",
        plainEnglish:
          "1. Which component type is the default for layouts and pages?\n2. Which capabilities require a Client Component?\n3. What does the use client directive include in the client bundle?\n4. How can a Server Component be rendered inside a Client Component?\n5. Why are functions not serializable across the server-client boundary, and what is the exception?\n6. What does the server-only package enforce at build time?",
      },
    ],
    takeaways: [
      "Layouts and pages are Server Components by default; keep them on the server whenever possible.",
      "Add `\"use client\"` only to interactive leaf components to keep the browser bundle small.",
      "Pass Server Components as `children` into Client Components instead of importing them there.",
      "Only serializable data crosses from server to client, and never pass sensitive database fields as props.",
    ],
  },
  {
    number: 5,
    slug: "data-fetching-and-streaming",
    title: "Data Fetching, Streaming & Suspense",
    subtitle:
      "How to fetch data directly in Server Components without slow waterfalls, and how to stream slow sections as they finish.",
    mentalModel:
      "Server Components can be `async` and `await` data directly. Any `await` pauses that component until the data arrives, so wrapping slow parts in `<Suspense>` lets the fast shell render immediately and stream the slow bits in when they are ready.",
    sections: [
      {
        heading: "1. Sequential and parallel fetching",
        plainEnglish:
          "A request waterfall happens when you wait for one request to finish before starting the next unrelated one. Two 300 ms queries awaited in a row take 600 ms total.\n\nIf the queries do not depend on each other, start them at the same time so they run in parallel:\n- `Promise.all` finishes when all requests succeed (300 ms total here). If one rejects, the whole `Promise.all` rejects.\n- `Promise.allSettled` waits for every request and tells you which succeeded and which failed—helpful when one broken widget should not take down the whole page.",
        code: `// Sequential: 300 ms + 300 ms = 600 ms
// const user = await getUser(id);
// const orders = await getOrders(id);

// Parallel: max(300 ms, 300 ms) = 300 ms
const [user, orders] = await Promise.all([getUser(id), getOrders(id)]);`,
        gotcha:
          "Layouts and pages fetch in parallel with each other, but two sequential `await` lines inside the same component still wait in line. Kick off independent promises before awaiting them, or split them into sibling components.",
      },
      {
        heading: "2. Streaming with loading and Suspense",
        plainEnglish:
          "Streaming means sending finished HTML parts to the browser right away instead of making the user stare at a blank screen until the slowest query finishes.\n\nAdding a `loading.tsx` file automatically wraps that folder's `page.tsx` and child segments in a React `<Suspense>` boundary, showing your loading UI immediately. For finer control, wrap a single slow component in your own `<Suspense fallback={...}>` so the page header and fast content appear right away.\n\nIf a `layout.tsx` fetches uncached or request-specific data, `loading.tsx` in the same folder will not catch it—wrap that slow work in its own `<Suspense>` or move it into the page.",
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
        gotcha:
          "Wrapping a component in `<Suspense>` does not automatically make a static route dynamic. Synchronous work still runs during prerendering regardless of whether `<Suspense>` wraps it.",
      },
      {
        heading: "3. Request memoization and after",
        plainEnglish:
          "Memoization means remembering a function's result so you do not run the same work twice. Next.js automatically memoizes identical `fetch` calls within a single render pass. For direct database queries or non-`fetch` helpers, wrap them in React's `cache()` so a layout and a page asking for the same user only hit the database once per request.\n\nThe `after()` function schedules lightweight cleanup work (like logging or analytics) to run after the HTTP response has already been sent to the user. It is best-effort: Next.js does not retry it, and it stops if the request hits its maximum runtime limit.",
        gotcha:
          "`after()` is not a reliable job queue. Tasks that must never be lost—like sending receipts or recording payments—belong in a durable background queue.",
      },
      {
        heading: "References",
        plainEnglish:
          "Next.js documentation: Fetching data\nhttps://nextjs.org/docs/app/getting-started/fetching-data\n\nNext.js documentation: loading.js\nhttps://nextjs.org/docs/app/api-reference/file-conventions/loading\n\nNext.js documentation: after\nhttps://nextjs.org/docs/app/api-reference/functions/after\n\nNext.js documentation: Streaming\nhttps://nextjs.org/docs/app/guides/streaming",
      },
      {
        heading: "Review questions",
        plainEnglish:
          "1. Why does a second sequential await increase total latency?\n2. What does Promise.all do when one request rejects?\n3. What does a loading file wrap, and where is its boundary placed in the component hierarchy?\n4. When does a layout fail to use the loading file in the same segment?\n5. Which reads does React cache deduplicate, and for how long?\n6. What guarantee does after not provide?",
      },
    ],
    takeaways: [
      "Sequential awaits add their wait times together; run independent fetches in parallel with `Promise.all`.",
      "`loading.tsx` wraps a whole page segment in `<Suspense>`; use explicit `<Suspense>` for smaller slow widgets.",
      "Wrap non-`fetch` database helpers in React's `cache()` to avoid duplicate queries inside one request.",
      "Use `after()` only for best-effort logging or analytics, never for critical work that cannot fail.",
    ],
  },
  {
    number: 6,
    slug: "caching-and-revalidation",
    title: "Caching, `'use cache'` & Revalidation",
    subtitle:
      "How Next.js 16 decides whether a page is pre-built or rendered per request, how `'use cache'` works, and how to refresh stale data.",
    mentalModel:
      "Next.js 16 supports two caching models. By default (without Cache Components), `fetch` is uncached and you opt into caching explicitly. When you turn on `cacheComponents: true`, you mark async functions or components with `'use cache'`, and Next.js serves a fast static shell while streaming live per-request parts inside `<Suspense>`.",
    sections: [
      {
        heading: "1. Static, dynamic, and Cache Components",
        plainEnglish:
          "A **static route** is rendered ahead of time (at build time or on a refresh schedule) and served straight from cache. A **dynamic route** runs fresh on every request.\n\nWithout Cache Components enabled, reading request-specific data—like `cookies()`, `headers()`, `connection()`, or `searchParams`—automatically switches the whole route to dynamic.\n\nWith `cacheComponents: true`, Next.js uses **Partial Prerendering**: it builds a static shell for the shared UI and streams request-specific parts inside `<Suspense>` boundaries. Any request-specific read left outside `<Suspense>` will stop the route from prerendering.",
        gotcha:
          "The `'use cache'` directive does nothing until you add `cacheComponents: true` in `next.config.ts`.",
      },
      {
        heading: "2. The use cache directive",
        plainEnglish:
          "Putting `\"use cache\"` at the top of an `async` function, component, or file tells Next.js to store and reuse its result. The function's arguments (plus any variables it closes over) form the cache key—different arguments produce separate cached entries.\n\nTwo helpers control that cache entry:\n- `cacheLife('hours')` picks how long the data stays fresh (built-in profiles include `seconds`, `minutes`, `hours`, `days`, and `max`).\n- `cacheTag('products')` labels the entry so you can invalidate it later by name.\n\nBy default, results are stored as an RSC payload in memory inside each server instance, so serverless cold starts clear the cache.",
        code: `import { cacheLife, cacheTag } from "next/cache";

export async function getFeaturedProducts() {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  return db.product.findMany({ where: { featured: true } });
}`,
        gotcha:
          "Never cache user-specific data in a shared cache entry, or one user could see another user's data. Read cookies or headers outside the cached function and pass only the non-sensitive lookup value (like a `teamId`) as an argument—or use `\"use cache: private\"` for request-scoped caching.",
      },
      {
        heading: "3. Revalidation",
        plainEnglish:
          "Revalidation is how you clear old cached data after something changes:\n- `revalidatePath('/products')` marks cached data for a specific URL path as stale.\n- `revalidateTag('products', 'max')` marks every entry with that tag stale. The second argument controls how long stale content can still be served while fresh data regenerates in the background (known as stale-while-revalidate; `'max'` is recommended). The old one-argument version is deprecated.\n- `updateTag('products')` expires the tag immediately so the user sees their own change right away. It only works inside Server Actions.",
        gotcha:
          "Calling `revalidateTag` does not rebuild every page at that instant. Next.js waits and refreshes each page lazily on the next visit that reads that tag.",
      },
      {
        heading: "References",
        plainEnglish:
          "Next.js documentation: Caching\nhttps://nextjs.org/docs/app/getting-started/caching\n\nNext.js documentation: cacheComponents\nhttps://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents\n\nNext.js documentation: use cache\nhttps://nextjs.org/docs/app/api-reference/directives/use-cache\n\nNext.js documentation: revalidateTag\nhttps://nextjs.org/docs/app/api-reference/functions/revalidateTag\n\nNext.js documentation: updateTag\nhttps://nextjs.org/docs/app/api-reference/functions/updateTag\n\nNext.js documentation: Caching without Cache Components\nhttps://nextjs.org/docs/app/guides/caching-without-cache-components",
      },
      {
        heading: "Review questions",
        plainEnglish:
          "1. What is the default caching behavior of fetch in Next.js 15 and later without Cache Components?\n2. Which configuration flag enables Cache Components?\n3. What forms the cache key for a function marked with use cache?\n4. What do cacheLife and cacheTag control?\n5. How do updateTag and revalidateTag differ in timing and availability?\n6. Why is per-user data excluded from a shared cache entry?",
      },
    ],
    takeaways: [
      "Without Cache Components, `fetch` is uncached by default and caching is opt-in.",
      "`\"use cache\"` requires `cacheComponents: true` and only works on async functions, components, or files.",
      "`cacheLife` sets how long cached data stays fresh; `cacheTag` labels it for targeted invalidation.",
      "`updateTag` expires immediately (Server Actions only); `revalidateTag` and `revalidatePath` also work in Route Handlers.",
    ],
  },
];
