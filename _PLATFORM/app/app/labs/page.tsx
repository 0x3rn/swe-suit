import Link from "next/link";
import { ArrowRight, Code2, Terminal } from "lucide-react";
import { WorkspaceShell } from "@/components/layout/workspace-shell";
import { FormattedText } from "@/components/ui/formatted-text";
import { requireAuthenticatedUser } from "@/lib/auth/server";
import { labManifests } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Interactive Code Labs",
};

export default async function LabsIndexPage() {
  const user = await requireAuthenticatedUser("/labs");
  const tierA = labManifests.filter((l) => l.tier === "A");
  const tierB = labManifests.filter((l) => l.tier === "B");

  return (
    <WorkspaceShell initialUser={user}>
      <div className="space-y-8">
        <div className="border-b border-[var(--neutral-200)] pb-5 space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-600)]">
            Hands-on exercises
          </p>
          <h1 className="text-2xl sm:text-3xl font-medium">Interactive Code Labs</h1>
          <p className="text-sm text-[var(--neutral-600)] max-w-[68ch]">
            Practice with checked coding exercises. Browser labs run immediately in your tab; container terminal labs
            run inside an isolated Linux environment.
          </p>
        </div>

        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-[var(--accent-600)]" />
            <h2 className="text-xl font-medium">Browser Labs ({tierA.length})</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tierA.map((lab) => {
              const cardClasses =
                "rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white hover:border-[var(--accent-600)] p-5 transition-colors flex flex-col justify-between gap-4";
              const cardInner = (
                <>
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold px-2 py-0.5 rounded bg-[var(--accent-100)] text-[var(--accent-600)]">
                        {lab.runtime}
                      </span>
                      <span className="text-[var(--neutral-500)]">
                        {lab.difficulty} · {lab.estimatedMinutes} min
                      </span>
                    </div>
                    <h3 className="text-lg font-medium text-[var(--neutral-900)]">
                      <FormattedText text={lab.title} />
                    </h3>
                    <p className="text-sm text-[var(--neutral-600)] leading-relaxed">
                      <FormattedText text={lab.summary} />
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-600)]">
                    <span>Open editor &amp; run</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </>
              );
              return lab.runtime === "webcontainer" ? (
                <a key={lab.id} href={`/labs/${lab.id}`} className={cardClasses}>
                  {cardInner}
                </a>
              ) : (
                <Link key={lab.id} href={`/labs/${lab.id}`} className={cardClasses}>
                  {cardInner}
                </Link>
              );
            })}
          </div>
        </section>

        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[var(--accent-600)]" />
            <h2 className="text-xl font-medium">Container Terminal Labs ({tierB.length})</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tierB.map((lab) => (
              <Link
                key={lab.id}
                href={`/labs/${lab.id}`}
                className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white hover:border-[var(--accent-600)] p-5 transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold px-2 py-0.5 rounded bg-[var(--neutral-100)] text-[var(--neutral-700)] border border-[var(--neutral-200)]">
                      {lab.runtime}
                    </span>
                    <span className="text-[var(--neutral-500)]">
                      {lab.difficulty} · {lab.estimatedMinutes} min
                    </span>
                  </div>
                  <h3 className="text-lg font-medium text-[var(--neutral-900)]">
                    <FormattedText text={lab.title} />
                  </h3>
                  <p className="text-sm text-[var(--neutral-600)] leading-relaxed">
                    <FormattedText text={lab.summary} />
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-600)]">
                  <span>Open sandbox lab</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </WorkspaceShell>
  );
}
