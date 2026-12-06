import type { NextLesson } from "./lessonsPart1";

export const lessonsPart2: readonly NextLesson[] = [
  {
    number: 7,
    slug: "server-actions-and-mutations",
    title: "Server Actions, Forms & Mutations",
    subtitle: "Mutating data directly from React forms with full validation and optimistic UI.",
    mentalModel:
      "A Server Action (`'use server'`) lets your React `<form>` call an async server function directly — no manual `fetch('/api/...')` boilerplate required! **CRITICAL SECURITY RULE:** Under the hood, every Server Action is a public HTTP `POST` endpoint. Treat it with the EXACT same auth and input validation rules as an API route!",
    sections: [
      {
        heading: "1. Writing a Secure Server Action (`'use server'`)",
        plainEnglish:
          "Put `'use server'` at the top of a dedicated actions file (`src/app/actions.ts`). Every single Server Action should follow the 4-step checklist:\n1. Authenticate & authorize the caller.\n2. Validate `FormData` / raw arguments at runtime (never trust TypeScript types!).\n3. Perform the mutation.\n4. Revalidate affected caches (`revalidatePath` / `updateTag`) and return clean plain state.",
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
          "Return expected validation errors as plain objects (`{ status: 'error', message }`) instead of throwing — thrown errors trigger `error.tsx`!",
      },
      {
        heading: "2. Connecting Forms with React 19 `useActionState` & `useOptimistic`",
        plainEnglish:
          "- `const [state, formAction, isPending] = useActionState(addNoteAction, initial)` wires your form, tracks loading (`isPending`), and receives validation feedback cleanly.\n- `useOptimistic` lets you show the new item IMMEDIATELY while the server saves it in the background (and auto-reverts if it fails).",
      },
      {
        heading: "3. Built-in CSRF Protection & Body Limits",
        plainEnglish:
          "Next.js automatically compares the `Origin` and `Host` headers on Server Action POSTs to prevent CSRF. Behind reverse proxies or multi-domain setups, configure `experimental.serverActions.allowedOrigins` and `bodySizeLimit` in `next.config.ts`.",
      },
    ],
    takeaways: [
      "Server Actions are public POST endpoints — ALWAYS check auth and validate inputs.",
      "Use `useActionState` for pending states and inline validation errors.",
      "Try the live Server Action in this app at `/labs`!",
    ],
  },
  {
    number: 8,
    slug: "route-handlers-and-apis",
    title: "Route Handlers (`route.ts`), Cookies & Streaming APIs",
    subtitle: "Building REST endpoints, webhooks, and Server-Sent Events in App Router.",
    mentalModel:
      "When you need a traditional HTTP endpoint — for third-party webhooks (Stripe/GitHub), mobile clients, OAuth callbacks, health checks, or streaming SSE — create a `route.ts` file and export standard HTTP verb functions (`GET`, `POST`, `PATCH`, `DELETE`).",
    sections: [
      {
        heading: "1. Standard Web `Request` & `NextResponse`",
        plainEnglish:
          "Route Handlers use standard Web Fetch APIs (`Request`, `Response`) plus Next.js helpers (`NextRequest`, `NextResponse`). Unexported HTTP methods automatically return `405 Method Not Allowed`!",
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
          "Don't call your own Route Handler via `fetch('http://localhost:3000/api/...')` from a Server Component! Just import and call your server data function directly.",
      },
      {
        heading: "2. Async `cookies()`, `headers()` & Webhooks",
        plainEnglish:
          "- In Next.js 15/16, `const cookieStore = await cookies()` and `const headerList = await headers()` are async!\n- Always set session cookies with `httpOnly: true, secure: true, sameSite: 'lax'`.\n- For **webhooks**, read the raw body with `await request.text()` (NEVER `request.json()`) so HMAC signature verification matches byte-for-byte!",
      },
      {
        heading: "3. Streaming & SSE on Default Node.js Runtime",
        plainEnglish:
          "A common myth is that you need `export const runtime = 'edge'` to stream responses or AI tokens. **FALSE!** Streaming (`ReadableStream`, `text/event-stream` SSE) works natively on the default Node.js runtime (and Edge runtime is deprecated in modern deployments).",
      },
    ],
    takeaways: [
      "Use Route Handlers for webhooks, external clients, health checks, and streaming APIs.",
      "Prefer direct server function imports over fetching your own API from Server Components.",
      "Stay on the default Node.js runtime — streaming works out of the box.",
    ],
  },
  {
    number: 9,
    slug: "proxy-auth-and-security",
    title: "Proxy (`proxy.ts`), Auth & Security Architecture",
    subtitle: "Next.js 16 `proxy.ts`, Data Access Layers, and defense-in-depth.",
    mentalModel:
      "Think of `proxy.ts` (which replaced `middleware.ts` in Next.js 16!) as the receptionist at the lobby door: great for fast redirects, locale routing, A/B rewrites, and adding response headers — NEVER the vault lock! Real authorization ALWAYS lives in your Data Access Layer (DAL) right next to your database queries.",
    sections: [
      {
        heading: "1. Next.js 16 `proxy.ts` (Replaces `middleware.ts`)",
        plainEnglish:
          "Place `proxy.ts` at the project root (or inside `src/proxy.ts` when using `src/app/`) and export a `proxy(request)` function plus a `config.matcher` so it skips static files. Keep it lightweight — no heavy DB calls!",
        code: `// src/proxy.ts (Next.js 16 convention!)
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
          "Remember CVE-2025-29927: middleware/proxy alone must NEVER be your only auth barrier. Always enforce session & object-ownership checks in your Data Access Layer!",
      },
      {
        heading: "2. The Data Access Layer (DAL) Pattern",
        plainEnglish:
          "Put all auth checks and database queries inside server-only modules (`import 'server-only'`) so every page, Server Action, and Route Handler verifies BOTH who the user is (authentication) AND whether they own the requested resource (object-level authorization).",
        code: `// src/lib/dal.ts
import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";

export const getSession = cache(async () => {
  // verify signed httpOnly session cookie here
});

export async function requireUser() {
  const session = await getSession();
  if (!session) redirect("/login");
  return session.user;
}`,
      },
      {
        heading: "3. Secrets, `NEXT_PUBLIC_` & Security Headers",
        plainEnglish:
          "- Anything starting with `NEXT_PUBLIC_` is inlined into browser JavaScript — NEVER put API keys, DB URLs, or secrets there!\n- Add `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, and `poweredByHeader: false` in `next.config.ts` (just like this project does!).",
      },
    ],
    takeaways: [
      "Next.js 16 renames `middleware.ts` -> `proxy.ts` to clarify its network-boundary role.",
      "Never rely on `proxy.ts` or `layout.tsx` alone for auth — enforce it in your `server-only` DAL.",
      "Only put truly public values in `NEXT_PUBLIC_*` env vars.",
    ],
  },
  {
    number: 10,
    slug: "metadata-images-fonts-scripts",
    title: "Metadata, SEO, Images, Fonts & Scripts",
    subtitle: "Built-in Core Web Vitals optimization and dynamic SEO.",
    mentalModel:
      "Next.js automates the hardest parts of frontend performance and SEO: zero layout shift fonts (`next/font`), auto-resized WebP/AVIF images (`next/image`), non-blocking third-party scripts (`next/script`), and type-safe `<head>` tags (`metadata`).",
    sections: [
      {
        heading: "1. Static `metadata` & Dynamic `generateMetadata`",
        plainEnglish:
          "Export a `metadata` object for static pages or an async `generateMetadata({ params })` function for dynamic pages (like `/lessons/[slug]`). Next.js merges child metadata with parent layout templates automatically!",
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
      },
      {
        heading: "2. File-Based SEO (`robots.ts`, `sitemap.ts`, `opengraph-image.tsx`)",
        plainEnglish:
          "Drop `src/app/robots.ts` or `src/app/sitemap.ts` and export a default function returning typed rules/URLs — Next.js generates `/robots.txt` and `/sitemap.xml` automatically! (Don't list secret admin paths in `robots.txt` — protect them with auth instead.)",
      },
      {
        heading: "3. `next/image`, `next/font`, and `next/script`",
        plainEnglish:
          "- **`<Image>`:** Resizes on demand, converts to WebP/AVIF, prevents Cumulative Layout Shift (CLS). Always lock down external hosts via explicit `images.remotePatterns` in `next.config.ts` (no wildcard `*`!).\n- **`next/font/google` & `next/font/local`:** Self-hosts fonts at build time so zero requests go to Google at runtime and text never jumps!\n- **`<Script>`:** Choose `afterInteractive` (analytics) or `lazyOnload` (chat widgets) so third-party scripts don't block initial rendering.",
      },
    ],
    takeaways: [
      "Use `title: { template: '%s | App', default: 'App' }` in your root layout.",
      "Always restrict `images.remotePatterns` to trusted hostnames and paths.",
      "Use `next/font` for zero-CLS self-hosted typography.",
    ],
  },
  {
    number: 11,
    slug: "error-handling-observability-testing",
    title: "Error Handling, Instrumentation & Testing",
    subtitle: "Graceful recovery, OpenTelemetry tracing, and reliable automated tests.",
    mentalModel:
      "Separate **expected failures** (invalid form input, 404 item not found) from **unexpected crashes** (database offline, runtime exception). Return typed result objects for expected errors; let `error.tsx` catch unexpected crashes cleanly!",
    sections: [
      {
        heading: "1. `error.tsx`, `global-error.tsx`, and `not-found.tsx`",
        plainEnglish:
          "- `error.tsx` MUST be a Client Component (`'use client'`). It catches crashes in its route segment and receives `{ error, reset }` so users can click 'Try Again' without losing the rest of the app!\n- `global-error.tsx` catches crashes in the root `layout.tsx` itself (must render its own `<html>` and `<body>`).\n- `not-found.tsx` renders whenever `notFound()` is called or a URL doesn't match any route.",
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
      },
      {
        heading: "2. Observability with `instrumentation.ts`",
        plainEnglish:
          "Create `src/instrumentation.ts` and export `register()` to wire up OpenTelemetry tracing or Sentry once when your Next.js server boots — plus `onRequestError()` to capture unhandled server errors with route context.",
      },
      {
        heading: "3. Testing Strategy (Vitest + Playwright)",
        plainEnglish:
          "- **Vitest:** Fast unit & integration tests for pure domain logic, validators, data access functions, and synchronous Client Components.\n- **Playwright (E2E):** Essential for `async` Server Components, full routing, cookies/auth flows, Server Actions, and real browser hydration!",
      },
    ],
    takeaways: [
      "Keep business logic in pure modules (`src/lib/*`) so Vitest tests it in milliseconds.",
      "`error.tsx` must be `'use client'` and never exposes sensitive stack traces in production.",
      "Use Playwright for full end-to-end verification of async Server Components and auth.",
    ],
  },
  {
    number: 12,
    slug: "production-builds-deployment-and-pages-router",
    title: "Production Builds, Deployment & Pages Router Reference",
    subtitle: "Shipping fast with Turbopack, Standalone Docker, Vercel, plus Pages Router interview prep.",
    mentalModel:
      "Never run `next dev` in production! Always run `next build` (which compiles, bundles with Turbopack, type-checks, and pre-renders static routes) followed by `next start` or your platform's deployment runtime.",
    sections: [
      {
        heading: "1. Understanding `next build` Output & Turbopack",
        plainEnglish:
          "When you run `npm run build`, Next.js prints a route table:\n- `○ (Static)` — Prerendered as static HTML at build time.\n- `● (SSG)` — Prerendered using `generateStaticParams`.\n- `ƒ (Dynamic)` — Server-rendered on demand per request.\nTurbopack is Next.js's Rust-based bundler delivering dramatically faster dev HMR and production builds.",
      },
      {
        heading: "2. Deployment Options (Vercel vs Self-Hosted Docker vs Static Export)",
        plainEnglish:
          "- **Vercel (Fluid Compute):** Zero-config Node.js functions (reused across concurrent requests, 300s default timeout, native streaming & WebSockets, `vercel.ts` config).\n- **Self-Hosted Docker/Node:** Set `output: 'standalone'` in `next.config.ts` to produce a minimal `.next/standalone` bundle, run as non-root behind HTTPS reverse proxy (and strip `x-middleware-subrequest` at the proxy!).\n- **Static Export (`output: 'export'`):** Pure static HTML/CSS/JS files for S3/GitHub Pages (no Server Actions, dynamic Route Handlers, or `proxy.ts`).",
      },
      {
        heading: "3. Pages Router Quick Reference (For Legacy Apps & Interviews!)",
        plainEnglish:
          "Many companies still maintain Pages Router (`pages/`) apps or ask about it in interviews:\n- `getStaticProps` (SSG) -> Replaced by cached Server Component fetches / `'use cache'`.\n- `getStaticPaths` -> Replaced by `generateStaticParams`.\n- `getServerSideProps` (SSR) -> Replaced by dynamic `async` Server Components.\n- `pages/api/*` -> Replaced by App Router `route.ts` Route Handlers.\n- `_app.tsx` & `_document.tsx` -> Replaced by root `app/layout.tsx`!",
      },
    ],
    takeaways: [
      "Inspect `next build` route symbols (`○`, `●`, `ƒ`) to verify caching & static rendering.",
      "Use `output: 'standalone'` for lean Docker images and always run `next build` -> `next start`.",
      "Know how every legacy Pages Router API maps cleanly to the modern App Router.",
    ],
  },
];
