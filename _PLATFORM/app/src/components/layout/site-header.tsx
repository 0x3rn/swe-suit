import Link from "next/link";
import { SuiteMark } from "@/components/brand/suite-mark";
import { SITE } from "@/config/site";
import type { PublicUser } from "@/lib/auth/service";

export function SiteHeader({ user }: { user?: PublicUser | null }) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--neutral-150)] bg-white">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-10 h-15 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 min-h-[44px] text-base sm:text-[17px] font-semibold tracking-tight text-[var(--neutral-900)] shrink-0"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          <SuiteMark className="w-5 h-5 text-[var(--accent-600)] shrink-0" />
          <span className="leading-none lg:hidden whitespace-nowrap">{SITE.shortName}</span>
          <span className="leading-none hidden lg:inline whitespace-nowrap">{SITE.name}</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
          <Link
            href="/curriculum"
            className="min-h-[40px] px-3 inline-flex items-center text-[13.5px] font-medium text-[var(--neutral-600)] hover:text-[var(--neutral-900)] rounded-[var(--radius-sm)] transition-colors whitespace-nowrap"
          >
            Curriculum
          </Link>
          <Link
            href="/labs"
            className="min-h-[40px] px-3 inline-flex items-center text-[13.5px] font-medium text-[var(--neutral-600)] hover:text-[var(--neutral-900)] rounded-[var(--radius-sm)] transition-colors whitespace-nowrap"
          >
            Code Labs
          </Link>
          <a
            href="/playground"
            className="min-h-[40px] px-3 inline-flex items-center text-[13.5px] font-medium text-[var(--neutral-600)] hover:text-[var(--neutral-900)] rounded-[var(--radius-sm)] transition-colors whitespace-nowrap"
          >
            Playground
          </a>
          <Link
            href="/practice"
            className="min-h-[40px] px-3 inline-flex items-center text-[13.5px] font-medium text-[var(--neutral-600)] hover:text-[var(--neutral-900)] rounded-[var(--radius-sm)] transition-colors whitespace-nowrap"
          >
            Practice
          </Link>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {user ? (
            <Link
              href="/dashboard"
              className="inline-flex min-h-[36px] px-3.5 items-center text-[13.5px] font-medium text-white bg-[var(--accent-600)] hover:bg-[var(--accent-700)] rounded-[var(--radius-sm)] transition-colors whitespace-nowrap shrink-0"
            >
              <span className="lg:hidden">Workspace</span>
              <span className="hidden lg:inline">Workspace</span>
            </Link>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="inline-flex min-h-[36px] px-3 items-center text-[13.5px] font-medium text-[var(--neutral-600)] hover:text-[var(--neutral-900)] rounded-[var(--radius-sm)] transition-colors whitespace-nowrap"
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className="inline-flex min-h-[36px] px-3.5 items-center text-[13.5px] font-medium text-white bg-[var(--accent-600)] hover:bg-[var(--accent-700)] rounded-[var(--radius-sm)] transition-colors whitespace-nowrap shrink-0"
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
