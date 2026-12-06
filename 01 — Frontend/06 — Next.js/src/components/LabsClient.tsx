"use client";

import { useActionState, useState } from "react";
import { addNoteAction, type NoteActionState } from "@/app/actions";

const INITIAL_ACTION_STATE: NoteActionState = { status: "idle", message: "" };

export function ServerActionNoteForm() {
  const [state, formAction, isPending] = useActionState(addNoteAction, INITIAL_ACTION_STATE);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="note-title" className="block text-sm font-medium text-zinc-200">
          Note Title (3–100 chars — validated on the server!)
        </label>
        <input
          id="note-title"
          name="title"
          type="text"
          placeholder="e.g. Always await params in Next.js 16"
          className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="note-category" className="block text-sm font-medium text-zinc-200">
          Topic Category
        </label>
        <select
          id="note-category"
          name="category"
          defaultValue="routing"
          className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
        >
          <option value="routing">routing</option>
          <option value="caching">caching</option>
          <option value="security">security</option>
          <option value="mutations">mutations</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-50"
      >
        {isPending ? "Saving via Server Action..." : "Save Note via Server Action"}
      </button>

      {state.status !== "idle" && (
        <p
          role="status"
          className={`rounded-lg border px-3.5 py-2 text-sm ${
            state.status === "success"
              ? "border-emerald-800 bg-emerald-950/50 text-emerald-200"
              : "border-red-800 bg-red-950/50 text-red-200"
          }`}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}

export function RouteHandlerTester() {
  const [output, setOutput] = useState<string>("Click a button to call a real Next.js Route Handler.");
  const [loading, setLoading] = useState(false);

  async function hitEndpoint(url: string) {
    setLoading(true);
    try {
      const res = await fetch(url);
      const proxyHeader = res.headers.get("x-nextjs-hub-proxy") ?? "none";
      const data: unknown = await res.json();
      setOutput(
        `HTTP ${res.status} | x-nextjs-hub-proxy: ${proxyHeader}\n${JSON.stringify(data, null, 2)}`,
      );
    } catch (err: unknown) {
      setOutput(`Request failed: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={loading}
          onClick={() => hitEndpoint("/api/health")}
          className="rounded-lg border border-zinc-700 bg-zinc-800 px-3.5 py-2 text-xs font-semibold text-white hover:border-blue-500"
        >
          GET /api/health
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={() => hitEndpoint("/api/notes")}
          className="rounded-lg border border-zinc-700 bg-zinc-800 px-3.5 py-2 text-xs font-semibold text-white hover:border-blue-500"
        >
          GET /api/notes
        </button>
      </div>
      <pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-xs text-blue-200">
        {output}
      </pre>
    </div>
  );
}

export function ClientCompositionWrapper({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="rounded-lg border border-zinc-700 bg-zinc-800 px-3.5 py-1.5 text-xs font-semibold text-zinc-100 hover:border-blue-500"
      >
        {open ? "Hide" : "Show"} Server Component Child (Client Toggle)
      </button>
      {open && (
        <div className="rounded-lg border border-zinc-800 bg-zinc-950/70 p-4">{children}</div>
      )}
    </div>
  );
}
