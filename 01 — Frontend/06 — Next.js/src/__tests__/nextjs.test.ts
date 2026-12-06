import { beforeEach, describe, expect, it } from "vitest";
import { GET as healthGet } from "@/app/api/health/route";
import { GET as notesGet, POST as notesPost } from "@/app/api/notes/route";
import { nextBugChallenges, nextQuizQuestions } from "@/content/challenges";
import { advancedNextInterviewQuestions } from "@/content/interviewAdvanced";
import { basicNextInterviewQuestions } from "@/content/interviewBasic";
import { allLessons, getLessonBySlug } from "@/content/lessons";
import {
  createNote,
  deleteNote,
  listNotes,
  resetNotesForTest,
  validateNoteInput,
} from "@/lib/notesStore";

describe("Domain Layer — notesStore & runtime validation", () => {
  beforeEach(() => {
    resetNotesForTest();
  });

  it("validates normal, boundary, and invalid inputs strictly", () => {
    expect(validateNoteInput({ title: "abc", category: "routing" })).toEqual({
      ok: true,
      value: { title: "abc", category: "routing" },
    });
    expect(validateNoteInput({ title: "a".repeat(100), category: "security" }).ok).toBe(true);
    expect(validateNoteInput({ title: "ab", category: "routing" }).ok).toBe(false);
    expect(validateNoteInput({ title: "a".repeat(101), category: "routing" }).ok).toBe(false);
    expect(validateNoteInput({ title: "Valid title", category: "unknown" }).ok).toBe(false);
    expect(validateNoteInput(null).ok).toBe(false);
    expect(validateNoteInput([]).ok).toBe(false);
  });

  it("creates, lists, and deletes notes cleanly", () => {
    const initialCount = listNotes().length;
    const created = createNote({ title: "Use proxy.ts in Next.js 16", category: "security" });
    expect(created.ok).toBe(true);
    if (!created.ok) return;

    expect(listNotes().length).toBe(initialCount + 1);
    expect(deleteNote(created.value.id)).toBe(true);
    expect(deleteNote("non-existent-id")).toBe(false);
    expect(listNotes().length).toBe(initialCount);
  });
});

describe("Route Handlers — /api/health & /api/notes", () => {
  beforeEach(() => {
    resetNotesForTest();
  });

  it("GET /api/health returns 200 with no-store header", async () => {
    const res = await healthGet();
    expect(res.status).toBe(200);
    expect(res.headers.get("Cache-Control")).toBe("no-store");
    const json = (await res.json()) as { status: string; runtime: string };
    expect(json.status).toBe("ok");
    expect(json.runtime).toBe("nodejs");
  });

  it("GET & POST /api/notes validates payloads and enforces private, no-store", async () => {
    const getRes = await notesGet();
    expect(getRes.status).toBe(200);
    expect(getRes.headers.get("Cache-Control")).toBe("private, no-store");

    const badJsonReq = new Request("http://localhost/api/notes", {
      method: "POST",
      body: "{not-json",
      headers: { "Content-Type": "application/json" },
    });
    expect((await notesPost(badJsonReq)).status).toBe(400);

    const invalidPayloadReq = new Request("http://localhost/api/notes", {
      method: "POST",
      body: JSON.stringify({ title: "x", category: "routing" }),
      headers: { "Content-Type": "application/json" },
    });
    expect((await notesPost(invalidPayloadReq)).status).toBe(400);

    const validReq = new Request("http://localhost/api/notes", {
      method: "POST",
      body: JSON.stringify({ title: "Stream slow UI with Suspense", category: "caching" }),
      headers: { "Content-Type": "application/json" },
    });
    const createdRes = await notesPost(validReq);
    expect(createdRes.status).toBe(201);
    const createdJson = (await createdRes.json()) as { note: { title: string } };
    expect(createdJson.note.title).toBe("Stream slow UI with Suspense");
  });
});

describe("Curriculum Integrity — 12 Lessons, 30 Challenges & 200 Interviews", () => {
  it("has 12 unique sequential lessons with lookup support", () => {
    expect(allLessons.length).toBe(12);
    const slugs = new Set<string>();
    allLessons.forEach((lesson, idx) => {
      expect(lesson.number).toBe(idx + 1);
      expect(slugs.has(lesson.slug)).toBe(false);
      slugs.add(lesson.slug);
      expect(lesson.sections.length).toBeGreaterThanOrEqual(3);
      expect(lesson.takeaways.length).toBeGreaterThanOrEqual(3);
      expect(getLessonBySlug(lesson.slug)?.title).toBe(lesson.title);
    });
    expect(getLessonBySlug("does-not-exist")).toBeUndefined();
  });

  it("has 20 valid quiz questions and 10 valid bug-hunt challenges", () => {
    expect(nextQuizQuestions.length).toBe(20);
    nextQuizQuestions.forEach((q, idx) => {
      expect(q.id).toBe(idx + 1);
      expect(q.answerIndex).toBeGreaterThanOrEqual(0);
      expect(q.answerIndex).toBeLessThan(q.options.length);
      expect(q.explanation.trim().length).toBeGreaterThan(10);
    });

    expect(nextBugChallenges.length).toBe(10);
    nextBugChallenges.forEach((b, idx) => {
      expect(b.id).toBe(idx + 1);
      expect(b.answerIndex).toBeGreaterThanOrEqual(0);
      expect(b.answerIndex).toBeLessThan(b.options.length);
      expect(b.explanation.trim().length).toBeGreaterThan(10);
    });
  });

  it("has 200 unique sequential Next.js interview Q&As (1–200)", () => {
    expect(basicNextInterviewQuestions.length).toBe(100);
    expect(advancedNextInterviewQuestions.length).toBe(100);

    const all = [...basicNextInterviewQuestions, ...advancedNextInterviewQuestions];
    expect(all.length).toBe(200);
    all.forEach((qa, idx) => {
      expect(qa.id).toBe(idx + 1);
      expect(qa.category.trim().length).toBeGreaterThan(0);
      expect(qa.question.trim().length).toBeGreaterThan(5);
      expect(qa.answer.trim().length).toBeGreaterThan(15);
    });
  });
});
