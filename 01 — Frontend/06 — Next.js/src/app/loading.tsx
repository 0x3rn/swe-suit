export default function Loading() {
  return (
    <div className="space-y-4 py-12" aria-busy="true" aria-live="polite">
      <div className="h-8 w-64 animate-pulse rounded-lg bg-zinc-800" />
      <div className="h-4 w-96 animate-pulse rounded bg-zinc-900" />
      <div className="grid gap-4 pt-4 md:grid-cols-2">
        <div className="h-36 animate-pulse rounded-xl bg-zinc-900" />
        <div className="h-36 animate-pulse rounded-xl bg-zinc-900" />
      </div>
    </div>
  );
}
