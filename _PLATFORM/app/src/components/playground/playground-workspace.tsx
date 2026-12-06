"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Code2, Database, RotateCcw, Terminal } from "lucide-react";
import { MongoPlayground } from "@/components/playground/mongodb-playground";
import { PostgresPlayground } from "@/components/playground/postgres-playground";
import { PythonPlayground } from "@/components/playground/python-playground";
import { ReactPlayground } from "@/components/playground/react-playground";
import { SqlitePlayground } from "@/components/playground/sqlite-playground";
import { TerminalPlayground } from "@/components/playground/terminal-playground";
import {
  buildPlaygroundPath,
  buildWebScratchpadSrcDoc,
  type PlaygroundTab,
  type WebPreviewMode,
} from "@/lib/playground/workspace-utils";

export type { PlaygroundTab };

const DEFAULT_WEB_FILES = {
  "index.html": `<section class="box">
  <h2>HTML, CSS & JS Scratchpad</h2>
  <p id="msg">Click the counter button or edit any file to update the preview.</p>
  <button id="btn" type="button">Update Counter</button>
</section>`,
  "styles.css": `body {
  font-family: system-ui, sans-serif;
  background: #FAF9F7;
  color: #171614;
  padding: 24px;
}

.box {
  max-width: 460px;
  background: #fff;
  border: 1px solid #E6E2DA;
  border-radius: 10px;
  padding: 20px;
}

button {
  min-height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 6px;
  background: #1E3A5F;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}

button:hover {
  background: #162C49;
}`,
  "script.js": `let clicks = 0;
const button = document.getElementById("btn");
const message = document.getElementById("msg");

if (button && message) {
  button.addEventListener("click", () => {
    clicks += 1;
    const text =
      "Clicked " + clicks + (clicks === 1 ? " time at " : " times at ") + new Date().toLocaleTimeString();
    message.textContent = text;
    console.log(text);
  });
}`,
} as const;

type WebFileKey = keyof typeof DEFAULT_WEB_FILES;
const WEB_FILE_TABS: WebFileKey[] = ["index.html", "styles.css", "script.js"];
const PREVIEW_MODES: Array<{ id: WebPreviewMode; label: string }> = [
  { id: "all", label: "All Files" },
  { id: "html", label: "HTML Only" },
  { id: "html-css", label: "HTML + CSS" },
];

type ConsoleEntry = { id: number; level: string; text: string };

function HtmlCssJsScratchpad() {
  const [files, setFiles] = useState<Record<WebFileKey, string>>({ ...DEFAULT_WEB_FILES });
  const [activeFile, setActiveFile] = useState<WebFileKey>("index.html");
  const [previewMode, setPreviewMode] = useState<WebPreviewMode>("all");
  const [consoleLogs, setConsoleLogs] = useState<ConsoleEntry[]>([]);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const logSeqRef = useRef(0);
  const channelId = useId();

  const srcDoc = useMemo(
    () =>
      buildWebScratchpadSrcDoc({
        html: files["index.html"],
        css: files["styles.css"],
        js: files["script.js"],
        mode: previewMode,
        channelId,
      }),
    [files, previewMode, channelId]
  );

  useEffect(() => {
    setConsoleLogs([]);
  }, [srcDoc]);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const data = event.data as { type?: string; channelId?: string; level?: string; text?: string } | null;
      if (!data || data.type !== "se-web-console" || data.channelId !== channelId) return;
      const nextId = ++logSeqRef.current;
      setConsoleLogs((prev) => [
        ...prev.slice(-24),
        { id: nextId, level: String(data.level || "log"), text: String(data.text || "") },
      ]);
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [channelId]);

  function updateActiveFile(value: string) {
    setFiles((prev) => ({ ...prev, [activeFile]: value }));
  }

  function resetFiles() {
    setFiles({ ...DEFAULT_WEB_FILES });
    setPreviewMode("all");
    setConsoleLogs([]);
  }

  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 min-h-[580px]">
      <div className="flex flex-col border-b lg:border-b-0 lg:border-r border-[var(--neutral-200)]">
        <div className="border-b border-[var(--neutral-200)] bg-white px-4 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto" role="tablist" aria-label="Web scratchpad files">
            {WEB_FILE_TABS.map((file) => {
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
          <span className="text-xs font-mono text-[var(--neutral-600)] truncate" data-testid="web-file-path">
            /workspace/web/{activeFile}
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
        <div className="px-4 py-2 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--neutral-200)] bg-white">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--neutral-500)]">
            Live Preview
          </span>
          <div className="flex items-center gap-1" role="group" aria-label="Preview layers">
            {PREVIEW_MODES.map((m) => {
              const selected = previewMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setPreviewMode(m.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-[var(--radius-sm)] border cursor-pointer transition-colors ${
                    selected
                      ? "bg-[var(--accent-100)] border-[var(--accent-600)] text-[var(--accent-600)] font-semibold"
                      : "bg-[var(--neutral-50)] border-[var(--neutral-200)] text-[var(--neutral-600)] hover:text-[var(--neutral-900)]"
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        <iframe
          ref={iframeRef}
          title="Live HTML, CSS, and JavaScript preview"
          sandbox="allow-scripts"
          srcDoc={srcDoc}
          className="flex-1 w-full min-h-[360px] border-0 bg-white"
        />

        <div className="border-t border-[var(--neutral-200)] bg-[var(--neutral-50)]">
          <div className="px-4 py-1.5 border-b border-[var(--neutral-200)] flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--neutral-500)]">
              JS Console Output
            </span>
            {consoleLogs.length > 0 && (
              <button
                type="button"
                onClick={() => setConsoleLogs([])}
                className="text-[11px] font-medium text-[var(--neutral-600)] hover:text-[var(--neutral-900)] cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
          <div className="px-4 py-2 max-h-28 overflow-y-auto font-mono text-xs text-[var(--neutral-700)] space-y-1">
            {consoleLogs.length === 0 ? (
              <span className="text-[var(--neutral-500)]">
                {previewMode === "all"
                  ? "console.log output and runtime errors appear here."
                  : "JavaScript is paused in this preview mode."}
              </span>
            ) : (
              consoleLogs.map((entry) => (
                <div
                  key={entry.id}
                  className={
                    entry.level === "error"
                      ? "text-[var(--error-text)]"
                      : entry.level === "warn"
                        ? "text-[#92400e]"
                        : "text-[var(--neutral-800)]"
                  }
                >
                  {entry.text}
                </div>
              ))
            )}
          </div>
        </div>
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
  const [projectId, setProjectId] = useState<string | undefined>(initialProjectId);

  const currentPath = buildPlaygroundPath(tab, projectId);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.history.replaceState(null, "", currentPath);
  }, [currentPath]);

  return (
    <div className="flex flex-col min-h-[calc(100vh-60px)]">
      <div className="border-b border-[var(--neutral-200)] bg-white px-4 sm:px-6 pt-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 pb-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-600)]">
              Interactive Workspace
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-medium">Developer Playground</h1>
              <span
                className="text-xs font-mono px-2.5 py-0.5 rounded-[var(--radius-sm)] border border-[var(--neutral-200)] bg-[var(--neutral-50)] text-[var(--neutral-600)]"
                data-testid="playground-route-path"
              >
                {currentPath}
              </span>
            </div>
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

      <div className="flex-1 flex flex-col bg-[var(--neutral-50)]">
        {tab === "terminal" && (
          <TerminalPlayground initialProjectId={projectId} onProjectChange={setProjectId} />
        )}
        {tab === "postgres" && <PostgresPlayground />}
        {tab === "sqlite" && <SqlitePlayground />}
        {tab === "mongodb" && <MongoPlayground />}
        {tab === "python" && <PythonPlayground />}
        {tab === "react" && <ReactPlayground />}
        {tab === "web" && <HtmlCssJsScratchpad />}
      </div>
    </div>
  );
}
