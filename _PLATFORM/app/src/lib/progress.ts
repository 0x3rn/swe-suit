export interface LearnerProgressState {
  completedLessons: string[];
  bookmarkedLessons: string[];
  passedLabs: string[];
  reviewedQuestions: number[];
  quizBestScores: Record<string, number>;
  lastVisited: { title: string; href: string; visitedAt: string } | null;
}

const STORAGE_KEY = "se_suite_progress_v1";
const EVENT_NAME = "se-suite-progress-changed";

export const EMPTY_PROGRESS: LearnerProgressState = {
  completedLessons: [],
  bookmarkedLessons: [],
  passedLabs: [],
  reviewedQuestions: [],
  quizBestScores: {},
  lastVisited: null,
};

let cachedRaw: string | null = null;
let cachedState: LearnerProgressState = EMPTY_PROGRESS;
let remoteSyncEnabled = false;

export function setRemoteSyncEnabled(enabled: boolean): void {
  remoteSyncEnabled = enabled;
}

function syncMutationToD1(payload: Record<string, unknown>): void {
  if (!remoteSyncEnabled || typeof window === "undefined") return;
  void fetch("/api/progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).catch(() => {});
}

export function readProgress(): LearnerProgressState {
  if (typeof window === "undefined") return EMPTY_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedState;
    cachedRaw = raw;
    if (!raw) {
      cachedState = EMPTY_PROGRESS;
      return cachedState;
    }
    const parsed = JSON.parse(raw) as Partial<LearnerProgressState>;
    cachedState = {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      bookmarkedLessons: Array.isArray(parsed.bookmarkedLessons) ? parsed.bookmarkedLessons : [],
      passedLabs: Array.isArray(parsed.passedLabs) ? parsed.passedLabs : [],
      reviewedQuestions: Array.isArray(parsed.reviewedQuestions) ? parsed.reviewedQuestions : [],
      quizBestScores:
        parsed.quizBestScores && typeof parsed.quizBestScores === "object" ? parsed.quizBestScores : {},
      lastVisited: parsed.lastVisited ?? null,
    };
    return cachedState;
  } catch {
    return EMPTY_PROGRESS;
  }
}

export function writeProgress(updater: (prev: LearnerProgressState) => LearnerProgressState): void {
  if (typeof window === "undefined") return;
  const next = updater(readProgress());
  const raw = JSON.stringify(next);
  cachedRaw = raw;
  cachedState = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {}
  window.dispatchEvent(new Event(EVENT_NAME));
}

export function subscribeProgress(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(EVENT_NAME, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT_NAME, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export async function hydrateProgressFromD1(mergeLocalFirst = false): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    const local = readProgress();
    const hasLocal =
      local.completedLessons.length > 0 ||
      local.bookmarkedLessons.length > 0 ||
      local.passedLabs.length > 0 ||
      local.reviewedQuestions.length > 0;

    let res: Response;
    if (mergeLocalFirst && hasLocal) {
      res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "merge_local",
          completedLessons: local.completedLessons,
          bookmarkedLessons: local.bookmarkedLessons,
          passedLabs: local.passedLabs,
          reviewedQuestions: local.reviewedQuestions,
        }),
      });
    } else {
      res = await fetch("/api/progress");
    }

    if (!res.ok) return;
    const data = (await res.json()) as { progress?: LearnerProgressState };
    if (data.progress) {
      const serverProgress = data.progress;
      writeProgress((prev) => ({
        ...prev,
        completedLessons: serverProgress.completedLessons,
        bookmarkedLessons: serverProgress.bookmarkedLessons,
        passedLabs: serverProgress.passedLabs,
        reviewedQuestions: serverProgress.reviewedQuestions,
      }));
    }
  } catch {}
}

export function toggleLessonCompleted(lessonKey: string): void {
  writeProgress((prev) => {
    const exists = prev.completedLessons.includes(lessonKey);
    return {
      ...prev,
      completedLessons: exists
        ? prev.completedLessons.filter((k) => k !== lessonKey)
        : [...prev.completedLessons, lessonKey],
    };
  });
  syncMutationToD1({ action: "toggle_lesson", lessonKey });
}

export function toggleLessonBookmarked(lessonKey: string): void {
  writeProgress((prev) => {
    const exists = prev.bookmarkedLessons.includes(lessonKey);
    return {
      ...prev,
      bookmarkedLessons: exists
        ? prev.bookmarkedLessons.filter((k) => k !== lessonKey)
        : [...prev.bookmarkedLessons, lessonKey],
    };
  });
  syncMutationToD1({ action: "toggle_bookmark", lessonKey });
}

export function markLabPassed(
  labId: string,
  meta: { tier?: "A" | "B"; passedChecks?: number; totalChecks?: number } = {}
): void {
  writeProgress((prev) => {
    if (prev.passedLabs.includes(labId)) return prev;
    return { ...prev, passedLabs: [...prev.passedLabs, labId] };
  });
  syncMutationToD1({
    action: "record_lab",
    labId,
    tier: meta.tier ?? "A",
    passed: true,
    passedChecks: meta.passedChecks ?? 1,
    totalChecks: meta.totalChecks ?? 1,
  });
}

export function markQuestionReviewed(questionId: number): void {
  writeProgress((prev) => {
    if (prev.reviewedQuestions.includes(questionId)) return prev;
    return { ...prev, reviewedQuestions: [...prev.reviewedQuestions, questionId] };
  });
  syncMutationToD1({ action: "mark_question", questionId });
}

export function recordLastVisited(title: string, href: string): void {
  writeProgress((prev) => ({
    ...prev,
    lastVisited: { title, href, visitedAt: new Date().toISOString() },
  }));
}
