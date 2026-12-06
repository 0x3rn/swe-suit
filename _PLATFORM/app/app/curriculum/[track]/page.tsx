import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Gamepad2, HelpCircle } from "lucide-react";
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
      <div className="space-y-6">
        <div className="space-y-3 border-b border-[var(--neutral-200)] pb-5">
          <Link
            href="/curriculum"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--neutral-600)] hover:text-[var(--neutral-900)]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All 15 Tracks</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: track.accent }}
              aria-hidden="true"
            />
            <span className="font-mono text-sm font-semibold text-[var(--neutral-500)]">
              Track {track.number}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-medium">{track.title}</h1>
          <p className="text-sm text-[var(--neutral-600)] tabular-nums">
            {track.populatedModuleCount} of {track.moduleCount} modules ready · {track.lessonCount} lessons ·{" "}
            {track.qaCount.toLocaleString()} practice questions
          </p>
        </div>

        <div className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white overflow-hidden divide-y divide-[var(--neutral-200)]">
          {track.modules.map((mod) => (
            <Link
              key={mod.slug}
              href={`/curriculum/${track.slug}/${mod.slug}`}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 hover:bg-[var(--neutral-50)] transition-colors"
            >
              <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                <span className="font-mono text-xs font-semibold text-[var(--neutral-500)] pt-0.5 sm:pt-0 tabular-nums">
                  {mod.number}
                </span>
                <div className="min-w-0">
                  <p className="text-base font-medium text-[var(--neutral-900)]">{mod.title}</p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--neutral-500)] mt-1 tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5" />
                      {mod.lessonCount} lessons
                    </span>
                    {mod.hasArcade && (
                      <span className="inline-flex items-center gap-1">
                        <Gamepad2 className="w-3.5 h-3.5" />
                        Challenges
                      </span>
                    )}
                    {mod.qaCount > 0 && (
                      <span className="inline-flex items-center gap-1">
                        <HelpCircle className="w-3.5 h-3.5" />
                        {mod.qaCount} Questions
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${
                    mod.status === "ready"
                      ? "bg-[var(--success-bg)] text-[var(--success-text)] border-[var(--success-border)]"
                      : "bg-[var(--neutral-100)] text-[var(--neutral-600)] border-[var(--neutral-200)]"
                  }`}
                >
                  {mod.status === "ready" ? "Ready" : "Coming soon"}
                </span>
                <ArrowRight className="w-4 h-4 text-[var(--neutral-400)]" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </WorkspaceShell>
  );
}
