"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, Bookmark, CheckCircle2, Play } from "lucide-react";
import type { LabManifest, SuiteStats, TrackEntry } from "@/lib/content";
import { EMPTY_PROGRESS, readProgress, subscribeProgress } from "@/lib/progress";

type FilterTab = "ready" | "all" | "planned";

export function DashboardClient({
  stats,
  tracks,
  labs,
}: {
  stats: SuiteStats;
  tracks: TrackEntry[];
  labs: LabManifest[];
}) {
  const [tab, setTab] = useState<FilterTab>("ready");
  const progress = useSyncExternalStore(subscribeProgress, readProgress, () => EMPTY_PROGRESS);

  const visibleTracks = tracks.filter((t) => {
    if (tab === "ready") return t.status === "ready";
    if (tab === "planned") return t.status === "planned";
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Header + quiet inline progress strip */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[var(--neutral-150)] pb-6">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-600)]">
            Workspace
          </p>
          <h1 className="text-3xl sm:text-4xl font-medium">Overview</h1>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13.5px] text-[var(--neutral-600)] tabular-nums">
          <span>
            <strong className="text-[var(--neutral-900)] font-semibold">{progress.completedLessons.length}</strong>{" "}
            <span className="text-[var(--neutral-400)]">/ {stats.totalLessons}</span> lessons
          </span>
          <span>
            <strong className="text-[var(--neutral-900)] font-semibold">{progress.passedLabs.length}</strong>{" "}
            <span className="text-[var(--neutral-400)]">/ {stats.totalRunnableLabs}</span> labs
          </span>
          <span>
            <strong className="text-[var(--neutral-900)] font-semibold">{progress.reviewedQuestions.length}</strong>{" "}
            <span className="text-[var(--neutral-400)]">/ {stats.totalInterviewQuestions.toLocaleString()}</span> Q&amp;As
          </span>
          <span>
            <strong className="text-[var(--neutral-900)] font-semibold">{progress.bookmarkedLessons.length}</strong> saved
          </span>
        </div>
      </header>

      {/* 8/4 Asymmetric Editorial Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-8 space-y-8">
          {/* Continue learning block — clean, uncrowded */}
          <section className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[var(--neutral-500)]">
                  {progress.lastVisited ? "Pick up where you left off" : "Recommended start"}
                </p>
                <h2 className="text-xl sm:text-[22px] font-medium text-[var(--neutral-900)] leading-snug">
                  {progress.lastVisited ? progress.lastVisited.title : "Foundations track"}
                </h2>
                {!progress.lastVisited && (
                  <p className="text-sm text-[var(--neutral-600)]">
                    Start with operating systems, networking, and web fundamentals, or jump straight into a lab.
                  </p>
                )}
              </div>
              <Link
                href={progress.lastVisited ? progress.lastVisited.href : "/curriculum/00-foundations"}
                className="inline-flex min-h-[40px] px-4 items-center justify-center gap-2 text-sm font-medium text-white bg-[var(--accent-600)] hover:bg-[var(--accent-700)] rounded-[var(--radius-sm)] transition-colors shrink-0"
              >
                <Play className="w-3.5 h-3.5" />
                <span>{progress.lastVisited ? "Resume reading" : "Start Foundations"}</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 border-t border-[var(--neutral-150)] text-[13px] font-medium text-[var(--neutral-600)]">
              <span className="text-[11.5px] uppercase tracking-wider text-[var(--neutral-400)] font-semibold">
                Quick jump
              </span>
              <Link href="/labs/js-async-rate-limiter" className="hover:text-[var(--accent-600)] transition-colors">
                JavaScript Lab
              </Link>
              <Link href="/labs/python-data-pipeline" className="hover:text-[var(--accent-600)] transition-colors">
                Python Lab
              </Link>
              <a href="/playground?tab=postgres" className="hover:text-[var(--accent-600)] transition-colors">
                PostgreSQL
              </a>
              <a href="/playground?tab=mongodb" className="hover:text-[var(--accent-600)] transition-colors">
                MongoDB
              </a>
              <Link href="/practice" className="hover:text-[var(--accent-600)] transition-colors">
                Interview Practice
              </Link>
            </div>
          </section>

          {/* Underline-tabbed Curriculum Ledger */}
          <section className="space-y-4">
            <div className="border-b border-[var(--neutral-200)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-6" role="tablist" aria-label="Filter tracks">
                {(
                  [
                    ["ready", `Ready (${stats.populatedTracks})`],
                    ["all", `All (${tracks.length})`],
                    ["planned", `Planned (${stats.totalTracks - stats.populatedTracks})`],
                  ] as const
                ).map(([key, label]) => {
                  const active = tab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTab(key)}
                      className={`pb-3 text-[13.5px] border-b-2 transition-colors cursor-pointer ${
                        active
                          ? "border-[var(--accent-600)] text-[var(--neutral-900)] font-semibold"
                          : "border-transparent text-[var(--neutral-500)] font-medium hover:text-[var(--neutral-900)]"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
              <Link
                href="/curriculum"
                className="pb-3 text-[13px] font-medium text-[var(--accent-600)] hover:text-[var(--accent-700)]"
              >
                Full catalog
              </Link>
            </div>

            <div className="divide-y divide-[var(--neutral-150)] border-b border-[var(--neutral-200)]">
              {visibleTracks.map((track) => (
                <Link
                  key={track.slug}
                  href={`/curriculum/${track.slug}`}
                  className="group flex items-center justify-between gap-4 py-3.5 px-2 -mx-2 rounded-[var(--radius-sm)] hover:bg-white transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-[15px] font-medium text-[var(--neutral-900)] group-hover:text-[var(--accent-600)] transition-colors truncate">
                      {track.title}
                    </p>
                    <p className="text-[13px] text-[var(--neutral-500)] tabular-nums mt-0.5">
                      {track.populatedModuleCount}/{track.moduleCount} modules ready
                      {track.lessonCount > 0 ? ` · ${track.lessonCount} lessons` : ""}
                      {track.qaCount > 0 ? ` · ${track.qaCount.toLocaleString()} Q&As` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`text-[12px] font-medium ${
                        track.status === "ready" ? "text-[var(--success-text)]" : "text-[var(--neutral-400)]"
                      }`}
                    >
                      {track.status === "ready" ? "Ready" : "Planned"}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[var(--neutral-300)] group-hover:text-[var(--accent-600)] transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Right Rail (4 cols): Open hairline lists */}
        <aside className="lg:col-span-4 space-y-8">
          <section className="space-y-3">
            <div className="pb-2.5 border-b border-[var(--neutral-200)] flex items-center justify-between">
              <h2 className="text-[15px] font-semibold text-[var(--neutral-900)]" style={{ fontFamily: "var(--font-sans)" }}>
                Code labs
              </h2>
              <Link href="/labs" className="text-[13px] font-medium text-[var(--accent-600)] hover:text-[var(--accent-700)]">
                All {labs.length}
              </Link>
            </div>
            <div className="divide-y divide-[var(--neutral-150)]">
              {labs.slice(0, 6).map((lab) => {
                const passed = progress.passedLabs.includes(lab.id);
                return (
                  <Link
                    key={lab.id}
                    href={`/labs/${lab.id}`}
                    className="group block py-3 hover:opacity-90 transition-opacity"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[14px] font-medium text-[var(--neutral-900)] group-hover:text-[var(--accent-600)] transition-colors truncate">
                        {lab.title}
                      </span>
                      {passed && <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success-text)] shrink-0" />}
                    </div>
                    <p className="font-mono text-[11.5px] text-[var(--neutral-500)] mt-0.5 tabular-nums">
                      {lab.runtime} &middot; {lab.difficulty} &middot; {lab.estimatedMinutes} min
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="space-y-3">
            <div className="pb-2.5 border-b border-[var(--neutral-200)] flex items-center gap-2">
              <Bookmark className="w-3.5 h-3.5 text-[var(--accent-600)]" />
              <h2 className="text-[15px] font-semibold text-[var(--neutral-900)]" style={{ fontFamily: "var(--font-sans)" }}>
                Saved lessons
              </h2>
            </div>
            {progress.bookmarkedLessons.length === 0 ? (
              <p className="text-[13.5px] text-[var(--neutral-500)] leading-relaxed">
                No saved lessons yet. Open any lesson and select <strong>Save</strong> to pin it here.
              </p>
            ) : (
              <ul className="divide-y divide-[var(--neutral-150)] list-none p-0 m-0">
                {progress.bookmarkedLessons.slice(0, 6).map((key) => {
                  const [trackSlug, modSlug, lessonSlug] = key.split("/");
                  return (
                    <li key={key}>
                      <Link
                        href={`/curriculum/${trackSlug}/${modSlug}?lesson=${encodeURIComponent(lessonSlug || "")}`}
                        className="block py-2.5 text-[14px] text-[var(--neutral-700)] hover:text-[var(--accent-600)] truncate transition-colors"
                      >
                        {lessonSlug || modSlug}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
