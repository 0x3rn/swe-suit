import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-zinc-800 bg-zinc-900/70 p-8 text-center">
      <p className="font-mono text-sm text-blue-400">404 — not-found.tsx</p>
      <h1 className="mt-2 text-2xl font-bold text-white">Route Not Found</h1>
      <p className="mt-2 text-sm text-zinc-400">
        This page rendered automatically from <code>src/app/not-found.tsx</code> (either because the
        URL doesn&apos;t exist or because a Server Component called <code>notFound()</code>).
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
      >
        Back to Overview
      </Link>
    </div>
  );
}
