"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { CheckCircle2, Eye, EyeOff, Search, Shuffle } from "lucide-react";
import { FormattedText } from "@/components/ui/formatted-text";
import { EMPTY_PROGRESS, markQuestionReviewed, readProgress, subscribeProgress } from "@/lib/progress";

interface InterviewItem {
  id: number;
  trackSlug: string;
  trackTitle: string;
  moduleSlug: string;
  moduleTitle: string;
  level: "Core" | "Advanced";
  category: string;
  question: string;
  answer: string;
}

export function PracticeStudio({
  initialTrack = "all",
  initialModule = "all",
}: {
  initialTrack?: string;
  initialModule?: string;
}) {
  const [items, setItems] = useState<InterviewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [trackFilter, setTrackFilter] = useState(initialTrack);
  const [moduleFilter, setModuleFilter] = useState(initialModule);
  const [levelFilter, setLevelFilter] = useState<"all" | "Core" | "Advanced">("all");
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<"flashcards" | "ledger">("flashcards");
  const [cardIndex, setCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [pageSize, setPageSize] = useState(30);

  const progress = useSyncExternalStore(subscribeProgress, readProgress, () => EMPTY_PROGRESS);

  useEffect(() => {
    let cancelled = false;
    fetch("/data/interview-bank.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<InterviewItem[]>;
      })
      .then((data) => {
        if (!cancelled) {
          setItems(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load interview bank");
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const tracks = useMemo(() => {
    const map = new Map<string, string>();
    items.forEach((i) => map.set(i.trackSlug, i.trackTitle));
    return Array.from(map.entries());
  }, [items]);

  const modules = useMemo(() => {
    const map = new Map<string, string>();
    items
      .filter((i) => trackFilter === "all" || i.trackSlug === trackFilter)
      .forEach((i) => map.set(i.moduleSlug, i.moduleTitle));
    return Array.from(map.entries());
  }, [items, trackFilter]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (trackFilter !== "all" && item.trackSlug !== trackFilter) return false;
      if (moduleFilter !== "all" && item.moduleSlug !== moduleFilter) return false;
      if (levelFilter !== "all" && item.level !== levelFilter) return false;
      if (
        q &&
        !item.question.toLowerCase().includes(q) &&
        !item.answer.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [items, trackFilter, moduleFilter, levelFilter, query]);

  const safeIndex = filtered.length > 0 ? Math.min(cardIndex, filtered.length - 1) : 0;
  const activeCard = filtered[safeIndex];

  if (loading) {
    return (
      <div className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white p-8 text-sm text-[var(--neutral-600)]">
        Loading practice questions...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-[var(--radius-md)] border border-[var(--error-border)] bg-[var(--error-bg)] p-6 text-sm text-[var(--error-text)]">
        Could not load interview bank: {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--neutral-200)] pb-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-600)]">
            Review &amp; Recall
          </p>
          <h1 className="text-2xl sm:text-3xl font-medium">Interview Practice</h1>
        </div>
        <div className="text-sm text-[var(--neutral-600)] tabular-nums">
          <strong className="text-[var(--neutral-900)]">{filtered.length.toLocaleString()}</strong> matching questions ·{" "}
          <strong className="text-[var(--neutral-900)]">{progress.reviewedQuestions.length}</strong> mastered
        </div>
      </div>

      {/* Filter Bar */}
      <div className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
        <label className="text-xs font-semibold text-[var(--neutral-600)] flex flex-col gap-1 lg:col-span-2">
          <span>Search questions or answers</span>
          <span className="relative">
            <Search className="w-4 h-4 text-[var(--neutral-400)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCardIndex(0);
                setRevealed(false);
              }}
              placeholder="e.g. N+1, Raft, Virtual Threads, Solid Queue, CSRF..."
              className="w-full min-h-[38px] pl-9 pr-3 rounded-[var(--radius-sm)] border border-[var(--neutral-300)] text-sm text-[var(--neutral-900)]"
            />
          </span>
        </label>

        <label className="text-xs font-semibold text-[var(--neutral-600)] flex flex-col gap-1">
          <span>Track</span>
          <select
            value={trackFilter}
            onChange={(e) => {
              setTrackFilter(e.target.value);
              setModuleFilter("all");
              setCardIndex(0);
              setRevealed(false);
            }}
            className="min-h-[38px] px-2.5 rounded-[var(--radius-sm)] border border-[var(--neutral-300)] text-sm text-[var(--neutral-900)] bg-white"
          >
            <option value="all">All Tracks</option>
            {tracks.map(([slug, title]) => (
              <option key={slug} value={slug}>
                {title}
              </option>
            ))}
          </select>
        </label>

        <label className="text-xs font-semibold text-[var(--neutral-600)] flex flex-col gap-1">
          <span>Module</span>
          <select
            value={moduleFilter}
            onChange={(e) => {
              setModuleFilter(e.target.value);
              setCardIndex(0);
              setRevealed(false);
            }}
            className="min-h-[38px] px-2.5 rounded-[var(--radius-sm)] border border-[var(--neutral-300)] text-sm text-[var(--neutral-900)] bg-white"
          >
            <option value="all">All Modules</option>
            {modules.map(([slug, title]) => (
              <option key={slug} value={slug}>
                {title}
              </option>
            ))}
          </select>
        </label>

        <label className="text-xs font-semibold text-[var(--neutral-600)] flex flex-col gap-1">
          <span>Level</span>
          <select
            value={levelFilter}
            onChange={(e) => {
              setLevelFilter(e.target.value as "all" | "Core" | "Advanced");
              setCardIndex(0);
              setRevealed(false);
            }}
            className="min-h-[38px] px-2.5 rounded-[var(--radius-sm)] border border-[var(--neutral-300)] text-sm text-[var(--neutral-900)] bg-white"
          >
            <option value="all">All Levels</option>
            <option value="Core">Core (Q1–100)</option>
            <option value="Advanced">Advanced (Q101–200)</option>
          </select>
        </label>
      </div>

      {/* Mode Switch */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setMode("flashcards")}
          className={`min-h-[38px] px-4 rounded-[var(--radius-sm)] text-sm font-semibold border cursor-pointer ${
            mode === "flashcards"
              ? "bg-[var(--accent-600)] text-white border-[var(--accent-600)]"
              : "bg-white text-[var(--neutral-700)] border-[var(--neutral-300)]"
          }`}
        >
          Flashcards
        </button>
        <button
          type="button"
          onClick={() => setMode("ledger")}
          className={`min-h-[38px] px-4 rounded-[var(--radius-sm)] text-sm font-semibold border cursor-pointer ${
            mode === "ledger"
              ? "bg-[var(--accent-600)] text-white border-[var(--accent-600)]"
              : "bg-white text-[var(--neutral-700)] border-[var(--neutral-300)]"
          }`}
        >
          Browse All
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white p-8 text-sm text-[var(--neutral-600)]">
          No questions match your current filters. Clear the search box or switch tracks.
        </div>
      ) : mode === "flashcards" && activeCard ? (
        <div className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white p-6 sm:p-8 space-y-6 max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold px-2 py-0.5 rounded bg-[var(--accent-100)] text-[var(--accent-600)]">
                {activeCard.trackTitle} · {activeCard.moduleTitle}
              </span>
              <span className="px-2 py-0.5 rounded bg-[var(--neutral-100)] text-[var(--neutral-700)]">
                {activeCard.level} · {activeCard.category}
              </span>
            </div>
            <span className="font-mono text-[var(--neutral-500)] tabular-nums">
              Card {safeIndex + 1} / {filtered.length}
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-medium leading-snug">
            <FormattedText text={activeCard.question} />
          </h2>

          {revealed ? (
            <div className="rounded-[var(--radius-sm)] border border-[var(--neutral-200)] bg-[var(--neutral-50)] p-5 text-sm sm:text-base text-[var(--neutral-800)] leading-relaxed">
              <FormattedText text={activeCard.answer} />
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="w-full min-h-[52px] rounded-[var(--radius-sm)] border border-dashed border-[var(--neutral-300)] bg-[var(--neutral-50)] hover:bg-[var(--neutral-100)] text-sm font-semibold text-[var(--accent-600)] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>Reveal answer</span>
            </button>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--neutral-200)]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safeIndex <= 0}
                onClick={() => {
                  setCardIndex((i) => Math.max(0, i - 1));
                  setRevealed(false);
                }}
                className="min-h-[38px] px-3.5 rounded-[var(--radius-sm)] border border-[var(--neutral-300)] bg-white text-sm font-medium disabled:opacity-40 cursor-pointer"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => {
                  const rnd = Math.floor(Math.random() * filtered.length);
                  setCardIndex(rnd);
                  setRevealed(false);
                }}
                className="min-h-[38px] px-3.5 rounded-[var(--radius-sm)] border border-[var(--neutral-300)] bg-white text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Shuffle className="w-4 h-4" />
                <span>Random</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {revealed && (
                <button
                  type="button"
                  onClick={() => setRevealed(false)}
                  className="min-h-[38px] px-3 rounded-[var(--radius-sm)] border border-[var(--neutral-300)] text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                >
                  <EyeOff className="w-3.5 h-3.5" />
                  Hide
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  markQuestionReviewed(activeCard.id);
                  if (safeIndex < filtered.length - 1) {
                    setCardIndex(safeIndex + 1);
                    setRevealed(false);
                  }
                }}
                className="min-h-[38px] px-4 rounded-[var(--radius-sm)] bg-[var(--accent-600)] hover:bg-[var(--accent-700)] text-white text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Mark mastered &amp; next</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white divide-y divide-[var(--neutral-200)]">
            {filtered.slice(0, pageSize).map((item) => (
              <details key={item.id} className="group p-4">
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold text-[var(--neutral-500)]">
                      {item.trackTitle} · {item.moduleTitle} · {item.level}
                    </span>
                    <p className="text-sm sm:text-base font-medium text-[var(--neutral-900)]">
                      <FormattedText text={item.question} />
                    </p>
                  </div>
                  {progress.reviewedQuestions.includes(item.id) && (
                    <CheckCircle2 className="w-4 h-4 text-[var(--success-text)] shrink-0 mt-1" />
                  )}
                </summary>
                <p className="mt-3 pt-3 border-t border-[var(--neutral-200)] text-sm text-[var(--neutral-700)] leading-relaxed">
                  <FormattedText text={item.answer} />
                </p>
              </details>
            ))}
          </div>
          {filtered.length > pageSize && (
            <button
              type="button"
              onClick={() => setPageSize((s) => s + 40)}
              className="min-h-[40px] px-4 rounded-[var(--radius-sm)] border border-[var(--neutral-300)] bg-white hover:bg-[var(--neutral-100)] text-sm font-semibold cursor-pointer"
            >
              Show 40 more ({filtered.length - pageSize} remaining)
            </button>
          )}
        </div>
      )}
    </div>
  );
}
