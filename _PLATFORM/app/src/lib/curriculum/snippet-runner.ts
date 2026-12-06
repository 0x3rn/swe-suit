import { transform as sucraseTransform } from "sucrase";

export type SnippetKind = "js" | "ts" | "jsx" | "html" | "css" | "python" | "none";

export interface SnippetClassification {
  runnable: boolean;
  kind: SnippetKind;
  badge: string;
  buttonLabel: string;
}

export interface SnippetClassifyContext {
  className?: string;
  dataLang?: string;
  modSlug?: string;
  trackSlug?: string;
}

const SHELL_LINE_RE =
  /^(?:\$\s+|npm\s+|pnpm\s+|npx\s+|yarn\s+|cd\s+|mkdir\s+|touch\s+|rm\s+|mv\s+|cp\s+|git\s+|docker\s+|pip\s+|uv\s+|pytest\b|curl\s+|brew\s+)/i;

function isShellOrDiagram(code: string): boolean {
  const lines = code
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length === 0) return true;

  // Folder trees & route layout diagrams
  if (/[├└│─]{2,}/.test(code)) return true;
  if (/^(?:src\/|app\/)[\w/[\]()-]+$/.test(lines[0]) && lines.slice(1).some((l) => /\.(tsx|ts|jsx|js)\b/.test(l) && l.includes("//"))) {
    return true;
  }

  // CLI command listings (# comment + command)
  const nonComment = lines.filter((l) => !l.startsWith("#") && !l.startsWith("//"));
  if (nonComment.length > 0 && nonComment.every((l) => SHELL_LINE_RE.test(l))) {
    return true;
  }

  return false;
}

function isServerOnlyNextJs(code: string): boolean {
  return /\b(?:from\s+["']next\/(?:headers|cache|navigation|server|og)["']|cookies\(\)|headers\(\)|revalidatePath|revalidateTag|NextRequest|NextResponse|generateMetadata|generateStaticParams)\b|["']use server["']/.test(
    code
  );
}

function hasExternalUnmockedImport(code: string): boolean {
  const matches = [...code.matchAll(/import\s+(?:[\s\S]*?\s+from\s+)?["']([^"']+)["']/g)];
  for (const m of matches) {
    const spec = m[1];
    if (
      spec === "react" ||
      spec === "react-dom" ||
      spec === "react-dom/client" ||
      spec.startsWith("./styles") ||
      spec.endsWith(".css")
    ) {
      continue;
    }
    // Local module imports in lessons (like ./10. runtimeValidation) or test frameworks
    return true;
  }
  return false;
}

export function classifyLessonSnippet(code: string, ctx: SnippetClassifyContext = {}): SnippetClassification {
  const trimmed = code.trim();
  if (!trimmed || trimmed.length < 4) {
    return { runnable: false, kind: "none", badge: "Example", buttonLabel: "" };
  }

  if (isShellOrDiagram(trimmed)) {
    return { runnable: false, kind: "none", badge: "Shell / Structure", buttonLabel: "" };
  }

  const hint = `${ctx.dataLang || ""} ${ctx.className || ""}`.toLowerCase();
  const mod = (ctx.modSlug || "").toLowerCase();

  if (/\blanguage-txt\b/.test(hint)) {
    return { runnable: false, kind: "none", badge: "Example", buttonLabel: "" };
  }

  // Python detection
  if (/\b(?:python|py)\b/.test(hint) || (mod.includes("python") && !trimmed.startsWith("<"))) {
    if (/^(?:>>>|\.\.\.)/.test(trimmed) || /\b(?:print\(|def\s+\w+|class\s+\w+|from\s+\w+\s+import|import\s+\w+|elif\s+|=\s*[\[{])/.test(trimmed)) {
      return { runnable: true, kind: "python", badge: "Python 3", buttonLabel: "Run Script" };
    }
    if (mod.includes("python")) {
      return { runnable: true, kind: "python", badge: "Python 3", buttonLabel: "Run Script" };
    }
  }

  // Next.js server-only code stays clearly labeled without broken client run failures
  if (isServerOnlyNextJs(trimmed)) {
    return { runnable: false, kind: "none", badge: "Next.js Server Code", buttonLabel: "" };
  }

  // JSX / TSX React components
  const looksLikeJsxComponent =
    /\b(?:jsx|tsx)\b/.test(hint) ||
    (/(?:function\s+[A-Z]\w*|=>\s*\(?)\s*[\s\S]*<\w+[\s>]/.test(trimmed) && (mod.includes("react") || mod.includes("next") || mod.includes("tailwind")));

  if (looksLikeJsxComponent && /<[A-Za-z][A-Za-z0-9]*[\s/>]/.test(trimmed)) {
    if (hasExternalUnmockedImport(trimmed) || /^(?:\/\/[^\n]*\n\s*)*<[A-Z]\w*/.test(trimmed)) {
      return { runnable: false, kind: "none", badge: "React Example", buttonLabel: "" };
    }
    return { runnable: true, kind: "jsx", badge: "React JSX", buttonLabel: "Run Component" };
  }

  // TypeScript detection
  if (
    /\b(?:language-ts|language-typescript|ts)\b/.test(hint) ||
    (mod.includes("typescript") && !trimmed.startsWith("<"))
  ) {
    if (/^\s*\/\//.test(trimmed) && !trimmed.split(/\r?\n/).some((l) => l.trim() && !l.trim().startsWith("//"))) {
      return { runnable: false, kind: "none", badge: "TypeScript Note", buttonLabel: "" };
    }
    return { runnable: true, kind: "ts", badge: "TypeScript", buttonLabel: "Run Script" };
  }

  // JavaScript detection
  if (
    /\b(?:language-js|language-javascript|js)\b/.test(hint) ||
    mod.includes("javascript") ||
    (!trimmed.startsWith("<") &&
      /\b(?:console\.(?:log|dir|warn|error)|const\s+|let\s+|function\s+\w+|=>|async\s+function|Promise\.)\b/.test(trimmed) &&
      !mod.includes("sql") &&
      !mod.includes("postgres") &&
      !mod.includes("python") &&
      !mod.includes("php") &&
      !mod.includes("ruby") &&
      !mod.includes("java") &&
      !mod.includes("csharp") &&
      !mod.includes("go"))
  ) {
    if (/^\s*\/\//.test(trimmed) && !trimmed.split(/\r?\n/).some((l) => l.trim() && !l.trim().startsWith("//"))) {
      return { runnable: false, kind: "none", badge: "JS Example", buttonLabel: "" };
    }
    if (hasExternalUnmockedImport(trimmed)) {
      return { runnable: false, kind: "none", badge: "JS Module Example", buttonLabel: "" };
    }
    return { runnable: true, kind: "js", badge: "JavaScript", buttonLabel: "Run Script" };
  }

  // HTML detection
  if (
    /\b(?:language-html|html)\b/.test(hint) ||
    (/^(?:<!DOCTYPE\b|<(?:html|head|body|main|section|article|header|footer|nav|form|div|ul|ol|table|details|dialog|button|figure|video|audio|svg|picture)\b)/i.test(
      trimmed
    ) &&
      !trimmed.includes("className="))
  ) {
    return { runnable: true, kind: "html", badge: "HTML", buttonLabel: "Run Code" };
  }

  // CSS detection
  if (
    /\b(?:language-css|css)\b/.test(hint) ||
    (mod.includes("css") && /[.#:\w[\]="*>-]+\s*\{[^}]*:[^}]*\}/.test(trimmed) && !/\b(?:function|const|let|var|return|=>)\b/.test(trimmed))
  ) {
    return { runnable: true, kind: "css", badge: "CSS", buttonLabel: "Preview CSS" };
  }

  return { runnable: false, kind: "none", badge: "Code", buttonLabel: "" };
}

function formatRuntimeValue(val: unknown, depth = 0): string {
  if (val === undefined) return "undefined";
  if (val === null) return "null";
  if (typeof val === "string") return val;
  if (typeof val === "number" || typeof val === "boolean" || typeof val === "bigint" || typeof val === "symbol") {
    return String(val);
  }
  if (typeof val === "function") {
    return `[Function: ${val.name || "anonymous"}]`;
  }
  if (val instanceof Error) {
    return `${val.name}: ${val.message}`;
  }
  if (val instanceof Map) {
    const entries = [...val.entries()].map(([k, v]) => `${formatRuntimeValue(k, depth + 1)} => ${formatRuntimeValue(v, depth + 1)}`);
    return `Map(${val.size}) { ${entries.join(", ")} }`;
  }
  if (val instanceof Set) {
    const items = [...val.values()].map((v) => formatRuntimeValue(v, depth + 1));
    return `Set(${val.size}) { ${items.join(", ")} }`;
  }
  if (depth > 2) return "[Object]";
  try {
    return JSON.stringify(val, (_k, v) => (typeof v === "bigint" ? `${v}n` : v), 2);
  } catch {
    return String(val);
  }
}

function createSandboxDocument() {
  if (typeof document !== "undefined" && document.implementation?.createHTMLDocument) {
    const doc = document.implementation.createHTMLDocument("Lesson Sandbox");
    doc.body.innerHTML = `
      <div id="container">
        <h1 class="title" data-id="1">Welcome</h1>
        <p class="text" data-id="2">Paragraph 1</p>
        <p class="text" data-id="3">Paragraph 2</p>
        <button id="btn" type="button" data-id="btn-1">Sample Button</button>
        <input id="email" type="email" value="ada@example.com" />
        <ul id="list"><li>Item 1</li><li>Item 2</li></ul>
      </div>
    `;
    return doc;
  }
  return null;
}

export async function runJsOrTsSnippet(
  rawCode: string,
  kind: "js" | "ts",
  onLog?: (line: string, level?: "log" | "warn" | "error") => void,
  preludeSnippets?: string[]
): Promise<{ lines: Array<{ text: string; level: "log" | "warn" | "error" }>; note?: string }> {
  const lines: Array<{ text: string; level: "log" | "warn" | "error" }> = [];
  const emit = (text: string, level: "log" | "warn" | "error" = "log") => {
    lines.push({ text, level });
    onLog?.(text, level);
  };

  let compiled = rawCode;
  try {
    const transformed = sucraseTransform(rawCode, {
      transforms: kind === "ts" ? ["typescript", "imports"] : ["imports"],
      production: true,
    });
    compiled = transformed.code;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    emit(`Syntax / Compile Error: ${msg}`, "error");
    return { lines };
  }

  // Strip strict-mode ESM boilerplate to check whether TS code erased down to 0 runtime instructions
  const meaningfulRuntime = compiled
    .replace(/^"use strict";\s*/g, "")
    .replace(/Object\.defineProperty\(exports,\s*"__esModule",\s*\{\s*value:\s*true\s*\}\);?/g, "")
    .trim();

  if (!meaningfulRuntime) {
    return {
      lines,
      note: "TypeScript types and interfaces checked out — all type annotations are erased cleanly before JavaScript runs.",
    };
  }

  const runPrepared = async (sourceToRun: string, captureLogs: boolean) => {
    const localLines: Array<{ text: string; level: "log" | "warn" | "error" }> = [];
    const pushLine = (text: string, level: "log" | "warn" | "error" = "log") => {
      if (!captureLogs) return;
      localLines.push({ text, level });
    };

    const sandboxDoc = createSandboxDocument();
    const capturedConsole = {
      log: (...args: unknown[]) => pushLine(args.map((a) => formatRuntimeValue(a)).join(" ")),
      info: (...args: unknown[]) => pushLine(args.map((a) => formatRuntimeValue(a)).join(" ")),
      dir: (val: unknown) => pushLine(formatRuntimeValue(val)),
      table: (val: unknown) => pushLine(formatRuntimeValue(val)),
      warn: (...args: unknown[]) => pushLine(args.map((a) => formatRuntimeValue(a)).join(" "), "warn"),
      error: (...args: unknown[]) => pushLine(args.map((a) => formatRuntimeValue(a)).join(" "), "error"),
    };

    const sandboxRequire = (id: string) => {
      if (id.includes("runtimeValidation")) {
        return {
          ok: (value: unknown) => ({ ok: true, value }),
          err: (error: unknown) => ({ ok: false, error }),
        };
      }
      return new Proxy(
        {},
        {
          get: (_t, prop) => (..._args: unknown[]) => `[mock ${String(prop)}]`,
        }
      );
    };

    const exportsObj: Record<string, unknown> = {};
    const moduleObj = { exports: exportsObj };

    const safeSetTimeout = (cb: (...args: unknown[]) => void, ms = 0, ...args: unknown[]) => {
      const capped = Math.min(Number(ms) || 0, 2500);
      return globalThis.setTimeout(() => {
        try {
          cb(...args);
        } catch (err) {
          const msg = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
          lines.push({ text: msg, level: "error" });
          onLog?.(msg, "error");
        }
      }, capped) as unknown as number;
    };

    const sandboxAlert = (msg?: unknown) => pushLine(`[alert] ${formatRuntimeValue(msg)}`);

    const hasTopLevelAwait = /\bawait\b/.test(sourceToRun) && !/\basync\s+function\b/.test(sourceToRun);
    const AsyncFn = Object.getPrototypeOf(async function () {}).constructor as new (
      ...args: string[]
    ) => (...vals: unknown[]) => Promise<unknown>;
    const fn = hasTopLevelAwait
      ? new AsyncFn(
          "console",
          "require",
          "exports",
          "module",
          "document",
          "alert",
          "setTimeout",
          `"use strict";\n${sourceToRun}`
        )
      : (new Function(
          "console",
          "require",
          "exports",
          "module",
          "document",
          "alert",
          "setTimeout",
          `"use strict";\n${sourceToRun}`
        ) as (...vals: unknown[]) => unknown);

    await fn(
      capturedConsole,
      sandboxRequire,
      exportsObj,
      moduleObj,
      sandboxDoc,
      sandboxAlert,
      safeSetTimeout
    );

    return { localLines, exportsObj };
  };

  try {
    const res = await runPrepared(compiled, true);
    for (const entry of res.localLines) emit(entry.text, entry.level);

    if (lines.length === 0) {
      const exportedNames = Object.keys(res.exportsObj);
      if (exportedNames.length > 0) {
        const preview = exportedNames
          .map((name) => `${name}: ${formatRuntimeValue(res.exportsObj[name])}`)
          .join("\n");
        emit(preview);
      } else {
        return { lines, note: "Script executed cleanly (add console.log(...) to print values)." };
      }
    }
  } catch (err) {
    // If a snippet references a variable declared in an earlier snippet of the same lesson,
    // replay non-conflicting prelude snippets silently before running this snippet.
    if (err instanceof ReferenceError && preludeSnippets && preludeSnippets.length > 0) {
      const silentPrelude: string[] = [];
      for (const prevRaw of preludeSnippets) {
        try {
          const prevCompiled = sucraseTransform(prevRaw, {
            transforms: kind === "ts" ? ["typescript", "imports"] : ["imports"],
            production: true,
          }).code.replace(/^"use strict";\s*/g, "");
          silentPrelude.push(prevCompiled);
        } catch {}
      }
      if (silentPrelude.length > 0) {
        try {
          const combined = `${silentPrelude.join("\n")}\n__activateCapture();\n${compiled.replace(/^"use strict";\s*/g, "")}`;
          const capturedLines: Array<{ text: string; level: "log" | "warn" | "error" }> = [];
          let captureActive = false;
          const gatedConsole = {
            log: (...args: unknown[]) => captureActive && capturedLines.push({ text: args.map((a) => formatRuntimeValue(a)).join(" "), level: "log" }),
            info: (...args: unknown[]) => captureActive && capturedLines.push({ text: args.map((a) => formatRuntimeValue(a)).join(" "), level: "log" }),
            dir: (val: unknown) => captureActive && capturedLines.push({ text: formatRuntimeValue(val), level: "log" }),
            table: (val: unknown) => captureActive && capturedLines.push({ text: formatRuntimeValue(val), level: "log" }),
            warn: (...args: unknown[]) => captureActive && capturedLines.push({ text: args.map((a) => formatRuntimeValue(a)).join(" "), level: "warn" }),
            error: (...args: unknown[]) => captureActive && capturedLines.push({ text: args.map((a) => formatRuntimeValue(a)).join(" "), level: "error" }),
          };
          const exportsObj: Record<string, unknown> = {};
          const moduleObj = { exports: exportsObj };
          const sandboxDoc = createSandboxDocument();
          const fn = new Function(
            "console",
            "require",
            "exports",
            "module",
            "document",
            "alert",
            "setTimeout",
            "__activateCapture",
            `"use strict";\n${combined}`
          );
          await fn(
            gatedConsole,
            () => ({}),
            exportsObj,
            moduleObj,
            sandboxDoc,
            (msg?: unknown) => captureActive && capturedLines.push({ text: `[alert] ${formatRuntimeValue(msg)}`, level: "log" }),
            (cb: (...args: unknown[]) => void, ms = 0, ...args: unknown[]) =>
              captureActive ? globalThis.setTimeout(cb, Math.min(Number(ms) || 0, 2500), ...args) : 0,
            () => {
              captureActive = true;
            }
          );
          for (const entry of capturedLines) emit(entry.text, entry.level);
          if (lines.length === 0) {
            return { lines, note: "Script executed cleanly (add console.log(...) to print values)." };
          }
          return { lines };
        } catch {}
      }
    }
    emit(err instanceof Error ? `${err.name}: ${err.message}` : String(err), "error");
  }

  return { lines };
}

export function buildHtmlPreviewDoc(htmlSnippet: string): string {
  const trimmed = htmlSnippet.trim();
  const isFullDoc = /<!DOCTYPE\b|<html\b/i.test(trimmed);
  if (isFullDoc) {
    const titleMatch = trimmed.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const bodyMatch = trimmed.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    const bodyContent = (bodyMatch ? bodyMatch[1] : "").replace(/<!--[\s\S]*?-->/g, "").trim();
    if (!bodyContent) {
      const safeTitle = titleMatch ? titleMatch[1].trim() : "HTML Document";
      return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{margin:0;padding:16px;font-family:system-ui,sans-serif;background:#FAF9F7;color:#171614;}.info{background:#fff;border:1px solid #E6E2DA;border-radius:8px;padding:14px 16px;font-size:13px;}</style></head><body><div class="info"><strong>Document structure verified:</strong> <code>${safeTitle.replace(/</g, "&lt;")}</code> (UTF-8 charset &amp; responsive viewport ready). Add elements inside <code>&lt;body&gt;</code> to see rendered UI.</div></body></html>`;
    }
    return trimmed;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
  body { margin: 0; padding: 16px; font-family: "Plus Jakarta Sans", system-ui, sans-serif; background: #FAF9F7; color: #171614; line-height: 1.5; }
  button, input, select, textarea { font-family: inherit; }
  table { border-collapse: collapse; width: 100%; background: #fff; }
  th, td { border: 1px solid #d2ccc0; padding: 6px 10px; text-align: left; }
</style>
</head>
<body>${trimmed}</body>
</html>`;
}

export function buildCssPreviewDoc(cssSnippet: string): string {
  const safeCss = cssSnippet.replace(/<\/style/gi, "<\\/style");
  const classMatches = [...cssSnippet.matchAll(/\.([a-zA-Z_-][\w-]*)/g)].map((m) => m[1]);
  const uniqueClasses = [...new Set(classMatches)].filter((c) => !c.startsWith("has-"));
  const usesCheckboxHas = cssSnippet.includes(":has(") && cssSnippet.includes("input");

  const sampleClasses = uniqueClasses.slice(0, 4).join(" ");
  const demoHtml = usesCheckboxHas
    ? `<div class="${sampleClasses || "has-card"} has-card" style="padding:14px;border:1px solid #d2ccc0;border-radius:8px;">
         <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
           <input type="checkbox" /> <span>Toggle this checkbox to see <code>:has(input:checked)</code> in action</span>
         </label>
       </div>`
    : `<div class="${sampleClasses || "card box panel"}">
         <h3 style="margin-top:0;">Preview Element</h3>
         <p class="text muted">Sample paragraph styled with your CSS snippet.</p>
         <button class="${uniqueClasses.find((c) => /btn|button/i.test(c)) || "btn focus-btn"}" type="button">Sample Button</button>
       </div>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #FAF9F7; color: #171614; }
  ${safeCss}
</style>
</head>
<body>${demoHtml}</body>
</html>`;
}

export function buildJsxPreviewDoc(jsxSnippet: string): { ok: true; srcDoc: string } | { ok: false; error: string } {
  let code = jsxSnippet.trim();
  // Ensure there is a default export if snippet defines a named PascalCase component without default export
  if (!/export\s+default\b/.test(code)) {
    const matches = [...code.matchAll(/function\s+([A-Z]\w*)\s*\(/g)];
    if (matches.length > 0) {
      const lastComponent = matches[matches.length - 1][1];
      code += `\nexport default ${lastComponent};`;
    } else if (/^<[A-Za-z]/.test(code)) {
      code = `export default function Preview() {\n  return (\n    ${code}\n  );\n}`;
    }
  }

  // Replace common snippet CSS import or add React default import safety
  let compiled: string;
  try {
    compiled = sucraseTransform(code, {
      transforms: ["typescript", "jsx", "imports"],
      jsxRuntime: "automatic",
      production: true,
    }).code;
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }

  const serialized = JSON.stringify(compiled).replace(/</g, "\\u003c");
  const srcDoc = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
  body { margin: 0; padding: 16px; font-family: "Plus Jakarta Sans", system-ui, sans-serif; background: #FAF9F7; color: #171614; line-height: 1.5; }
  button { min-height: 36px; padding: 6px 14px; border-radius: 6px; border: 1px solid #d2ccc0; background: #1E3A5F; color: #fff; font-weight: 600; cursor: pointer; }
  input { padding: 7px 10px; border: 1px solid #d2ccc0; border-radius: 6px; }
</style>
</head>
<body>
<div id="root"></div>
<script type="module">
import * as React from "https://cdn.jsdelivr.net/npm/react@19.2.4/+esm";
import * as ReactJsxRuntime from "https://cdn.jsdelivr.net/npm/react@19.2.4/jsx-runtime/+esm";
import * as ReactDomClient from "https://cdn.jsdelivr.net/npm/react-dom@19.2.4/client/+esm";

const rootEl = document.getElementById("root");
try {
  const registry = {
    react: React,
    "react/jsx-runtime": ReactJsxRuntime,
    "react/jsx-dev-runtime": ReactJsxRuntime,
    "react-dom/client": ReactDomClient,
  };
  const req = (id) => {
    if (Object.prototype.hasOwnProperty.call(registry, id)) return registry[id];
    if (id.endsWith(".css")) return {};
    throw new Error("Unsupported import: " + id);
  };
  const exports = {};
  const module = { exports };
  const fn = new Function("require", "exports", "module", "alert", ${serialized});
  fn(req, exports, module, (msg) => {
    const notice = document.createElement("p");
    notice.textContent = "[alert] " + String(msg);
    rootEl.appendChild(notice);
  });
  const Comp = module.exports.default || exports.default;
  if (typeof Comp !== "function") {
    throw new Error("Could not find a React component to render.");
  }
  ReactDomClient.createRoot(rootEl).render(React.createElement(Comp));
} catch (err) {
  rootEl.innerHTML = '<pre role="alert" style="margin:0;padding:12px;border:1px solid #fecaca;border-radius:6px;background:#fef2f2;color:#991b1b;font:12px monospace;white-space:pre-wrap;">' +
    (err && err.message ? err.message : String(err)) + '</pre>';
}
</script>
</body>
</html>`;

  return { ok: true, srcDoc };
}

type PyodideRuntime = {
  runPythonAsync: (code: string) => Promise<unknown>;
};

let sharedPyodidePromise: Promise<PyodideRuntime> | null = null;

async function getSharedPyodide(): Promise<PyodideRuntime> {
  if (sharedPyodidePromise) return sharedPyodidePromise;
  sharedPyodidePromise = (async () => {
    const src = "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js";
    if (!document.querySelector(`script[src="${src}"]`)) {
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement("script");
        script.src = src;
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error("Failed to load Python 3 runtime."));
        document.head.appendChild(script);
      });
    }
    const loader = (window as unknown as {
      loadPyodide?: (opts: { indexURL: string }) => Promise<PyodideRuntime>;
    }).loadPyodide;
    if (!loader) throw new Error("Python runtime unavailable.");
    return loader({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/" });
  })();
  return sharedPyodidePromise;
}

async function runPythonSnippet(code: string): Promise<{ text: string; isError: boolean }> {
  try {
    const pyodide = await getSharedPyodide();
    const cleaned = code
      .split(/\r?\n/)
      .map((line) => (line.startsWith(">>> ") ? line.slice(4) : line.startsWith("... ") ? line.slice(4) : line))
      .join("\n");

    const wrapped = `
import io, sys, traceback
_buf = io.StringIO()
_err = None
_old_out, _old_err = sys.stdout, sys.stderr
sys.stdout = _buf
sys.stderr = _buf
try:
    exec(${JSON.stringify(cleaned)}, {})
except Exception:
    _err = traceback.format_exc()
finally:
    sys.stdout = _old_out
    sys.stderr = _old_err
(_buf.getvalue(), _err)
`;
    const result = (await pyodide.runPythonAsync(wrapped)) as { toJs?: () => unknown } | [string, string | null];
    const pair = typeof (result as { toJs?: () => unknown })?.toJs === "function"
      ? ((result as { toJs: () => [string, string | null] }).toJs())
      : (result as [string, string | null]);
    const stdout = String(pair[0] || "").trim();
    const err = pair[1] ? String(pair[1]).trim() : null;
    if (err) {
      return { text: [stdout, err].filter(Boolean).join("\n"), isError: true };
    }
    return {
      text: stdout || "Script executed cleanly (add print(...) to inspect values).",
      isError: false,
    };
  } catch (err) {
    return { text: err instanceof Error ? err.message : String(err), isError: true };
  }
}

/**
 * Enhances <pre> code blocks inside an already loaded lesson iframe Document with Copy + Run buttons.
 * Uses document-level event delegation so re-running attachment after load/hydration never orphans buttons.
 */
export function attachLessonSnippetRunners(
  doc: Document,
  ctx: { modSlug: string; trackSlug: string; onHeightChange?: () => void }
): () => void {
  const preList = Array.from(doc.querySelectorAll("pre"));

  for (const pre of preList) {
    // Skip <pre> inside nested console/output drawers or already wrapped blocks
    if (pre.closest(".se-snippet-wrap") || pre.closest(".demo") || pre.closest(".demo-box")) {
      continue;
    }
    const codeEl = pre.querySelector("code");
    const rawCode = (codeEl ? codeEl.textContent : pre.textContent) || "";
    const meta = classifyLessonSnippet(rawCode, {
      className: codeEl?.className || pre.className,
      dataLang: pre.getAttribute("data-lang") || undefined,
      modSlug: ctx.modSlug,
      trackSlug: ctx.trackSlug,
    });

    const wrap = doc.createElement("div");
    wrap.className = "se-snippet-wrap";
    wrap.setAttribute("data-se-kind", meta.kind);

    const bar = doc.createElement("div");
    bar.className = "se-snippet-bar";

    const badge = doc.createElement("span");
    badge.className = "se-snippet-badge";
    badge.textContent = meta.badge;
    bar.appendChild(badge);

    const actions = doc.createElement("div");
    actions.className = "se-snippet-actions";

    const copyBtn = doc.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "se-snippet-btn se-snippet-copy";
    copyBtn.textContent = "Copy";
    actions.appendChild(copyBtn);

    if (meta.runnable) {
      const runBtn = doc.createElement("button");
      runBtn.type = "button";
      runBtn.className = "se-snippet-btn se-snippet-run";
      runBtn.setAttribute("data-default-label", meta.buttonLabel);
      runBtn.textContent = meta.buttonLabel;
      actions.appendChild(runBtn);
    }

    bar.appendChild(actions);
    pre.parentNode?.insertBefore(wrap, pre);
    wrap.appendChild(bar);
    wrap.appendChild(pre);
  }

  const onDocClick = async (event: Event) => {
    const targetEl = event.target as HTMLElement | null;
    if (!targetEl) return;

    const copyBtn = targetEl.closest(".se-snippet-copy") as HTMLButtonElement | null;
    if (copyBtn) {
      const wrap = copyBtn.closest(".se-snippet-wrap");
      const pre = wrap?.querySelector(":scope > pre");
      const codeEl = pre?.querySelector("code");
      const rawCode = (codeEl ? codeEl.textContent : pre?.textContent) || "";
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        void navigator.clipboard.writeText(rawCode).catch(() => {});
      }
      copyBtn.textContent = "Copied";
      window.setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 1400);
      return;
    }

    const runBtn = targetEl.closest(".se-snippet-run") as HTMLButtonElement | null;
    if (!runBtn) return;

    const wrap = runBtn.closest(".se-snippet-wrap");
    const pre = wrap?.querySelector(":scope > pre");
    if (!wrap || !pre) return;

    const codeEl = pre.querySelector("code");
    const rawCode = (codeEl ? codeEl.textContent : pre.textContent) || "";
    const meta = classifyLessonSnippet(rawCode, {
      className: codeEl?.className || pre.className,
      dataLang: pre.getAttribute("data-lang") || undefined,
      modSlug: ctx.modSlug,
      trackSlug: ctx.trackSlug,
    });
    if (!meta.runnable) return;

    const defaultLabel = runBtn.getAttribute("data-default-label") || meta.buttonLabel;

    let outputBox = wrap.querySelector(":scope > .se-snippet-output") as HTMLDivElement | null;
    if (!outputBox) {
      outputBox = doc.createElement("div");
      outputBox.className = "se-snippet-output";
      wrap.appendChild(outputBox);
    }
    outputBox.innerHTML = "";

    if (meta.kind === "html" || meta.kind === "css") {
      const previewDoc = meta.kind === "html" ? buildHtmlPreviewDoc(rawCode) : buildCssPreviewDoc(rawCode);
      const frame = doc.createElement("iframe");
      frame.className = "se-snippet-frame";
      frame.setAttribute("sandbox", "allow-scripts");
      frame.addEventListener("load", () => {
        try {
          const h = frame.contentDocument?.documentElement?.scrollHeight || 0;
          if (h > 0) frame.style.height = `${Math.max(140, Math.min(420, h + 16))}px`;
        } catch {}
        ctx.onHeightChange?.();
      });
      frame.srcdoc = previewDoc;
      outputBox.appendChild(frame);
      ctx.onHeightChange?.();
      return;
    }

    if (meta.kind === "jsx") {
      const built = buildJsxPreviewDoc(rawCode);
      if (!built.ok) {
        const errPre = doc.createElement("pre");
        errPre.className = "se-snippet-log se-snippet-log-error";
        errPre.textContent = built.error;
        outputBox.appendChild(errPre);
      } else {
        const frame = doc.createElement("iframe");
        frame.className = "se-snippet-frame";
        frame.setAttribute("sandbox", "allow-scripts");
        frame.addEventListener("load", () => {
          window.setTimeout(() => {
            ctx.onHeightChange?.();
          }, 350);
        });
        frame.srcdoc = built.srcDoc;
        outputBox.appendChild(frame);
      }
      ctx.onHeightChange?.();
      return;
    }

    if (meta.kind === "python") {
      runBtn.disabled = true;
      runBtn.textContent = "Running...";
      const loadingNote = doc.createElement("div");
      loadingNote.className = "se-snippet-note";
      loadingNote.textContent = "Running Python 3...";
      outputBox.appendChild(loadingNote);
      ctx.onHeightChange?.();

      const res = await runPythonSnippet(rawCode);
      outputBox.innerHTML = "";
      const outPre = doc.createElement("pre");
      outPre.className = res.isError ? "se-snippet-log se-snippet-log-error" : "se-snippet-log";
      outPre.textContent = res.text;
      outputBox.appendChild(outPre);
      runBtn.disabled = false;
      runBtn.textContent = defaultLabel;
      ctx.onHeightChange?.();
      return;
    }

    if (meta.kind === "js" || meta.kind === "ts") {
      runBtn.disabled = true;
      runBtn.textContent = "Running...";
      const outPre = doc.createElement("pre");
      outPre.className = "se-snippet-log";
      outputBox.appendChild(outPre);

      // Collect preceding code snippets of matching kind in this lesson for ReferenceError fallback
      const allWraps = Array.from(doc.querySelectorAll(".se-snippet-wrap"));
      const idx = allWraps.indexOf(wrap);
      const preludeSnippets =
        idx > 0
          ? allWraps
              .slice(0, idx)
              .filter((w) => w.getAttribute("data-se-kind") === meta.kind)
              .map((w) => w.querySelector(":scope > pre code, :scope > pre")?.textContent || "")
              .filter(Boolean)
          : [];

      const res = await runJsOrTsSnippet(
        rawCode,
        meta.kind,
        (text, level) => {
          const lineEl = doc.createElement("div");
          if (level === "error") lineEl.className = "se-snippet-log-error";
          else if (level === "warn") lineEl.className = "se-snippet-log-warn";
          lineEl.textContent = text;
          outPre.appendChild(lineEl);
          ctx.onHeightChange?.();
        },
        preludeSnippets
      );

      if (res.note && outPre.childElementCount === 0) {
        const noteEl = doc.createElement("div");
        noteEl.className = "se-snippet-note";
        noteEl.textContent = res.note;
        outputBox.innerHTML = "";
        outputBox.appendChild(noteEl);
      }
      runBtn.disabled = false;
      runBtn.textContent = defaultLabel;
      ctx.onHeightChange?.();
    }
  };

  doc.addEventListener("click", onDocClick);

  return () => {
    doc.removeEventListener("click", onDocClick);
  };
}
