import { WorkspaceShell } from "@/components/layout/workspace-shell";
import { PlaygroundWorkspace, type PlaygroundTab } from "@/components/playground/playground-workspace";
import { requireAuthenticatedUser } from "@/lib/auth/server";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Free-Form Playground",
};

const VALID_TABS = new Set<PlaygroundTab>(["terminal", "postgres", "sqlite", "mongodb", "python", "react", "web"]);

export default async function PlaygroundPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; project?: string }>;
}) {
  const { tab, project } = await searchParams;
  const qs = new URLSearchParams();
  if (tab) qs.set("tab", tab);
  if (project) qs.set("project", project);
  const queryStr = qs.toString();
  const user = await requireAuthenticatedUser(queryStr ? `/playground?${queryStr}` : "/playground");

  const initialTab: PlaygroundTab =
    tab && VALID_TABS.has(tab as PlaygroundTab) ? (tab as PlaygroundTab) : "terminal";

  return (
    <WorkspaceShell fullWidth initialUser={user}>
      <PlaygroundWorkspace initialTab={initialTab} initialProjectId={project} />
    </WorkspaceShell>
  );
}
