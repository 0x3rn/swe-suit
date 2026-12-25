import type { NextLesson } from "./lessonsPart1";

export const lessonsPart2: readonly NextLesson[] = [
  {
    number: 7,
    slug: "server-actions-and-mutations",
    title: "Server Actions, Forms & Mutations",
    subtitle:
      "Updating database state directly from React forms with Server Actions, showing pending/error states, and securing every mutation.",
    mentalModel:
      "A Server Action is an `async` function marked with `\"use server\"` that you pass to a `<form action={...}>` or call from a transition. Under the hood, Next.js turns it into a public `POST` endpoint—so treat every Server Action like an API route that checks who is calling, what they own, and whether the input is valid.",
    sections: [
      {
        heading: "1. Defining a Server Action",
        plainEnglish:
          "Add `\"use server\"` at the top of a file (recommended so server mutations stay clearly separated) or at the top of an inline async function body.\n\nEvery Server Action that changes data should follow the same four steps in order:\n- Authenticate: confirm who the user is.\n- Authorize: verify they are allowed to change this specific record.\n- Validate: check untrusted form inputs at runtime.\n- Mutate & revalidate: write the change, call `revalidatePath` or `updateTag`, and return a plain serializable result object.",
        code: `"use server";
import { revalidatePath } from "next/cache";
import { createNote } from "@/lib/notesStore";

export type ActionState = { status: "idle" | "ok" | "error"; message: string };

export async function addNoteAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const result = createNote({
    title: formData.get("title"),
    category: formData.get("category"),
  });
  if (!result.ok) {
    return { status: "error", message: result.error };
  }
  revalidatePath("/labs");
  return { status: "ok", message: "Note saved!" };
}`,
        gotcha:
          "If a Server Action throws an uncaught error, the page jumps to the nearest `error.tsx` boundary. Return expected validation errors as plain objects (like `{ status: 'error', message }`) so the form stays on screen and shows helpful feedback.",
      },
      {
        heading: "2. Forms and action state",
        plainEnglish:
          "React gives Client Components two hooks that pair well with Server Actions:\n- `useActionState(action, initialState)` connects an action to a `<form>`, hands back the latest returned state (great for validation messages), and provides an `isPending` boolean to disable buttons while saving.\n- `useOptimistic` updates the screen immediately with the expected result while the request is in flight, then automatically snaps back if the server fails or does not keep the change.",
        gotcha:
          "From a single browser client, Server Actions run one after another in order—not in parallel. If a user submits twice quickly, the second call waits for the first to finish.",
      },
      {
        heading: "3. Framework protections",
        plainEnglish:
          "Next.js builds in two baseline protections for Server Actions:\n- **Origin check:** It compares the request's `Origin` header against `Host` (or `X-Forwarded-Host`) to block cross-site form posts from other domains. Requests without an `Origin` header bypass this check.\n- **Body size limit:** Request bodies are capped at 1 MB by default. Both `allowedOrigins` and `bodySizeLimit` can be adjusted under `experimental.serverActions` in `next.config.ts`.\n\nNext.js also encrypts action IDs and closed-over variables at build time. If you deploy to multiple servers, set the same `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` across all instances so they can decode each other's actions.",
        gotcha:
          "Built-in protections do not replace authorization. Hiding a button or protecting a page UI never stops someone from sending a `POST` request straight to the action endpoint.",
      },
      {
        heading: "References",
        plainEnglish:
          "Next.js documentation: Mutating data\nhttps://nextjs.org/docs/app/getting-started/mutating-data\n\nNext.js documentation: Server Actions\nhttps://nextjs.org/docs/app/guides/server-actions\n\nNext.js documentation: use server\nhttps://nextjs.org/docs/app/api-reference/directives/use-server\n\nNext.js documentation: serverActions configuration\nhttps://nextjs.org/docs/app/api-reference/config/next-config-js/serverActions",
      },
      {
        heading: "Review questions",
        plainEnglish:
          "1. What does the use server directive mark?\n2. Which four steps does a mutating Server Action perform in order?\n3. What does useActionState return to a form?\n4. What does useOptimistic do when the action finishes without the change?\n5. Why is a rendered form not an authorization boundary?\n6. Which headers does the Server Action origin check compare?\n7. What is the default Server Action request body limit?",
      },
    ],
    takeaways: [
      "Every Server Action is a reachable `POST` endpoint—authenticate, authorize, and validate input inside it.",
      "Return expected validation errors as plain objects; reserve throws for unexpected crashes.",
      "Use `useActionState` for pending flags and error messages in Client Component forms.",
      "Origin matching and the 1 MB cap help against abuse, but never replace real authorization.",
    ],
  },
  {
    number: 8,
    slug: "route-handlers-and-apis",
    title: "Route Handlers (`route.ts`), Cookies & Streaming APIs",
    subtitle:
      "Building REST endpoints, receiving webhooks, reading and setting cookies, and streaming responses from `route.ts`.",
    mentalModel:
      "A Route Handler (`route.ts`) lets you build custom HTTP endpoints right inside `app/` using standard Web `Request` and `Response` objects (plus Next.js conveniences `NextRequest` and `NextResponse`). They sit outside layouts and client-side navigation, and they are uncached by default.",
    sections: [
      {
        heading: "1. Route files and HTTP methods",
        plainEnglish:
          "Export functions named after HTTP methods: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, or `OPTIONS`. If someone sends a method your file does not export, Next.js automatically replies with `405 Method Not Allowed`.\n\nRemember that `route.ts` and `page.tsx` cannot share the same folder—put API routes under folders like `app/api/notes/route.ts`. `GET` handlers are not cached by default unless you explicitly opt in (for example with `export const dynamic = 'force-static'`, or by calling a cached helper when Cache Components is enabled).",
        code: `// src/app/api/notes/route.ts
import { NextResponse } from "next/server";
import { createNote, listNotes } from "@/lib/notesStore";

export async function GET() {
  return NextResponse.json({ notes: listNotes() });
}

export async function POST(request: Request) {
  const body: unknown = await request.json();
  const created = createNote(body);
  if (!created.ok) {
    return NextResponse.json({ error: created.error }, { status: 400 });
  }
  return NextResponse.json({ note: created.value }, { status: 201 });
}`,
        gotcha:
          "Do not make a Server Component `fetch()` your own Route Handler over HTTP. That adds a pointless network hop and requires an absolute URL—call the shared data function directly instead.",
      },
      {
        heading: "2. Cookies, headers, and webhooks",
        plainEnglish:
          "In Next.js 15 and later, `cookies()` and `headers()` are async—always `await` them.\n\nYou can read cookies inside Server Components, but you can only set or delete cookies inside **Server Actions** or **Route Handlers**. Changing a cookie modifies HTTP response headers, which cannot happen after a Server Component starts rendering.\n\nFor login/session cookies, always enable `httpOnly` (blocks JavaScript from reading it), `secure` (HTTPS only), and `sameSite`. When verifying a webhook signature (like Stripe), read the exact raw bytes using `await request.text()`—parsing JSON first changes formatting and breaks the signature check.",
        gotcha:
          "Never verify a webhook signature against `request.json()`. Re-serializing parsed JSON alters whitespace or key order, so the cryptographic signature will not match.",
      },
      {
        heading: "3. Streaming responses",
        plainEnglish:
          "A Route Handler can return a `ReadableStream` to send chunks of data as they are generated—ideal for AI text streams or Server-Sent Events (`text/event-stream`).\n\nStreaming works out of the box on the default Node.js runtime; you do not need a special runtime export. In Next.js 16, `proxy.ts` also runs on Node.js.",
        gotcha:
          "Once a streamed response sends its first chunk, the HTTP status code (such as `200 OK`) and headers are already locked in. If an error happens mid-stream, you cannot switch the status to `500`—send an error message inside the stream payload instead.",
      },
      {
        heading: "References",
        plainEnglish:
          "Next.js documentation: Route Handlers\nhttps://nextjs.org/docs/app/getting-started/route-handlers\n\nNext.js documentation: route.js\nhttps://nextjs.org/docs/app/api-reference/file-conventions/route\n\nNext.js documentation: cookies\nhttps://nextjs.org/docs/app/api-reference/functions/cookies\n\nNext.js documentation: Streaming\nhttps://nextjs.org/docs/app/guides/streaming",
      },
      {
        heading: "Review questions",
        plainEnglish:
          "1. Which HTTP methods can a route file export?\n2. What response does a request receive for an HTTP method the file does not export?\n3. Why can a route file not share a segment with a page file?\n4. Are Route Handlers cached by default, and how is a GET handler cached?\n5. Why can cookies be set only in Server Actions and Route Handlers?\n6. Why does a webhook signature check use the raw request body?\n7. What happens to the status code when a streamed response fails after the first chunk?",
      },
    ],
    takeaways: [
      "Export functions named after HTTP methods in `route.ts`; unexported methods return `405`.",
      "Route Handlers are uncached by default and do not wrap inside layouts.",
      "`cookies()` and `headers()` are async in Next.js 15+, and cookies can only be modified in Actions or Route Handlers.",
      "Verify webhook signatures against raw bytes from `request.text()`, never parsed JSON.",
    ],
  },
  {
    number: 9,
    slug: "proxy-auth-and-security",
    title: "Proxy (`proxy.ts`), Auth & Security Architecture",
    subtitle:
      "Intercepting incoming requests with `proxy.ts`, enforcing real authorization in a data access layer, and keeping secrets off the browser.",
    mentalModel:
      "`proxy.ts` (renamed from `middleware.ts` in Next.js 16) sits at the front door of your app: it runs before a route renders so you can redirect, rewrite URLs, or attach headers. Treat it as a fast routing helper, while enforcing real authentication and ownership checks inside a server-only Data Access Layer right where data is read.",
    sections: [
      {
        heading: "1. The proxy file",
        plainEnglish:
          "Place `proxy.ts` in your project root (or inside `src/` next to `app/`). Export a `proxy` function (or default export) and a `config` object with a `matcher`.\n\nAlways define a `matcher`. Without one, `proxy.ts` runs on every single request—including CSS, JS bundles, and optimized images—which wastes work and can accidentally block static files.\n\nKeep `proxy.ts` lightweight: do not run slow database queries here, and note that `\"use cache\"` and `\"use server\"` do not work inside it.",
        code: `// src/proxy.ts
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  response.headers.set("x-learning-hub", "nextjs-16-proxy");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};`,
        gotcha:
          "If your matcher excludes a route, Server Actions invoked on that route also skip `proxy.ts` (because actions `POST` back to the route URL). Always verify authentication inside each action itself.",
      },
      {
        heading: "2. Authorization in a data access layer",
        plainEnglish:
          "A **Data Access Layer (DAL)** is a server-only module that wraps every database call with session and ownership checks. When pages, Server Actions, and Route Handlers all read data through the DAL, authorization happens in one consistent place.\n\nWrap `getSession` in React's `cache()` so multiple components rendering the same page reuse one session check per request. Add `import \"server-only\"` at the top so the build immediately catches any accidental import into client code.",
        code: `// src/lib/dal.ts
import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";

export const getSession = cache(async () => {
  // Verify the signed httpOnly session cookie.
});

export async function requireUser() {
  const session = await getSession();
  if (!session) redirect("/login");
  return session.user;
}`,
        gotcha:
          "Showing a page only to signed-in users is not enough to secure the data behind it. Requests can still reach Server Actions or Route Handlers directly, so the DAL must verify both who the caller is and whether they own the requested record.",
      },
      {
        heading: "3. Secrets and response headers",
        plainEnglish:
          "Any environment variable starting with `NEXT_PUBLIC_` is baked straight into browser JavaScript during `next build`—anyone can read it, and changing it requires rebuilding.\n\nKeep database URLs, signing secrets, and private API keys without the `NEXT_PUBLIC_` prefix so they stay strictly on the server.\n\nYou can also add standard security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`) inside `next.config.ts`, and set `poweredByHeader: false` to stop advertising `X-Powered-By: Next.js`.",
        gotcha:
          "Never store a secret in a `NEXT_PUBLIC_` variable, even if it is only used inside an internal component. If the prefix is there, it ships to the browser.",
      },
      {
        heading: "References",
        plainEnglish:
          "Next.js documentation: Proxy\nhttps://nextjs.org/docs/app/getting-started/proxy\n\nNext.js documentation: proxy.js\nhttps://nextjs.org/docs/app/api-reference/file-conventions/proxy\n\nNext.js documentation: Authentication\nhttps://nextjs.org/docs/app/guides/authentication\n\nNext.js documentation: Data security\nhttps://nextjs.org/docs/app/guides/data-security",
      },
      {
        heading: "Review questions",
        plainEnglish:
          "1. What is the difference between the middleware convention and the proxy convention in Next.js 16?\n2. What happens when a proxy file has no matcher?\n3. Why is proxy not a full authorization solution?\n4. What does a data access layer combine?\n5. How long does a React cache entry for a session lookup last?\n6. Which environment variables are included in the client bundle?\n7. What does poweredByHeader set to false remove?",
      },
    ],
    takeaways: [
      "Next.js 16 renamed `middleware.ts` to `proxy.ts` to clarify that it runs at the network boundary.",
      "Always configure a `matcher` so `proxy.ts` skips static assets and optimized images.",
      "Enforce real auth and ownership checks in a `server-only` Data Access Layer, not just in `proxy.ts` or layouts.",
      "Only `NEXT_PUBLIC_` environment variables enter the browser bundle; keep secrets unprefixed.",
    ],
  },
  {
    number: 10,
    slug: "metadata-images-fonts-scripts",
    title: "Metadata, SEO, Images, Fonts & Scripts",
    subtitle:
      "Setting page titles and social previews, generating SEO files, and optimizing images, fonts, and third-party scripts.",
    mentalModel:
      "Next.js generates `<head>` tags from either a static `metadata` object or an async `generateMetadata()` function in Server Components. Special filenames create `robots.txt`, `sitemap.xml`, and social images, while built-in components (`next/image`, `next/font`, `next/script`) keep media and third-party scripts fast.",
    sections: [
      {
        heading: "1. Static and generated metadata",
        plainEnglish:
          "Export a `metadata` object when a page's title and description never change. Export an async `generateMetadata()` function when they depend on URL parameters or database content.\n\nBoth work only in Server Components, and a single file cannot export both. Next.js merges metadata from the root layout down to the page—shallowly! That means a child setting `openGraph` replaces the parent's entire `openGraph` object instead of merging keys inside it.\n\nIf a parent layout defines `title.template` (like `'%s | My App'`), child titles plug into `%s`, and `title.default` provides the fallback title for the parent segment.",
        code: `import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: \`Lesson: \${slug} | Next.js Hub\`,
    description: "Plain-English Next.js guide.",
  };
}`,
        gotcha:
          "You cannot export `metadata` or `generateMetadata` from a `\"use client\"` file. Keep the page as a Server Component and move interactive parts into a child Client Component.",
      },
      {
        heading: "2. File-based metadata routes",
        plainEnglish:
          "Drop special files into `app/` and Next.js serves standard SEO assets automatically:\n- `robots.ts` generates `/robots.txt` (telling search crawlers which URLs to index).\n- `sitemap.ts` generates `/sitemap.xml` (listing your public pages).\n- `opengraph-image.png` (or `.tsx`) creates the preview image shown when links are shared on social media; closer folders override parent ones.\n\nUnless these files read live request data, Next.js builds them once at build time.",
        gotcha:
          "`robots.txt` is only a polite request to search crawlers—it is not security. Any private URL listed in `robots.txt` stays publicly accessible unless your server requires authentication.",
      },
      {
        heading: "3. Images, fonts, and scripts",
        plainEnglish:
          "Next.js includes three components that solve common performance problems:\n- `next/image` requires dimensions (preventing layout shifts), generates responsive sizes, and serves smaller formats like WebP or AVIF. Allow external domains explicitly using `images.remotePatterns` in `next.config.ts`.\n- `next/font` downloads font files at build time and serves them from your own origin, avoiding extra third-party network lookups and generating size-matched fallback metrics.\n- `next/script` controls when third-party scripts load using `beforeInteractive`, `afterInteractive`, or `lazyOnload`.",
        gotcha:
          "External image URLs fail to optimize unless their hostname is listed in `images.remotePatterns`. Avoid broad wildcards—list only the exact hosts your app trusts.",
      },
      {
        heading: "References",
        plainEnglish:
          "Next.js documentation: Metadata and OG images\nhttps://nextjs.org/docs/app/getting-started/metadata-and-og-images\n\nNext.js documentation: generateMetadata\nhttps://nextjs.org/docs/app/api-reference/functions/generate-metadata\n\nNext.js documentation: robots.txt\nhttps://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots\n\nNext.js documentation: Image component\nhttps://nextjs.org/docs/app/api-reference/components/image\n\nNext.js documentation: Font component\nhttps://nextjs.org/docs/app/api-reference/components/font\n\nNext.js documentation: Script component\nhttps://nextjs.org/docs/app/api-reference/components/script",
      },
      {
        heading: "Review questions",
        plainEnglish:
          "1. When is a static metadata object preferable to generateMetadata?\n2. Which segment types can export metadata and generateMetadata?\n3. How are metadata fields merged from the root segment to a page?\n4. What does title.template require, and which segments does it affect?\n5. Which files generate /robots.txt and /sitemap.xml?\n6. Why is robots.txt not an access control mechanism?\n7. What does images.remotePatterns restrict?",
      },
    ],
    takeaways: [
      "Export `metadata` or `generateMetadata` only from Server Components (never both in one file).",
      "Metadata merges shallowly—a child's nested object (like `openGraph`) replaces the parent's object.",
      "`robots.txt` guides crawlers but never protects private URLs.",
      "Always allowlist external image hosts explicitly with `images.remotePatterns`.",
    ],
  },
  {
    number: 11,
    slug: "error-handling-observability-testing",
    title: "Error Handling, Instrumentation & Testing",
    subtitle:
      "Handling crashes gracefully with error boundaries, capturing server errors with `instrumentation.ts`, and choosing the right test layer.",
    mentalModel:
      "Return expected failures (like invalid form input) as normal data values; let unexpected crashes bubble up to `error.tsx` boundaries. Use `not-found.tsx` for missing records, `instrumentation.ts` to report server errors to monitoring tools, and pair fast unit tests with end-to-end browser tests.",
    sections: [
      {
        heading: "1. Error and not-found boundaries",
        plainEnglish:
          "An `error.tsx` file must be a Client Component (`\"use client\"`). It wraps its page and nested child segments in a React error boundary, showing a recovery UI instead of a blank screen when rendering throws. Note that it does not catch errors thrown by a `layout.tsx` in the same folder—put `error.tsx` one level above, or add `global-error.tsx` (with its own `<html>` and `<body>`) to catch root layout crashes.\n\nIn production, Next.js strips internal details from Server Component error messages so secrets never leak. Instead, it attaches a `digest` string—a short hash you can match against your server logs.\n\nTwo recovery callbacks are available: `retry()` re-fetches and re-renders the segment, while `reset()` clears the error state without re-fetching.",
        code: `"use client";
export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div>
      <h2>Something went wrong</h2>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}`,
        gotcha:
          "Use `not-found.tsx` for missing resources (`notFound()` or unmatched URLs). Unexpected thrown exceptions in Server Components trigger `error.tsx` instead.",
      },
      {
        heading: "2. Instrumentation",
        plainEnglish:
          "`instrumentation.ts` sits in your project root or `src/` folder and wires up monitoring tools.\n- `register()` runs once when a new server instance starts—and finishes before the server handles its first request.\n- `onRequestError(error, request, context)` fires whenever a server request crashes. The `context` tells you the router, route path, `routeType` (`render`, `route`, `action`, or `proxy`), and render source. Because React may sanitize the error object, match it with server logs using `error.digest`.",
        gotcha:
          "`register()` runs once per server boot, not once per request. Do not put per-user or per-request logic inside it.",
      },
      {
        heading: "3. Testing strategy",
        plainEnglish:
          "Different layers of a Next.js app call for different test runners:\n- **Unit tests (Vitest):** Fast checks for pure functions, validators, and synchronous Client Components.\n- **Direct calls:** Test Route Handlers, Data Access Layer helpers, and Server Actions by calling them directly with sample inputs.\n- **End-to-end tests (Playwright):** Run the real app in a browser to test async Server Components, routing, cookies, streaming, and hydration.\n\nE2E tests prove everything works together, while unit tests quickly catch logic bugs.",
        gotcha:
          "Unit test renderers do not execute async Server Components directly. Cover those through your real app in an end-to-end test suite.",
      },
      {
        heading: "References",
        plainEnglish:
          "Next.js documentation: error.js\nhttps://nextjs.org/docs/app/api-reference/file-conventions/error\n\nNext.js documentation: Error handling\nhttps://nextjs.org/docs/app/getting-started/error-handling\n\nNext.js documentation: not-found.js\nhttps://nextjs.org/docs/app/api-reference/file-conventions/not-found\n\nNext.js documentation: instrumentation.js\nhttps://nextjs.org/docs/app/api-reference/file-conventions/instrumentation",
      },
      {
        heading: "Review questions",
        plainEnglish:
          "1. Why is an error file required to be a Client Component?\n2. Which parts of the route tree does an error file wrap, and which part does it not wrap?\n3. What does the digest property identify?\n4. What is the difference between retry and reset?\n5. When does the register function in instrumentation.ts run?\n6. Which contexts appear in the routeType field of onRequestError?\n7. Why are async Server Components tested end to end rather than with a unit renderer?",
      },
    ],
    takeaways: [
      "`error.tsx` is a Client Component boundary that catches errors in its page and child folders (not its sibling layout).",
      "In production, Server Component errors hide raw messages and include a `digest` to match logs.",
      "`register()` runs once per server instance; `onRequestError` captures unhandled server errors.",
      "Use Vitest for pure logic and Playwright E2E tests for async Server Components and full user flows.",
    ],
  },
  {
    number: 12,
    slug: "production-builds-deployment-and-pages-router",
    title: "Production Builds, Deployment & Pages Router Reference",
    subtitle:
      "Reading the route table printed by `next build`, picking a hosting mode, and mapping older Pages Router APIs to the App Router.",
    mentalModel:
      "`next build` compiles your app, checks types, decides which pages can be pre-built, and prints a summary route table. Where you deploy determines which features work: a Node.js server or Docker container supports everything, whereas a static export only supports features that need zero server code at request time.",
    sections: [
      {
        heading: "1. The build and its route table",
        plainEnglish:
          "Running `next build` discovers routes, compiles code, type-checks TypeScript (unless `typescript.ignoreBuildErrors` is turned on), prerenders static pages, and writes the final output. In Next.js 16, **Turbopack** is the default bundler (pass `--webpack` if you need webpack).\n\nThe route table uses symbols to show how each URL will render:\n- Without Cache Components: `○` Static (pre-rendered HTML), `●` SSG (pre-rendered with `generateStaticParams`), `ƒ` Dynamic (runs per request).\n- With Cache Components: `○` Static, `◐` Partial Prerender (static shell plus streamed dynamic slots), `ƒ` Dynamic.",
        gotcha:
          "The symbols reflect what your code actually reads. Reading `cookies()` or `headers()` in a page flips it from Static to Dynamic on the next build.",
      },
      {
        heading: "2. Deployment targets",
        plainEnglish:
          "Choose the output mode that matches your hosting setup:\n- **Node.js server / Docker (`next start`):** Supports every Next.js feature. Setting `output: 'standalone'` in `next.config.ts` trims the bundle down to only the files needed at runtime, making Docker images much smaller.\n- **Static export (`output: 'export'`):** Outputs plain HTML, CSS, and JS files for static hosts. Because no server runs at request time, features like Server Actions, `proxy.ts`, cookies, ISR, dynamic Route Handlers, and intercepting routes are unavailable.\n- **Hosting platforms:** Adapters vary—check which Next.js features your provider supports.",
        gotcha:
          "Never run `next dev` in production. Always run `next build` followed by `next start` (or your host's production adapter).",
      },
      {
        heading: "3. Pages Router reference",
        plainEnglish:
          "The older Pages Router still works in existing projects. If you migrate a page to the App Router, here is how each API maps over:\n- `getStaticProps` → a Server Component reading cached data (or a `\"use cache\"` function).\n- `getStaticPaths` → `generateStaticParams`.\n- `getServerSideProps` → a dynamic Server Component reading live request data.\n- `pages/api/*` → `app/api/*/route.ts`.\n- `_app.tsx` and `_document.tsx` → root `app/layout.tsx`.",
        gotcha:
          "Because the two routers handle data fetching differently, plan to rewrite a page's data-loading function when moving it from `pages/` to `app/` rather than copying it verbatim.",
      },
      {
        heading: "References",
        plainEnglish:
          "Next.js documentation: Building the application\nhttps://nextjs.org/docs/app/guides/building\n\nNext.js documentation: Deploying\nhttps://nextjs.org/docs/app/getting-started/deploying\n\nNext.js documentation: Self-hosting\nhttps://nextjs.org/docs/app/guides/self-hosting\n\nNext.js documentation: Static exports\nhttps://nextjs.org/docs/app/guides/static-exports\n\nNext.js documentation: Pages Router\nhttps://nextjs.org/docs/pages",
      },
      {
        heading: "Review questions",
        plainEnglish:
          "1. Which phases does next build perform?\n2. What do the symbols ○, ●, and ƒ indicate without Cache Components?\n3. Which symbol appears with Cache Components for a partial prerender?\n4. Which features are unavailable in a static export?\n5. What does output set to standalone produce?\n6. Which App Router function replaces getStaticPaths?\n7. Why does next dev not serve as a production server?",
      },
    ],
    takeaways: [
      "`next build` compiles, type-checks, and prints whether each route is Static, SSG, Partial Prerender, or Dynamic.",
      "Node.js/Docker supports every feature (`output: 'standalone'` shrinks container size); `output: 'export'` is static-only.",
      "Never serve traffic with `next dev`; always run a production build.",
      "Pages Router APIs map cleanly to Server Components, `generateStaticParams`, `route.ts`, and root `layout.tsx`.",
    ],
  },
];
