import { DashboardClient } from "@/components/dashboard/dashboard-client";
import { WorkspaceShell } from "@/components/layout/workspace-shell";
import { requireAuthenticatedUser } from "@/lib/auth/server";
import { getAllTracks, getSuiteStats, labManifests } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Workspace Overview",
};

export default async function DashboardPage() {
  const user = await requireAuthenticatedUser("/dashboard");
  return (
    <WorkspaceShell initialUser={user}>
      <DashboardClient stats={getSuiteStats()} tracks={getAllTracks()} labs={labManifests} />
    </WorkspaceShell>
  );
}
