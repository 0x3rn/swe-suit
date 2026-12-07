import type { NextLesson } from "./lessonsPart1";

export const lessonsPart2: readonly NextLesson[] = [
  {
    number: 7,
    slug: "server-actions-and-mutations",
    title: "Server Actions, Forms & Mutations",
    subtitle:
      "Server Actions: form mutations, runtime validation, action state, and framework protections.",
    mentalModel:
      "A Server Action is an async function marked with use server and invoked through a form action, an action state hook, or a transition. The build replaces the client-side function with an action identifier that posts to the server, so every action is a reachable POST endpoint that requires authentication, authorization, and runtime input validation.",
    sections: [
      {
        heading: "1. Defining a Server Action",
        plainEnglish:
          "The use server directive marks a module or an inline function body. A dedicated actions module keeps the boundary explicit. An action that mutates data performs four steps in order: authenticate the caller, authorize the specific resource, validate the untrusted input at runtime, and perform the mutation. After the mutation, the action revalidates affected cache entries and returns a serializable result.",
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
          "An uncaught throw in a Server Action surfaces through an error boundary. Expected validation failures are returned as plain result objects so the form can render field-level feedback.",
      },
      {
        heading: "2. Forms and action state",
        plainEnglish:
          "useActionState binds an action to a form, returns the latest action state, and reports a pending flag. useOptimistic renders an expected result before the server confirms it and reverts when the action fails or completes without the change. Both hooks are Client Component APIs from React.",
        gotcha:
          "Server Actions dispatch sequentially from one client. Two rapid submissions do not run in parallel; the second waits for the first to finish.",
      },
      {
        heading: "3. Framework protections",
        plainEnglish:
          "Next.js compares the Origin header of a Server Action request with the Host header, or with X-Forwarded-Host when present, and rejects a mismatch. Requests without an Origin header bypass the comparison. The request body is limited to 1 MB by default. allowedOrigins and bodySizeLimit are configured under experimental.serverActions in next.config.ts. Action identifiers and closed-over variables are encrypted at build time; multi-instance deployments set NEXT_SERVER_ACTIONS_ENCRYPTION_KEY to a stable shared value.",
        gotcha:
          "Framework protections do not replace application checks. A rendered form is not an authorization boundary, because a request can be sent without the UI.",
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
      "A Server Action is a POST endpoint and requires authentication, authorization, and runtime input validation.",
      "Expected validation failures are returned as state; uncaught throws reach an error boundary.",
      "useActionState reports pending state and the latest returned action state.",
      "Origin matching and the 1 MB body limit are framework protections, not authorization.",
    ],
  },
  {
    number: 8,
    slug: "route-handlers-and-apis",
    title: "Route Handlers (`route.ts`), Cookies & Streaming APIs",
    subtitle:
      "HTTP endpoints in the app directory: route files, request and response APIs, cookies, and streaming responses.",
    mentalModel:
      "A Route Handler is a route file that exports functions named after HTTP methods. It uses the Web Request and Response APIs, extended by NextRequest and NextResponse. Route Handlers are not part of layouts or client-side navigation, and they are not cached by default.",
    sections: [
      {
        heading: "1. Route files and HTTP methods",
        plainEnglish:
          "A route file can export GET, POST, PUT, PATCH, DELETE, HEAD, and OPTIONS. A request for a method the file does not export receives 405 Method Not Allowed. A route file cannot share a segment with a page file. GET handlers are not cached by default; caching is opted into with a route segment config such as dynamic set to force-static, or with a cached helper when Cache Components is enabled.",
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
          "A Server Component calls the underlying data function directly instead of fetching its own Route Handler over HTTP. The HTTP request adds a network hop and requires an absolute URL.",
      },
      {
        heading: "2. Cookies, headers, and webhooks",
        plainEnglish:
          "cookies and headers are async functions in Next.js 15 and later. Cookies can be read in Server Components, but they can be set or deleted only in Server Actions and Route Handlers, because a cookie change modifies response headers and those cannot be set during Server Component rendering. Session cookies are set with httpOnly, secure, and sameSite attributes. A webhook handler verifies its signature against the raw request body, read with request.text(), because parsing and re-serializing the JSON changes the bytes.",
        gotcha:
          "Signature verification uses the raw body. request.json() parses and discards the original bytes, so a signature computed over the parsed object does not match.",
      },
      {
        heading: "3. Streaming responses",
        plainEnglish:
          "A Route Handler can return a ReadableStream and can emit text/event-stream for Server-Sent Events. Streaming works on the default Node.js runtime. The Edge runtime is deprecated in Next.js 16, so a runtime export is not required for streaming and route files use the default Node.js runtime.",
        gotcha:
          "A streamed response commits its status and headers before the body finishes. An error after the first chunk cannot change the status code, so the stream reports failures in-band.",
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
      "A route file exports one function per supported HTTP method; an unexported method returns 405.",
      "Route Handlers are not cached by default and are separate from layouts and client navigation.",
      "cookies and headers are async in Next.js 15 and later.",
      "Streaming responses work on the default Node.js runtime; the Edge runtime is deprecated in Next.js 16.",
    ],
  },
  {
    number: 9,
    slug: "proxy-auth-and-security",
    title: "Proxy (`proxy.ts`), Auth & Security Architecture",
    subtitle:
      "The proxy file convention, authorization boundaries, and defense in depth.",
    mentalModel:
      "The proxy file runs before a request reaches a route and can rewrite, redirect, and modify headers. Next.js 16 renamed the middleware convention to proxy to describe that it operates at a network boundary. Proxy is appropriate for optimistic checks and redirects; authorization is enforced where data is read.",
    sections: [
      {
        heading: "1. The proxy file",
        plainEnglish:
          "proxy.ts is placed in the project root, or in src at the same level as app. It exports a default function or a named proxy function, and optionally a config object with a matcher. Without a matcher, proxy runs on every request, including static files and image optimization, which can block CSS, JavaScript, and images. Proxy is not intended for slow data fetching, and directives such as use cache and use server have no effect inside it.",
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
          "A matcher that excludes a path also skips Server Action requests on that path, because an action posts to the route where it is used. Authentication is enforced inside each action as well.",
      },
      {
        heading: "2. Authorization in a data access layer",
        plainEnglish:
          "A data access layer is a server-only module that combines database access with session and ownership checks. Pages, actions, and route handlers call the layer, so authorization is enforced where data is read rather than only at the route. React cache memoizes the session lookup for the duration of one request. The server-only package turns an accidental client import into a build error.",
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
          "Rendering a page only for an authenticated user is not an authorization check. A request can reach the same data path without the UI, so the layer verifies the session and the resource owner on every call.",
      },
      {
        heading: "3. Secrets and response headers",
        plainEnglish:
          "Environment variables prefixed with NEXT_PUBLIC_ are included in the client bundle at build time. Secrets, database URLs, and API keys use variables without that prefix and are read only in server code. Response headers such as X-Content-Type-Options: nosniff, X-Frame-Options: DENY, and Referrer-Policy are set in next.config.ts. poweredByHeader set to false removes the X-Powered-By header.",
        gotcha:
          "NEXT_PUBLIC_ values are compiled into browser JavaScript and are public. Changing one requires a new build.",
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
      "Next.js 16 renamed middleware to proxy; the proxy runs before a route renders.",
      "A matcher is required to keep proxy off static assets and image requests.",
      "Authorization is enforced in a server-only data access layer, not in proxy or a layout.",
      "Only NEXT_PUBLIC_ environment variables are included in the client bundle.",
    ],
  },
  {
    number: 10,
    slug: "metadata-images-fonts-scripts",
    title: "Metadata, SEO, Images, Fonts & Scripts",
    subtitle:
      "Metadata exports, file-based SEO routes, image and font optimization, and script loading strategies.",
    mentalModel:
      "The Metadata API generates head tags from a metadata object or a generateMetadata function in a Server Component. File conventions produce robots.txt, sitemap.xml, icons, and social images. next/image, next/font, and next/script handle images, fonts, and third-party scripts at the framework level.",
    sections: [
      {
        heading: "1. Static and generated metadata",
        plainEnglish:
          "Export a metadata object for values known at build time, or an async generateMetadata function for values that depend on route parameters or fetched data. Both exports are supported only in Server Components, and a segment cannot export both. Metadata is evaluated from the root segment to the page and shallowly merged: a field set in a child replaces the parent value, and nested objects such as openGraph are replaced rather than deep-merged. title.template applies to child segments and requires title.default.",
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
          "Metadata and generateMetadata are not supported in Client Components. The page remains a Server Component, and interactive code moves into a separate Client Component.",
      },
      {
        heading: "2. File-based metadata routes",
        plainEnglish:
          "A robots file generates /robots.txt, and a sitemap file generates /sitemap.xml. An opengraph-image file adds an Open Graph image for its segment, and a more specific file takes precedence over one higher in the tree. These files are generated at build time unless they read request data. robots.txt controls crawling and is not an access control mechanism.",
        gotcha:
          "Listing a private path in robots.txt does not protect it. The file is advisory, and the path remains reachable without authentication.",
      },
      {
        heading: "3. Images, fonts, and scripts",
        plainEnglish:
          "next/image serves images with width and height constraints, generates responsive sizes, and can convert to modern formats such as WebP or AVIF. Remote hosts are allowlisted with images.remotePatterns in next.config.ts. next/font downloads font files at build time and serves them from the application origin, which removes a runtime request to the font provider and supports size-adjusted fallbacks. next/script provides the loading strategies beforeInteractive, afterInteractive, and lazyOnload.",
        gotcha:
          "Remote image sources are rejected unless their hostname is listed in images.remotePatterns. Broad wildcard patterns allow any host and are avoided.",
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
      "Metadata and generateMetadata are supported only in Server Components, and a segment cannot export both.",
      "Metadata merges shallowly; nested objects such as openGraph are replaced by the last segment that defines them.",
      "robots.txt and sitemap.xml are generated from file conventions, and robots.txt is advisory.",
      "Remote image hosts are allowlisted with images.remotePatterns.",
    ],
  },
  {
    number: 11,
    slug: "error-handling-observability-testing",
    title: "Error Handling, Instrumentation & Testing",
    subtitle:
      "Error and not-found boundaries, instrumentation hooks, and the split between unit and end-to-end tests.",
    mentalModel:
      "Expected failures are returned as values or rendered as a specific UI state. Unexpected failures are uncaught exceptions that an error boundary renders. The error file handles rendering failures in its segment, not-found handles absent resources, and instrumentation forwards unhandled request errors to an observability provider.",
    sections: [
      {
        heading: "1. Error and not-found boundaries",
        plainEnglish:
          "An error file is a Client Component. It wraps its segment and nested children in a React error boundary and renders a fallback when rendering throws. It does not wrap the layout above it in the same segment. Errors from Server Components arrive as Error instances with a digest; in production the message is replaced with a generic value so server details are not exposed. The component receives retry, which re-fetches and re-renders the segment, and reset, which clears the error state without re-fetching. A global-error file handles failures in the root layout and renders its own html and body elements.",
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
          "A not-found file handles notFound() and unmatched URLs. An uncaught exception in a Server Component renders the error boundary instead.",
      },
      {
        heading: "2. Instrumentation",
        plainEnglish:
          "instrumentation.ts is placed in the project root or in src. Its optional register function runs once when a server instance starts and finishes before the instance handles requests. The optional onRequestError function receives the error, request information, and context that identifies the router, route path, route type (render, route, action, or proxy), and render source. The error value is typed unknown because React may replace the original error during Server Component rendering; the digest property identifies the server-side error.",
        gotcha:
          "register runs once per server instance, not once per request. Per-request work belongs in the request path, not in register.",
      },
      {
        heading: "3. Testing strategy",
        plainEnglish:
          "Pure functions, validators, and synchronous Client Components are tested in a unit test runner such as Vitest. Route handlers, data access functions, and Server Actions are tested by calling them directly with constructed inputs. Async Server Components, routing, cookies, streaming, and hydration are exercised end to end in a browser runner such as Playwright. End-to-end tests cover integration; they do not replace unit tests for logic.",
        gotcha:
          "A unit test renderer does not support async Server Components. Those components are tested through the application in an end-to-end run.",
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
      "error.tsx is a Client Component error boundary for its segment and nested children.",
      "Server Component errors expose a digest and a generic message in production.",
      "register runs once per server instance; onRequestError reports server-side request errors.",
      "Async Server Components and full routing flows are covered by end-to-end tests.",
    ],
  },
  {
    number: 12,
    slug: "production-builds-deployment-and-pages-router",
    title: "Production Builds, Deployment & Pages Router Reference",
    subtitle:
      "Reading next build output, selecting a deployment target, and mapping Pages Router APIs to the App Router.",
    mentalModel:
      "next build compiles the application, classifies routes for prerendering, and prints a route table. next start serves the production build on a Node.js server. Deployment targets differ in feature support: a Node.js server or container supports all features, while a static export supports only features that need no server at request time.",
    sections: [
      {
        heading: "1. The build and its route table",
        plainEnglish:
          "next build runs setup, route discovery, compilation, static analysis, prerendering, and output. The build type-checks the project unless typescript.ignoreBuildErrors is enabled. Turbopack is the default bundler in Next.js 16, and webpack is selected with the --webpack flag. Without Cache Components, the route table marks routes as Static (○), SSG (●), or Dynamic (ƒ). With Cache Components, the symbols are Static (○), Partial Prerender (◐), and Dynamic (ƒ).",
        gotcha:
          "The route table reports the classification the build produced. A route's classification changes when it starts reading request data or when a cache directive is added.",
      },
      {
        heading: "2. Deployment targets",
        plainEnglish:
          "A Node.js server and a Docker container support all Next.js features. output: 'standalone' produces a minimal runtime bundle that contains only the files needed at runtime. A static export with output: 'export' produces HTML, CSS, and JavaScript files and does not support features that require a server at request time, including Server Actions, Proxy, cookies, Incremental Static Regeneration, request-dependent Route Handlers, and intercepting routes. Platform adapters vary in feature support.",
        gotcha:
          "next dev is not a production server. A production deployment runs next build followed by next start or a platform runtime that serves the build output.",
      },
      {
        heading: "3. Pages Router reference",
        plainEnglish:
          "The Pages Router remains supported for existing applications, and its data-fetching functions map to App Router equivalents.\n- getStaticProps maps to a Server Component that reads cached data or a use cache function.\n- getStaticPaths maps to generateStaticParams.\n- getServerSideProps maps to a dynamic Server Component that reads request data.\n- pages/api routes map to route files in the app directory.\n- _app and _document map to the root layout.",
        gotcha:
          "The routers have different data-fetching APIs. A page's data-fetching function is rewritten during a migration rather than carried across unchanged.",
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
      "next build type-checks and classifies routes before printing the route table.",
      "Without Cache Components the symbols are Static, SSG, and Dynamic; with Cache Components they are Static, Partial Prerender, and Dynamic.",
      "A Node.js server or container supports all features; a static export supports only features that need no server at request time.",
      "Pages Router data-fetching functions map to Server Components, generateStaticParams, and route files.",
    ],
  },
];
