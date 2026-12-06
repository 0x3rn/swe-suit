"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Search, X, ArrowRight } from "lucide-react";
import { searchCatalog, type SearchResult } from "@/lib/content";

export function GlobalSearch({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const results: SearchResult[] = query.trim() ? searchCatalog(query, 16) : [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/35 px-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Search curriculum and code labs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white shadow-[var(--shadow-raised)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--neutral-200)] px-4 h-13">
          <Search className="w-4 h-4 text-[var(--neutral-500)] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tracks, modules, lessons, or runnable labs (e.g. Rails, SQL, Go, Auth)..."
            className="w-full bg-transparent text-sm text-[var(--neutral-900)] placeholder:text-[var(--neutral-400)] outline-none py-3"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-[var(--radius-sm)] text-[var(--neutral-500)] hover:bg-[var(--neutral-100)] hover:text-[var(--neutral-900)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto divide-y divide-[var(--neutral-200)]">
          {!query.trim() ? (
            <div className="p-6 text-sm text-[var(--neutral-600)] space-y-2">
              <p className="font-medium text-[var(--neutral-800)]">Quick jump across the suite</p>
              <p>
                Try typing <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--neutral-100)]">Rails</span>,{" "}
                <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--neutral-100)]">SQL</span>,{" "}
                <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--neutral-100)]">Python</span>,{" "}
                <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--neutral-100)]">React</span>, or{" "}
                <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--neutral-100)]">RFC 9457</span>.
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="p-6 text-sm text-[var(--neutral-600)]">
              No matching tracks, lessons, or labs for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item) =>
              item.href.startsWith("/playground") || item.href.startsWith("/labs/webcontainer-") ? (
                <a
                  key={`${item.kind}-${item.href}`}
                  href={item.href}
                  onClick={onClose}
                  className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[var(--neutral-50)] transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded bg-[var(--accent-100)] text-[var(--accent-600)] shrink-0">
                        {item.badge}
                      </span>
                      <span className="text-sm font-medium text-[var(--neutral-900)] truncate">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--neutral-500)] truncate mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--neutral-400)] shrink-0" />
                </a>
              ) : (
                <Link
                  key={`${item.kind}-${item.href}`}
                  href={item.href}
                  onClick={onClose}
                  className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[var(--neutral-50)] transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded bg-[var(--accent-100)] text-[var(--accent-600)] shrink-0">
                        {item.badge}
                      </span>
                      <span className="text-sm font-medium text-[var(--neutral-900)] truncate">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--neutral-500)] truncate mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--neutral-400)] shrink-0" />
                </Link>
              )
            )
          )}
        </div>
      </div>
    </div>
  );
}
