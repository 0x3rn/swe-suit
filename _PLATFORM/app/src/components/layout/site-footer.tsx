import Link from "next/link";
import { SuiteMark } from "@/components/brand/suite-mark";
import { SITE } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--neutral-200)] bg-white mt-auto">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div
            className="inline-flex items-center gap-2 text-base font-semibold text-[var(--neutral-900)]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            <SuiteMark className="w-5 h-5 text-[var(--accent-600)]" />
            <span>{SITE.name}</span>
          </div>
          <p className="text-sm text-[var(--neutral-600)] max-w-[48ch]">
            Structured software engineering lessons, interview practice, and interactive code exercises in your browser.
          </p>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--neutral-600)]">
          <Link href="/dashboard" className="hover:text-[var(--neutral-900)]">
            Overview
          </Link>
          <Link href="/curriculum" className="hover:text-[var(--neutral-900)]">
            Curriculum
          </Link>
          <Link href="/labs" className="hover:text-[var(--neutral-900)]">
            Code Labs
          </Link>
          <Link href="/playground" className="hover:text-[var(--neutral-900)]">
            Playground
          </Link>
          <Link href="/practice" className="hover:text-[var(--neutral-900)]">
            Interview Practice
          </Link>
        </nav>
      </div>
    </footer>
  );
}
