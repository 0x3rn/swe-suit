import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Code2, Layers, Terminal } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FormattedText } from "@/components/ui/formatted-text";
import { SITE } from "@/config/site";
import { getCurrentUser } from "@/lib/auth/server";
import { getAllTracks, getSuiteStats, labManifests } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const stats = getSuiteStats();
  const tracks = getAllTracks();
  const featuredLabs = labManifests.slice(0, 4);
  const user = await getCurrentUser();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--neutral-50)]">
      <SiteHeader user={user} />

      <main className="flex-1">
        {/* 1. Asymmetric Editorial Hero (Collate + Avenpath) */}
        <section className="relative overflow-hidden">
          <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-22">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-600)]">
                    Software Engineering Curriculum
                  </p>
                  <h1 className="text-[2rem] sm:text-[2.65rem] lg:text-[3rem] font-medium leading-[1.12] text-[var(--neutral-900)]">
                    Learn software engineering and run real code in your browser
                  </h1>
                </div>
                <p className="text-base sm:text-lg text-[var(--neutral-600)] max-w-[54ch] leading-relaxed">
                  {SITE.name} brings {stats.totalTracks} structured tracks, {stats.totalLessons} interactive lessons,{" "}
                  {stats.totalInterviewQuestions.toLocaleString()} practice questions, and hands-on code labs into one
                  focused workspace.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/dashboard"
                    className="inline-flex min-h-[44px] px-5 items-center gap-2 text-sm font-semibold text-white bg-[var(--accent-600)] hover:bg-[var(--accent-700)] rounded-[var(--radius-sm)] transition-colors"
                  >
                    <span>Start learning</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/playground"
                    className="inline-flex min-h-[44px] px-5 items-center gap-2 text-sm font-medium text-[var(--neutral-800)] bg-white border border-[var(--neutral-300)] hover:bg-[var(--neutral-100)] rounded-[var(--radius-sm)] transition-colors"
                  >
                    <Terminal className="w-4 h-4 text-[var(--accent-600)]" />
                    <span>Open playground</span>
                  </Link>
                </div>

                <p className="text-sm text-[var(--neutral-600)] tabular-nums">
                  {stats.populatedModules} of {stats.totalModules} modules ready ·{" "}
                  {stats.totalArcades} interactive challenges · {stats.totalRunnableLabs} code labs
                </p>
              </div>

              {/* Layered editorial workbench preview card */}
              <div className="lg:col-span-6 relative sm:pr-2.5 sm:pb-2.5">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute top-2.5 left-2.5 right-0 bottom-0 rounded-[var(--radius-md)] bg-[var(--neutral-100)] border border-[var(--neutral-200)]"
                />
                <div className="relative rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white overflow-hidden shadow-[var(--shadow-subtle)]">
                  <div className="flex items-center justify-between border-b border-[var(--neutral-200)] bg-[var(--neutral-50)] px-4 py-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[var(--neutral-700)]">
                      <Code2 className="w-4 h-4 text-[var(--accent-600)]" />
                      <span>Automated Code Check · Idempotent Ledger</span>
                    </div>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[var(--success-bg)] text-[var(--success-text)] border border-[var(--success-border)]">
                      3 / 3 checks passed
                    </span>
                  </div>
                  <div className="p-5 space-y-4">
                    <pre className="m-0 rounded-[var(--radius-sm)] bg-[#171614] text-[#f3f1ec] p-4 text-xs leading-relaxed overflow-x-auto">
                      <code>{`const r1 = ledger.transfer('t1', 'key-01', { fromId, toId, amountCents: 2500 });
const r2 = ledger.transfer('t1', 'key-01', { fromId, toId, amountCents: 2500 });
// Replay returns identical result without double-debiting balance`}</code>
                    </pre>
                    <ul className="divide-y divide-[var(--neutral-200)] border border-[var(--neutral-200)] rounded-[var(--radius-sm)] list-none p-0 m-0 text-xs">
                      <li className="px-3 py-2 flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-[var(--neutral-800)]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success-text)]" />
                          Enforces cross-tenant BOLA isolation
                        </span>
                        <span className="font-mono text-[var(--success-text)]">PASS</span>
                      </li>
                      <li className="px-3 py-2 flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-[var(--neutral-800)]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success-text)]" />
                          Prevents double-debit on idempotent replay
                        </span>
                        <span className="font-mono text-[var(--success-text)]">PASS</span>
                      </li>
                      <li className="px-3 py-2 flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-[var(--neutral-800)]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success-text)]" />
                          Rejects overdraft without mutating balances
                        </span>
                        <span className="font-mono text-[var(--success-text)]">PASS</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. All 15 Tracks Single-Surface Architectural Ledger */}
        <section className="border-t border-[var(--neutral-200)] bg-white py-14 sm:py-20">
          <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-[66ch] space-y-2">
                <h2 className="text-[1.75rem] sm:text-[2.125rem] font-medium">
                  Fifteen tracks from CS foundations to systems &amp; AI
                </h2>
                <p className="text-[var(--neutral-600)]">
                  Tracks 00 through 03 (Foundations, Frontend, Backend, Databases &amp; Data) are complete and ready to study. Tracks 04 through 14 are scheduled next.
                </p>
              </div>
              <Link
                href="/curriculum"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-600)] hover:text-[var(--accent-700)] shrink-0"
              >
                <span>Explore full catalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="border border-[var(--neutral-200)] rounded-[var(--radius-md)] overflow-hidden divide-y divide-[var(--neutral-200)] bg-[var(--neutral-50)]">
              {tracks.map((track) => (
                <Link
                  key={track.slug}
                  href={`/curriculum/${track.slug}`}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 bg-white hover:bg-[var(--neutral-50)] transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: track.accent }}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs font-semibold text-[var(--neutral-500)] tabular-nums">
                      {track.number}
                    </span>
                    <span className="text-base font-medium text-[var(--neutral-900)] truncate">
                      {track.title}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs tabular-nums shrink-0 pl-6 sm:pl-0">
                    <span className="text-[var(--neutral-600)]">
                      {track.populatedModuleCount}/{track.moduleCount} modules
                    </span>
                    {track.lessonCount > 0 && (
                      <span className="text-[var(--neutral-600)]">
                        {track.lessonCount} lessons · {track.qaCount.toLocaleString()} Q&amp;As
                      </span>
                    )}
                    <span
                      className={`px-2 py-0.5 rounded font-semibold border ${
                        track.status === "ready"
                          ? "bg-[var(--success-bg)] text-[var(--success-text)] border-[var(--success-border)]"
                          : "bg-[var(--neutral-100)] text-[var(--neutral-600)] border-[var(--neutral-200)]"
                      }`}
                    >
                      {track.status === "ready" ? "Ready" : "Coming soon"}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Three-Tier Code Execution Architecture */}
        <section id="execution-tiers" className="border-t border-[var(--neutral-200)] bg-[var(--neutral-50)] py-14 sm:py-20">
          <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-[66ch] space-y-2">
              <h2 className="text-[1.75rem] sm:text-[2.125rem] font-medium">
                How practice works across every track
              </h2>
              <p className="text-[var(--neutral-600)]">
                Write and test code directly in your browser for quick feedback, or open an interactive Linux shell when you are working on full projects.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border border-[var(--neutral-200)] rounded-[var(--radius-md)] bg-white overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[var(--neutral-200)]">
              <article className="p-6 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-600)]">
                  <Code2 className="w-4 h-4" />
                  <span>Browser Labs</span>
                </div>
                <h3 className="text-xl font-medium">Instant local execution</h3>
                <p className="text-sm text-[var(--neutral-600)] leading-relaxed">
                  HTML/CSS live preview, JavaScript and React exercises, Python 3, PostgreSQL, SQLite, and MongoDB run inside your browser with no installation required.
                </p>
              </article>

              <article className="p-6 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-600)]">
                  <Terminal className="w-4 h-4" />
                  <span>Terminal &amp; Containers</span>
                </div>
                <h3 className="text-xl font-medium">Full project shells</h3>
                <p className="text-sm text-[var(--neutral-600)] leading-relaxed">
                  Open an interactive shell for Node.js, multi-file projects, and isolated Linux container exercises in Go, Java, C#, PHP, and Ruby.
                </p>
              </article>

              <article className="p-6 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-600)]">
                  <Layers className="w-4 h-4" />
                  <span>Interview Practice</span>
                </div>
                <h3 className="text-xl font-medium">{stats.totalInterviewQuestions.toLocaleString()} review questions</h3>
                <p className="text-sm text-[var(--neutral-600)] leading-relaxed">
                  Filter questions by track, module, or difficulty in flashcard or list view and save what you have mastered.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 4. Featured Runnable Labs */}
        <section className="border-t border-[var(--neutral-200)] bg-white py-14 sm:py-20">
          <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <h2 className="text-[1.75rem] sm:text-[2.125rem] font-medium">
                  Start with a graded lab right now
                </h2>
                <p className="text-[var(--neutral-600)]">
                  Edit real files, run automated checks, and verify your solutions in seconds.
                </p>
              </div>
              <Link
                href="/labs"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-600)] hover:text-[var(--accent-700)]"
              >
                <span>View all {stats.totalRunnableLabs} labs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {featuredLabs.map((lab) => (
                <Link
                  key={lab.id}
                  href={`/labs/${lab.id}`}
                  className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-[var(--neutral-50)] hover:bg-white hover:border-[var(--accent-600)] p-5 transition-colors flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold px-2 py-0.5 rounded bg-[var(--accent-100)] text-[var(--accent-600)]">
                        {lab.runtime}
                      </span>
                      <span className="text-[var(--neutral-500)]">
                        {lab.difficulty} · {lab.estimatedMinutes} min
                      </span>
                    </div>
                    <h3 className="text-lg font-medium text-[var(--neutral-900)]">
                      <FormattedText text={lab.title} />
                    </h3>
                    <p className="text-sm text-[var(--neutral-600)] leading-relaxed">
                      <FormattedText text={lab.summary} />
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-600)]">
                    <BookOpen className="w-4 h-4" />
                    <span>Open lab workbench</span>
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
