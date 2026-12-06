export type PlaygroundTab = "terminal" | "postgres" | "sqlite" | "mongodb" | "python" | "react" | "web";

export type WebPreviewMode = "all" | "html" | "html-css";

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
  mode = "all",
  channelId,
}: {
  html: string;
  css: string;
  js: string;
  mode?: WebPreviewMode;
  channelId?: string;
}): string {
  // Strip local-file refs (styles.css / script.js) if the learner writes them in index.html,
  // since css and js are injected inline into the sandboxed iframe document.
  const cleanedHtml = html
    .replace(/<link\b[^>]*\bhref=["'](?:\.?\/)?styles\.css["'][^>]*\/?>/gi, "")
    .replace(/<script\b[^>]*\bsrc=["'](?:\.?\/)?script\.js["'][^>]*>\s*<\/script>/gi, "");

  const includeCss = mode !== "html";
  const includeJs = mode === "all";

  const safeCss = includeCss ? css.replace(/<\/style/gi, "<\\/style") : "";
  const safeJs = includeJs ? js.replace(/<\/script/gi, "<\\/script") : "";
  const styleBlock = includeCss && safeCss.trim() ? `\n<style>${safeCss}</style>` : "";

  const safeChannel = JSON.stringify(channelId || "se-web-preview");
  const scriptBlock =
    includeJs && safeJs.trim()
      ? `\n<script>
(function () {
  var ch = ${safeChannel};
  function send(level, args) {
    try {
      var text = Array.prototype.map.call(args, function (item) {
        if (typeof item === "string") return item;
        try { return JSON.stringify(item); } catch (e) { return String(item); }
      }).join(" ");
      window.parent.postMessage({ type: "se-web-console", channelId: ch, level: level, text: text }, "*");
    } catch (e) {}
  }
  ["log", "info", "warn", "error"].forEach(function (lvl) {
    var orig = console[lvl];
    console[lvl] = function () {
      send(lvl, arguments);
      if (typeof orig === "function") return orig.apply(console, arguments);
    };
  });
  try {
${safeJs}
  } catch (err) {
    var msg = err && err.message ? "Script error: " + err.message : String(err);
    send("error", [msg]);
    var box = document.createElement("pre");
    box.setAttribute("role", "alert");
    box.style.cssText = "margin:16px 0 0;padding:12px;border:1px solid #d97757;border-radius:6px;background:#fef2f2;color:#991b1b;font:12px/1.5 ui-monospace,monospace;white-space:pre-wrap;";
    box.textContent = msg;
    document.body.appendChild(box);
  }
})();
</script>`
      : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">${styleBlock}
</head>
<body>
${cleanedHtml}${scriptBlock}
</body>
</html>`;
}
