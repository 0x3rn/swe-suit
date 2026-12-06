"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, Bookmark, CheckCircle2, Code2, Play, Sparkles } from "lucide-react";
import type { LabManifest, SuiteStats, TrackEntry } from "@/lib/content";
import { EMPTY_PROGRESS, readProgress, subscribeProgress } from "@/lib/progress";

type FilterTab = "all" | "ready" | "planned";

export function DashboardClient({
  stats,
  tracks,
  labs,
}: {
  stats: SuiteStats;
  tracks: TrackEntry[];
  labs: LabManifest[];
}) {
  const [tab, setTab] = useState<FilterTab>("all");
  const progress = useSyncExternalStore(subscribeProgress, readProgress, () => EMPTY_PROGRESS);

  const visibleTracks = tracks.filter((t) => {
    if (tab === "ready") return t.status === "ready";
    if (tab === "planned") return t.status === "planned";
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Slim Collate-style editorial status ribbon (no 4-KPI box bloat) */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--neutral-200)] pb-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-600)]">
            Learning Workspace
          </p>
          <h1 className="text-2xl sm:text-3xl font-medium">Overview</h1>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[var(--neutral-600)] tabular-nums">
          <span>
            <strong className="text-[var(--neutral-900)]">{progress.completedLessons.length}</strong> /{" "}
            {stats.totalLessons} lessons done
          </span>
          <span className="text-[var(--neutral-300)]" aria-hidden="true">|</span>
          <span>
            <strong className="text-[var(--neutral-900)]">{progress.passedLabs.length}</strong> /{" "}
            {stats.totalRunnableLabs} labs passed
          </span>
          <span className="text-[var(--neutral-300)]" aria-hidden="true">|</span>
          <span>
            <strong className="text-[var(--neutral-900)]">{progress.reviewedQuestions.length}</strong> /{" "}
            {stats.totalInterviewQuestions.toLocaleString()} Q&amp;As reviewed
          </span>
          <span className="text-[var(--neutral-300)]" aria-hidden="true">|</span>
          <span>
            <strong className="text-[var(--neutral-900)]">{progress.bookmarkedLessons.length}</strong> bookmarks
          </span>
        </div>
      </div>

      {/* 8/4 Asymmetric Editorial Workbench (Collate pattern) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Quick-Start / Continue Learning card */}
          <section className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-medium">
                  {progress.lastVisited ? "Continue where you left off" : "Recommended starting point"}
                </h2>
                <p className="text-sm text-[var(--neutral-600)] mt-0.5">
                  {progress.lastVisited
                    ? progress.lastVisited.title
                    : "Start with Foundations, jump straight into Modern Backend, or run a graded browser lab."}
                </p>
              </div>
              <Link
                href={progress.lastVisited ? progress.lastVisited.href : "/curriculum/00-foundations"}
                className="inline-flex min-h-[40px] px-4 items-center gap-2 text-sm font-semibold text-white bg-[var(--accent-600)] hover:bg-[var(--accent-700)] rounded-[var(--radius-sm)] transition-colors"
              >
                <Play className="w-4 h-4" />
                <span>{progress.lastVisited ? "Resume" : "Start Track 00"}</span>
              </Link>
            </div>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--neutral-200)]">
              <Link
                href="/labs/js-async-rate-limiter"
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-[var(--radius-sm)] bg-[var(--neutral-50)] border border-[var(--neutral-200)] hover:border-[var(--accent-600)] text-[var(--neutral-800)]"
              >
                <Code2 className="w-3.5 h-3.5 text-[var(--accent-600)]" />
                JavaScript Lab
              </Link>
              <Link
                href="/labs/python-data-pipeline"
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-[var(--radius-sm)] bg-[var(--neutral-50)] border border-[var(--neutral-200)] hover:border-[var(--accent-600)] text-[var(--neutral-800)]"
              >
                <Code2 className="w-3.5 h-3.5 text-[var(--accent-600)]" />
                Python Lab
              </Link>
              <Link
                href="/playground?tab=postgres"
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-[var(--radius-sm)] bg-[var(--neutral-50)] border border-[var(--neutral-200)] hover:border-[var(--accent-600)] text-[var(--neutral-800)]"
              >
                <Code2 className="w-3.5 h-3.5 text-[var(--accent-600)]" />
                PostgreSQL
              </Link>
              <Link
                href="/playground?tab=mongodb"
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-[var(--radius-sm)] bg-[var(--neutral-50)] border border-[var(--neutral-200)] hover:border-[var(--accent-600)] text-[var(--neutral-800)]"
              >
                <Code2 className="w-3.5 h-3.5 text-[var(--accent-600)]" />
                MongoDB
              </Link>
              <Link
                href="/playground?tab=terminal"
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-[var(--radius-sm)] bg-[var(--neutral-50)] border border-[var(--neutral-200)] hover:border-[var(--accent-600)] text-[var(--neutral-800)]"
              >
                <Code2 className="w-3.5 h-3.5 text-[var(--accent-600)]" />
                Node.js Terminal
              </Link>
              <Link
                href="/practice"
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-[var(--radius-sm)] bg-[var(--neutral-50)] border border-[var(--neutral-200)] hover:border-[var(--accent-600)] text-[var(--neutral-800)]"
              >
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent-600)]" />
                {stats.totalInterviewQuestions.toLocaleString()} Practice Questions
              </Link>
            </div>
          </section>

          {/* Single-surface underline-tabbed Curriculum Ledger */}
          <section className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white overflow-hidden">
            <div className="px-5 pt-4 border-b border-[var(--neutral-200)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-5" role="tablist" aria-label="Filter tracks">
                {(
                  [
                    ["all", `All tracks (${tracks.length})`],
                    ["ready", `Ready (${stats.populatedTracks})`],
                    ["planned", `Coming soon (${stats.totalTracks - stats.populatedTracks})`],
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
                      className={`pb-3 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
                        active
                          ? "border-[var(--accent-600)] text-[var(--accent-600)] font-semibold"
                          : "border-transparent text-[var(--neutral-600)] hover:text-[var(--neutral-900)]"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
              <Link
                href="/curriculum"
                className="pb-3 text-xs font-semibold text-[var(--accent-600)] hover:underline"
              >
                Full Catalog
              </Link>
            </div>

            <div className="divide-y divide-[var(--neutral-200)]">
              {visibleTracks.map((track) => (
                <Link
                  key={track.slug}
                  href={`/curriculum/${track.slug}`}
                  className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-[var(--neutral-50)] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: track.accent }}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-[var(--neutral-500)] tabular-nums">
                      {track.number}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--neutral-900)] truncate">{track.title}</p>
                      <p className="text-xs text-[var(--neutral-500)] tabular-nums">
                        {track.populatedModuleCount}/{track.moduleCount} modules ready
                        {track.lessonCount > 0 ? ` · ${track.lessonCount} lessons` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${
                        track.status === "ready"
                          ? "bg-[var(--success-bg)] text-[var(--success-text)] border-[var(--success-border)]"
                          : "bg-[var(--neutral-100)] text-[var(--neutral-600)] border-[var(--neutral-200)]"
                      }`}
                    >
                      {track.status === "ready" ? "Ready" : "Coming soon"}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[var(--neutral-400)]" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Right Rail (4 cols): Runnable Labs & Bookmarks */}
        <aside className="lg:col-span-4 space-y-6">
          <section className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white overflow-hidden">
            <div className="px-4 py-3.5 border-b border-[var(--neutral-200)] flex items-center justify-between">
              <h2 className="text-base font-semibold">Runnable Code Labs</h2>
              <Link href="/labs" className="text-xs font-semibold text-[var(--accent-600)] hover:underline">
                All {labs.length}
              </Link>
            </div>
            <div className="divide-y divide-[var(--neutral-200)]">
              {labs.slice(0, 6).map((lab) => {
                const passed = progress.passedLabs.includes(lab.id);
                return (
                  <Link
                    key={lab.id}
                    href={`/labs/${lab.id}`}
                    className="block px-4 py-3 hover:bg-[var(--neutral-50)] transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-[var(--neutral-900)] truncate">
                        {lab.title}
                      </span>
                      {passed && <CheckCircle2 className="w-4 h-4 text-[var(--success-text)] shrink-0" />}
                    </div>
                    <p className="text-xs text-[var(--neutral-500)] mt-0.5">
                      {lab.runtime} · {lab.difficulty} · {lab.estimatedMinutes} min
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white overflow-hidden">
            <div className="px-4 py-3.5 border-b border-[var(--neutral-200)] flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-[var(--accent-600)]" />
              <h2 className="text-base font-semibold">Bookmarked Lessons</h2>
            </div>
            {progress.bookmarkedLessons.length === 0 ? (
              <p className="p-4 text-sm text-[var(--neutral-600)]">
                No bookmarks yet. Open any lesson and click <strong>Bookmark</strong> to pin it here for quick review.
              </p>
            ) : (
              <ul className="divide-y divide-[var(--neutral-200)] list-none p-0 m-0">
                {progress.bookmarkedLessons.slice(0, 6).map((key) => {
                  const [trackSlug, modSlug, lessonSlug] = key.split("/");
                  return (
                    <li key={key}>
                      <Link
                        href={`/curriculum/${trackSlug}/${modSlug}?lesson=${encodeURIComponent(lessonSlug || "")}`}
                        className="block px-4 py-2.5 text-sm text-[var(--neutral-800)] hover:bg-[var(--neutral-50)] truncate"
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
