import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WorkspaceShell } from "@/components/layout/workspace-shell";
import { requireAuthenticatedUser } from "@/lib/auth/server";
import { getAllTracks, getSuiteStats } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Curriculum Catalog",
};

export default async function CurriculumPage() {
  const user = await requireAuthenticatedUser("/curriculum");
  const tracks = getAllTracks();
  const readyTracks = tracks.filter((t) => t.status === "ready");
  const plannedTracks = tracks.filter((t) => t.status !== "ready");
  const stats = getSuiteStats();

  return (
    <WorkspaceShell initialUser={user}>
      <div className="space-y-10">
        <header className="border-b border-[var(--neutral-150)] pb-6 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-600)]">
            Curriculum
          </p>
          <h1 className="text-3xl sm:text-4xl font-medium">Curriculum catalog</h1>
          <p className="text-[15px] text-[var(--neutral-600)] tabular-nums max-w-[64ch]">
            {stats.populatedTracks} ready tracks ({stats.populatedModules} modules, {stats.totalLessons} lessons,{" "}
            {stats.totalInterviewQuestions.toLocaleString()} practice questions) and {plannedTracks.length} upcoming tracks.
          </p>
        </header>

        {/* Ready Tracks — Primary open hairline ledger */}
        <section className="space-y-3">
          <h2 className="text-xl font-medium">Ready to study ({readyTracks.length})</h2>
          <div className="border-t border-b border-[var(--neutral-200)] divide-y divide-[var(--neutral-150)] bg-white px-2 sm:px-5 rounded-[var(--radius-md)] border-x">
            {readyTracks.map((track, idx) => (
              <Link
                key={track.slug}
                href={`/curriculum/${track.slug}`}
                className="group grid grid-cols-1 sm:grid-cols-12 sm:items-center gap-2 sm:gap-4 py-4 sm:py-5 hover:bg-[var(--neutral-50)] -mx-2 sm:-mx-5 px-4 sm:px-5 transition-colors"
              >
                <div className="sm:col-span-6 flex items-baseline gap-3.5 min-w-0">
                  <span className="font-mono text-xs text-[var(--neutral-400)] tabular-nums shrink-0">
                    {String(idx).padStart(2, "0")}
                  </span>
                  <span
                    className="text-[19px] font-medium text-[var(--neutral-900)] group-hover:text-[var(--accent-600)] transition-colors truncate"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {track.title}
                  </span>
                </div>
                <div className="sm:col-span-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] text-[var(--neutral-600)] tabular-nums pl-7 sm:pl-0">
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
        </section>

        {/* Planned Tracks — Calm compact roadmap list */}
        {plannedTracks.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-xl font-medium text-[var(--neutral-800)]">
              Planned tracks ({plannedTracks.length})
            </h2>
            <div className="border-t border-b border-[var(--neutral-200)] divide-y divide-[var(--neutral-150)]">
              {plannedTracks.map((track) => (
                <Link
                  key={track.slug}
                  href={`/curriculum/${track.slug}`}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 py-3.5 px-2 -mx-2 rounded-[var(--radius-sm)] hover:bg-white transition-colors"
                >
                  <span className="text-[15px] font-medium text-[var(--neutral-700)] group-hover:text-[var(--accent-600)] transition-colors">
                    {track.title}
                  </span>
                  <div className="flex items-center gap-4 text-[13px] text-[var(--neutral-500)] tabular-nums shrink-0">
                    <span>{track.moduleCount} planned modules</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--neutral-300)] group-hover:text-[var(--accent-600)] transition-colors hidden sm:block" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </WorkspaceShell>
  );
}
