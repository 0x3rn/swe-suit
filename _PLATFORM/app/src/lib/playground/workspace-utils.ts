export type PlaygroundTab = "terminal" | "postgres" | "sqlite" | "mongodb" | "python" | "react" | "web";

export const VALID_PLAYGROUND_TABS = new Set<PlaygroundTab>([
  "terminal",
  "postgres",
  "sqlite",
  "mongodb",
  "python",
  "react",
  "web",
]);

export function buildPlaygroundPath(tab: PlaygroundTab, projectId?: string): string {
  const params = new URLSearchParams();
  params.set("tab", tab);
  if (tab === "terminal" && projectId && projectId !== "blank-node-scratchpad") {
    params.set("project", projectId);
  }
  return `/playground?${params.toString()}`;
}

export function buildWebScratchpadSrcDoc({
  html,
  css,
  js,
}: {
  html: string;
  css: string;
  js: string;
}): string {
  // Strip local-file refs (styles.css / script.js) if the learner writes them in index.html,
  // since css and js are injected inline into the sandboxed iframe document.
  const cleanedHtml = html
    .replace(/<link\b[^>]*\bhref=["'](?:\.?\/)?styles\.css["'][^>]*\/?>/gi, "")
    .replace(/<script\b[^>]*\bsrc=["'](?:\.?\/)?script\.js["'][^>]*>\s*<\/script>/gi, "");

  const safeCss = css.replace(/<\/style/gi, "<\\/style");
  const safeJs = js.replace(/<\/script/gi, "<\\/script");
  const scriptBlock = safeJs.trim()
    ? `\n<script>\ntry {\n${safeJs}\n} catch (err) {\n  console.error(err);\n  var box = document.createElement("pre");\n  box.setAttribute("role", "alert");\n  box.style.cssText = "margin:16px 0 0;padding:12px;border:1px solid #d97757;border-radius:6px;background:#fef2f2;color:#991b1b;font:12px/1.5 ui-monospace,monospace;white-space:pre-wrap;";\n  box.textContent = err && err.message ? "Script error: " + err.message : String(err);\n  document.body.appendChild(box);\n}\n</script>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>${safeCss}</style>
</head>
<body>
${cleanedHtml}${scriptBlock}
</body>
</html>`;
}
