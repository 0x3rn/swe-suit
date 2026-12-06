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
  const stats = getSuiteStats();

  return (
    <WorkspaceShell initialUser={user}>
      <div className="space-y-6">
        <div className="border-b border-[var(--neutral-200)] pb-5 space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-600)]">
            Complete Engineering Roadmap
          </p>
          <h1 className="text-2xl sm:text-3xl font-medium">Curriculum Catalog</h1>
          <p className="text-sm text-[var(--neutral-600)] tabular-nums">
            {stats.totalTracks} tracks · {stats.populatedModules} ready modules ({stats.totalLessons} lessons,{" "}
            {stats.totalInterviewQuestions.toLocaleString()} practice questions) · {stats.plannedModules} upcoming modules
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tracks.map((track) => (
            <Link
              key={track.slug}
              href={`/curriculum/${track.slug}`}
              className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white hover:border-[var(--accent-600)] p-5 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--neutral-600)]">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: track.accent }}
                      aria-hidden="true"
                    />
                    Track {track.number}
                  </span>
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${
                      track.status === "ready"
                        ? "bg-[var(--success-bg)] text-[var(--success-text)] border-[var(--success-border)]"
                        : "bg-[var(--neutral-100)] text-[var(--neutral-600)] border-[var(--neutral-200)]"
                    }`}
                  >
                    {track.status === "ready" ? "Ready" : "Coming soon"}
                  </span>
                </div>
                <h2 className="text-xl font-medium text-[var(--neutral-900)]">{track.title}</h2>
                <p className="text-sm text-[var(--neutral-600)] tabular-nums">
                  {track.populatedModuleCount} of {track.moduleCount} modules ready
                  {track.lessonCount > 0 ? ` · ${track.lessonCount} lessons` : ""}
                  {track.qaCount > 0 ? ` · ${track.qaCount.toLocaleString()} questions` : ""}
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[var(--neutral-200)] text-sm font-semibold text-[var(--accent-600)]">
                <span>{track.status === "ready" ? "Open modules" : "View syllabus"}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </WorkspaceShell>
  );
}
