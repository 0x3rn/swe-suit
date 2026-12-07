import rawIndex from "@/generated/content-index.json";
import rawLabs from "@/generated/labs-index.json";

export interface LessonEntry {
  slug: string;
  fileName: string;
  title: string;
  url: string;
}

export interface ArcadeEntry {
  title: string;
  url: string;
}

export interface ModuleEntry {
  number: string;
  slug: string;
  folderName: string;
  title: string;
  status: "ready" | "planned";
  lessonCount: number;
  qaCount: number;
  hasArcade: boolean;
  hasRunnableProject: boolean;
  hubUrl: string | null;
  arcade: ArcadeEntry | null;
  lessons: LessonEntry[];
}

export interface TrackEntry {
  number: string;
  slug: string;
  folderName: string;
  title: string;
  accent: string;
  status: "ready" | "planned";
  moduleCount: number;
  populatedModuleCount: number;
  lessonCount: number;
  qaCount: number;
  modules: ModuleEntry[];
}

export interface SuiteStats {
  totalTracks: number;
  populatedTracks: number;
  totalModules: number;
  populatedModules: number;
  plannedModules: number;
  totalLessons: number;
  totalArcades: number;
  totalInterviewQuestions: number;
  totalRunnableLabs: number;
}

export interface ContentIndex {
  generatedAt: string;
  stats: SuiteStats;
  tracks: TrackEntry[];
}

export interface LabCheck {
  name: string;
  selector?: string;
}

export interface LabManifest {
  id: string;
  title: string;
  track: string;
  tier: "A" | "B";
  runtime: "html-css" | "javascript" | "python" | "sql" | "react-sandpack" | "webcontainer" | "docker-terminal";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedMinutes: number;
  summary: string;
  instructions: string[];
  files: Record<string, string>;
  checks?: LabCheck[];
  testCode?: string;
  seedSql?: string;
  expectedRows?: Record<string, string | number>[];
  image?: string;
  network?: string;
  memory?: string;
  cpus?: number;
  check?: string;
}

export interface SearchResult {
  kind: "track" | "module" | "lesson" | "lab";
  title: string;
  subtitle: string;
  href: string;
  badge: string;
}

export const contentIndex = rawIndex as unknown as ContentIndex;
export const labManifests = rawLabs as unknown as LabManifest[];

const RUNTIME_LABELS: Record<LabManifest["runtime"], string> = {
  "html-css": "HTML & CSS",
  javascript: "JavaScript",
  python: "Python",
  sql: "SQL",
  "react-sandpack": "React",
  webcontainer: "Node.js",
  "docker-terminal": "Linux terminal",
};

export function getRuntimeLabel(runtime: LabManifest["runtime"]): string {
  return RUNTIME_LABELS[runtime] ?? "Code";
}

export function getAllTracks(): TrackEntry[] {
  return contentIndex.tracks;
}

export function getSuiteStats(): SuiteStats {
  return contentIndex.stats;
}

export function getTrackBySlug(trackSlug: string): TrackEntry | undefined {
  return contentIndex.tracks.find((t) => t.slug === trackSlug);
}

export function getModuleBySlug(
  trackSlug: string,
  moduleSlug: string
): { track: TrackEntry; mod: ModuleEntry } | undefined {
  const track = getTrackBySlug(trackSlug);
  if (!track) return undefined;
  const mod = track.modules.find((m) => m.slug === moduleSlug);
  if (!mod) return undefined;
  return { track, mod };
}

export function getLabById(id: string): LabManifest | undefined {
  return labManifests.find((l) => l.id === id);
}

export function searchCatalog(query: string, limit = 18): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const results: SearchResult[] = [];

  for (const lab of labManifests) {
    if (
      lab.title.toLowerCase().includes(q) ||
      lab.summary.toLowerCase().includes(q) ||
      lab.runtime.toLowerCase().includes(q)
    ) {
      results.push({
        kind: "lab",
        title: lab.title,
        subtitle: `${getRuntimeLabel(lab.runtime)} · ${lab.difficulty}`,
        href: `/labs/${lab.id}`,
        badge: "Lab",
      });
    }
  }

  for (const track of contentIndex.tracks) {
    if (track.title.toLowerCase().includes(q) || track.number === q) {
      results.push({
        kind: "track",
        title: track.title,
        subtitle: `${track.populatedModuleCount}/${track.moduleCount} modules ready · ${track.lessonCount} lessons`,
        href: `/curriculum/${track.slug}`,
        badge: "Track",
      });
    }
    for (const mod of track.modules) {
      if (mod.title.toLowerCase().includes(q)) {
        results.push({
          kind: "module",
          title: mod.title,
          subtitle: `${track.title} · ${mod.status === "ready" ? `${mod.lessonCount} lessons` : "Planned"}`,
          href: `/curriculum/${track.slug}/${mod.slug}`,
          badge: mod.status === "ready" ? "Module" : "Planned",
        });
      }
      for (const lesson of mod.lessons) {
        if (lesson.title.toLowerCase().includes(q)) {
          results.push({
            kind: "lesson",
            title: lesson.title,
            subtitle: `${track.title} / ${mod.title}`,
            href: `/curriculum/${track.slug}/${mod.slug}?lesson=${encodeURIComponent(lesson.slug)}`,
            badge: "Lesson",
          });
        }
        if (results.length >= limit) return results;
      }
      if (results.length >= limit) return results;
    }
    if (results.length >= limit) return results;
  }

  return results.slice(0, limit);
}
