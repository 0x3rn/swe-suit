import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { labRuns, lessonBookmarks, lessonProgress, reviewedQuestions } from "@/db/schema";
import { isAllowedOrigin, jsonNoStore } from "@/lib/auth/cookies";
import { getCurrentUser, getWorkerRuntime } from "@/lib/auth/server";

const mutationSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("toggle_lesson"), lessonKey: z.string().min(3).max(200) }),
  z.object({ action: z.literal("toggle_bookmark"), lessonKey: z.string().min(3).max(200) }),
  z.object({
    action: z.literal("record_lab"),
    labId: z.string().min(2).max(100),
    tier: z.enum(["A", "B"]).default("A"),
    passed: z.boolean(),
    passedChecks: z.number().int().min(0).max(500).default(1),
    totalChecks: z.number().int().min(0).max(500).default(1),
  }),
  z.object({ action: z.literal("mark_question"), questionId: z.number().int().positive() }),
  z.object({
    action: z.literal("merge_local"),
    completedLessons: z.array(z.string().min(3).max(200)).max(600),
    bookmarkedLessons: z.array(z.string().min(3).max(200)).max(600),
    passedLabs: z.array(z.string().min(2).max(100)).max(100),
    reviewedQuestions: z.array(z.number().int().positive()).max(500),
  }),
]);

async function loadUserProgress(db: NonNullable<ReturnType<typeof getWorkerRuntime>["db"]>, userId: string) {
  const [lessons, bookmarks, runs, reviewed] = await Promise.all([
    db.select({ key: lessonProgress.lessonKey }).from(lessonProgress).where(eq(lessonProgress.userId, userId)),
    db.select({ key: lessonBookmarks.lessonKey }).from(lessonBookmarks).where(eq(lessonBookmarks.userId, userId)),
    db
      .select({ labId: labRuns.labId, passed: labRuns.passed })
      .from(labRuns)
      .where(eq(labRuns.userId, userId)),
    db
      .select({ questionId: reviewedQuestions.questionId })
      .from(reviewedQuestions)
      .where(eq(reviewedQuestions.userId, userId)),
  ]);

  const passedLabSet = new Set<string>();
  for (const r of runs) {
    if (r.passed) passedLabSet.add(r.labId);
  }

  return {
    completedLessons: lessons.map((l) => l.key),
    bookmarkedLessons: bookmarks.map((b) => b.key),
    passedLabs: Array.from(passedLabSet),
    reviewedQuestions: reviewed.map((q) => q.questionId),
    quizBestScores: {},
    lastVisited: null,
  };
}

export async function GET() {
  const { db } = getWorkerRuntime();
  if (!db) return jsonNoStore({ error: "Progress sync is temporarily unavailable." }, 503);
  const user = await getCurrentUser();
  if (!user) return jsonNoStore({ error: "Authentication required." }, 401);

  const progress = await loadUserProgress(db, user.id);
  return jsonNoStore({ progress });
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return jsonNoStore({ error: "Cross-origin request rejected." }, 403);
  }
  const { db } = getWorkerRuntime();
  if (!db) return jsonNoStore({ error: "Progress sync is temporarily unavailable." }, 503);
  const user = await getCurrentUser();
  if (!user) return jsonNoStore({ error: "Authentication required." }, 401);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonNoStore({ error: "Malformed JSON body." }, 400);
  }

  const parsed = mutationSchema.safeParse(body);
  if (!parsed.success) {
    return jsonNoStore({ error: parsed.error.issues[0]?.message || "Invalid progress payload." }, 422);
  }

  const data = parsed.data;
  const nowIso = new Date().toISOString();

  if (data.action === "toggle_lesson") {
    const existing = await db
      .select({ id: lessonProgress.id })
      .from(lessonProgress)
      .where(and(eq(lessonProgress.userId, user.id), eq(lessonProgress.lessonKey, data.lessonKey)))
      .limit(1);
    if (existing.length > 0) {
      await db.delete(lessonProgress).where(eq(lessonProgress.id, existing[0].id));
    } else {
      await db.insert(lessonProgress).values({
        id: crypto.randomUUID(),
        userId: user.id,
        lessonKey: data.lessonKey,
        completedAt: nowIso,
      });
    }
  } else if (data.action === "toggle_bookmark") {
    const existing = await db
      .select({ id: lessonBookmarks.id })
      .from(lessonBookmarks)
      .where(and(eq(lessonBookmarks.userId, user.id), eq(lessonBookmarks.lessonKey, data.lessonKey)))
      .limit(1);
    if (existing.length > 0) {
      await db.delete(lessonBookmarks).where(eq(lessonBookmarks.id, existing[0].id));
    } else {
      await db.insert(lessonBookmarks).values({
        id: crypto.randomUUID(),
        userId: user.id,
        lessonKey: data.lessonKey,
        createdAt: nowIso,
      });
    }
  } else if (data.action === "record_lab") {
    await db.insert(labRuns).values({
      id: crypto.randomUUID(),
      userId: user.id,
      labId: data.labId,
      tier: data.tier,
      passed: data.passed,
      passedChecks: data.passedChecks,
      totalChecks: data.totalChecks,
      ranAt: nowIso,
    });
  } else if (data.action === "mark_question") {
    await db
      .insert(reviewedQuestions)
      .values({
        id: crypto.randomUUID(),
        userId: user.id,
        questionId: data.questionId,
        reviewedAt: nowIso,
      })
      .onConflictDoNothing();
  } else if (data.action === "merge_local") {
    for (const key of data.completedLessons) {
      await db
        .insert(lessonProgress)
        .values({ id: crypto.randomUUID(), userId: user.id, lessonKey: key, completedAt: nowIso })
        .onConflictDoNothing();
    }
    for (const key of data.bookmarkedLessons) {
      await db
        .insert(lessonBookmarks)
        .values({ id: crypto.randomUUID(), userId: user.id, lessonKey: key, createdAt: nowIso })
        .onConflictDoNothing();
    }
    for (const labId of data.passedLabs) {
      await db.insert(labRuns).values({
        id: crypto.randomUUID(),
        userId: user.id,
        labId,
        tier: "A",
        passed: true,
        passedChecks: 1,
        totalChecks: 1,
        ranAt: nowIso,
      });
    }
    for (const qId of data.reviewedQuestions) {
      await db
        .insert(reviewedQuestions)
        .values({ id: crypto.randomUUID(), userId: user.id, questionId: qId, reviewedAt: nowIso })
        .onConflictDoNothing();
    }
  }

  const progress = await loadUserProgress(db, user.id);
  return jsonNoStore({ ok: true, progress });
}
