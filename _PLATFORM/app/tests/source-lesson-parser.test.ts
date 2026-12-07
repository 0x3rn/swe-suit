import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import React from "react";
import ReactJsxRuntime from "react/jsx-runtime";
import ReactDOMServer from "react-dom/server";
import { transform as sucraseTransform } from "sucrase";
import {
  buildReactArcadeHtml,
  parseCodeLessonBlocks,
  parseCommentInterviewQuestions,
  renderCodeLessonHtml,
  renderJsxLessonHtml,
  renderNextJsLessonHtml,
} from "../../scripts/lib/source-lesson-parser.mjs";

const SUITE_ROOT = path.resolve(process.cwd(), "../..");

describe("Source lesson and interview Q&A parser", () => {
  it("extracts JS comment-block interview questions from both basic and advanced files", () => {
    const basicTxt = fs.readFileSync(
      path.join(SUITE_ROOT, "01 — Frontend/03 — JavaScript/03 — Interview Prep/interview questions.js"),
      "utf8"
    );
    const advTxt = fs.readFileSync(
      path.join(SUITE_ROOT, "01 — Frontend/03 — JavaScript/03 — Interview Prep/interview questions advanced.js"),
      "utf8"
    );

    const basic = parseCommentInterviewQuestions(basicTxt);
    const adv = parseCommentInterviewQuestions(advTxt);

    expect(basic.length).toBe(100);
    expect(adv.length).toBe(100);
    expect(basic[0].question).toContain("var, let, and const");
    expect(basic[0].answer).toContain("function-scoped");
    expect(adv[0].id).toBe(101);
  });

  it("converts JavaScript and TypeScript comment blocks into readable prose and keeps code separated", () => {
    const jsPath = path.join(SUITE_ROOT, "01 — Frontend/03 — JavaScript/01 — Core Lessons/1. variablesAndDataTypes.js");
    const tsPath = path.join(SUITE_ROOT, "01 — Frontend/04 — TypeScript/01 — Core Lessons/1. basicsAndEverydayTypes.ts");

    const jsBlocks = parseCodeLessonBlocks(fs.readFileSync(jsPath, "utf8"), ".js");
    const jsCodeBlocks = jsBlocks.filter((b) => b.type === "code");
    const jsProseBlocks = jsBlocks.filter((b) => b.type === "prose");
    expect(jsCodeBlocks.length).toBeGreaterThan(5);
    expect(jsProseBlocks.length).toBeGreaterThan(5);

    const jsHtml = renderCodeLessonHtml({
      trackTitle: "Frontend",
      modTitle: "JavaScript",
      title: "Lesson 1: Variables And Data Types",
      ext: ".js",
      sourceText: fs.readFileSync(jsPath, "utf8"),
    });
    expect(jsHtml).toContain("<h2>1. Declarations</h2>");
    expect(jsHtml).toContain("declares a block-scoped binding");
    expect(jsHtml).toContain('<code class="language-js">let playerName = &quot;John&quot;;');
    expect(jsHtml).not.toContain("// PART 1: VARIABLES");

    const tsHtml = renderCodeLessonHtml({
      trackTitle: "Frontend",
      modTitle: "TypeScript",
      title: "Lesson 1: Basics And Everyday Types",
      ext: ".ts",
      sourceText: fs.readFileSync(tsPath, "utf8"),
    });
    expect(tsHtml).toContain("<h2>1. Type checking and inference</h2>");
    expect(tsHtml).not.toContain("PLAIN-ENGLISH MENTAL MODEL");
    expect(tsHtml).toContain('<code class="language-ts">const username = &quot;Ada&quot;;');
    expect(jsHtml).toContain('function returnsUndefined() {\n    return;\n    // The object below is unreachable.\n}');
    expect(tsHtml).toContain(
      'export function parseSafeNumberFromAssertionDemo(raw: unknown): number {\n  // Avoid `return raw as number`: it is a compile-time claim, not a check.\n  if (typeof raw === &quot;number&quot;'
    );
    expect(jsHtml).toContain(
      '<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let" target="_blank" rel="noopener noreferrer">https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let</a>'
    );
    expect(tsHtml).toContain(
      '<a href="https://www.typescriptlang.org/docs/handbook/2/basic-types.html" target="_blank" rel="noopener noreferrer">https://www.typescriptlang.org/docs/handbook/2/basic-types.html</a>'
    );
  });

  it("renders all 12 React JSX lessons and all 9 Tailwind JSX lessons cleanly without raw JSX source", () => {
    const reactDir = path.join(SUITE_ROOT, "01 — Frontend/05 — React/src/lessons");
    const tailwindDir = path.join(SUITE_ROOT, "01 — Frontend/07 — Tailwind CSS/src/lessons");

    for (const [modTitle, dir] of [
      ["React", reactDir],
      ["Tailwind CSS", tailwindDir],
    ] as const) {
      const files = fs.readdirSync(dir).filter((f) => f.endsWith(".jsx"));
      expect(files.length).toBeGreaterThan(0);
      for (const file of files) {
        const html = renderJsxLessonHtml({
          trackTitle: "Frontend",
          modTitle,
          title: file,
          sourceCode: fs.readFileSync(path.join(dir, file), "utf8"),
          sucraseTransform,
          React,
          ReactJsxRuntime,
          ReactDOMServer,
        });
        expect(html).toBeTruthy();
        expect(html).toContain('<div class="jsx-lesson-body">');
        expect(html).not.toContain("PhaseOneNotes");
        if (file === "0. PhaseZero.jsx") {
          expect(html).toContain(
            '<a href="https://nodejs.org/docs/latest/api/" target="_blank" rel="noopener noreferrer">https://nodejs.org/docs/latest/api/</a>'
          );
          expect(html).not.toContain('<a href="https://github.com/username/repository.git');
        }
      }
    }
  });

  it("compiles ReactChallenges.jsx into a runnable standalone React arcade HTML", () => {
    const chCode = fs.readFileSync(
      path.join(SUITE_ROOT, "01 — Frontend/05 — React/src/challenges/ReactChallenges.jsx"),
      "utf8"
    );
    const html = buildReactArcadeHtml({
      title: "React Challenges & Quiz",
      sourceCode: chCode,
      sucraseTransform,
    });
    expect(html).toContain('id="arcade-root"');
    expect(html).toContain("react-dom@19.2.4/client/+esm");
    expect(html).not.toContain("â€”");
    expect(html).not.toContain("â–¼");
  });

  it("renders structured Next.js lessons cleanly without plain-English labels", () => {
    const html = renderNextJsLessonHtml({
      trackTitle: "Frontend",
      modTitle: "Next.js",
      lesson: {
        number: 1,
        slug: "app-router-foundations",
        title: "App Router Foundations",
        subtitle: "How routing works",
        mentalModel: "Folders map to routes.",
        sections: [
          {
            heading: "1. Folders = URLs",
            plainEnglish: "Put `page.tsx` inside a folder.",
            code: "export default function Page() { return <main>Hi</main>; }",
            gotcha: "Do not combine `page.tsx` and `route.ts`.",
          },
        ],
        takeaways: ["Use `page.tsx` for UI routes."],
      },
    });
    expect(html).toContain("Concept Overview:");
    expect(html).toContain('<code class="language-tsx">');
    expect(html).toContain("Key Takeaways");
  });
});
