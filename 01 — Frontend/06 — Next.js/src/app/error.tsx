"use client";

export default function GlobalSegmentError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-red-900/60 bg-red-950/30 p-6">
      <h2 className="text-xl font-bold text-red-200">Something went wrong</h2>
      <p className="mt-2 text-sm text-zinc-300">
        This UI comes from <code>src/app/error.tsx</code> — a Client Component Error Boundary that
        keeps the root layout alive while letting you retry safely.
      </p>
      {error.digest && (
        <p className="mt-2 font-mono text-xs text-zinc-400">Error digest: {error.digest}</p>
      )}
      <button
        type="button"
        onClick={() => reset()}
        className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
      >
        Try again
      </button>
    </div>
  );
}
