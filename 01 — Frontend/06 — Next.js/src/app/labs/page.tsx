import type { Metadata } from "next";
import { Suspense } from "react";
import { deleteNoteAction } from "@/app/actions";
import {
  ClientCompositionWrapper,
  RouteHandlerTester,
  ServerActionNoteForm,
} from "@/components/LabsClient";
import { listNotes } from "@/lib/notesStore";

export const metadata: Metadata = {
  title: "Live Full-Stack Labs",
  description: "Hands-on Server Actions, Route Handlers, proxy.ts headers, and RSC composition.",
};

export const dynamic = "force-dynamic";

function ServerRenderedChildDemo() {
  const renderedAt = new Date().toISOString();
  return (
    <div className="space-y-1 text-sm text-zinc-300">
      <p className="font-semibold text-emerald-300">
        I am a Server Component rendered INSIDE a Client Component!
      </p>
      <p className="text-xs text-zinc-400">
        Passed via <code>children</code> prop — my code shipped 0 KB to the browser. Server render
        timestamp: <code>{renderedAt}</code>
      </p>
    </div>
  );
}

export default function LiveLabsPage() {
  const notes = listNotes();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white">Live Next.js 16 Full-Stack Labs</h1>
        <p className="mt-2 text-zinc-400">
          Every lab below executes real Next.js App Router primitives: Server Actions with{" "}
          <code>useActionState</code>, Route Handlers with <code>proxy.ts</code> headers, and
          Server-inside-Client composition.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6">
          <span className="font-mono text-xs text-blue-400">LAB 1 • SERVER ACTIONS</span>
          <h2 className="mt-1 text-xl font-bold text-white">Validated Server Action Form</h2>
          <p className="mt-1 mb-4 text-sm text-zinc-400">
            Try submitting a 1-letter title to see server-side validation reject it safely without
            crashing!
          </p>
          <ServerActionNoteForm />
        </section>

        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6">
          <span className="font-mono text-xs text-blue-400">LAB 2 • ROUTE HANDLERS &amp; PROXY</span>
          <h2 className="mt-1 text-xl font-bold text-white">Live API &amp; Proxy Header Tester</h2>
          <p className="mt-1 mb-4 text-sm text-zinc-400">
            Calls <code>/api/health</code> and <code>/api/notes</code> and displays the custom header
            injected by <code>src/proxy.ts</code>.
          </p>
          <RouteHandlerTester />
        </section>
      </div>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-blue-400">SERVER COMPONENT DATA LIST</span>
            <h2 className="mt-1 text-xl font-bold text-white">
              Saved Study Notes ({notes.length})
            </h2>
          </div>
        </div>
        <ul className="mt-4 space-y-2.5">
          {notes.map((note) => (
            <li
              key={note.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-950/70 px-4 py-3"
            >
              <div>
                <span className="mr-2 rounded-full bg-zinc-800 px-2.5 py-0.5 font-mono text-xs text-blue-300">
                  {note.category}
                </span>
                <span className="text-sm font-medium text-zinc-100">{note.title}</span>
              </div>
              <form action={deleteNoteAction}>
                <input type="hidden" name="id" value={note.id} />
                <button
                  type="submit"
                  className="rounded-md border border-zinc-700 px-2.5 py-1 text-xs text-zinc-300 hover:border-red-500 hover:text-red-300"
                >
                  Delete
                </button>
              </form>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6">
        <span className="font-mono text-xs text-blue-400">LAB 3 • RSC COMPOSITION &amp; SUSPENSE</span>
        <h2 className="mt-1 text-xl font-bold text-white">
          Server Component Passed as <code>children</code> Inside a Client Component
        </h2>
        <div className="mt-4">
          <Suspense fallback={<p className="text-sm text-zinc-400">Streaming server child...</p>}>
            <ClientCompositionWrapper>
              <ServerRenderedChildDemo />
            </ClientCompositionWrapper>
          </Suspense>
        </div>
      </section>
    </div>
  );
}
