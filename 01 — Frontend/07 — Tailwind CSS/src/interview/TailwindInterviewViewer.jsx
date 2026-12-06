import { useState, useDeferredValue } from "react";
import { TAILWIND_INTERVIEW_BASIC } from "./1. TailwindInterviewBasic.js";
import { TAILWIND_INTERVIEW_ADVANCED } from "./2. TailwindInterviewAdvanced.js";

const ALL_Q = [...TAILWIND_INTERVIEW_BASIC, ...TAILWIND_INTERVIEW_ADVANCED];
const CATEGORIES = ["All", ...new Set(ALL_Q.map((item) => item.category))];

export default function TailwindInterviewViewer() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [openIds, setOpenIds] = useState({});
  const deferredQuery = useDeferredValue(query);

  const filtered = ALL_Q.filter((item) => {
    const matchCat = cat === "All" || item.category === cat;
    const q = deferredQuery.trim().toLowerCase();
    const matchText = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  const toggleAll = (open) => {
    if (!open) return setOpenIds({});
    const next = {};
    for (const item of filtered) next[item.id] = true;
    setOpenIds(next);
  };

  return (
    <div className="space-y-6 p-6 sm:p-10">
      <header className="border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          200 Tailwind CSS v4 Interview Questions &amp; Answers
        </h1>
        <p className="mt-2 text-slate-600">
          Questions <strong>1–100</strong> cover Core Utilities, Layout, Flex/Grid, Typography, Colors &amp; States.
          Questions <strong>101–200</strong> cover Tailwind v4 Oxide, <code>@theme</code>, Container Queries, 3D Transforms, Architecture &amp; Accessibility.
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search 200 questions (e.g. @theme, oklch, @container, twMerge)..."
          className="flex-1 basis-64 rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <select
          value={cat}
          onChange={(e) => setCat(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <button onClick={() => toggleAll(true)} className="rounded-lg bg-slate-200 px-3 py-2 text-xs font-semibold cursor-pointer">
          Expand All
        </button>
        <button onClick={() => toggleAll(false)} className="rounded-lg bg-slate-200 px-3 py-2 text-xs font-semibold cursor-pointer">
          Collapse All
        </button>
      </div>

      <p className="text-sm text-slate-500">
        Showing <strong>{filtered.length}</strong> of {ALL_Q.length} questions
      </p>

      <div className="space-y-2.5">
        {filtered.map((item) => {
          const isOpen = Boolean(openIds[item.id]);
          return (
            <div key={item.id} className="rounded-lg border border-slate-200 bg-white p-4">
              <button
                aria-expanded={isOpen}
                onClick={() => setOpenIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                className="flex w-full items-center justify-between gap-3 text-left text-sm font-semibold text-slate-900 cursor-pointer"
              >
                <span>Q{item.id}. {item.q}</span>
                <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                  {item.category}
                </span>
              </button>
              {isOpen && (
                <p className="mt-3 border-t border-dashed border-slate-200 pt-3 text-sm text-slate-700">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
