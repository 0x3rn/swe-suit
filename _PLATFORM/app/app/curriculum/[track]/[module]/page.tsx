import { notFound } from "next/navigation";
import { ModuleReader } from "@/components/curriculum/module-reader";
import { WorkspaceShell } from "@/components/layout/workspace-shell";
import { requireAuthenticatedUser } from "@/lib/auth/server";
import { getModuleBySlug } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function ModuleDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ track: string; module: string }>;
  searchParams: Promise<{ lesson?: string }>;
}) {
  const { track: trackSlug, module: moduleSlug } = await params;
  const { lesson } = await searchParams;
  const returnTo = lesson
    ? `/curriculum/${trackSlug}/${moduleSlug}?lesson=${encodeURIComponent(lesson)}`
    : `/curriculum/${trackSlug}/${moduleSlug}`;
  const user = await requireAuthenticatedUser(returnTo);
  const found = getModuleBySlug(trackSlug, moduleSlug);
  if (!found) notFound();

  return (
    <WorkspaceShell fullWidth defaultCollapsed initialUser={user}>
      <ModuleReader track={found.track} mod={found.mod} initialLessonSlug={lesson} />
    </WorkspaceShell>
  );
}
