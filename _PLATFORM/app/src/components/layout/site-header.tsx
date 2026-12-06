import Link from "next/link";
import { SuiteMark } from "@/components/brand/suite-mark";
import { SITE } from "@/config/site";
import type { PublicUser } from "@/lib/auth/service";

export function SiteHeader({ user }: { user?: PublicUser | null }) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--neutral-200)] bg-white">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 min-h-[44px] text-base sm:text-lg font-semibold tracking-tight text-[var(--neutral-900)] shrink-0"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          <SuiteMark className="w-6 h-6 text-[var(--accent-600)] shrink-0" />
          <span className="leading-none lg:hidden whitespace-nowrap">{SITE.shortName}</span>
          <span className="leading-none hidden lg:inline whitespace-nowrap">{SITE.name}</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1 lg:gap-1.5">
          <Link
            href="/curriculum"
            className="min-h-[44px] px-2.5 lg:px-3 inline-flex items-center text-sm font-medium text-[var(--neutral-700)] hover:text-[var(--neutral-900)] rounded-[var(--radius-sm)] transition-colors whitespace-nowrap"
          >
            Curriculum
          </Link>
          <Link
            href="/labs"
            className="min-h-[44px] px-2.5 lg:px-3 inline-flex items-center text-sm font-medium text-[var(--neutral-700)] hover:text-[var(--neutral-900)] rounded-[var(--radius-sm)] transition-colors whitespace-nowrap"
          >
            Code Labs
          </Link>
          <Link
            href="/playground"
            className="min-h-[44px] px-2.5 lg:px-3 inline-flex items-center text-sm font-medium text-[var(--neutral-700)] hover:text-[var(--neutral-900)] rounded-[var(--radius-sm)] transition-colors whitespace-nowrap"
          >
            Playground
          </Link>
          <Link
            href="/practice"
            className="min-h-[44px] px-2.5 lg:px-3 inline-flex items-center text-sm font-medium text-[var(--neutral-700)] hover:text-[var(--neutral-900)] rounded-[var(--radius-sm)] transition-colors whitespace-nowrap"
          >
            Interview Practice
          </Link>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {user ? (
            <Link
              href="/dashboard"
              className="inline-flex min-h-[40px] px-3 sm:px-3.5 lg:px-4 items-center text-sm font-semibold text-white bg-[var(--accent-600)] hover:bg-[var(--accent-700)] rounded-[var(--radius-sm)] transition-colors whitespace-nowrap shrink-0"
            >
              <span className="lg:hidden">Workspace</span>
              <span className="hidden lg:inline">Open Workspace ({user.name.split(" ")[0]})</span>
            </Link>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="inline-flex min-h-[40px] px-2.5 lg:px-3 items-center text-sm font-medium text-[var(--neutral-700)] hover:text-[var(--neutral-900)] rounded-[var(--radius-sm)] transition-colors whitespace-nowrap"
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className="inline-flex min-h-[40px] px-3 sm:px-3.5 lg:px-4 items-center text-sm font-semibold text-white bg-[var(--accent-600)] hover:bg-[var(--accent-700)] rounded-[var(--radius-sm)] transition-colors whitespace-nowrap shrink-0"
              >
                Create account
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
