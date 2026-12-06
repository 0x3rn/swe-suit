"use client";

import { useState } from "react";
import {
  SandpackCodeEditor,
  SandpackConsole,
  SandpackLayout,
  SandpackPreview,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import { CheckCircle2 } from "lucide-react";
import type { LabManifest } from "@/lib/content";
import { markLabPassed } from "@/lib/progress";

export function SandpackRunner({ lab }: { lab: LabManifest }) {
  const [completed, setCompleted] = useState(false);

  const normalizedFiles: Record<string, string> = {};
  for (const [k, v] of Object.entries(lab.files)) {
    normalizedFiles[k.startsWith("/") ? k : `/${k}`] = v;
  }

  function handleMarkComplete() {
    setCompleted(true);
    markLabPassed(lab.id, { tier: "A", passedChecks: 1, totalChecks: 1 });
  }

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="border-b border-[var(--neutral-200)] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 bg-white">
        <span className="text-xs font-semibold text-[var(--neutral-600)]">
          Live Multi-File React + TypeScript Sandbox (Sandpack)
        </span>
        <button
          type="button"
          onClick={handleMarkComplete}
          className={`min-h-[34px] px-3.5 inline-flex items-center gap-1.5 text-xs font-semibold rounded-[var(--radius-sm)] border cursor-pointer ${
            completed
              ? "bg-[var(--success-bg)] text-[var(--success-text)] border-[var(--success-border)]"
              : "bg-[var(--accent-600)] text-white border-[var(--accent-600)] hover:bg-[var(--accent-700)]"
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{completed ? "Project Marked Complete" : "Mark Project Complete"}</span>
        </button>
      </div>

      <div className="flex-1 p-3 bg-[var(--neutral-50)]">
        <SandpackProvider
          template="react-ts"
          files={normalizedFiles}
          theme="light"
          options={{
            visibleFiles: Object.keys(normalizedFiles),
            activeFile: Object.keys(normalizedFiles)[0],
          }}
        >
          <SandpackLayout style={{ borderRadius: "8px", border: "1px solid #E6E2DA" }}>
            <SandpackCodeEditor showTabs showLineNumbers style={{ height: 470 }} />
            <SandpackPreview showRefreshButton showOpenInCodeSandbox={false} style={{ height: 470 }} />
          </SandpackLayout>
          <div className="mt-3 rounded-[var(--radius-sm)] border border-[var(--neutral-200)] overflow-hidden bg-white">
            <SandpackConsole style={{ height: 140 }} />
          </div>
        </SandpackProvider>
      </div>
    </div>
  );
}
