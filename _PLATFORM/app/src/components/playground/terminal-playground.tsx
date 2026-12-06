"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import "@xterm/xterm/css/xterm.css";
import { FolderOpen, Play, Save, Square, Terminal as TerminalIcon } from "lucide-react";
import { FormattedText } from "@/components/ui/formatted-text";

export interface ImportedProject {
  id: string;
  title: string;
  trackSlug: string;
  moduleSlug: string;
  runtime: string;
  startCommand: string;
  description: string;
  fileCount: number;
  files: Record<string, string>;
}

const SCRATCHPAD_PROJECT: ImportedProject = {
  id: "blank-node-scratchpad",
  title: "Blank Node.js & Shell Scratchpad",
  trackSlug: "playground",
  moduleSlug: "scratchpad",
  runtime: "webcontainer",
  startCommand: "node index.mjs",
  description: "Free-form Node.js + interactive shell workspace. Create files, run `node`, or experiment freely.",
  fileCount: 2,
  files: {
    "package.json": JSON.stringify({ name: "scratchpad", type: "module", scripts: { start: "node index.mjs" } }, null, 2) + "\n",
    "index.mjs":
      "console.log('Welcome to the interactive Node.js + Shell Playground!');\nconsole.log('Node version:', process.version);\nconsole.log('Try editing this file, clicking Save, or typing any shell command below.');\n",
  },
};

type FsTree = Record<string, { file: { contents: string } } | { directory: FsTree }>;

function buildFileSystemTree(flatFiles: Record<string, string>): FsTree {
  const root: FsTree = {};
  for (const [rawPath, contents] of Object.entries(flatFiles)) {
    const parts = rawPath.replace(/^\/+/, "").split("/").filter(Boolean);
    let cursor: FsTree = root;
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (i === parts.length - 1) {
        cursor[part] = { file: { contents } };
      } else {
        const existing = cursor[part];
        if (!existing || !("directory" in existing)) {
          cursor[part] = { directory: {} };
        }
        cursor = (cursor[part] as { directory: FsTree }).directory;
      }
    }
  }
  return root;
}

type WebContainerShell = {
  output: ReadableStream<string>;
  input: WritableStream<string>;
  resize?: (dims: { cols: number; rows: number }) => void;
  kill?: () => void;
};

type WebContainerApi = {
  mount: (tree: FsTree) => Promise<void>;
  fs: { writeFile: (path: string, content: string) => Promise<void> };
  spawn: (
    cmd: string,
    args: string[],
    opts?: { terminal?: { cols: number; rows: number } }
  ) => Promise<WebContainerShell>;
  teardown?: () => void;
};

let sharedPlaygroundContainer: Promise<WebContainerApi> | null = null;

export function TerminalPlayground({
  initialProjectId,
  onProjectChange,
}: {
  initialProjectId?: string;
  onProjectChange?: (projectId: string) => void;
}) {
  const [projects, setProjects] = useState<ImportedProject[]>([SCRATCHPAD_PROJECT]);
  const [selectedId, setSelectedId] = useState<string>(initialProjectId || SCRATCHPAD_PROJECT.id);
  const [files, setFiles] = useState<Record<string, string>>(SCRATCHPAD_PROJECT.files);
  const [activeFile, setActiveFile] = useState<string>("index.mjs");
  const [status, setStatus] = useState<"idle" | "booting" | "ready" | "error">("idle");
  const [statusMsg, setStatusMsg] = useState("Click Start Terminal to launch a live Node.js shell in your browser.");
  const [savedNotice, setSavedNotice] = useState(false);

  const termMountRef = useRef<HTMLDivElement>(null);
  const writerRef = useRef<WritableStreamDefaultWriter<string> | null>(null);
  const shellRef = useRef<WebContainerShell | null>(null);
  const containerRef = useRef<WebContainerApi | null>(null);
  const xtermRef = useRef<{ write: (data: string) => void; dispose: () => void } | null>(null);
  const resizeHandlerRef = useRef<(() => void) | null>(null);
  const bootSeqRef = useRef(0);

  useEffect(() => {
    fetch("/data/projects-index.json")
      .then((res) => (res.ok ? (res.json() as Promise<ImportedProject[]>) : []))
      .then((loaded) => {
        const all = [SCRATCHPAD_PROJECT, ...loaded];
        setProjects(all);
        const match = all.find((p) => p.id === (initialProjectId || SCRATCHPAD_PROJECT.id)) || SCRATCHPAD_PROJECT;
        setSelectedId(match.id);
        setFiles({ ...match.files });
        const keys = Object.keys(match.files);
        setActiveFile(keys.find((k) => k.endsWith(".mjs") || k.endsWith(".tsx") || k.endsWith(".jsx")) || keys[0] || "");
      })
      .catch(() => {});
  }, [initialProjectId]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (
      window.location.protocol === "http:" &&
      !["localhost", "127.0.0.1"].includes(window.location.hostname)
    ) {
      const httpsUrl = `https://${window.location.host}${window.location.pathname}${window.location.search}${window.location.hash}`;
      window.location.replace(httpsUrl);
      return;
    }
    const guardKey = `se_coi_reload_${window.location.pathname}`;
    if (window.crossOriginIsolated) {
      try {
        window.sessionStorage.removeItem(guardKey);
      } catch {}
      return;
    }
    if (window.isSecureContext) {
      try {
        if (!window.sessionStorage.getItem(guardKey)) {
          window.sessionStorage.setItem(guardKey, "1");
          window.location.replace(window.location.href);
        }
      } catch {}
    }
  }, []);

  const currentProject = projects.find((p) => p.id === selectedId) || SCRATCHPAD_PROJECT;

  const cleanupShellResources = useCallback(() => {
    try {
      shellRef.current?.kill?.();
    } catch {}
    shellRef.current = null;

    const writer = writerRef.current;
    writerRef.current = null;
    if (writer) {
      try {
        writer.releaseLock();
      } catch {}
    }

    if (resizeHandlerRef.current && typeof window !== "undefined") {
      window.removeEventListener("resize", resizeHandlerRef.current);
      resizeHandlerRef.current = null;
    }

    try {
      xtermRef.current?.dispose();
    } catch {}
    xtermRef.current = null;

    if (termMountRef.current) {
      termMountRef.current.innerHTML = "";
    }

    const container = containerRef.current;
    containerRef.current = null;
    try {
      container?.teardown?.();
    } catch {}
    sharedPlaygroundContainer = null;
  }, []);

  const stopShell = useCallback(() => {
    bootSeqRef.current += 1;
    cleanupShellResources();
    setStatus("idle");
    setStatusMsg("Terminal stopped. Click Start Terminal to launch a fresh session.");
  }, [cleanupShellResources]);

  useEffect(() => {
    return () => {
      bootSeqRef.current += 1;
      cleanupShellResources();
    };
  }, [cleanupShellResources]);

  const bootShell = useCallback(
    async (projectFiles: Record<string, string>, projectTitle: string) => {
      if (typeof window === "undefined" || !window.crossOriginIsolated) {
        if (
          typeof window !== "undefined" &&
          window.location.protocol === "http:" &&
          !["localhost", "127.0.0.1"].includes(window.location.hostname)
        ) {
          window.location.replace(
            `https://${window.location.host}${window.location.pathname}${window.location.search}${window.location.hash}`
          );
          return;
        }
        setStatus("error");
        setStatusMsg("This terminal needs a secure isolated browser session. Reload the workspace to enable it.");
        return;
      }

      const seq = ++bootSeqRef.current;
      setStatus("booting");
      setStatusMsg(`Starting workspace and loading ${projectTitle}...`);

      try {
        const [{ WebContainer }, { Terminal }, { FitAddon }] = await Promise.all([
          import("@webcontainer/api"),
          import("@xterm/xterm"),
          import("@xterm/addon-fit"),
        ]);
        if (bootSeqRef.current !== seq) return;

        if (!sharedPlaygroundContainer) {
          sharedPlaygroundContainer = WebContainer.boot() as unknown as Promise<WebContainerApi>;
        }
        const container = await sharedPlaygroundContainer;
        if (bootSeqRef.current !== seq) {
          try {
            container.teardown?.();
          } catch {}
          sharedPlaygroundContainer = null;
          return;
        }
        containerRef.current = container;
        await container.mount(buildFileSystemTree(projectFiles));
        if (bootSeqRef.current !== seq) return;

        if (!xtermRef.current && termMountRef.current) {
          termMountRef.current.innerHTML = "";
          const term = new Terminal({
            cursorBlink: true,
            fontSize: 13,
            fontFamily: "var(--font-mono), ui-monospace, Consolas, monospace",
            theme: {
              background: "#171614",
              foreground: "#f3f1ec",
              cursor: "#eaf0f6",
            },
          });
          const fit = new FitAddon();
          term.loadAddon(fit);
          term.open(termMountRef.current);
          fit.fit();
          xtermRef.current = term;

          const shell = await container.spawn("jsh", [], {
            terminal: { cols: term.cols, rows: term.rows },
          });
          if (bootSeqRef.current !== seq) {
            try {
              shell.kill?.();
            } catch {}
            return;
          }
          shellRef.current = shell;
          const writer = shell.input.getWriter();
          writerRef.current = writer;

          void shell.output
            .pipeTo(
              new WritableStream({
                write(data) {
                  term.write(data);
                },
              })
            )
            .catch(() => {});

          term.onData((data) => {
            void writer.write(data);
          });

          const onResize = () => {
            fit.fit();
            shell.resize?.({ cols: term.cols, rows: term.rows });
          };
          resizeHandlerRef.current = onResize;
          window.addEventListener("resize", onResize);
        } else if (writerRef.current) {
          xtermRef.current?.write(`\r\n\x1b[36m[Mounted ${projectTitle} — run \`ls\` to explore]\x1b[0m\r\n`);
          await writerRef.current.write("ls\n");
        }

        if (bootSeqRef.current !== seq) return;
        setStatus("ready");
        setStatusMsg(`Interactive shell ready (${Object.keys(projectFiles).length} files mounted). Type any command below.`);
      } catch (err) {
        if (bootSeqRef.current !== seq) return;
        setStatus("error");
        setStatusMsg(`Failed to start terminal: ${err instanceof Error ? err.message : String(err)}`);
      }
    },
    []
  );

  async function switchProject(nextId: string) {
    const next = projects.find((p) => p.id === nextId) || SCRATCHPAD_PROJECT;
    setSelectedId(next.id);
    onProjectChange?.(next.id);
    setFiles({ ...next.files });
    const keys = Object.keys(next.files);
    setActiveFile(keys.find((k) => k.endsWith(".mjs") || k.endsWith(".tsx") || k.endsWith(".jsx")) || keys[0] || "");
    if (status === "ready") {
      await bootShell(next.files, next.title);
    }
  }

  async function saveActiveFileToContainer() {
    if (!containerRef.current || !activeFile) return;
    await containerRef.current.fs.writeFile(activeFile, files[activeFile] || "");
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1500);
  }

  async function sendQuickCommand(cmd: string) {
    if (!writerRef.current) return;
    await writerRef.current.write(cmd + "\n");
  }

  const fileList = Object.keys(files);

  return (
    <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 min-h-[650px]">
      {/* Left Project & File Explorer */}
      <aside className="xl:col-span-3 border-b xl:border-b-0 xl:border-r border-[var(--neutral-200)] bg-white p-4 space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[var(--neutral-500)] block">
            Load Existing Project or Scratchpad
          </label>
          <select
            value={selectedId}
            onChange={(e) => void switchProject(e.target.value)}
            className="w-full min-h-[38px] px-2.5 rounded-[var(--radius-sm)] border border-[var(--neutral-300)] text-sm bg-white"
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
          <p className="text-xs text-[var(--neutral-600)] leading-relaxed pt-1">
            <FormattedText text={currentProject.description} />
          </p>
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--neutral-500)] flex items-center gap-1.5">
            <FolderOpen className="w-3.5 h-3.5" />
            <span>Files ({fileList.length})</span>
          </span>
          <div className="max-h-[360px] overflow-y-auto divide-y divide-[var(--neutral-200)] border border-[var(--neutral-200)] rounded-[var(--radius-sm)]">
            {fileList.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActiveFile(f)}
                className={`w-full text-left px-3 py-2 text-xs font-mono truncate cursor-pointer ${
                  activeFile === f
                    ? "bg-[var(--accent-100)] text-[var(--accent-600)] font-semibold"
                    : "bg-white text-[var(--neutral-700)] hover:bg-[var(--neutral-50)]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Right Split: File Editor + Live Interactive xterm.js Shell */}
      <div className="xl:col-span-9 flex flex-col bg-[var(--neutral-50)]">
        <div className="border-b border-[var(--neutral-200)] bg-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-mono font-semibold text-[var(--neutral-700)] truncate" data-testid="terminal-file-path">
            {activeFile ? `/workspace/${selectedId}/${activeFile}` : `/workspace/${selectedId}`}
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {status === "ready" && (
              <>
                <button
                  type="button"
                  onClick={() => void saveActiveFileToContainer()}
                  className="min-h-[34px] px-3 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--neutral-800)] border border-[var(--neutral-300)] bg-white hover:bg-[var(--neutral-100)] rounded-[var(--radius-sm)] cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{savedNotice ? "Saved" : "Save File"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void sendQuickCommand(currentProject.startCommand)}
                  className="min-h-[34px] px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-600)] bg-[var(--accent-100)] border border-[var(--accent-600)] rounded-[var(--radius-sm)] cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span className="font-mono">{currentProject.startCommand}</span>
                </button>
              </>
            )}
            {(status === "ready" || status === "booting") && (
              <button
                type="button"
                onClick={stopShell}
                className="min-h-[34px] px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--error-text)] bg-white border border-[var(--error-border)] hover:bg-[var(--error-bg)] rounded-[var(--radius-sm)] cursor-pointer"
              >
                <Square className="w-3 h-3 fill-current" />
                <span>Stop Terminal</span>
              </button>
            )}
            <button
              type="button"
              disabled={status === "booting"}
              onClick={() => void bootShell(files, currentProject.title)}
              className="min-h-[34px] px-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[var(--accent-600)] hover:bg-[var(--accent-700)] rounded-[var(--radius-sm)] disabled:opacity-60 cursor-pointer"
            >
              <TerminalIcon className="w-3.5 h-3.5" />
              <span>
                {status === "booting"
                  ? "Starting terminal..."
                  : status === "ready"
                    ? "Reload Project"
                    : "Start Terminal"}
              </span>
            </button>
          </div>
        </div>

        <textarea
          aria-label={`Editor for ${activeFile}`}
          spellCheck={false}
          value={files[activeFile] || ""}
          onChange={(e) => setFiles((prev) => ({ ...prev, [activeFile]: e.target.value }))}
          className="w-full min-h-[240px] p-4 bg-[#171614] text-[#f3f1ec] font-mono text-xs sm:text-sm leading-relaxed outline-none border-b border-[var(--neutral-200)]"
        />

        <div className="flex-1 bg-[#171614] p-3 flex flex-col gap-2 min-h-[290px]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#d2ccc0] px-1">
            <span>{statusMsg}</span>
            {status === "error" && (
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-2.5 py-1 rounded bg-[#1e3a5f] hover:bg-[#162c49] text-white text-xs font-semibold cursor-pointer"
              >
                Reload workspace
              </button>
            )}
            {status === "ready" && (
              <div className="flex items-center gap-1.5">
                {["ls -la", "node -v", "clear"].map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => void sendQuickCommand(cmd)}
                    className="px-2 py-0.5 rounded bg-[#26231f] hover:bg-[#3d3932] font-mono text-[11px] text-[#f3f1ec] cursor-pointer"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div ref={termMountRef} className="flex-1 w-full min-h-[240px] overflow-hidden rounded-[var(--radius-sm)]" />
        </div>
      </div>
    </div>
  );
}
