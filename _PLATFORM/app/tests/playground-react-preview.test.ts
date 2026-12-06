import { describe, expect, it } from "vitest";
import { buildReactPreviewSrcDoc, compileReactTsx } from "@/lib/playground/react-preview";

describe("In-browser React + TypeScript preview builder", () => {
  it("compiles TSX with TypeScript annotations into CommonJS + jsx-runtime", () => {
    const res = compileReactTsx(`
      import { useState } from "react";
      interface Props { initial?: number; }
      export default function App({ initial = 0 }: Props) {
        const [n, setN] = useState<number>(initial);
        return <button onClick={() => setN(n + 1)}>Count: {n}</button>;
      }
    `);

    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.code).not.toContain("interface Props");
      expect(res.code).toMatch(/require\(["']react["']\)/);
      expect(res.code).toMatch(/require\(["']react\/jsx-runtime["']\)/);
      expect(res.code).toContain("exports.default = App");
    }
  });

  it("reports JSX / TypeScript syntax errors cleanly without throwing", () => {
    const res = compileReactTsx(`export default function App() { return <div><span></div>; }`);
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.error.length).toBeGreaterThan(0);
    }

    const built = buildReactPreviewSrcDoc({
      tsx: `export default function App() { return <div>; }`,
      css: "",
    });
    expect(built.compiledOk).toBe(false);
    expect(built.compileError).toBeTruthy();
    expect(built.srcDoc).toContain('role="alert"');
  });

  it("builds isolated srcDoc importing React 19 from CORP-enabled jsDelivr ESM", () => {
    const built = buildReactPreviewSrcDoc({
      tsx: `export default function App() { return <main>Hello</main>; }`,
      css: "main { padding: 16px; }",
    });

    expect(built.compiledOk).toBe(true);
    expect(built.compileError).toBeNull();
    expect(built.srcDoc).toContain("https://cdn.jsdelivr.net/npm/react@19.2.4/+esm");
    expect(built.srcDoc).toContain("https://cdn.jsdelivr.net/npm/react-dom@19.2.4/client/+esm");
    expect(built.srcDoc).toContain("<style>main { padding: 16px; }</style>");
  });
});
