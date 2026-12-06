"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Play,
  RotateCcw,
  Terminal,
  XCircle,
} from "lucide-react";
import { SandpackRunner } from "@/components/labs/sandpack-runner";
import { WebContainerRunner } from "@/components/labs/webcontainer-runner";
import { FormattedText } from "@/components/ui/formatted-text";
import type { LabManifest } from "@/lib/content";
import { markLabPassed } from "@/lib/progress";

interface CheckResult {
  name: string;
  passed: boolean;
  error?: string;
}

declare global {
  interface Window {
    loadPyodide?: (opts: { indexURL: string }) => Promise<{
      runPythonAsync: (code: string) => Promise<unknown>;
    }>;
    initSqlJs?: (opts: { locateFile: (file: string) => string }) => Promise<{
      Database: new () => {
        run: (sql: string) => void;
        exec: (sql: string) => Array<{ columns: string[]; values: unknown[][] }>;
        close: () => void;
      };
    }>;
  }
}

function loadExternalScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load runtime script: ${src}`));
    document.head.appendChild(script);
  });
}

function runJsInWorker(userCode: string, testCode: string): Promise<{ logs: string[]; checks: CheckResult[] }> {
  return new Promise((resolve, reject) => {
    const workerSrc = `
      self.onmessage = function(e) {
        const logs = [];
        const console = {
          log: (...args) => logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')),
          warn: (...args) => logs.push('[warn] ' + args.join(' ')),
          error: (...args) => logs.push('[error] ' + args.join(' '))
        };
        try {
          const fn = new Function('console', e.data.userCode + '\\n' + e.data.testCode);
          const checks = fn(console) || [];
          self.postMessage({ ok: true, logs, checks });
        } catch (err) {
          self.postMessage({ ok: false, logs, error: err && err.message ? err.message : String(err) });
        }
      };
    `;
    const blob = new Blob([workerSrc], { type: "application/javascript" });
    const url = URL.createObjectURL(blob);
    const worker = new Worker(url);
    const timer = window.setTimeout(() => {
      worker.terminate();
      URL.revokeObjectURL(url);
      reject(new Error("Execution timed out after 3 seconds (possible infinite loop)."));
    }, 3000);

    worker.onmessage = (ev) => {
      window.clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      if (ev.data.ok) {
        resolve({ logs: ev.data.logs, checks: ev.data.checks });
      } else {
        reject(new Error(ev.data.error));
      }
    };
    worker.onerror = (err) => {
      window.clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      reject(new Error(err.message || "Worker runtime error"));
    };
    worker.postMessage({ userCode, testCode });
  });
}

export function LabWorkbench({ lab }: { lab: LabManifest }) {
  const fileNames = Object.keys(lab.files);
  const [files, setFiles] = useState<Record<string, string>>(() => ({ ...lab.files }));
  const [activeFile, setActiveFile] = useState<string>(fileNames[0] || "");
  const [running, setRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [checks, setChecks] = useState<CheckResult[]>([]);
  const [sqlRows, setSqlRows] = useState<{ columns: string[]; values: unknown[][] } | null>(null);
  const [previewDoc, setPreviewDoc] = useState<string>("");
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [termInput, setTermInput] = useState("");
  const [wsStatus, setWsStatus] = useState<"idle" | "connecting" | "connected" | "error">("idle");
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    return () => {
      wsRef.current?.close();
    };
  }, []);

  const allPassed = checks.length > 0 && checks.every((c) => c.passed);

  useEffect(() => {
    if (allPassed) {
      markLabPassed(lab.id, {
        tier: lab.tier,
        passedChecks: checks.filter((c) => c.passed).length,
        totalChecks: checks.length,
      });
    }
  }, [allPassed, checks, lab.id, lab.tier]);

  function resetFiles() {
    setFiles({ ...lab.files });
    setLogs([]);
    setChecks([]);
    setSqlRows(null);
    setPreviewDoc("");
  }

  async function runLab() {
    setRunning(true);
    setLogs([]);
    setChecks([]);
    setSqlRows(null);

    try {
      if (lab.runtime === "html-css") {
        const html = files["index.html"] || "";
        const css = files["styles.css"] || "";
        const doc = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>${css}</style></head><body>${html}</body></html>`;
        setPreviewDoc(doc);

        const parsed = new DOMParser().parseFromString(doc, "text/html");
        const domChecks: CheckResult[] = (lab.checks || []).map((c) => {
          const found = c.selector ? Boolean(parsed.querySelector(c.selector)) : true;
          return {
            name: c.name,
            passed: found,
            error: found ? undefined : `Selector not found: ${c.selector}`,
          };
        });
        setChecks(domChecks);
        setLogs(["Rendered live sandboxed preview and evaluated DOM structure checks."]);
      } else if (lab.runtime === "javascript") {
        const mainCode = files[activeFile] || Object.values(files)[0] || "";
        const out = await runJsInWorker(mainCode, lab.testCode || "return [];");
        setLogs(out.logs.length > 0 ? out.logs : ["Executed cleanly in isolated Web Worker."]);
        setChecks(out.checks);
      } else if (lab.runtime === "python") {
        setLogs(["Loading Python 3 (Pyodide WebAssembly)... first load may take a few seconds."]);
        await loadExternalScript("https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js");
        if (!window.loadPyodide) throw new Error("Pyodide loader unavailable.");
        const pyodide = await window.loadPyodide({
          indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/",
        });
        const userPy = files["main.py"] || Object.values(files)[0] || "";
        const wrapped = `
import io, sys, json
_buf = io.StringIO()
_old = sys.stdout
sys.stdout = _buf
try:
${userPy
  .split("\n")
  .map((line) => "    " + line)
  .join("\n")}
${(lab.testCode || "results = []")
  .split("\n")
  .map((line) => "    " + line)
  .join("\n")}
finally:
    sys.stdout = _old
json.dumps({"stdout": _buf.getvalue(), "checks": results})
`;
        const rawJson = String(await pyodide.runPythonAsync(wrapped));
        const parsed = JSON.parse(rawJson) as { stdout: string; checks: CheckResult[] };
        setLogs(parsed.stdout ? parsed.stdout.trim().split("\n") : ["Python script executed cleanly."]);
        setChecks(parsed.checks || []);
      } else if (lab.runtime === "sql") {
        setLogs(["Loading SQLite WebAssembly (sql.js)..."]);
        await loadExternalScript("https://cdn.jsdelivr.net/npm/sql.js@1.12.0/dist/sql-wasm.js");
        if (!window.initSqlJs) throw new Error("sql.js loader unavailable.");
        const SQL = await window.initSqlJs({
          locateFile: (file) => `https://cdn.jsdelivr.net/npm/sql.js@1.12.0/dist/${file}`,
        });
        const db = new SQL.Database();
        try {
          if (lab.seedSql) db.run(lab.seedSql);
          const query = files["query.sql"] || Object.values(files)[0] || "";
          const res = db.exec(query);
          const first = res[0] || { columns: [], values: [] };
          setSqlRows(first);

          const actualObjs = first.values.map((row) => {
            const o: Record<string, unknown> = {};
            first.columns.forEach((col, i) => {
              o[col] = row[i];
            });
            return o;
          });
          const expected = lab.expectedRows || [];
          const match = JSON.stringify(actualObjs) === JSON.stringify(expected);
          setChecks([
            {
              name: `Returned ${expected.length} expected rows matching schema & order`,
              passed: match,
              error: match ? undefined : `Expected ${JSON.stringify(expected)}, got ${JSON.stringify(actualObjs)}`,
            },
          ]);
          setLogs([`SQL query executed: ${first.values.length} row(s) returned.`]);
        } finally {
          db.close();
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setLogs([`Runtime Error: ${msg}`]);
      setChecks([{ name: "Code compiled and executed without runtime errors", passed: false, error: msg }]);
    } finally {
      setRunning(false);
    }
  }

  async function connectTierB() {
    setWsStatus("connecting");
    setTerminalLines(["Requesting short-lived session token from /api/runner-token ..."]);
    try {
      const res = await fetch("/api/runner-token");
      const data = (await res.json()) as { configured?: boolean; runnerWsUrl?: string; token?: string; detail?: string };
      if (!res.ok || !data.configured || !data.token || !data.runnerWsUrl) {
        setWsStatus("error");
        setTerminalLines([
          data.detail || "Tier B Docker runner is not configured.",
          "",
          "To enable Tier B locally with Docker running:",
          "  cd _PLATFORM/runner",
          "  docker build -f Dockerfile.sandbox -t lab-node .",
          "  RUNNER_TOKEN=dev node server.js",
          "Then set RUNNER_TOKEN=dev in _PLATFORM/app/.dev.vars and click Connect again.",
        ]);
        return;
      }

      const ws = new WebSocket(
        `${data.runnerWsUrl}?lab=${encodeURIComponent(lab.id)}&token=${encodeURIComponent(data.token)}`
      );
      wsRef.current = ws;
      ws.onopen = () => {
        setWsStatus("connected");
        setTerminalLines((prev) => [...prev, "Connected to isolated Docker container."]);
      };
      ws.onmessage = (ev) => {
        setTerminalLines((prev) => [...prev.slice(-80), String(ev.data)]);
      };
      ws.onerror = () => {
        setWsStatus("error");
        setTerminalLines((prev) => [...prev, "WebSocket connection failed. Verify _PLATFORM/runner is running."]);
      };
      ws.onclose = (ev) => {
        setWsStatus("idle");
        setTerminalLines((prev) => [...prev, `[session closed${ev.reason ? `: ${ev.reason}` : ""}]`]);
      };
    } catch (err) {
      setWsStatus("error");
      setTerminalLines([`Connection error: ${err instanceof Error ? err.message : String(err)}`]);
    }
  }

  function sendTerminalCommand(e: React.FormEvent) {
    e.preventDefault();
    if (!wsRef.current || wsRef.current.readyState !== 1 || !termInput.trim()) return;
    wsRef.current.send(termInput + "\n");
    setTermInput("");
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 min-h-[calc(100vh-60px)]">
      {/* Left pane: Brief, Instructions & Automated Grading Checklist */}
      <aside className="xl:col-span-4 border-b xl:border-b-0 xl:border-r border-[var(--neutral-200)] bg-white p-5 sm:p-6 space-y-6 overflow-y-auto">
        <div className="space-y-2.5">
          <Link
            href="/labs"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--neutral-600)] hover:text-[var(--neutral-900)]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Code Labs</span>
          </Link>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold px-2 py-0.5 rounded bg-[var(--accent-100)] text-[var(--accent-600)]">
              {lab.runtime}
            </span>
            <span className="text-[var(--neutral-500)]">
              {lab.difficulty} · {lab.estimatedMinutes} min
            </span>
          </div>
          <h1 className="text-2xl font-medium leading-snug">
            <FormattedText text={lab.title} />
          </h1>
          <p className="text-sm text-[var(--neutral-600)] leading-relaxed">
            <FormattedText text={lab.summary} />
          </p>
        </div>

        <div className="space-y-2.5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--neutral-500)]">
            Instructions
          </h2>
          <ol className="space-y-2.5 pl-5 text-sm text-[var(--neutral-800)] leading-relaxed">
            {lab.instructions.map((step, i) => (
              <li key={i}>
                <FormattedText text={step} />
              </li>
            ))}
          </ol>
        </div>

        {checks.length > 0 && (
          <div className="space-y-2.5">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--neutral-500)]">
              Checks ({checks.filter((c) => c.passed).length}/{checks.length})
            </h2>
            <ul className="divide-y divide-[var(--neutral-200)] border border-[var(--neutral-200)] rounded-[var(--radius-sm)] list-none p-0 m-0">
              {checks.map((c, idx) => (
                <li key={idx} className="p-3 text-sm space-y-1">
                  <div className="flex items-start gap-2">
                    {c.passed ? (
                      <CheckCircle2 className="w-4 h-4 text-[var(--success-text)] shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[var(--error-text)] shrink-0 mt-0.5" />
                    )}
                    <span className="font-medium text-[var(--neutral-900)]">
                      <FormattedText text={c.name} />
                    </span>
                  </div>
                  {c.error && (
                    <p className="text-xs font-mono text-[var(--error-text)] pl-6 break-words">{c.error}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>

      {/* Right pane: Specialized Sandpack / WebContainer or Multi-File Code Editor */}
      {lab.runtime === "react-sandpack" ? (
        <div className="xl:col-span-8 flex flex-col">
          <SandpackRunner lab={lab} />
        </div>
      ) : lab.runtime === "webcontainer" ? (
        <div className="xl:col-span-8 flex flex-col">
          <WebContainerRunner lab={lab} />
        </div>
      ) : (
      <div className="xl:col-span-8 flex flex-col bg-[var(--neutral-50)]">
        <div className="border-b border-[var(--neutral-200)] bg-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1">
            {fileNames.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setActiveFile(name)}
                className={`px-3 py-1.5 text-xs font-mono rounded-[var(--radius-sm)] cursor-pointer transition-colors ${
                  activeFile === name
                    ? "bg-[var(--accent-100)] text-[var(--accent-600)] font-semibold"
                    : "text-[var(--neutral-600)] hover:bg-[var(--neutral-100)]"
                }`}
              >
                {name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={resetFiles}
              className="min-h-[34px] px-3 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--neutral-700)] border border-[var(--neutral-300)] bg-white hover:bg-[var(--neutral-100)] rounded-[var(--radius-sm)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            {lab.tier === "A" ? (
              <button
                type="button"
                disabled={running}
                onClick={runLab}
                className="min-h-[34px] px-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[var(--accent-600)] hover:bg-[var(--accent-700)] rounded-[var(--radius-sm)] disabled:opacity-60 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>{running ? "Running..." : "Run checks"}</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={wsStatus === "connecting"}
                onClick={connectTierB}
                className="min-h-[34px] px-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[var(--accent-600)] hover:bg-[var(--accent-700)] rounded-[var(--radius-sm)] disabled:opacity-60 cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>{wsStatus === "connected" ? "Connected" : "Connect Sandbox Terminal"}</span>
              </button>
            )}
          </div>
        </div>

        {/* Code Editor Surface */}
        <div className="flex-1 min-h-[300px] border-b border-[var(--neutral-200)] bg-[#171614]">
          <textarea
            aria-label={`Code editor for ${activeFile}`}
            spellCheck={false}
            value={files[activeFile] || ""}
            onChange={(e) => setFiles((prev) => ({ ...prev, [activeFile]: e.target.value }))}
            className="w-full h-full min-h-[300px] p-4 bg-[#171614] text-[#f3f1ec] font-mono text-sm leading-relaxed outline-none border-0"
          />
        </div>

        {/* Live Output / Preview / SQL Table / Tier B Terminal */}
        <div className="p-4 sm:p-5 space-y-4 bg-white min-h-[240px]">
          {lab.runtime === "html-css" && previewDoc && (
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--neutral-500)]">
                Sandboxed Browser Preview
              </p>
              <iframe
                title="Live HTML/CSS preview"
                sandbox="allow-scripts"
                srcDoc={previewDoc}
                className="w-full h-64 rounded-[var(--radius-sm)] border border-[var(--neutral-200)] bg-white"
              />
            </div>
          )}

          {sqlRows && sqlRows.columns.length > 0 && (
            <div className="space-y-2 overflow-x-auto">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--neutral-500)]">
                SQL Result Table
              </p>
              <table className="w-full text-sm border border-[var(--neutral-200)] rounded-[var(--radius-sm)] overflow-hidden">
                <thead className="bg-[var(--neutral-100)] text-left">
                  <tr>
                    {sqlRows.columns.map((col) => (
                      <th key={col} className="px-3 py-2 font-mono text-xs font-semibold text-[var(--neutral-700)]">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--neutral-200)]">
                  {sqlRows.values.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3 py-2 font-mono text-xs text-[var(--neutral-900)]">
                          {String(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {lab.tier === "B" ? (
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--neutral-500)]">
                Tier B Remote Container Terminal ({lab.image})
              </p>
              <pre className="m-0 rounded-[var(--radius-sm)] bg-[#171614] text-[#f3f1ec] p-4 text-xs leading-relaxed min-h-[140px] max-h-64 overflow-y-auto whitespace-pre-wrap">
                {terminalLines.length > 0
                  ? terminalLines.join("\n")
                  : `Click "Connect Sandbox Terminal" to start an isolated ${lab.image} container and run: ${lab.check || "tests"}`}
              </pre>
              {wsStatus === "connected" && (
                <form onSubmit={sendTerminalCommand} className="flex gap-2">
                  <input
                    type="text"
                    value={termInput}
                    onChange={(e) => setTermInput(e.target.value)}
                    placeholder={`Type shell command (e.g. ${lab.check || "ls -la"})`}
                    className="flex-1 min-h-[38px] px-3 rounded-[var(--radius-sm)] border border-[var(--neutral-300)] font-mono text-xs"
                  />
                  <button
                    type="submit"
                    className="min-h-[38px] px-4 rounded-[var(--radius-sm)] bg-[var(--accent-600)] text-white text-xs font-semibold cursor-pointer"
                  >
                    Send
                  </button>
                </form>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--neutral-500)]">
                Console Output
              </p>
              <pre className="m-0 rounded-[var(--radius-sm)] bg-[var(--neutral-100)] border border-[var(--neutral-200)] text-[var(--neutral-900)] p-3.5 text-xs leading-relaxed min-h-[92px] whitespace-pre-wrap">
                {logs.length > 0 ? logs.join("\n") : 'Click "Run & Grade" to execute your code and run automated checks.'}
              </pre>
            </div>
          )}
        </div>
      </div>
      )}
    </div>
  );
}
