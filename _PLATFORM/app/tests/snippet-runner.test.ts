import { describe, expect, it } from "vitest";
import {
  buildCssPreviewDoc,
  buildHtmlPreviewDoc,
  buildJsxPreviewDoc,
  classifyLessonSnippet,
  runJsOrTsSnippet,
} from "@/lib/curriculum/snippet-runner";

describe("Inline lesson snippet classifier and runner", () => {
  it("skips CLI install commands, folder trees, and Next.js server-only code", () => {
    expect(
      classifyLessonSnippet("npm create vite@latest my-app -- --template react\ncd my-app\nnpm install", {
        modSlug: "05-react",
      }).runnable
    ).toBe(false);

    expect(
      classifyLessonSnippet("src/app/\n  layout.tsx  // root shell\n  page.tsx  // home", {
        className: "language-txt",
        modSlug: "06-next-js",
      }).runnable
    ).toBe(false);

    expect(
      classifyLessonSnippet(
        `import { cookies } from "next/headers";\nexport default async function Page() { return <div>{cookies()}</div>; }`,
        { className: "language-tsx", modSlug: "06-next-js" }
      ).runnable
    ).toBe(false);
  });

  it("classifies JS, TS, React JSX, HTML, CSS, and Python snippets accurately", () => {
    expect(classifyLessonSnippet("console.log(1 + 2);", { className: "language-js" }).kind).toBe("js");
    expect(classifyLessonSnippet("export function id<T>(x: T): T { return x; }", { className: "language-ts" }).kind).toBe("ts");
    expect(
      classifyLessonSnippet("export default function Counter() { return <button>Hi</button>; }", {
        modSlug: "05-react",
      }).kind
    ).toBe("jsx");
    expect(classifyLessonSnippet("<section><h2>Hello</h2></section>", { modSlug: "01-html" }).kind).toBe("html");
    expect(classifyLessonSnippet(".card { padding: 16px; color: #171614; }", { modSlug: "02-css" }).kind).toBe("css");
    expect(classifyLessonSnippet("a = [1, 2]\nprint(a)", { modSlug: "05-python" }).kind).toBe("python");
  });

  it("executes JS and TypeScript snippets and captures console output or runtime erasure message", async () => {
    const jsOut = await runJsOrTsSnippet('const nums = [1, 2, 3];\nconsole.log("sum:", nums.reduce((a, b) => a + b, 0));', "js");
    expect(jsOut.lines.map((l) => l.text)).toContain("sum: 6");

    const tsValueOut = await runJsOrTsSnippet(
      `export function doubleScore(n: number): number { return n * 2; }\nconsole.log("double:", doubleScore(21));`,
      "ts"
    );
    expect(tsValueOut.lines.map((l) => l.text)).toContain("double: 42");

    const tsTypeOnly = await runJsOrTsSnippet(
      `interface User { readonly id: string; role: "admin" | "member"; }\ntype UserId = User["id"];`,
      "ts"
    );
    expect(tsTypeOnly.note).toContain("erased");

    const crossSnippetOut = await runJsOrTsSnippet(
      `console.log(a + b);`,
      "js",
      undefined,
      [`let a = 10;\nlet b = 3;\nconsole.log("prelude ignored");`]
    );
    expect(crossSnippetOut.lines.map((l) => l.text)).toEqual(["13"]);
  });

  it("builds HTML, CSS, and React JSX live preview documents cleanly", () => {
    const htmlDoc = buildHtmlPreviewDoc("<!DOCTYPE html><html><head><title>Boilerplate</title></head><body></body></html>");
    expect(htmlDoc).toContain("Boilerplate");

    const cssDoc = buildCssPreviewDoc(".has-card:has(input:checked) { border-color: green; }");
    expect(cssDoc).toContain('type="checkbox"');
    expect(cssDoc).toContain(".has-card:has(input:checked)");

    const jsxBuilt = buildJsxPreviewDoc(
      `import { useState } from "react";\nexport default function Demo() { const [n, setN] = useState(0); return <button onClick={() => setN(n + 1)}>{n}</button>; }`
    );
    expect(jsxBuilt.ok).toBe(true);
    if (jsxBuilt.ok) {
      expect(jsxBuilt.srcDoc).toContain("react-dom@19.2.4/client/+esm");
    }
  });
});
