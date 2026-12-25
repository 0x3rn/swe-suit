import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FormattedText } from "@/components/ui/formatted-text";
import { SITE } from "@/config/site";
import { getCurrentUser } from "@/lib/auth/server";
import { getAllTracks, getRuntimeLabel, getSuiteStats, labManifests } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const stats = getSuiteStats();
  const tracks = getAllTracks();
  const readyTracks = tracks.filter((t) => t.status === "ready");
  const plannedTracks = tracks.filter((t) => t.status !== "ready");
  const featuredLabs = labManifests.slice(0, 4);
  const user = await getCurrentUser();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--neutral-50)]">
      <SiteHeader user={user} />

      <main className="flex-1">
        {/* 1. Asymmetric Editorial Hero */}
        <section className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-600)]">
                  Engineering Handbook &amp; Labs
                </p>
                <h1 className="text-[2.25rem] sm:text-[2.85rem] lg:text-[3.15rem] font-medium leading-[1.1] tracking-[-0.025em] text-[var(--neutral-900)]">
                  Read clear lessons and run real code in your browser
                </h1>
              </div>

              <p className="text-[16.5px] sm:text-[17.5px] text-[var(--neutral-600)] max-w-[48ch] leading-[1.65]">
                {SITE.name} organizes {stats.totalLessons} written lessons,{" "}
                {stats.totalInterviewQuestions.toLocaleString()} interview questions, and{" "}
                {stats.totalRunnableLabs} graded code labs inside one quiet workspace.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/dashboard"
                  className="inline-flex min-h-[44px] px-5 items-center gap-2 text-sm font-medium text-white bg-[var(--accent-600)] hover:bg-[var(--accent-700)] rounded-[var(--radius-sm)] transition-colors"
                >
                  <span>Start learning</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="/playground"
                  className="inline-flex min-h-[44px] px-5 items-center text-sm font-medium text-[var(--neutral-800)] bg-white border border-[var(--neutral-300)] hover:border-[var(--neutral-400)] hover:bg-[var(--neutral-50)] rounded-[var(--radius-sm)] transition-colors"
                >
                  Open playground
                </a>
              </div>

              <p className="text-[13px] text-[var(--neutral-500)] tabular-nums pt-1">
                {stats.populatedTracks} of {stats.totalTracks} tracks ready &middot;{" "}
                {stats.populatedModules} modules written &middot; {stats.totalArcades} practice arcades
              </p>
            </div>

            {/* Single-surface code & assertion check preview */}
            <div className="lg:col-span-6">
              <div className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white overflow-hidden shadow-[var(--shadow-subtle)]">
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#1f2126] border-b border-[#2e3138]">
                  <span className="font-mono text-[12px] text-[#c9c4ba]">
                    ledger.test.ts
                  </span>
                  <span className="font-mono text-[11px] text-[#86efac] tabular-nums">
                    3 / 3 passed
                  </span>
                </div>
                <pre className="m-0 bg-[#16171a] text-[#f1f0ec] px-5 py-4 text-[12.5px] sm:text-[13px] leading-[1.65] overflow-x-auto">
                  <code>{`const first = ledger.transfer("acct_1", "key-01", {
  from: "checking",
  to: "savings",
  amountCents: 2500,
});

// Safe retry: returns original receipt without double-debit
const replay = ledger.transfer("acct_1", "key-01", {
  from: "checking",
  to: "savings",
  amountCents: 2500,
});`}</code>
                </pre>
                <ul className="divide-y divide-[var(--neutral-150)] list-none p-0 m-0 text-[13px] bg-white">
                  <li className="px-4 py-2.5 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[var(--neutral-700)]">
                      <Check className="w-3.5 h-3.5 text-[var(--success-text)] shrink-0" />
                      Isolates balances per account owner
                    </span>
                    <span className="font-mono text-[11px] text-[var(--success-text)] shrink-0">pass</span>
                  </li>
                  <li className="px-4 py-2.5 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[var(--neutral-700)]">
                      <Check className="w-3.5 h-3.5 text-[var(--success-text)] shrink-0" />
                      Replayed idempotency key never charges twice
                    </span>
                    <span className="font-mono text-[11px] text-[var(--success-text)] shrink-0">pass</span>
                  </li>
                  <li className="px-4 py-2.5 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[var(--neutral-700)]">
                      <Check className="w-3.5 h-3.5 text-[var(--success-text)] shrink-0" />
                      Overdrafts reject with balances untouched
                    </span>
                    <span className="font-mono text-[11px] text-[var(--success-text)] shrink-0">pass</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Ready Tracks Ledger (4 populated + clean disclosure for 11 planned) */}
        <section className="border-t border-[var(--neutral-150)] bg-white py-16 sm:py-22">
          <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-10 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-[60ch] space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-600)]">
                  Curriculum
                </p>
                <h2 className="text-[1.85rem] sm:text-[2.25rem] font-medium">
                  Start with the four complete tracks
                </h2>
                <p className="text-[15.5px] text-[var(--neutral-600)]">
                  Every ready module includes structured lessons, practice challenges, and interview questions.
                </p>
              </div>
              <Link
                href="/curriculum"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-600)] hover:text-[var(--accent-700)] shrink-0"
              >
                <span>Browse catalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="border-t border-b border-[var(--neutral-200)] divide-y divide-[var(--neutral-150)]">
              {readyTracks.map((track, idx) => (
                <Link
                  key={track.slug}
                  href={`/curriculum/${track.slug}`}
                  className="group grid grid-cols-1 sm:grid-cols-12 sm:items-center gap-3 py-5 px-2 -mx-2 rounded-[var(--radius-sm)] hover:bg-[var(--neutral-50)] transition-colors"
                >
                  <div className="sm:col-span-6 flex items-baseline gap-4 min-w-0">
                    <span className="font-mono text-xs text-[var(--neutral-400)] tabular-nums shrink-0">
                      {String(idx).padStart(2, "0")}
                    </span>
                    <span className="text-[18px] font-medium text-[var(--neutral-900)] group-hover:text-[var(--accent-600)] transition-colors truncate" style={{ fontFamily: "var(--font-serif)" }}>
                      {track.title}
                    </span>
                  </div>
                  <div className="sm:col-span-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-[13.5px] text-[var(--neutral-600)] tabular-nums pl-8 sm:pl-0">
                    <span>{track.populatedModuleCount} modules</span>
                    <span>{track.lessonCount} lessons</span>
                    <span>{track.qaCount.toLocaleString()} Q&amp;As</span>
                  </div>
                  <div className="hidden sm:flex sm:col-span-1 justify-end">
                    <ArrowRight className="w-4 h-4 text-[var(--neutral-400)] group-hover:text-[var(--accent-600)] transition-colors" />
                  </div>
                </Link>
              ))}
            </div>

            {plannedTracks.length > 0 && (
              <details className="group border border-[var(--neutral-200)] rounded-[var(--radius-md)] bg-[var(--neutral-50)]">
                <summary className="list-none cursor-pointer px-5 py-3.5 flex items-center justify-between gap-3 text-sm font-medium text-[var(--neutral-700)] hover:text-[var(--neutral-900)]">
                  <span>
                    View {plannedTracks.length} upcoming tracks on the roadmap
                  </span>
                  <ChevronDown className="w-4 h-4 text-[var(--neutral-500)] transition-transform group-open:rotate-180 shrink-0" />
                </summary>
                <div className="border-t border-[var(--neutral-200)] bg-white px-5 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5">
                  {plannedTracks.map((track) => (
                    <Link
                      key={track.slug}
                      href={`/curriculum/${track.slug}`}
                      className="flex items-center justify-between gap-2 py-1 text-[13.5px] text-[var(--neutral-600)] hover:text-[var(--accent-600)] transition-colors"
                    >
                      <span className="truncate">{track.title}</span>
                      <span className="text-[12px] text-[var(--neutral-400)] tabular-nums shrink-0">
                        {track.moduleCount} mod
                      </span>
                    </Link>
                  ))}
                </div>
              </details>
            )}
          </div>
        </section>

        {/* 3. How Practice Works (Asymmetric editorial ledger — no 3-card icon grid) */}
        <section className="border-t border-[var(--neutral-150)] bg-[var(--neutral-50)] py-16 sm:py-22">
          <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-600)]">
                  Workflow
                </p>
                <h2 className="text-[1.85rem] sm:text-[2.25rem] font-medium">
                  Three ways to practice what you read
                </h2>
                <p className="text-[15.5px] text-[var(--neutral-600)] leading-relaxed max-w-[42ch]">
                  Move from prose explanations to running code and active recall without switching tools.
                </p>
              </div>

              <div className="lg:col-span-7 border-t border-[var(--neutral-200)] divide-y divide-[var(--neutral-200)]">
                <div className="py-6 grid grid-cols-12 gap-4 items-baseline">
                  <span className="col-span-2 sm:col-span-1 font-mono text-xs text-[var(--neutral-400)] tabular-nums">
                    01
                  </span>
                  <div className="col-span-10 sm:col-span-11 space-y-1.5">
                    <h3 className="text-[17px] font-semibold text-[var(--neutral-900)]">
                      In-browser code labs
                    </h3>
                    <p className="text-[14.5px] text-[var(--neutral-600)] leading-relaxed max-w-[54ch]">
                      HTML, CSS, JavaScript, React, Python, PostgreSQL, SQLite, and MongoDB execute directly in your tab with no local setup.
                    </p>
                  </div>
                </div>

                <div className="py-6 grid grid-cols-12 gap-4 items-baseline">
                  <span className="col-span-2 sm:col-span-1 font-mono text-xs text-[var(--neutral-400)] tabular-nums">
                    02
                  </span>
                  <div className="col-span-10 sm:col-span-11 space-y-1.5">
                    <h3 className="text-[17px] font-semibold text-[var(--neutral-900)]">
                      Terminal &amp; container exercises
                    </h3>
                    <p className="text-[14.5px] text-[var(--neutral-600)] leading-relaxed max-w-[54ch]">
                      Open a real shell for multi-file Node.js projects, or run Go, Java, C#, PHP, and Ruby labs inside isolated Linux environments.
                    </p>
                  </div>
                </div>

                <div className="py-6 grid grid-cols-12 gap-4 items-baseline">
                  <span className="col-span-2 sm:col-span-1 font-mono text-xs text-[var(--neutral-400)] tabular-nums">
                    03
                  </span>
                  <div className="col-span-10 sm:col-span-11 space-y-1.5">
                    <h3 className="text-[17px] font-semibold text-[var(--neutral-900)]">
                      {stats.totalInterviewQuestions.toLocaleString()} interview questions
                    </h3>
                    <p className="text-[14.5px] text-[var(--neutral-600)] leading-relaxed max-w-[54ch]">
                      Filter flashcards by track, module, and difficulty level, reveal answers when ready, and track what you have reviewed.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Featured Runnable Labs (Open hairline list) */}
        <section className="border-t border-[var(--neutral-150)] bg-white py-16 sm:py-22">
          <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-10 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-600)]">
                  Hands-on
                </p>
                <h2 className="text-[1.85rem] sm:text-[2.25rem] font-medium">
                  Try a code lab
                </h2>
                <p className="text-[15.5px] text-[var(--neutral-600)]">
                  Edit real files and run automated checks right in your browser.
                </p>
              </div>
              <Link
                href="/labs"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-600)] hover:text-[var(--accent-700)] shrink-0"
              >
                <span>View all {stats.totalRunnableLabs} labs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-[var(--neutral-200)]">
              {featuredLabs.map((lab) => (
                <Link
                  key={lab.id}
                  href={`/labs/${lab.id}`}
                  className="group py-6 border-b border-[var(--neutral-150)] flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <p className="font-mono text-[11.5px] text-[var(--neutral-500)] tabular-nums">
                      {getRuntimeLabel(lab.runtime)} &middot; {lab.difficulty} &middot; {lab.estimatedMinutes} min
                    </p>
                    <h3 className="text-[17px] font-semibold text-[var(--neutral-900)] group-hover:text-[var(--accent-600)] transition-colors">
                      <FormattedText text={lab.title} />
                    </h3>
                    <p className="text-[14.5px] text-[var(--neutral-600)] leading-relaxed">
                      <FormattedText text={lab.summary} />
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--accent-600)] pt-1">
                    <span>Open lab</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
