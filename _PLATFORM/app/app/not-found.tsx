import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--neutral-50)]">
      <SiteHeader />
      <main className="flex-1 mx-auto max-w-xl px-4 py-20 text-center space-y-5">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-600)]">
          404 · Page not found
        </p>
        <h1 className="text-3xl font-medium">We couldn&rsquo;t find that track or lesson</h1>
        <p className="text-sm text-[var(--neutral-600)] leading-relaxed">
          The URL may have changed or belong to a module that hasn&rsquo;t been indexed yet.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link
            href="/dashboard"
            className="inline-flex min-h-[40px] px-4 items-center text-sm font-semibold text-white bg-[var(--accent-600)] hover:bg-[var(--accent-700)] rounded-[var(--radius-sm)]"
          >
            Back to Workspace
          </Link>
          <Link
            href="/curriculum"
            className="inline-flex min-h-[40px] px-4 items-center text-sm font-medium text-[var(--neutral-800)] border border-[var(--neutral-300)] bg-white rounded-[var(--radius-sm)]"
          >
            Browse Curriculum
          </Link>
        </div>
      </main>
    </div>
  );
}
