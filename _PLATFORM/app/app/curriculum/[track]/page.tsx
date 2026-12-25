import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ModuleIcon } from "@/components/curriculum/module-icon";
import { WorkspaceShell } from "@/components/layout/workspace-shell";
import { requireAuthenticatedUser } from "@/lib/auth/server";
import { getTrackBySlug } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function TrackDetailPage({
  params,
}: {
  params: Promise<{ track: string }>;
}) {
  const { track: trackSlug } = await params;
  const user = await requireAuthenticatedUser(`/curriculum/${trackSlug}`);
  const track = getTrackBySlug(trackSlug);
  if (!track) notFound();

  return (
    <WorkspaceShell initialUser={user}>
      <div className="space-y-8">
        <header className="space-y-4 border-b border-[var(--neutral-150)] pb-6">
          <Link
            href="/curriculum"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--neutral-500)] hover:text-[var(--neutral-900)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All tracks</span>
          </Link>
          <div className="space-y-2">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-600)]">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: track.accent }}
                aria-hidden="true"
              />
              <span>{track.status === "ready" ? "Ready track" : "Planned track"}</span>
            </p>
            <h1 className="text-3xl sm:text-4xl font-medium">{track.title}</h1>
            <p className="text-[14.5px] text-[var(--neutral-600)] tabular-nums">
              {track.populatedModuleCount} of {track.moduleCount} modules ready
              {track.lessonCount > 0 ? ` · ${track.lessonCount} lessons` : ""}
              {track.qaCount > 0 ? ` · ${track.qaCount.toLocaleString()} practice questions` : ""}
            </p>
          </div>
        </header>

        <div className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white overflow-hidden divide-y divide-[var(--neutral-150)]">
          {track.modules.map((mod, idx) => (
            <Link
              key={mod.slug}
              href={`/curriculum/${track.slug}/${mod.slug}`}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 hover:bg-[var(--neutral-50)] transition-colors"
            >
              <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                <span className="hidden sm:inline-block font-mono text-xs text-[var(--neutral-400)] tabular-nums w-6 shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <ModuleIcon slug={mod.slug} title={mod.title} size="md" />
                <div className="min-w-0">
                  <p className="text-[15.5px] font-medium text-[var(--neutral-900)] group-hover:text-[var(--accent-600)] transition-colors leading-snug">
                    {mod.title}
                  </p>
                  <p className="text-[13px] text-[var(--neutral-500)] mt-0.5 tabular-nums">
                    {mod.status === "ready" ? (
                      <>
                        {mod.lessonCount} {mod.lessonCount === 1 ? "lesson" : "lessons"}
                        {mod.hasArcade ? " · challenges" : ""}
                        {mod.qaCount > 0 ? ` · ${mod.qaCount} Q&As` : ""}
                      </>
                    ) : (
                      "Planned module"
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0 pl-12 sm:pl-0">
                <span
                  className={`text-[12px] font-medium ${
                    mod.status === "ready" ? "text-[var(--success-text)]" : "text-[var(--neutral-400)]"
                  }`}
                >
                  {mod.status === "ready" ? "Ready" : "Planned"}
                </span>
                <ArrowRight className="w-4 h-4 text-[var(--neutral-300)] group-hover:text-[var(--accent-600)] transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </WorkspaceShell>
  );
}
