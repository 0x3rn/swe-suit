import { useState } from "react";
import LessonOne from "./lessons/1. SetupAndMentalModel.jsx";
import LessonTwo from "./lessons/2. LayoutAndPositioning.jsx";
import LessonThree from "./lessons/3. FlexboxAndGrid.jsx";
import LessonFour from "./lessons/4. SpacingSizingTypography.jsx";
import LessonFive from "./lessons/5. ColorsBackgroundsBorders.jsx";
import LessonSix from "./lessons/6. EffectsFiltersTransformsAnimations.jsx";
import LessonSeven from "./lessons/7. ResponsiveContainerDarkMode.jsx";
import LessonEight from "./lessons/8. StatesVariantsArbitrary.jsx";
import LessonNine from "./lessons/9. CustomizationArchitectureA11y.jsx";
import TailwindChallenges from "./challenges/TailwindChallenges.jsx";
import TailwindInterviewViewer from "./interview/TailwindInterviewViewer.jsx";

const TABS = [
  { id: "l1", label: "1. Setup & Oxide", Component: LessonOne },
  { id: "l2", label: "2. Layout & Position", Component: LessonTwo },
  { id: "l3", label: "3. Flexbox & Grid", Component: LessonThree },
  { id: "l4", label: "4. Spacing & Type", Component: LessonFour },
  { id: "l5", label: "5. Colors & Borders", Component: LessonFive },
  { id: "l6", label: "6. Motion & 3D", Component: LessonSix },
  { id: "l7", label: "7. Responsive & Dark", Component: LessonSeven },
  { id: "l8", label: "8. States & Escape", Component: LessonEight },
  { id: "l9", label: "9. v4 Directives & A11y", Component: LessonNine },
  { id: "challenges", label: "Interactive Games", Component: TailwindChallenges },
  { id: "interview", label: "200 Interview Q&As", Component: TailwindInterviewViewer }
];

export default function App() {
  const [activeId, setActiveId] = useState("l1");
  const activeTab = TABS.find((t) => t.id === activeId) ?? TABS[0];
  const ActiveView = activeTab.Component;

  return (
    <div className="min-h-dvh bg-slate-100 text-slate-900">
      <header className="sticky top-0 z-50 bg-slate-950 text-white shadow-md">
        <div className="mx-auto max-w-5xl px-4 py-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <strong className="text-lg tracking-tight">Tailwind CSS v4 Complete Learning Hub</strong>
            <span className="text-xs text-slate-400">9 Lessons • Live Games &amp; Quiz • 200 Interview Q&amp;As</span>
          </div>
          <nav aria-label="Tailwind curriculum navigation" className="flex flex-wrap gap-1.5">
            {TABS.map((tab) => {
              const isActive = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveId(tab.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                    isActive
                      ? "bg-sky-500 font-bold text-slate-950"
                      : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto my-6 max-w-5xl rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
        <ActiveView />
      </main>
    </div>
  );
}
