import Link from "next/link";
import { SuiteMark } from "@/components/brand/suite-mark";
import { SITE } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--neutral-150)] bg-[var(--neutral-50)] mt-auto">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <div
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-[var(--neutral-900)]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            <SuiteMark className="w-4 h-4 text-[var(--accent-600)]" />
            <span>{SITE.name}</span>
          </div>
          <p className="text-[13px] text-[var(--neutral-500)] max-w-[46ch]">
            Lessons, practice questions, and code labs for software engineers. All in your browser.
          </p>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[var(--neutral-600)]">
          <Link href="/dashboard" className="hover:text-[var(--neutral-900)] transition-colors">
            Overview
          </Link>
          <Link href="/curriculum" className="hover:text-[var(--neutral-900)] transition-colors">
            Curriculum
          </Link>
          <Link href="/labs" className="hover:text-[var(--neutral-900)] transition-colors">
            Code Labs
          </Link>
          <a href="/playground" className="hover:text-[var(--neutral-900)] transition-colors">
            Playground
          </a>
          <Link href="/practice" className="hover:text-[var(--neutral-900)] transition-colors">
            Practice
          </Link>
        </nav>
      </div>
    </footer>
  );
}
