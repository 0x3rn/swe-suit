import { WorkspaceShell } from "@/components/layout/workspace-shell";
import { PracticeStudio } from "@/components/practice/practice-studio";
import { requireAuthenticatedUser } from "@/lib/auth/server";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Interview & Quiz Studio",
};

export default async function PracticePage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string; module?: string }>;
}) {
  const { track, module } = await searchParams;
  const qs = new URLSearchParams();
  if (track) qs.set("track", track);
  if (module) qs.set("module", module);
  const queryStr = qs.toString();
  const user = await requireAuthenticatedUser(queryStr ? `/practice?${queryStr}` : "/practice");

  return (
    <WorkspaceShell initialUser={user}>
      <PracticeStudio initialTrack={track || "all"} initialModule={module || "all"} />
    </WorkspaceShell>
  );
}
