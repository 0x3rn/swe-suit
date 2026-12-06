"use client";

import { useMemo, useState } from "react";
import type { InterviewQA } from "@/content/interviewBasic";

export function InterviewsClient({
  basic,
  advanced,
}: {
  basic: readonly InterviewQA[];
  advanced: readonly InterviewQA[];
}) {
  const [tier, setTier] = useState<"all" | "basic" | "advanced">("all");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const combined = useMemo(() => {
    if (tier === "basic") return basic;
    if (tier === "advanced") return advanced;
    return [...basic, ...advanced];
  }, [tier, basic, advanced]);

  const categories = useMemo(() => {
    return ["All", ...Array.from(new Set(combined.map((q) => q.category)))];
  }, [combined]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return combined.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (!term) return true;
      return (
        item.question.toLowerCase().includes(term) ||
        item.answer.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term)
      );
    });
  }, [combined, category, query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        {(
          [
            ["all", "All 200"],
            ["basic", "Basic (1–100)"],
            ["advanced", "Advanced (101–200)"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setTier(key);
              setCategory("All");
            }}
            className={`rounded-lg px-3.5 py-2 text-sm font-semibold ${
              tier === key
                ? "bg-blue-600 text-white"
                : "border border-zinc-800 bg-zinc-900 text-zinc-300"
            }`}
          >
            {label}
          </button>
        ))}

        <select
          aria-label="Filter by category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search 200 questions (e.g. proxy, use cache, DAL, PPR, hydration)..."
          className="min-w-[260px] flex-1 rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
        />
      </div>

      <p className="text-xs text-zinc-400">
        Showing <strong className="text-white">{filtered.length}</strong> of {combined.length}{" "}
        questions
      </p>

      <div className="space-y-3">
        {filtered.map((item) => (
          <details
            key={item.id}
            className="group rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 open:border-blue-600/60"
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-3 font-medium text-white">
              <span>
                <span className="mr-2 font-mono text-xs text-blue-400">Q{item.id}.</span>
                {item.question}
              </span>
              <span className="shrink-0 rounded-full bg-zinc-800 px-2.5 py-0.5 text-xs text-zinc-300">
                {item.category}
              </span>
            </summary>
            <p className="mt-3 border-t border-zinc-800 pt-3 text-sm leading-relaxed text-zinc-300">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
