"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Play, RotateCcw, Terminal, XCircle } from "lucide-react";
import type { LabManifest } from "@/lib/content";
import { markLabPassed } from "@/lib/progress";

type WebContainerInstance = {
  mount: (tree: Record<string, { file: { contents: string } }>) => Promise<void>;
  spawn: (cmd: string, args: string[]) => Promise<{
    output: ReadableStream<string>;
    exit: Promise<number>;
  }>;
};

let sharedContainerPromise: Promise<WebContainerInstance> | null = null;

function stripAnsi(text: string): string {
  return text.replace(/\x1b\[[0-9;]*[a-zA-Z]/g, "");
}

export function WebContainerRunner({ lab }: { lab: LabManifest }) {
  const fileNames = Object.keys(lab.files);
  const [files, setFiles] = useState<Record<string, string>>(() => ({ ...lab.files }));
  const [activeFile, setActiveFile] = useState<string>(fileNames[0] || "");
  const [status, setStatus] = useState<"idle" | "booting" | "running" | "passed" | "failed">("idle");
  const [output, setOutput] = useState<string[]>([
    'Click "Run Project & Tests" to execute these files in an in-browser Node.js runtime.',
  ]);
  const mountedOnce = useRef(false);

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

  async function runInWebContainer() {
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
      setStatus("failed");
      setOutput([
        "This in-browser Node.js runner needs a freshly loaded HTTPS session.",
        "Reload this page to enable the runtime.",
      ]);
      return;
    }

    setStatus("booting");
    setOutput(["Starting in-browser Node.js environment..."]);

    try {
      const { WebContainer } = await import("@webcontainer/api");
      if (!sharedContainerPromise) {
        setOutput(["Starting in-browser Node.js environment (one-time setup)..."]);
        sharedContainerPromise = WebContainer.boot() as unknown as Promise<WebContainerInstance>;
      }
      const container = await sharedContainerPromise;

      const tree: Record<string, { file: { contents: string } }> = {};
      for (const [name, contents] of Object.entries(files)) {
        tree[name] = { file: { contents } };
      }
      await container.mount(tree);
      mountedOnce.current = true;

      const cmdParts = (lab.check || "node --test").split(/\s+/);
      const bin = cmdParts[0] || "node";
      const args = cmdParts.slice(1);

      setStatus("running");
      setOutput([`$ ${bin} ${args.join(" ")}`]);

      const proc = await container.spawn(bin, args);
      const reader = proc.output.getReader();
      let collected = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        collected += stripAnsi(value);
        setOutput([`$ ${bin} ${args.join(" ")}`, collected]);
      }

      const exitCode = await proc.exit;
      if (exitCode === 0) {
        setStatus("passed");
        markLabPassed(lab.id, { tier: "A", passedChecks: 1, totalChecks: 1 });
      } else {
        setStatus("failed");
        setOutput((prev) => [...prev, `\nProcess exited with code ${exitCode}.`]);
      }
    } catch (err) {
      setStatus("failed");
      setOutput([`Runtime error: ${err instanceof Error ? err.message : String(err)}`]);
    }
  }

  return (
    <div className="flex flex-col h-full bg-[var(--neutral-50)]">
      <div className="border-b border-[var(--neutral-200)] bg-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1">
          {fileNames.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setActiveFile(name)}
              className={`px-3 py-1.5 text-xs font-mono rounded-[var(--radius-sm)] cursor-pointer ${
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
            onClick={() => {
              setFiles({ ...lab.files });
              setStatus("idle");
            }}
            className="min-h-[34px] px-3 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--neutral-700)] border border-[var(--neutral-300)] bg-white hover:bg-[var(--neutral-100)] rounded-[var(--radius-sm)] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            disabled={status === "booting" || status === "running"}
            onClick={runInWebContainer}
            className="min-h-[34px] px-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[var(--accent-600)] hover:bg-[var(--accent-700)] rounded-[var(--radius-sm)] disabled:opacity-60 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>
              {status === "booting"
                ? "Starting Node runtime..."
                : status === "running"
                  ? "Running tests..."
                  : "Run Project & Tests"}
            </span>
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-[300px] border-b border-[var(--neutral-200)] bg-[#171614]">
        <textarea
          aria-label={`Code editor for ${activeFile}`}
          spellCheck={false}
          value={files[activeFile] || ""}
          onChange={(e) => setFiles((prev) => ({ ...prev, [activeFile]: e.target.value }))}
          className="w-full h-full min-h-[300px] p-4 bg-[#171614] text-[#f3f1ec] font-mono text-sm leading-relaxed outline-none border-0"
        />
      </div>

      <div className="p-4 bg-white space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--neutral-500)]">
            <Terminal className="w-3.5 h-3.5" />
            <span>Node.js Runtime Output</span>
          </span>
          {status === "passed" && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded bg-[var(--success-bg)] text-[var(--success-text)] border border-[var(--success-border)]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              All tests passed
            </span>
          )}
          {status === "failed" && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded bg-[var(--error-bg)] text-[var(--error-text)] border border-[var(--error-border)]">
              <XCircle className="w-3.5 h-3.5" />
              Check output below
            </span>
          )}
        </div>
        <pre className="m-0 rounded-[var(--radius-sm)] bg-[#171614] text-[#f3f1ec] p-4 text-xs leading-relaxed min-h-[140px] max-h-64 overflow-y-auto whitespace-pre-wrap">
          {output.join("\n")}
        </pre>
      </div>
    </div>
  );
}
