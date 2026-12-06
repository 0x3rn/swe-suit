import type { ReactElement } from "react";
import type { Options as SucraseOptions } from "sucrase";

export interface ParsedInterviewQA {
  id: number;
  category: string;
  question: string;
  answer: string;
}

export interface CodeLessonBlock {
  type: "banner" | "h2" | "h3" | "prose" | "note" | "code";
  heading?: string;
  body?: string;
  text?: string;
  lines?: string[];
  title?: string;
  lang?: string;
  code?: string;
}

export function escapeHtml(str: unknown): string;
export function cleanMojibake(text: unknown): string;
export function parseCommentInterviewQuestions(
  sourceText: string,
  options?: { fallbackCategory?: string }
): ParsedInterviewQA[];
export function parseCodeLessonBlocks(sourceText: string, ext?: string): CodeLessonBlock[];
export function renderCodeLessonHtml(params: {
  trackTitle: string;
  modTitle: string;
  title: string;
  ext: string;
  sourceText: string;
}): string;
export function renderNextJsLessonHtml(params: {
  trackTitle: string;
  modTitle: string;
  lesson: {
    number: number;
    slug: string;
    title: string;
    subtitle?: string;
    mentalModel?: string;
    sections?: ReadonlyArray<{
      heading: string;
      plainEnglish: string;
      code?: string;
      gotcha?: string;
    }>;
    takeaways?: readonly string[];
  };
}): string;
export function renderJsxLessonHtml(params: {
  trackTitle: string;
  modTitle: string;
  title: string;
  sourceCode: string;
  sucraseTransform: (source: string, opts: SucraseOptions) => { code: string };
  React: unknown;
  ReactJsxRuntime?: unknown;
  ReactDOMServer: { renderToStaticMarkup: (el: ReactElement) => string };
}): string | null;
export function buildReactArcadeHtml(params: {
  title: string;
  sourceCode: string;
  sucraseTransform: (source: string, opts: SucraseOptions) => { code: string };
}): string;
