import { notFound } from "next/navigation";
import { LabWorkbench } from "@/components/labs/lab-workbench";
import { WorkspaceShell } from "@/components/layout/workspace-shell";
import { requireAuthenticatedUser } from "@/lib/auth/server";
import { getLabById } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function LabDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireAuthenticatedUser(`/labs/${id}`);
  const lab = getLabById(id);
  if (!lab) notFound();

  return (
    <WorkspaceShell fullWidth initialUser={user}>
      <LabWorkbench lab={lab} />
    </WorkspaceShell>
  );
}
