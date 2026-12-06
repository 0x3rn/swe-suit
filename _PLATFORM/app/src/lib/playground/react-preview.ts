import { transform } from "sucrase";

export type ReactCompileResult =
  | { ok: true; code: string }
  | { ok: false; error: string };

export function compileReactTsx(source: string): ReactCompileResult {
  try {
    const out = transform(source, {
      transforms: ["typescript", "jsx", "imports"],
      jsxRuntime: "automatic",
      production: true,
    });
    return { ok: true, code: out.code };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

function renderErrorCardHtml(title: string, message: string): string {
  const safeTitle = title
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  const safeMessage = message
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return `<div role="alert" style="margin:24px;padding:16px;border:1px solid #d97757;border-radius:8px;background:#fef2f2;color:#991b1b;font:13px/1.5 ui-monospace,monospace;white-space:pre-wrap;"><strong>${safeTitle}</strong>\n\n${safeMessage}</div>`;
}

export function buildReactPreviewSrcDoc({
  tsx,
  css,
}: {
  tsx: string;
  css: string;
}): { compiledOk: boolean; compileError: string | null; srcDoc: string } {
  const safeCss = css.replace(/<\/style/gi, "<\\/style");
  const compiled = compileReactTsx(tsx);

  if (!compiled.ok) {
    return {
      compiledOk: false,
      compileError: compiled.error,
      srcDoc: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><style>body{margin:0;background:#FAF9F7;font-family:system-ui,sans-serif;}</style></head>
<body>${renderErrorCardHtml("TypeScript / JSX Error", compiled.error)}</body>
</html>`,
    };
  }

  // Escape `<` inside serialized module source so embedded </script> never prematurely ends the script block.
  const serializedCode = JSON.stringify(compiled.code).replace(/</g, "\\u003c");

  const srcDoc = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>${safeCss}</style>
</head>
<body>
<div id="root"></div>
<script type="module">
import * as React from "https://cdn.jsdelivr.net/npm/react@19.2.4/+esm";
import * as ReactJsxRuntime from "https://cdn.jsdelivr.net/npm/react@19.2.4/jsx-runtime/+esm";
import * as ReactDomClient from "https://cdn.jsdelivr.net/npm/react-dom@19.2.4/client/+esm";

const rootEl = document.getElementById("root");

function showRuntimeError(err) {
  console.error(err);
  if (!rootEl) return;
  const box = document.createElement("pre");
  box.setAttribute("role", "alert");
  box.style.cssText = "margin:24px;padding:16px;border:1px solid #d97757;border-radius:8px;background:#fef2f2;color:#991b1b;font:13px/1.5 ui-monospace,monospace;white-space:pre-wrap;";
  box.textContent = "Runtime error: " + (err && err.message ? err.message : String(err));
  rootEl.innerHTML = "";
  rootEl.appendChild(box);
}

try {
  const moduleRegistry = {
    react: React,
    "react/jsx-runtime": ReactJsxRuntime,
    "react/jsx-dev-runtime": ReactJsxRuntime,
    "react-dom/client": ReactDomClient,
    "./styles.css": {},
    "styles.css": {},
  };

  function localRequire(id) {
    if (Object.prototype.hasOwnProperty.call(moduleRegistry, id)) {
      return moduleRegistry[id];
    }
    throw new Error("Unsupported import in scratchpad: " + id);
  }

  const exports = {};
  const mod = { exports };
  const compiledSource = ${serializedCode};
  const runner = new Function("require", "exports", "module", compiledSource);
  runner(localRequire, exports, mod);

  const RootComponent = mod.exports.default || exports.default || exports.App;
  if (typeof RootComponent !== "function") {
    throw new Error("Export a React component as default (for example: export default function App() { ... }).");
  }

  ReactDomClient.createRoot(rootEl).render(React.createElement(RootComponent));
} catch (err) {
  showRuntimeError(err);
}
</script>
</body>
</html>`;

  return { compiledOk: true, compileError: null, srcDoc };
}
