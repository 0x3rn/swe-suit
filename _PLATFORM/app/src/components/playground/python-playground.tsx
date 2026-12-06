"use client";

import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";

const DEFAULT_PYTHON = `# Free-form Python 3 Playground (Pyodide WebAssembly)
from collections import Counter

events = [
    {"service": "auth", "status": 200},
    {"service": "ledger", "status": 201},
    {"service": "ledger", "status": 409},
    {"service": "auth", "status": 200},
]

counts = Counter(e["service"] for e in events)
print("Requests per service:", dict(counts))
print("Error events:", [e for e in events if e["status"] >= 400])
`;

function loadPyodideScript(): Promise<void> {
  const src = "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js";
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Failed to load Pyodide runtime"));
    document.head.appendChild(s);
  });
}

export function PythonPlayground() {
  const [code, setCode] = useState(DEFAULT_PYTHON);
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState('Click "Run Python 3" to execute code directly in your browser via Pyodide WASM.');

  async function runPython() {
    setRunning(true);
    setOutput("Loading Python 3 (Pyodide WebAssembly)...");
    try {
      await loadPyodideScript();
      if (!window.loadPyodide) throw new Error("Pyodide unavailable");
      const pyodide = await window.loadPyodide({
        indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/",
      });
      const wrapped = `
import io, sys
_buf = io.StringIO()
_old = sys.stdout
sys.stdout = _buf
try:
${code
  .split("\n")
  .map((l) => "    " + l)
  .join("\n")}
finally:
    sys.stdout = _old
_buf.getvalue()
`;
      const stdout = String(await pyodide.runPythonAsync(wrapped));
      setOutput(stdout || "(Program finished with no stdout output.)");
    } catch (err) {
      setOutput(`Python Error:\n${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setRunning(false);
    }
  }

  return (
    <div className="flex flex-col min-h-[560px]">
      <div className="border-b border-[var(--neutral-200)] bg-white px-4 py-2.5 flex items-center justify-between gap-2">
        <span className="text-xs font-mono font-semibold text-[var(--neutral-600)]">scratchpad.py · Python 3 WASM</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCode(DEFAULT_PYTHON)}
            className="min-h-[34px] px-3 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--neutral-700)] border border-[var(--neutral-300)] bg-white rounded-[var(--radius-sm)] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            disabled={running}
            onClick={() => void runPython()}
            className="min-h-[34px] px-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[var(--accent-600)] hover:bg-[var(--accent-700)] rounded-[var(--radius-sm)] disabled:opacity-60 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{running ? "Running..." : "Run Python 3"}</span>
          </button>
        </div>
      </div>

      <textarea
        aria-label="Python 3 scratchpad editor"
        spellCheck={false}
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="w-full min-h-[280px] p-4 bg-[#171614] text-[#f3f1ec] font-mono text-sm leading-relaxed outline-none border-b border-[var(--neutral-200)]"
      />

      <div className="flex-1 p-4 bg-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--neutral-500)] mb-2">
          Standard Output
        </p>
        <pre className="m-0 rounded-[var(--radius-sm)] bg-[var(--neutral-100)] border border-[var(--neutral-200)] p-4 text-xs font-mono text-[var(--neutral-900)] min-h-[150px] whitespace-pre-wrap">
          {output}
        </pre>
      </div>
    </div>
  );
}
