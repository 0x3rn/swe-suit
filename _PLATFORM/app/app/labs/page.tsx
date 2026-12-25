import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WorkspaceShell } from "@/components/layout/workspace-shell";
import { FormattedText } from "@/components/ui/formatted-text";
import { requireAuthenticatedUser } from "@/lib/auth/server";
import { getRuntimeLabel, labManifests } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Code Labs",
};

export default async function LabsIndexPage() {
  const user = await requireAuthenticatedUser("/labs");
  const tierA = labManifests.filter((l) => l.tier === "A");
  const tierB = labManifests.filter((l) => l.tier === "B");

  return (
    <WorkspaceShell initialUser={user}>
      <div className="space-y-10">
        <header className="border-b border-[var(--neutral-150)] pb-6 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-600)]">
            Code practice
          </p>
          <h1 className="text-3xl sm:text-4xl font-medium">Code labs</h1>
          <p className="text-[15px] text-[var(--neutral-600)] max-w-[64ch]">
            Focused coding exercises with automated checks. Browser labs run directly in your tab. Terminal labs run inside an isolated Linux environment.
          </p>
        </header>

        <section className="space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-xl font-medium">Browser labs</h2>
            <span className="font-mono text-xs text-[var(--neutral-500)] tabular-nums">
              {tierA.length} labs
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-[var(--neutral-200)]">
            {tierA.map((lab) => {
              const rowClasses =
                "group py-5 border-b border-[var(--neutral-150)] flex flex-col justify-between gap-3";
              const rowInner = (
                <>
                  <div className="space-y-1.5">
                    <p className="font-mono text-[11.5px] text-[var(--neutral-500)] tabular-nums">
                      {getRuntimeLabel(lab.runtime)} &middot; {lab.difficulty} &middot; {lab.estimatedMinutes} min
                    </p>
                    <h3 className="text-[16.5px] font-semibold text-[var(--neutral-900)] group-hover:text-[var(--accent-600)] transition-colors">
                      <FormattedText text={lab.title} />
                    </h3>
                    <p className="text-[14px] text-[var(--neutral-600)] leading-relaxed">
                      <FormattedText text={lab.summary} />
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--accent-600)] pt-0.5">
                    <span>Open lab</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </>
              );
              return lab.runtime === "webcontainer" ? (
                <a key={lab.id} href={`/labs/${lab.id}`} className={rowClasses}>
                  {rowInner}
                </a>
              ) : (
                <Link key={lab.id} href={`/labs/${lab.id}`} className={rowClasses}>
                  {rowInner}
                </Link>
              );
            })}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-xl font-medium">Terminal labs</h2>
            <span className="font-mono text-xs text-[var(--neutral-500)] tabular-nums">
              {tierB.length} labs
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-[var(--neutral-200)]">
            {tierB.map((lab) => (
              <Link
                key={lab.id}
                href={`/labs/${lab.id}`}
                className="group py-5 border-b border-[var(--neutral-150)] flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <p className="font-mono text-[11.5px] text-[var(--neutral-500)] tabular-nums">
                    {getRuntimeLabel(lab.runtime)} &middot; {lab.difficulty} &middot; {lab.estimatedMinutes} min
                  </p>
                  <h3 className="text-[16.5px] font-semibold text-[var(--neutral-900)] group-hover:text-[var(--accent-600)] transition-colors">
                    <FormattedText text={lab.title} />
                  </h3>
                  <p className="text-[14px] text-[var(--neutral-600)] leading-relaxed">
                    <FormattedText text={lab.summary} />
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--accent-600)] pt-0.5">
                  <span>Open lab</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </WorkspaceShell>
  );
}
