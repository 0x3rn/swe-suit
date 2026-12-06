import { Fragment } from "react";

export type InlineToken =
  | { kind: "text"; value: string }
  | { kind: "code"; value: string }
  | { kind: "strong"; value: string };

/**
 * Pure, XSS-safe tokenizer for inline Markdown backticks (`code`) and **bold**.
 * Never emits raw HTML — everything renders as React text nodes or semantic elements.
 */
export function tokenizeFormattedText(input: string): InlineToken[] {
  if (!input) return [];
  const tokens: InlineToken[] = [];
  const regex = /(`[^`]+`|\*\*[^*]+\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ kind: "text", value: input.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith("`") && raw.endsWith("`") && raw.length >= 2) {
      tokens.push({ kind: "code", value: raw.slice(1, -1) });
    } else if (raw.startsWith("**") && raw.endsWith("**") && raw.length >= 4) {
      tokens.push({ kind: "strong", value: raw.slice(2, -2) });
    } else {
      tokens.push({ kind: "text", value: raw });
    }
    lastIndex = match.index + raw.length;
  }

  if (lastIndex < input.length) {
    tokens.push({ kind: "text", value: input.slice(lastIndex) });
  }
  return tokens;
}

export function FormattedText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const tokens = tokenizeFormattedText(text);
  return (
    <span className={className}>
      {tokens.map((tok, idx) => {
        if (tok.kind === "code") {
          return (
            <code
              key={idx}
              className="px-1.5 py-0.5 mx-[1px] rounded-[4px] bg-[var(--neutral-100)] border border-[var(--neutral-200)] font-mono text-[0.86em] text-[var(--accent-600)] break-words"
            >
              {tok.value}
            </code>
          );
        }
        if (tok.kind === "strong") {
          return (
            <strong key={idx} className="font-semibold text-[var(--neutral-900)]">
              {tok.value}
            </strong>
          );
        }
        return <Fragment key={idx}>{tok.value}</Fragment>;
      })}
    </span>
  );
}
