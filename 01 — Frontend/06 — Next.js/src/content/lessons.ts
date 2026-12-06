import { lessonsPart1, type NextLesson } from "./lessonsPart1";
import { lessonsPart2 } from "./lessonsPart2";

export type { LessonSection, NextLesson } from "./lessonsPart1";

export const allLessons: readonly NextLesson[] = [...lessonsPart1, ...lessonsPart2];

export function getLessonBySlug(slug: string): NextLesson | undefined {
  return allLessons.find((lesson) => lesson.slug === slug);
}
