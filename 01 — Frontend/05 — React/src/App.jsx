import { useState } from "react";
import PhaseZeroNotes from "./lessons/0. PhaseZero.jsx";
import PhaseOneNotes from "./lessons/1. PhaseOne.jsx";
import PhaseTwoNotes from "./lessons/2. PhaseTwo.jsx";
import PhaseThreeNotes from "./lessons/3. PhaseThree.jsx";
import PhaseFourNotes from "./lessons/4. PhaseFour.jsx";
import PhaseFiveNotes from "./lessons/5. PhaseFive.jsx";
import PhaseSixNotes from "./lessons/6. PhaseSix.jsx";
import PhaseSevenNotes from "./lessons/7. PhaseSeven.jsx";
import PhaseEightNotes from "./lessons/8. PhaseEight.jsx";
import PhaseNineNotes from "./lessons/9. PhaseNine.jsx";
import PhaseTenNotes from "./lessons/10. PhaseTen.jsx";
import PhaseElevenNotes from "./lessons/11. PhaseEleven.jsx";
import ReactChallenges from "./challenges/ReactChallenges.jsx";
import InterviewPrepViewer from "./interview/InterviewPrepViewer.jsx";

const SECTIONS = [
  { id: "p0", label: "Phase 0: Dev Tools", Component: PhaseZeroNotes },
  { id: "p1", label: "Phase 1: Fundamentals", Component: PhaseOneNotes },
  { id: "p2", label: "Phase 2: Hooks & Forms", Component: PhaseTwoNotes },
  { id: "p3", label: "Phase 3: State & Perf", Component: PhaseThreeNotes },
  { id: "p4", label: "Phase 4: Ecosystem", Component: PhaseFourNotes },
  { id: "p5", label: "Phase 5: TypeScript", Component: PhaseFiveNotes },
  { id: "p6", label: "Phase 6: Next.js & RSC", Component: PhaseSixNotes },
  { id: "p7", label: "Phase 7: Testing", Component: PhaseSevenNotes },
  { id: "p8", label: "Phase 8: React 19 Actions", Component: PhaseEightNotes },
  { id: "p9", label: "Phase 9: Mental Model & Effects", Component: PhaseNineNotes },
  { id: "p10", label: "Phase 10: Complete Hooks Ref", Component: PhaseTenNotes },
  { id: "p11", label: "Phase 11: Components, SSR & A11y", Component: PhaseElevenNotes },
  { id: "challenges", label: "12 Interactive Challenges", Component: ReactChallenges },
  { id: "interview", label: "200 Interview Q&As", Component: InterviewPrepViewer }
];

export default function App() {
  const [activeId, setActiveId] = useState("p1");
  const activeSection = SECTIONS.find((s) => s.id === activeId) ?? SECTIONS[0];
  const ActiveComponent = activeSection.Component;

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", color: "#0f172a" }}>
      <header style={{ background: "#0f172a", color: "white", padding: "16px 24px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", marginBottom: "12px" }}>
            <strong style={{ fontSize: "18px" }}>âš›ï¸ React 19 Complete Learning Hub</strong>
            <span style={{ fontSize: "13px", color: "#94a3b8" }}>12 Phases â€¢ 12 Challenges â€¢ 200 Interview Q&amp;As</span>
          </div>
          <nav aria-label="React curriculum sections" style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {SECTIONS.map((sec) => {
              const isActive = sec.id === activeId;
              return (
                <button
                  key={sec.id}
                  onClick={() => setActiveId(sec.id)}
                  aria-current={isActive ? "page" : undefined}
                  style={{
                    padding: "6px 10px",
                    fontSize: "12px",
                    borderRadius: "6px",
                    border: "1px solid " + (isActive ? "#38bdf8" : "#334155"),
                    background: isActive ? "#0284c7" : "#1e293b",
                    color: "white",
                    cursor: "pointer",
                    fontWeight: isActive ? "bold" : "normal"
                  }}
                >
                  {sec.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main style={{ background: "white", maxWidth: "1000px", margin: "24px auto", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
        <ActiveComponent />
      </main>
    </div>
  );
}
