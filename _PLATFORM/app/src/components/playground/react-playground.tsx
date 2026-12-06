"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { buildReactPreviewSrcDoc } from "@/lib/playground/react-preview";

const DEFAULT_REACT_FILES = {
  "App.tsx": `import { useState } from "react";
import "./styles.css";

interface CounterProps {
  label?: string;
}

export default function App({ label = "Click Me" }: CounterProps) {
  const [count, setCount] = useState<number>(0);

  return (
    <main className="card">
      <h1>React & TypeScript Scratchpad</h1>
      <p>
        Edit <code>App.tsx</code> or <code>styles.css</code> to see updates in the preview.
      </p>
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        {label}: {count} {count === 1 ? "time" : "times"}
      </button>
    </main>
  );
}
`,
  "styles.css": `body {
  margin: 0;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #FAF9F7;
  color: #171614;
}

.card {
  max-width: 480px;
  background: #ffffff;
  border: 1px solid #E6E2DA;
  border-radius: 10px;
  padding: 20px;
}

h1 {
  margin: 0 0 8px;
  font-size: 20px;
}

p {
  margin: 0 0 16px;
  font-size: 14px;
  line-height: 1.5;
  color: #4f4b43;
}

code {
  padding: 2px 5px;
  border-radius: 4px;
  background: #f3f1ec;
  font-size: 12px;
}

button {
  min-height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 6px;
  background: #1E3A5F;
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

button:hover {
  background: #162C49;
}
`,
} as const;

type ReactFileKey = keyof typeof DEFAULT_REACT_FILES;
const REACT_FILE_TABS: ReactFileKey[] = ["App.tsx", "styles.css"];

export function ReactPlayground() {
  const [files, setFiles] = useState<Record<ReactFileKey, string>>({ ...DEFAULT_REACT_FILES });
  const [activeFile, setActiveFile] = useState<ReactFileKey>("App.tsx");

  const preview = useMemo(
    () =>
      buildReactPreviewSrcDoc({
        tsx: files["App.tsx"],
        css: files["styles.css"],
      }),
    [files]
  );

  function updateActiveFile(value: string) {
    setFiles((prev) => ({ ...prev, [activeFile]: value }));
  }

  function resetFiles() {
    setFiles({ ...DEFAULT_REACT_FILES });
  }

  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 min-h-[580px]">
      <div className="flex flex-col border-b lg:border-b-0 lg:border-r border-[var(--neutral-200)]">
        <div className="border-b border-[var(--neutral-200)] bg-white px-4 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto" role="tablist" aria-label="React scratchpad files">
            {REACT_FILE_TABS.map((file) => {
              const selected = activeFile === file;
              return (
                <button
                  key={file}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFile(file)}
                  className={`px-3 py-1.5 text-xs font-mono rounded-[var(--radius-sm)] border whitespace-nowrap cursor-pointer transition-colors ${
                    selected
                      ? "bg-[var(--accent-100)] border-[var(--accent-600)] text-[var(--accent-600)] font-semibold"
                      : "bg-[var(--neutral-50)] border-[var(--neutral-200)] text-[var(--neutral-700)] hover:text-[var(--neutral-900)]"
                  }`}
                >
                  {file}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={resetFiles}
            className="shrink-0 min-h-[30px] px-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--neutral-700)] border border-[var(--neutral-300)] bg-white hover:bg-[var(--neutral-100)] rounded-[var(--radius-sm)] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>

        <div className="border-b border-[var(--neutral-200)] bg-[var(--neutral-50)] px-4 py-1.5 flex items-center justify-between">
          <span className="text-xs font-mono text-[var(--neutral-600)] truncate" data-testid="react-file-path">
            /workspace/react/{activeFile}
          </span>
        </div>

        <textarea
          aria-label={`Code editor for ${activeFile}`}
          spellCheck={false}
          value={files[activeFile]}
          onChange={(e) => updateActiveFile(e.target.value)}
          className="flex-1 w-full min-h-[460px] p-4 bg-[#171614] text-[#f3f1ec] font-mono text-xs sm:text-sm leading-relaxed outline-none"
        />
      </div>

      <div className="bg-white flex flex-col">
        <div className="px-4 py-2.5 flex items-center justify-between border-b border-[var(--neutral-200)]">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--neutral-500)]">
            Live React Preview
          </span>
          <span
            className={`text-xs font-mono ${
              preview.compiledOk ? "text-[var(--success-text)]" : "text-[var(--error-text)]"
            }`}
          >
            {preview.compiledOk ? "Compiled · React 19 + TypeScript" : "Syntax error"}
          </span>
        </div>
        <iframe
          title="Live React and TypeScript preview"
          sandbox="allow-scripts"
          srcDoc={preview.srcDoc}
          className="flex-1 w-full min-h-[460px] border-0 bg-white"
        />
      </div>
    </div>
  );
}
