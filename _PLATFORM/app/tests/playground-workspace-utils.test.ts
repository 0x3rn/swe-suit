import { describe, expect, it } from "vitest";
import { buildPlaygroundPath, buildWebScratchpadSrcDoc } from "@/lib/playground/workspace-utils";

describe("Playground workspace utilities", () => {
  it("builds playground URLs with active tab and optional imported project", () => {
    expect(buildPlaygroundPath("web")).toBe("/playground?tab=web");
    expect(buildPlaygroundPath("terminal")).toBe("/playground?tab=terminal");
    expect(buildPlaygroundPath("terminal", "blank-node-scratchpad")).toBe("/playground?tab=terminal");
    expect(buildPlaygroundPath("terminal", "node-api-starter")).toBe(
      "/playground?tab=terminal&project=node-api-starter"
    );
    expect(buildPlaygroundPath("postgres", "node-api-starter")).toBe("/playground?tab=postgres");
  });

  it("assembles separate HTML, CSS, and JS files into a single sandboxed document", () => {
    const doc = buildWebScratchpadSrcDoc({
      html: '<main><button id="btn">Go</button></main>',
      css: "main { color: #171614; }",
      js: 'document.getElementById("btn").onclick = () => console.log("ok");',
    });

    expect(doc).toContain("<style>main { color: #171614; }</style>");
    expect(doc).toContain('<main><button id="btn">Go</button></main>');
    expect(doc).toContain('document.getElementById("btn").onclick');
    expect(doc).toContain("try {");
  });

  it("strips local styles.css / script.js references and omits empty script blocks", () => {
    const doc = buildWebScratchpadSrcDoc({
      html: '<link rel="stylesheet" href="./styles.css" /><p>Hi</p><script src="script.js"></script>',
      css: "p { font-size: 16px; }",
      js: "   ",
    });

    expect(doc).not.toContain('href="./styles.css"');
    expect(doc).not.toContain('src="script.js"');
    expect(doc).not.toContain("<script>");
    expect(doc).toContain("<p>Hi</p>");
  });

  it("escapes closing style and script tags inside editor contents", () => {
    const doc = buildWebScratchpadSrcDoc({
      html: "<div id='out'></div>",
      css: "/* </style> */",
      js: "const tag = '</script>';",
    });

    expect(doc).toContain("<\\/style");
    expect(doc).toContain("<\\/script");
  });
});
