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
        Could not load the questions: {error}
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--neutral-150)] pb-6">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-600)]">
            Active recall
          </p>
          <h1 className="text-3xl sm:text-4xl font-medium">Interview practice</h1>
        </div>
        <div className="text-[13.5px] text-[var(--neutral-600)] tabular-nums">
          <strong className="text-[var(--neutral-900)] font-semibold">{filtered.length.toLocaleString()}</strong> matching &middot;{" "}
          <strong className="text-[var(--neutral-900)] font-semibold">{progress.reviewedQuestions.length}</strong> mastered
        </div>
      </header>

      {/* Filter Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
        <label className="text-xs font-medium text-[var(--neutral-500)] flex flex-col gap-1.5 lg:col-span-2">
          <span>Search questions or answers</span>
          <span className="relative">
            <Search className="w-3.5 h-3.5 text-[var(--neutral-400)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCardIndex(0);
                setRevealed(false);
              }}
              placeholder="Indexes, caching, authentication, React state..."
              className="w-full min-h-[38px] pl-9 pr-3 rounded-[var(--radius-sm)] border border-[var(--neutral-200)] bg-white text-sm text-[var(--neutral-900)]"
            />
          </span>
        </label>

        <label className="text-xs font-medium text-[var(--neutral-500)] flex flex-col gap-1.5">
          <span>Track</span>
          <select
            value={trackFilter}
            onChange={(e) => {
              setTrackFilter(e.target.value);
              setModuleFilter("all");
              setCardIndex(0);
              setRevealed(false);
            }}
            className="min-h-[38px] px-2.5 rounded-[var(--radius-sm)] border border-[var(--neutral-200)] text-sm text-[var(--neutral-900)] bg-white"
          >
            <option value="all">All tracks</option>
            {tracks.map(([slug, title]) => (
              <option key={slug} value={slug}>
                {title}
              </option>
            ))}
          </select>
        </label>

        <label className="text-xs font-medium text-[var(--neutral-500)] flex flex-col gap-1.5">
          <span>Module</span>
          <select
            value={moduleFilter}
            onChange={(e) => {
              setModuleFilter(e.target.value);
              setCardIndex(0);
              setRevealed(false);
            }}
            className="min-h-[38px] px-2.5 rounded-[var(--radius-sm)] border border-[var(--neutral-200)] text-sm text-[var(--neutral-900)] bg-white"
          >
            <option value="all">All modules</option>
            {modules.map(([slug, title]) => (
              <option key={slug} value={slug}>
                {title}
              </option>
            ))}
          </select>
        </label>

        <label className="text-xs font-medium text-[var(--neutral-500)] flex flex-col gap-1.5">
          <span>Level</span>
          <select
            value={levelFilter}
            onChange={(e) => {
              setLevelFilter(e.target.value as "all" | "Core" | "Advanced");
              setCardIndex(0);
              setRevealed(false);
            }}
            className="min-h-[38px] px-2.5 rounded-[var(--radius-sm)] border border-[var(--neutral-200)] text-sm text-[var(--neutral-900)] bg-white"
          >
            <option value="all">All levels</option>
            <option value="Core">Core</option>
            <option value="Advanced">Advanced</option>
          </select>
        </label>
      </div>

      {/* Mode Switch — quiet underline tabs */}
      <div className="border-b border-[var(--neutral-200)] flex items-center gap-6">
        <button
          type="button"
          onClick={() => setMode("flashcards")}
          className={`pb-2.5 text-[13.5px] border-b-2 transition-colors cursor-pointer ${
            mode === "flashcards"
              ? "border-[var(--accent-600)] text-[var(--neutral-900)] font-semibold"
              : "border-transparent text-[var(--neutral-500)] font-medium hover:text-[var(--neutral-900)]"
          }`}
        >
          Flashcards
        </button>
        <button
          type="button"
          onClick={() => setMode("ledger")}
          className={`pb-2.5 text-[13.5px] border-b-2 transition-colors cursor-pointer ${
            mode === "ledger"
              ? "border-[var(--accent-600)] text-[var(--neutral-900)] font-semibold"
              : "border-transparent text-[var(--neutral-500)] font-medium hover:text-[var(--neutral-900)]"
          }`}
        >
          Browse all
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white p-8 text-sm text-[var(--neutral-600)]">
          No questions match your current filters. Clear the search box or switch tracks.
        </div>
      ) : mode === "flashcards" && activeCard ? (
        <div className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white p-6 sm:p-9 space-y-6 max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--neutral-500)]">
            <span className="font-medium">
              {activeCard.trackTitle} &middot; {activeCard.moduleTitle} &middot; {activeCard.level}
            </span>
            <span className="font-mono tabular-nums">
              {safeIndex + 1} / {filtered.length}
            </span>
          </div>

          <h2 className="text-[1.4rem] sm:text-[1.65rem] font-medium leading-snug text-[var(--neutral-900)]">
            <FormattedText text={activeCard.question} />
          </h2>

          {revealed ? (
            <div className="border-l-3 border-[var(--accent-600)] bg-[var(--neutral-50)] px-5 py-4 text-[15px] text-[var(--ink-body)] leading-[1.7] rounded-r-[var(--radius-sm)]">
              <FormattedText text={activeCard.answer} />
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="w-full min-h-[50px] rounded-[var(--radius-sm)] border border-dashed border-[var(--neutral-300)] bg-[var(--neutral-50)] hover:bg-[var(--neutral-100)] text-sm font-medium text-[var(--accent-600)] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Eye className="w-4 h-4" />
              <span>Reveal answer</span>
            </button>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-[var(--neutral-150)]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safeIndex <= 0}
                onClick={() => {
                  setCardIndex((i) => Math.max(0, i - 1));
                  setRevealed(false);
                }}
                className="min-h-[36px] px-3.5 rounded-[var(--radius-sm)] border border-[var(--neutral-200)] bg-white hover:bg-[var(--neutral-50)] text-[13px] font-medium disabled:opacity-40 cursor-pointer"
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
                className="min-h-[36px] px-3.5 rounded-[var(--radius-sm)] border border-[var(--neutral-200)] bg-white hover:bg-[var(--neutral-50)] text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Random</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {revealed && (
                <button
                  type="button"
                  onClick={() => setRevealed(false)}
                  className="min-h-[36px] px-3 rounded-[var(--radius-sm)] text-[13px] font-medium text-[var(--neutral-600)] hover:bg-[var(--neutral-100)] inline-flex items-center gap-1.5 cursor-pointer"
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
                className="min-h-[36px] px-4 rounded-[var(--radius-sm)] bg-[var(--accent-600)] hover:bg-[var(--accent-700)] text-white text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Mark mastered</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="border-t border-b border-[var(--neutral-200)] divide-y divide-[var(--neutral-150)]">
            {filtered.slice(0, pageSize).map((item) => (
              <details key={item.id} className="group py-4 px-2 -mx-2 rounded-[var(--radius-sm)] hover:bg-white transition-colors">
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[11.5px] font-medium text-[var(--neutral-500)]">
                      {item.trackTitle} &middot; {item.moduleTitle} &middot; {item.level}
                    </span>
                    <p className="text-[15px] font-medium text-[var(--neutral-900)]">
                      <FormattedText text={item.question} />
                    </p>
                  </div>
                  {progress.reviewedQuestions.includes(item.id) && (
                    <CheckCircle2 className="w-4 h-4 text-[var(--success-text)] shrink-0 mt-1" />
                  )}
                </summary>
                <p className="mt-3 pl-4 border-l-2 border-[var(--neutral-200)] text-[14.5px] text-[var(--ink-body)] leading-[1.68] max-w-[68ch]">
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
