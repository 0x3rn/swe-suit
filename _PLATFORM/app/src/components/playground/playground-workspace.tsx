"use client";

import { useState } from "react";
import { Code2, Database, Terminal } from "lucide-react";
import { SandpackRunner } from "@/components/labs/sandpack-runner";
import { MongoPlayground } from "@/components/playground/mongodb-playground";
import { PostgresPlayground } from "@/components/playground/postgres-playground";
import { PythonPlayground } from "@/components/playground/python-playground";
import { SqlitePlayground } from "@/components/playground/sqlite-playground";
import { TerminalPlayground } from "@/components/playground/terminal-playground";
import type { LabManifest } from "@/lib/content";

export type PlaygroundTab = "terminal" | "postgres" | "sqlite" | "mongodb" | "python" | "react" | "web";

const FREEFORM_REACT_LAB: LabManifest = {
  id: "playground-react-scratchpad",
  title: "Free-Form React + TypeScript Sandbox",
  track: "01-frontend",
  tier: "A",
  runtime: "react-sandpack",
  difficulty: "Beginner",
  estimatedMinutes: 0,
  summary: "Experiment freely with React components, hooks, and TypeScript.",
  instructions: [],
  files: {
    "/App.tsx": `import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <main style={{ fontFamily: 'system-ui', padding: 24, background: '#FAF9F7', minHeight: '100vh' }}>
      <h1 style={{ marginTop: 0 }}>React + TypeScript Scratchpad</h1>
      <p>Edit <code>App.tsx</code> and watch live updates immediately.</p>
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        style={{ padding: '10px 16px', background: '#1E3A5F', color: '#fff', border: 'none', borderRadius: 6, fontWeight: 600, cursor: 'pointer' }}
      >
        Clicked {count} {count === 1 ? 'time' : 'times'}
      </button>
    </main>
  );
}
`,
  },
};

function HtmlCssJsScratchpad() {
  const [html, setHtml] = useState(
    `<section class="box">\n  <h2>HTML / CSS / JS Scratchpad</h2>\n  <p id="msg">Click the button to run live JavaScript.</p>\n  <button id="btn">Run Script</button>\n</section>\n<script>\n  let n = 0;\n  document.getElementById('btn').onclick = () => {\n    n += 1;\n    document.getElementById('msg').textContent = 'Clicked ' + n + ' time(s) at ' + new Date().toLocaleTimeString();\n  };\n</script>`
  );
  const [css, setCss] = useState(
    `body { font-family: system-ui, sans-serif; background: #FAF9F7; color: #171614; padding: 24px; }\n.box { max-width: 460px; background: #fff; border: 1px solid #E6E2DA; border-radius: 10px; padding: 20px; }\nbutton { min-height: 40px; padding: 0 16px; border: none; border-radius: 6px; background: #1E3A5F; color: #fff; font-weight: 600; cursor: pointer; }`
  );
  const srcDoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}</body></html>`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[560px]">
      <div className="flex flex-col border-b lg:border-b-0 lg:border-r border-[var(--neutral-200)]">
        <div className="px-4 py-2 text-xs font-mono font-semibold bg-white border-b border-[var(--neutral-200)] text-[var(--neutral-600)]">
          index.html
        </div>
        <textarea
          aria-label="HTML and JS editor"
          spellCheck={false}
          value={html}
          onChange={(e) => setHtml(e.target.value)}
          className="flex-1 min-h-[240px] p-4 bg-[#171614] text-[#f3f1ec] font-mono text-xs leading-relaxed outline-none border-b border-[var(--neutral-200)]"
        />
        <div className="px-4 py-2 text-xs font-mono font-semibold bg-white border-b border-[var(--neutral-200)] text-[var(--neutral-600)]">
          styles.css
        </div>
        <textarea
          aria-label="CSS editor"
          spellCheck={false}
          value={css}
          onChange={(e) => setCss(e.target.value)}
          className="flex-1 min-h-[180px] p-4 bg-[#171614] text-[#f3f1ec] font-mono text-xs leading-relaxed outline-none"
        />
      </div>
      <div className="bg-white flex flex-col">
        <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--neutral-500)] border-b border-[var(--neutral-200)]">
          Live Sandboxed Preview
        </div>
        <iframe
          title="Live HTML/CSS/JS scratchpad"
          sandbox="allow-scripts"
          srcDoc={srcDoc}
          className="flex-1 w-full min-h-[460px] border-0 bg-white"
        />
      </div>
    </div>
  );
}

const TABS: Array<{ id: PlaygroundTab; label: string; group: "shell" | "db" | "code" }> = [
  { id: "terminal", label: "Terminal & Projects", group: "shell" },
  { id: "postgres", label: "PostgreSQL", group: "db" },
  { id: "sqlite", label: "SQLite", group: "db" },
  { id: "mongodb", label: "MongoDB", group: "db" },
  { id: "python", label: "Python", group: "code" },
  { id: "react", label: "React & TypeScript", group: "code" },
  { id: "web", label: "HTML, CSS & JS", group: "code" },
];

export function PlaygroundWorkspace({
  initialTab = "terminal",
  initialProjectId,
}: {
  initialTab?: PlaygroundTab;
  initialProjectId?: string;
}) {
  const [tab, setTab] = useState<PlaygroundTab>(initialTab);

  return (
    <div className="flex flex-col min-h-[calc(100vh-60px)]">
      <div className="border-b border-[var(--neutral-200)] bg-white px-4 sm:px-6 pt-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 pb-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-600)]">
              Interactive Sandbox
            </p>
            <h1 className="text-2xl font-medium">Developer Playground</h1>
          </div>
          <p className="text-xs text-[var(--neutral-600)]">
            Experiment freely with a Linux shell, live databases, Python, React, and imported course projects.
          </p>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto" role="tablist" aria-label="Playground environments">
          {TABS.map((t) => {
            const active = tab === t.id;
            const Icon = t.group === "shell" ? Terminal : t.group === "db" ? Database : Code2;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className={`px-3 py-2.5 text-xs sm:text-sm font-medium border-b-2 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                  active
                    ? "border-[var(--accent-600)] text-[var(--accent-600)] font-semibold"
                    : "border-transparent text-[var(--neutral-600)] hover:text-[var(--neutral-900)]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 bg-[var(--neutral-50)]">
        {tab === "terminal" && <TerminalPlayground initialProjectId={initialProjectId} />}
        {tab === "postgres" && <PostgresPlayground />}
        {tab === "sqlite" && <SqlitePlayground />}
        {tab === "mongodb" && <MongoPlayground />}
        {tab === "python" && <PythonPlayground />}
        {tab === "react" && <SandpackRunner lab={FREEFORM_REACT_LAB} />}
        {tab === "web" && <HtmlCssJsScratchpad />}
      </div>
    </div>
  );
}
