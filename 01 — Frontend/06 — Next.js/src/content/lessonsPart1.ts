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
      "File-system routing in the app directory: segments, special files, layouts, templates, and the Pages Router boundary.",
    mentalModel:
      "Directories under app define URL segments, and special files define the behavior of each segment. A segment becomes publicly accessible when it contains a page file or a route file. Layouts persist across navigation, templates remount when their segment changes, and route groups and private folders organize code without adding URL segments.",
    sections: [
      {
        heading: "1. Route segments and special files",
        plainEnglish:
          "Each directory under app maps to a URL segment. A directory is not routable until it contains a page file for UI or a route file for an HTTP endpoint. Other files in the directory are not exposed as routes, so components and tests can be colocated with the route. The root layout is required and renders the html and body elements. The structure below lists the conventions covered in this module.",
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
          "A segment cannot contain both page.tsx and route.ts. The conventions conflict, and the build reports the conflict.",
      },
      {
        heading: "2. Layouts and templates",
        plainEnglish:
          "A layout is shared UI that wraps a segment and its children. During client-side navigation within its subtree, a layout remains mounted, keeps client state, and does not rerender. A template also wraps a segment, but it is keyed by the route segment; it remounts when that segment or its dynamic parameters change, and client state inside it resets. Navigations within deeper segments do not remount a higher-level template. A layout suits persistent navigation; a template suits state or effects that should reset on navigation.",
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
          "A layout does not rerender between child routes, so a check in the layout does not re-evaluate for every child page. Authorization belongs in the data access layer or in the page that reads the data.",
      },
      {
        heading: "3. App Router and Pages Router",
        plainEnglish:
          "The App Router uses the app directory and provides React Server Components, nested layouts, streaming, and Server Actions. The Pages Router uses the pages directory and data-fetching functions such as getStaticProps, getServerSideProps, and getStaticPaths. Both routers can coexist during a migration, and the Pages Router remains supported for existing applications.",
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
      "A directory is routable only when it contains a page file or a route file.",
      "Layouts persist across navigation; templates remount and reset client state.",
      "Route groups omit their folder from the URL, and private folders are excluded from routing.",
    ],
  },
  {
    number: 2,
    slug: "dynamic-parallel-intercepting-routes",
    title: "Dynamic, Parallel & Intercepting Routes",
    subtitle:
      "Dynamic segments, catch-all segments, build-time prerendering, parallel slots, and intercepting routes.",
    mentalModel:
      "Dynamic segments capture URL path values into the params prop. In Next.js 15 and later, params and searchParams are promises that are read with await in Server Components or with React's use API in Client Components. Parallel routes render named slots inside one layout, and intercepting routes render another route in the current layout while the URL remains the real route.",
    sections: [
      {
        heading: "1. Dynamic and catch-all segments",
        plainEnglish:
          "Dynamic segments use square brackets in the directory name.\n- [slug] matches one segment. The URL /lessons/routing passes { slug: 'routing' }.\n- [...slug] matches one or more segments. The URL /docs/a/b passes { slug: ['a', 'b'] }.\n- [[...slug]] also matches the parent path. The URL /docs passes { slug: undefined }.\nThe params prop is a promise in Next.js 15 and later. A Server Component awaits it; a Client Component page can unwrap it with React's use API or read it with useParams.",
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
          "Accessing params synchronously is deprecated. Type params as a promise and await it.",
      },
      {
        heading: "2. Prerendering with generateStaticParams",
        plainEnglish:
          "generateStaticParams returns the parameter combinations that are prerendered at build time. Each returned object produces one static page. Parameters that are not returned are rendered on demand by default. With Cache Components enabled, the function is required to return at least one parameter, and an empty array is a build error.",
        code: `export function generateStaticParams() {
  return [{ slug: "app-router-foundations" }, { slug: "caching-and-revalidation" }];
}`,
        gotcha:
          "A prerendered page runs during the build, so every data source it reads is reachable from the build environment.",
      },
      {
        heading: "3. Parallel and intercepting routes",
        plainEnglish:
          "A parallel route is a named slot written as @folder. The slot is passed to the parent layout as a prop and does not affect the URL. Each slot can define its own loading and error UI. A named slot that can be unmatched requires a default file; the build fails when one is missing. An intercepting route renders another route inside the current layout, which is the mechanism used for URL-backed modals. The (.) convention matches the same level, (..) one level above, and (...) the app root. On a direct visit or refresh, the full route renders instead of the intercepted version.",
        gotcha:
          "A parallel slot renders on the server even when the layout does not render it. A conditional layout that selects one slot does not prevent the other slot from running its data access, so each slot enforces its own authorization.",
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
      "params and searchParams are promises in Next.js 15 and later.",
      "generateStaticParams lists the parameter values prerendered at build time.",
      "A named parallel slot that can be unmatched requires a default file.",
      "An intercepting route renders a route in the current layout while the URL remains that route.",
    ],
  },
  {
    number: 3,
    slug: "navigation-and-routing-hooks",
    title: "Navigation, Prefetching & Routing Hooks",
    subtitle:
      "Client-side navigation with Link, App Router hooks, and server redirects.",
    mentalModel:
      "The Link component renders an anchor element and enables client-side navigation. In production, it prefetches destinations as they enter the viewport. Navigation hooks are imported from next/navigation and are available in Client Components. Server rendering produces redirects and not-found responses with redirect, permanentRedirect, and notFound.",
    sections: [
      {
        heading: "1. Link and prefetching",
        plainEnglish:
          "Link renders an anchor element and performs client-side navigation for internal routes. Prefetching is enabled only in production and begins when a link enters the viewport. The default behavior depends on the destination: a static route is prefetched in full, while a dynamic route is prefetched down to the nearest loading boundary. prefetch={true} requests the full route for both static and dynamic destinations.",
        code: `import Link from "next/link";

<Link href="/lessons/server-vs-client-components" prefetch={true}>
  Read Server vs Client Components
</Link>`,
        gotcha:
          "Prefetching can request a link destination before a click, so a Link should not point to a Route Handler or a download with side effects. Use a plain anchor element for those targets.",
      },
      {
        heading: "2. Navigation hooks",
        plainEnglish:
          "Client Components import navigation hooks from next/navigation. useRouter returns push, replace, refresh, and back. refresh re-fetches the current route's server payload and merges the result without discarding unaffected client state. usePathname returns the current pathname. useSearchParams returns a read-only URLSearchParams. useParams returns the dynamic parameters for the current route.",
        gotcha:
          "On a statically rendered route, a Client Component that calls useSearchParams is client-rendered up to the nearest Suspense boundary. Without that boundary, a production build fails. The development server renders routes on demand, so the same code can appear to work during development.",
      },
      {
        heading: "3. redirect, permanentRedirect, and notFound",
        plainEnglish:
          "redirect sends a temporary redirect. It responds with 307 in Server Components and Route Handlers, and with 303 for progressive-enhancement form submissions in Server Actions; when JavaScript is available, a Server Action performs a client-side navigation instead. permanentRedirect responds with 308. notFound renders the closest not-found file and responds with 404. All three are control-flow calls that do not return a value.",
        gotcha:
          "redirect and notFound signal by throwing. A catch block that swallows the throw prevents the redirect or not-found response, so both calls are placed outside such blocks.",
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
      "Prefetching runs in production and begins when a link enters the viewport.",
      "App Router navigation hooks are imported from next/navigation.",
      "redirect uses 307, or 303 for progressive-enhancement form submissions; permanentRedirect uses 308.",
      "redirect and notFound are called outside try/catch blocks.",
    ],
  },
  {
    number: 4,
    slug: "server-vs-client-components",
    title: "Server Components vs Client Components (RSC)",
    subtitle:
      "Server Components and Client Components: defaults, the use client boundary, composition, and serialization.",
    mentalModel:
      "Layouts and pages are Server Components by default. The use client directive marks a boundary between the server and client module graphs. Server Components render into an RSC payload, which is used with Client Components to prerender HTML on the initial request; Client Components are then hydrated in the browser.",
    sections: [
      {
        heading: "1. Choosing a component type",
        plainEnglish:
          "Server Components read data from databases and APIs, use secrets, and keep dependencies out of the client bundle. Client Components provide state, event handlers, effects, browser APIs, and custom hooks. The use client directive marks an entry point; the file and the modules it imports are included in the client bundle. Marking interactive leaf components keeps the client bundle small.",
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
          "A Client Component is prerendered to HTML on the initial request and hydrated in the browser. The use client directive does not prevent a component from running on the server.",
      },
      {
        heading: "2. Composition across the boundary",
        plainEnglish:
          "A Client Component cannot import a Server Component, because the import would add the server module to the client module graph. A Server Component can pass another Server Component as a prop, commonly children, to a Client Component. The passed component renders on the server, and its result is carried in the RSC payload.",
        code: `// ParentServer.tsx (Server Component)
<ClientModal>
  <HeavyServerReport /> {/* Rendered on the server inside ClientModal. */}
</ClientModal>`,
      },
      {
        heading: "3. Serialization and server-only modules",
        plainEnglish:
          "Props passed from a Server Component to a Client Component are serialized into the RSC payload, which is part of the initial HTML and is fetched during client navigation. React requires serializable values. Functions are not serializable except Server Actions. A module that imports the server-only package cannot be imported into a Client Component; the build reports an error when it is.",
        gotcha:
          "Props are serialized into the page payload and are readable in the browser. Pass only the fields the Client Component renders instead of a complete database record.",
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
      "Layouts and pages are Server Components by default.",
      "The use client directive marks the boundary between server and client module graphs.",
      "A Server Component can be passed as a prop to a Client Component and still renders on the server.",
      "Props crossing the boundary are serializable values; functions are not serializable except Server Actions.",
    ],
  },
  {
    number: 5,
    slug: "data-fetching-and-streaming",
    title: "Data Fetching, Streaming & Suspense",
    subtitle:
      "Data fetching in Server Components, request waterfalls, and streaming with Suspense.",
    mentalModel:
      "A Server Component can await data directly. A component that awaits blocks its own subtree until the read resolves, while the rest of the page can stream. fetch requests are not cached by default, but identical requests in one render pass are memoized.",
    sections: [
      {
        heading: "1. Sequential and parallel fetching",
        plainEnglish:
          "Awaiting independent requests in sequence makes the total time the sum of the requests. Starting the requests before awaiting them allows them to run in parallel. Promise.all resolves when all requests succeed; if one request rejects, the combined promise rejects. Promise.allSettled returns the outcome of each request, which is useful when one failure should not discard the others.",
        code: `// Sequential: 300 ms + 300 ms = 600 ms
// const user = await getUser(id);
// const orders = await getOrders(id);

// Parallel: max(300 ms, 300 ms) = 300 ms
const [user, orders] = await Promise.all([getUser(id), getOrders(id)]);`,
        gotcha:
          "Layouts and pages render in parallel, but sequential awaits inside one component still serialize. Start independent requests before the first blocking await, or split them into separate components.",
      },
      {
        heading: "2. Streaming with loading and Suspense",
        plainEnglish:
          "A loading file in a segment wraps the page and its children in a Suspense boundary and supplies the fallback. An explicit Suspense boundary streams only the subtree that reads slow data, so the rest of the page renders first. A layout that reads uncached or request data does not fall back to a loading file in the same segment; wrap that access in its own boundary or move it into the page.",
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
          "A Suspense boundary does not opt a component into dynamic rendering. Synchronous work completes during prerendering whether or not the component is wrapped in a boundary.",
      },
      {
        heading: "3. Request memoization and after",
        plainEnglish:
          "React cache memoizes a function for the duration of one request, so a database read used by a layout and a page executes once. fetch requests with identical inputs are memoized automatically within a render pass. The after function schedules work after the response is sent, such as logging or analytics. after is best effort: it is not retried and stops when the request reaches its duration limit.",
        gotcha:
          "after is not a durable job queue. Work that cannot be dropped, such as sending email or recording a payment, belongs in a background job or a queue.",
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
      "Sequential awaits add their durations; parallel requests overlap.",
      "A loading file wraps the page in a Suspense boundary; explicit boundaries stream smaller subtrees.",
      "React cache deduplicates non-fetch reads within one request.",
      "after schedules post-response work but is not durable.",
    ],
  },
  {
    number: 6,
    slug: "caching-and-revalidation",
    title: "Caching, `'use cache'` & Revalidation",
    subtitle:
      "Rendering models, the use cache directive, cache lifetimes, and on-demand revalidation in Next.js 16.",
    mentalModel:
      "Next.js 16 has two caching models. Without Cache Components, fetch requests are uncached by default and caching is an explicit option. With cacheComponents enabled, the use cache directive caches async functions and components, and Partial Prerendering serves a static shell with streamed request-time content. In both models, per-user data is excluded from shared cache entries.",
    sections: [
      {
        heading: "1. Static, dynamic, and Cache Components",
        plainEnglish:
          "A static route is rendered at build time or revalidated on a schedule and served from a cache. A dynamic route is rendered per request. Without Cache Components, reading cookies, headers, connection, or searchParams makes a route dynamic. With Cache Components enabled, a route produces a static shell and streams request-dependent subtrees from Suspense boundaries; a request-dependent read outside a boundary prevents the route from prerendering. This rendering model is Partial Prerendering.",
        gotcha:
          "Cache Components is enabled with cacheComponents: true in next.config.ts. The use cache directive has no effect until the feature is enabled.",
      },
      {
        heading: "2. The use cache directive",
        plainEnglish:
          "use cache marks a function, component, or file as cacheable and requires the marked function or component to be async. The arguments and captured values form the cache key. cacheLife sets the revalidation profile, such as seconds, minutes, hours, days, or max. cacheTag assigns tags for on-demand invalidation. Cached results are serialized as an RSC payload and stored in a per-instance in-memory store by default, which is ephemeral on serverless platforms.",
        code: `import { cacheLife, cacheTag } from "next/cache";

export async function getFeaturedProducts() {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  return db.product.findMany({ where: { featured: true } });
}`,
        gotcha:
          "Per-user data does not belong in a shared cache entry. Read cookies or headers outside the cached scope and pass the values as arguments, or use use cache: private for request-scoped results.",
      },
      {
        heading: "3. Revalidation",
        plainEnglish:
          "revalidatePath invalidates cached data for a route path. revalidateTag marks tagged data stale; the second argument sets how long stale content may be served, and max is the recommended value for stale-while-revalidate. updateTag expires tagged data immediately and is available only in Server Actions, so a user sees their own write immediately after a mutation. The single-argument form of revalidateTag is deprecated.",
        gotcha:
          "A revalidation runs when a request reads the tagged data, not when the invalidation function is called. Pages using the tag revalidate as they are visited rather than all at once.",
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
      "Without Cache Components, fetch is uncached by default; caching is opt-in.",
      "use cache requires cacheComponents and marks async functions, components, or files as cacheable.",
      "cacheLife controls lifetime and cacheTag enables on-demand invalidation.",
      "updateTag is limited to Server Actions; revalidateTag and revalidatePath work in Server Actions and Route Handlers.",
    ],
  },
];
