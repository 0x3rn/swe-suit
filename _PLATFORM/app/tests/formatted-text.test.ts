import { describe, expect, it } from "vitest";
import { tokenizeFormattedText } from "@/components/ui/formatted-text";

describe("FormattedText inline code tokenizer", () => {
  it("parses inline backtick spans cleanly without leaving literal backticks", () => {
    const tokens = tokenizeFormattedText("Edit `server.mjs` and run `node --test` to verify.");
    expect(tokens).toEqual([
      { kind: "text", value: "Edit " },
      { kind: "code", value: "server.mjs" },
      { kind: "text", value: " and run " },
      { kind: "code", value: "node --test" },
      { kind: "text", value: " to verify." },
    ]);
  });

  it("handles HTML tags inside backticks safely and supports **bold**", () => {
    const tokens = tokenizeFormattedText("Render **semantic** `<article class=\"card\">` cleanly.");
    expect(tokens).toEqual([
      { kind: "text", value: "Render " },
      { kind: "strong", value: "semantic" },
      { kind: "text", value: " " },
      { kind: "code", value: '<article class="card">' },
      { kind: "text", value: " cleanly." },
    ]);
  });

  it("preserves unclosed single backtick safely as plain text", () => {
    const tokens = tokenizeFormattedText("Price is `100 without close");
    expect(tokens).toEqual([{ kind: "text", value: "Price is `100 without close" }]);
  });
});
