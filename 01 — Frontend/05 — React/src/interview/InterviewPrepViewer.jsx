import { useState, useDeferredValue } from "react";
import { REACT_INTERVIEW_BASIC } from "./1. ReactInterviewQuestionsBasic.js";
import { REACT_INTERVIEW_ADVANCED } from "./2. ReactInterviewQuestionsAdvanced.js";

const ALL_QUESTIONS = [...REACT_INTERVIEW_BASIC, ...REACT_INTERVIEW_ADVANCED];
const CATEGORIES = ["All", ...new Set(ALL_QUESTIONS.map((item) => item.category))];

export default function InterviewPrepViewer() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openIds, setOpenIds] = useState({});
  const deferredSearch = useDeferredValue(search);

  const filtered = ALL_QUESTIONS.filter((item) => {
    const matchesCat = selectedCategory === "All" || item.category === selectedCategory;
    const q = deferredSearch.trim().toLowerCase();
    const matchesText = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
    return matchesCat && matchesText;
  });

  const toggleAll = (expand) => {
    if (!expand) {
      setOpenIds({});
      return;
    }
    const next = {};
    for (const item of filtered) next[item.id] = true;
    setOpenIds(next);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "system-ui, sans-serif", lineHeight: "1.6", maxWidth: "900px", margin: "0 auto", color: "#333" }}>
      <h1 style={{ fontSize: "2.3rem", borderBottom: "3px solid #10b981", display: "inline-block", color: "#0f172a" }}>
        200 React Interview Questions &amp; Answers
      </h1>
      <p>
        Questions <strong>1â€“100</strong> cover Core React fundamentals, Hooks, Forms, and State.
        Questions <strong>101â€“200</strong> cover Fiber, Concurrent React, React 19.2, Compiler, RSC, SSR, and Architecture.
      </p>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", margin: "20px 0", alignItems: "center" }}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search 200 questions (e.g. hydration, useOptimistic, fiber)..."
          style={{ padding: "9px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", flex: "1 1 260px" }}
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{ padding: "9px 12px", borderRadius: "6px", border: "1px solid #cbd5e1" }}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <button onClick={() => toggleAll(true)} style={{ padding: "8px 12px", cursor: "pointer" }}>Expand All</button>
        <button onClick={() => toggleAll(false)} style={{ padding: "8px 12px", cursor: "pointer" }}>Collapse All</button>
      </div>

      <p style={{ fontSize: "14px", color: "#64748b" }}>
        Showing <strong>{filtered.length}</strong> of {ALL_QUESTIONS.length} questions
      </p>

      <div style={{ display: "grid", gap: "10px" }}>
        {filtered.map((item) => {
          const isOpen = Boolean(openIds[item.id]);
          return (
            <div key={item.id} style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "12px 16px", background: "white" }}>
              <button
                aria-expanded={isOpen}
                onClick={() => setOpenIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                style={{
                  width: "100%",
                  textAlign: "left",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "12px",
                  fontSize: "15px",
                  fontWeight: "600",
                  color: "#0f172a"
                }}
              >
                <span>Q{item.id}. {item.q}</span>
                <span style={{ fontSize: "11px", padding: "2px 8px", borderRadius: "10px", background: "#f1f5f9", color: "#475569", whiteSpace: "nowrap" }}>
                  {item.category}
                </span>
              </button>
              {isOpen && (
                <p style={{ margin: "10px 0 0 0", paddingTop: "10px", borderTop: "1px dashed #e2e8f0", color: "#334155" }}>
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
