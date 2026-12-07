/**
 * Parsers and editorial HTML renderers for non-HTML curriculum sources:
 * - Comment-based interview question files (JavaScript)
 * - Comment-annotated .js / .ts lessons (JavaScript, TypeScript)
 * - React JSX lesson components & React challenges arcade
 * - Structured TypeScript Next.js lesson objects
 */

export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function cleanMojibake(text) {
  return String(text ?? "")
    .replace(/â€”/g, "—")
    .replace(/â€“/g, "–")
    .replace(/â†’/g, "→")
    .replace(/â†/g, "←")
    .replace(/â€¢/g, "•")
    .replace(/â–¼/g, "▼")
    .replace(/â–¶/g, "▶")
    .replace(/â€œ/g, "“")
    .replace(/â€/g, "”")
    .replace(/â€™/g, "’");
}

function normalizeLabelCopy(text) {
  return cleanMojibake(text)
    .replace(/PLAIN[- ]ENGLISH\s+MENTAL\s+MODEL\s*:/gi, "Concept Overview:")
    .replace(/\(\s*plain-English explanation\s*\)/gi, "")
    .replace(/\bin plain English\?/gi, "clearly explained?")
    .replace(/\bin plain English\b/gi, "clearly");
}

const INLINE_MARKDOWN_RE = /`([^`\n]{1,180})`|\*\*([^*]+)\*\*|(https?:\/\/[^\s<>"'`)\]]+)/g;

function trimUrlTrailingPunctuation(url) {
  const m = String(url).match(/^(.*?)([.,;:!?]+)$/);
  return m ? { href: m[1], suffix: m[2] } : { href: url, suffix: "" };
}

function renderExternalLinkHtml(rawUrl) {
  const { href, suffix } = trimUrlTrailingPunctuation(rawUrl);
  const safeHref = escapeHtml(href);
  return `<a href="${safeHref}" target="_blank" rel="noopener noreferrer">${safeHref}</a>${escapeHtml(suffix)}`;
}

function formatInlineMarkdownHtml(raw) {
  const text = normalizeLabelCopy(raw);
  let out = "";
  let lastIndex = 0;
  for (const match of text.matchAll(INLINE_MARKDOWN_RE)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      out += escapeHtml(text.slice(lastIndex, idx));
    }
    if (match[1] !== undefined) {
      out += `<code>${escapeHtml(match[1])}</code>`;
    } else if (match[2] !== undefined) {
      out += `<strong>${escapeHtml(match[2])}</strong>`;
    } else if (match[3] !== undefined) {
      out += renderExternalLinkHtml(match[3]);
    }
    lastIndex = idx + match[0].length;
  }
  if (lastIndex < text.length) {
    out += escapeHtml(text.slice(lastIndex));
  }
  return out;
}

function linkifyHtmlOutsidePre(html) {
  const parts = String(html).split(/(<pre\b[\s\S]*?<\/pre>)/gi);
  return parts
    .map((part, idx) => {
      if (idx % 2 === 1) return part;
      // Convert explicit reference URLs wrapped in <code> inside list items into external links.
      let next = part.replace(
        /(<li\b[^>]*>[\s\S]*?)<code>(https?:\/\/[^<\s]+)<\/code>([\s\S]*?<\/li>)/gi,
        (_, pre, url, post) => `${pre}${renderExternalLinkHtml(url)}${post}`
      );
      // Linkify bare URLs that are not already inside tags, attributes, anchors, or <code> spans.
      next = next.replace(
        /(<a\b[\s\S]*?<\/a>|<code\b[\s\S]*?<\/code>|<[^>]+>)|(https?:\/\/[^\s<>"'`)\]]+)/gi,
        (full, tagOrEl, url) => (tagOrEl ? tagOrEl : renderExternalLinkHtml(url))
      );
      return next;
    })
    .join("");
}

function isDividerLine(line) {
  const t = line.trim();
  return /^[=\-*_~]{3,}$/.test(t);
}

function cleanCommentBodyLine(line) {
  return line.replace(/^\s*\*\s?/, "").replace(/\s+$/, "");
}

function toTitleCaseHeading(raw) {
  const trimmed = normalizeLabelCopy(raw).trim();
  if (!trimmed) return "";
  const letters = trimmed.replace(/[^a-zA-Z]/g, "");
  const upper = trimmed.replace(/[^A-Z]/g, "");
  // Normalize ALL CAPS headings (even if a parenthetical aside is lowercase)
  if (letters.length > 0 && upper.length / letters.length >= 0.65) {
    return trimmed
      .toLowerCase()
      .replace(/(^|\s|[:/(])([a-z])/g, (_, pre, ch) => pre + ch.toUpperCase());
  }
  return trimmed;
}

/**
 * Parses JavaScript interview prep files whose Q&As live inside /* ... * / comment blocks.
 */
export function parseCommentInterviewQuestions(sourceText, { fallbackCategory = "General" } = {}) {
  const cleaned = cleanMojibake(sourceText)
    .replace(/\/\*+/g, "")
    .replace(/\*+\//g, "");

  const lines = cleaned.split(/\r?\n/);
  const items = [];
  let category = fallbackCategory;
  let current = null;

  const flush = () => {
    if (current && current.question && current.answerLines.length > 0) {
      items.push({
        id: current.id,
        category: current.category,
        question: current.question.trim(),
        answer: current.answerLines.join(" ").replace(/\s+/g, " ").trim(),
      });
    }
    current = null;
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || isDividerLine(line)) continue;

    const catMatch = line.match(/^CATEGORY\s+\d+\s*:\s*(.+)$/i);
    if (catMatch) {
      flush();
      category = catMatch[1].trim();
      continue;
    }

    const qMatch = line.match(/^(\d+)\.\s+(.+)$/);
    if (qMatch && Number(qMatch[1]) >= 1) {
      flush();
      current = {
        id: Number(qMatch[1]),
        category,
        question: qMatch[2].trim(),
        answerLines: [],
      };
      continue;
    }

    if (current) {
      current.answerLines.push(line);
    }
  }
  flush();
  return items;
}

function looksLikeCommentedCodeLine(commentText) {
  const t = commentText.trim();
  if (!t) return false;
  if (/\/\/\s*(?:Error|TypeError|SyntaxError|ReferenceError|RangeError|Output)/i.test(t)) return true;
  if (/^(?:let|const|var|function|return|console\.\w+|if|for|while|import|export|interface|type)\b/.test(t)) {
    return /;|=>|\(|\{/.test(t);
  }
  if (/^[a-zA-Z_$][\w$.[\]]*\s*=\s*.+;\s*(?:\/\/.*)?$/.test(t)) return true;
  if (/^[a-zA-Z_$][\w$.]*\([^)]*\);\s*(?:\/\/.*)?$/.test(t)) return true;
  return false;
}

function advanceCodeNesting(line, state) {
  let inSingle = false;
  let inDouble = false;
  let escaped = false;
  let inBlockComment = state.inBlockComment;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    const next = line[i + 1];

    if (inBlockComment) {
      if (ch === "*" && next === "/") {
        inBlockComment = false;
        i++;
      }
      continue;
    }

    if (inSingle || inDouble) {
      if (escaped) {
        escaped = false;
        continue;
      }
      if (ch === "\\") {
        escaped = true;
        continue;
      }
      if (inSingle && ch === "'") inSingle = false;
      else if (inDouble && ch === '"') inDouble = false;
      continue;
    }

    if (ch === "/" && next === "/") break;
    if (ch === "/" && next === "*") {
      inBlockComment = true;
      i++;
      continue;
    }
    if (ch === "'") {
      inSingle = true;
    } else if (ch === '"') {
      inDouble = true;
    } else if (ch === "{") {
      state.braceDepth += 1;
    } else if (ch === "}") {
      state.braceDepth = Math.max(0, state.braceDepth - 1);
    } else if (ch === "(") {
      state.parenDepth += 1;
    } else if (ch === ")") {
      state.parenDepth = Math.max(0, state.parenDepth - 1);
    } else if (ch === "[") {
      state.bracketDepth += 1;
    } else if (ch === "]") {
      state.bracketDepth = Math.max(0, state.bracketDepth - 1);
    }
  }

  state.inBlockComment = inBlockComment;
}

function hasOpenCodeNesting(state) {
  return state.braceDepth > 0 || state.parenDepth > 0 || state.bracketDepth > 0 || state.inBlockComment;
}

/**
 * Splits a JS or TS lesson file into ordered editorial blocks: banner prose, h2, h3, prose, and code.
 */
export function parseCodeLessonBlocks(sourceText, ext = ".js") {
  const lang = ext.toLowerCase().includes("ts") ? "ts" : "js";
  const lines = cleanMojibake(sourceText).split(/\r?\n/);
  const tokens = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Block comment /* ... */ or /** ... */
    if (trimmed.startsWith("/*")) {
      const commentLines = [];
      let first = trimmed.replace(/^\/\*+\s?/, "");
      if (first.includes("*/")) {
        commentLines.push(cleanCommentBodyLine(first.replace(/\*\/.*$/, "")));
        i++;
      } else {
        if (first) commentLines.push(cleanCommentBodyLine(first));
        i++;
        while (i < lines.length) {
          const cur = lines[i];
          if (cur.includes("*/")) {
            const beforeEnd = cur.replace(/\*\/.*$/, "");
            const cleanBefore = cleanCommentBodyLine(beforeEnd);
            if (cleanBefore) commentLines.push(cleanBefore);
            i++;
            break;
          }
          commentLines.push(cleanCommentBodyLine(cur));
          i++;
        }
      }
      tokens.push({ kind: "block-comment", lines: commentLines });
      continue;
    }

    // Consecutive // line comments
    if (trimmed.startsWith("//")) {
      const commentLines = [];
      while (i < lines.length && lines[i].trim().startsWith("//")) {
        const body = lines[i].trim().replace(/^\/\/\s?/, "");
        commentLines.push({ raw: lines[i], body });
        i++;
      }
      tokens.push({ kind: "line-comments", items: commentLines });
      continue;
    }

    // Code lines (keep indented/in-block comments and blank lines inside open delimiters together)
    const codeLines = [];
    const nesting = { braceDepth: 0, parenDepth: 0, bracketDepth: 0, inBlockComment: false };
    while (i < lines.length) {
      const cur = lines[i];
      const curTrim = cur.trim();
      const insideBlock = hasOpenCodeNesting(nesting);

      if (!curTrim) {
        let peek = i + 1;
        while (peek < lines.length && !lines[peek].trim()) peek++;
        const nextLine = peek < lines.length ? lines[peek] : "";
        const nextTrim = nextLine.trim();
        const isSectionDivider = /^\/\/\s*[=\-*_~]{4,}/.test(nextTrim);
        const staysInBlock =
          peek < lines.length &&
          ((!nextTrim.startsWith("/*") && !nextTrim.startsWith("//")) || (insideBlock && !isSectionDivider));
        if (staysInBlock) {
          codeLines.push("");
          i++;
          continue;
        }
        break;
      }

      if (curTrim.startsWith("/*")) {
        if (insideBlock) {
          codeLines.push(cur);
          advanceCodeNesting(cur, nesting);
          i++;
          while (i < lines.length && nesting.inBlockComment) {
            codeLines.push(lines[i]);
            advanceCodeNesting(lines[i], nesting);
            i++;
          }
          continue;
        }
        break;
      }

      if (curTrim.startsWith("//")) {
        const commentBody = curTrim.replace(/^\/\/\s?/, "");
        const isSectionDivider = /^[=\-*_~]{4,}$/.test(commentBody);
        const isIndentedComment = /^[ \t]+\/\//.test(cur);
        if (!isSectionDivider && (insideBlock || isIndentedComment || looksLikeCommentedCodeLine(commentBody))) {
          codeLines.push(cur);
          i++;
          continue;
        }
        break;
      }

      codeLines.push(cur);
      advanceCodeNesting(cur, nesting);
      i++;
    }
    const joined = codeLines.join("\n").trim();
    if (joined) {
      tokens.push({ kind: "code", code: joined, lang });
    }
  }

  const blocks = [];
  const pushCode = (codeStr) => {
    const clean = codeStr.trim();
    if (!clean) return;
    const prev = blocks[blocks.length - 1];
    if (prev && prev.type === "code") {
      prev.code = `${prev.code}\n\n${clean}`;
    } else {
      blocks.push({ type: "code", lang, code: clean });
    }
  };

  for (let idx = 0; idx < tokens.length; idx++) {
    const tok = tokens[idx];
    if (tok.kind === "code") {
      pushCode(tok.code);
      continue;
    }

    if (tok.kind === "block-comment") {
      const meaningful = tok.lines.filter((l) => !isDividerLine(l));
      if (meaningful.length === 0) continue;

      // Check if it's purely an HTML fixture or OUTPUT ORDER note right after code
      const firstLine = meaningful[0].trim();
      if (idx === 0 && /(?:TOPIC|LESSON)\s+\d+/i.test(firstLine)) {
        const rest = meaningful.slice(1).join("\n").trim();
        if (rest) {
          blocks.push({ type: "banner", heading: firstLine, body: rest });
        }
        continue;
      }
      if (/^OUTPUT\b/i.test(firstLine)) {
        blocks.push({ type: "note", title: "Expected Output", body: meaningful.slice(1).join("\n").trim() || meaningful.join("\n") });
        continue;
      }
      blocks.push({ type: "prose", lines: meaningful });
      continue;
    }

    if (tok.kind === "line-comments") {
      // Detect bordered PART / section heading: // === \n // PART 1: ... \n // ===
      const items = tok.items;
      const meaningfulItems = items.filter((x) => !isDividerLine(x.body));
      if (meaningfulItems.length === 0) continue;

      const meaningful = meaningfulItems.map((x) => x.body);
      const hasHeavyDivider = items.some((x) => /^[=]{6,}/.test(x.body.trim()));
      const hasSubDivider = !hasHeavyDivider && items.some((x) => /^[-]{6,}/.test(x.body.trim()));

      // If all lines are commented-out example code right adjacent to real code, keep as commented code
      if (meaningful.every((m) => looksLikeCommentedCodeLine(m))) {
        pushCode(items.map((x) => x.raw).join("\n"));
        continue;
      }

      if (hasHeavyDivider) {
        const headingText = toTitleCaseHeading(meaningful[0]);
        blocks.push({ type: "h2", text: headingText });
        if (meaningful.length > 1) {
          blocks.push({ type: "prose", lines: meaningful.slice(1) });
        }
        continue;
      }

      if (hasSubDivider) {
        const headingText = toTitleCaseHeading(meaningful[0]);
        blocks.push({ type: "h3", text: headingText });
        if (meaningful.length > 1) {
          blocks.push({ type: "prose", lines: meaningful.slice(1) });
        }
        continue;
      }

      // Single-line section label like "// 1. Basic Math" or "// 2. ARRAYS"
      if (
        meaningful.length === 1 &&
        /^(?:\d+[A-Za-z]?\.\s+|PART\s+\d+:|BONUS:|[A-Z0-9\s()&/:+-]{5,}$)/.test(meaningful[0].trim())
      ) {
        const lineText = meaningful[0].trim();
        if (lineText.length <= 90 && !lineText.endsWith(";")) {
          blocks.push({ type: "h3", text: toTitleCaseHeading(lineText) });
          continue;
        }
      }

      // Split any trailing commented-out error lines out of prose into code blocks cleanly
      let proseBuf = [];
      let codeBuf = [];
      const flushProseBuf = () => {
        if (proseBuf.length > 0) {
          blocks.push({ type: "prose", lines: proseBuf });
          proseBuf = [];
        }
      };
      const flushCodeBuf = () => {
        if (codeBuf.length > 0) {
          pushCode(codeBuf.join("\n"));
          codeBuf = [];
        }
      };

      for (const item of meaningfulItems) {
        if (looksLikeCommentedCodeLine(item.body)) {
          flushProseBuf();
          codeBuf.push(item.raw);
        } else {
          flushCodeBuf();
          proseBuf.push(item.body);
        }
      }
      flushProseBuf();
      flushCodeBuf();
    }
  }

  return blocks;
}

function renderProseLinesHtml(lines) {
  // Split lines into paragraphs and bullet lists cleanly; keep embedded pseudo-code blocks in <pre> if heavily indented
  const htmlParts = [];
  let para = [];
  let listItems = [];

  const flushPara = () => {
    if (para.length === 0) return;
    htmlParts.push(`<p>${formatInlineMarkdownHtml(para.join(" "))}</p>`);
    para = [];
  };
  const flushList = () => {
    if (listItems.length === 0) return;
    if (listItems.length === 1 && listItems[0].length <= 68 && !listItems[0].trim().endsWith(".")) {
      htmlParts.push(`<h4>${formatInlineMarkdownHtml(toTitleCaseHeading(listItems[0]))}</h4>`);
      listItems = [];
      return;
    }
    const lis = listItems.map((item) => `<li>${formatInlineMarkdownHtml(item)}</li>`).join("");
    htmlParts.push(`<ul>${lis}</ul>`);
    listItems = [];
  };

  for (const raw of lines) {
    const line = normalizeLabelCopy(raw);
    const trimmed = line.trim();
    if (!trimmed) {
      flushPara();
      flushList();
      continue;
    }
    if (/^(?:Ready for the next topic|Paste your notes for Topic)/i.test(trimmed)) {
      continue;
    }

    if (/^(?:[-*•]|\d+\.)\s+/.test(trimmed)) {
      flushPara();
      listItems.push(trimmed.replace(/^(?:[-*•]|\d+\.)\s+/, ""));
      continue;
    }

    // Wrapped continuation of a list item?
    if (listItems.length > 0 && /^\s{2,}\S/.test(line)) {
      listItems[listItems.length - 1] += " " + trimmed;
      continue;
    }

    flushList();
    para.push(trimmed);
  }

  flushPara();
  flushList();
  return htmlParts.join("\n");
}

function sharedEditorialHead({ title, extraStyles = "" }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <style>
    body { margin: 0; font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #ffffff; color: #171614; line-height: 1.7; }
    .container { max-width: 820px; margin: 0 auto; padding: 24px; }
    .hero { border-bottom: 1px solid #e6e2da; padding-bottom: 20px; margin-bottom: 24px; }
    .hero-kicker { display: block; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #1e3a5f; margin-bottom: 8px; }
    h1 { font-family: "Newsreader", Georgia, serif; font-size: clamp(1.7rem, 3vw, 2.35rem); margin: 0 0 10px; line-height: 1.2; color: #171614; }
    .hero p { color: #575249; margin: 0 0 14px; }
    .meta-row { display: flex; flex-wrap: wrap; gap: 8px; }
    .meta-chip { background: #f3f1ec; color: #3d3932; border: 1px solid #e6e2da; border-radius: 6px; padding: 3px 9px; font-size: 0.78rem; font-weight: 600; }
    .card { background: #ffffff; border: 1px solid #e6e2da; border-radius: 10px; padding: 22px 24px; margin-bottom: 22px; }
    .mental-model { background: #faf9f7; border: 1px solid #d2ccc0; border-radius: 8px; padding: 16px 18px; margin-bottom: 22px; color: #26231f; }
    .gotcha { background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 14px 16px; margin-top: 14px; color: #78350f; }
    h2 { font-family: "Newsreader", Georgia, serif; font-size: 1.4rem; margin: 0 0 12px; padding-bottom: 8px; border-bottom: 1px solid #e6e2da; color: #171614; }
    h3 { font-size: 1.05rem; margin: 18px 0 8px; color: #171614; }
    p { margin: 0 0 12px; color: #26231f; }
    ul { margin: 0 0 14px; padding-left: 22px; }
    li { margin-bottom: 6px; color: #26231f; }
    a { color: #1e3a5f; text-decoration: underline; text-underline-offset: 2px; }
    a:hover { color: #162c49; }
    code { font-family: ui-monospace, "Cascadia Code", Consolas, monospace; background: #f3f1ec; color: #171614; border: 1px solid #e6e2da; border-radius: 5px; padding: 1px 5px; font-size: 0.88em; }
    pre { background: #171614; color: #f3f1ec; border: 1px solid #26231f; border-radius: 8px; padding: 16px 18px; overflow-x: auto; font-family: ui-monospace, "Cascadia Code", Consolas, monospace; font-size: 0.875rem; line-height: 1.6; margin: 12px 0 16px; }
    pre code { background: transparent; color: inherit; border: none; padding: 0; font-size: inherit; }
    ${extraStyles}
  </style>
</head>`;
}

export function renderCodeLessonHtml({ trackTitle, modTitle, title, ext, sourceText }) {
  const blocks = parseCodeLessonBlocks(sourceText, ext);
  const langLabel = ext.replace(/^\./, "").toUpperCase();
  const langClass = ext.toLowerCase().includes("ts") ? "language-ts" : "language-js";

  const bannerBlock = blocks.find((b) => b.type === "banner");
  const bodyBlocks = blocks.filter((b) => b !== bannerBlock);

  const cards = [];
  let currentCard = null;
  const ensureCard = (heading) => {
    if (!currentCard) {
      currentCard = { heading: heading || "Core Lesson Walkthrough", parts: [] };
      cards.push(currentCard);
    }
  };

  for (const b of bodyBlocks) {
    if (b.type === "h2") {
      currentCard = { heading: b.text, parts: [] };
      cards.push(currentCard);
    } else if (b.type === "h3") {
      ensureCard();
      currentCard.parts.push(`<h3>${formatInlineMarkdownHtml(b.text)}</h3>`);
    } else if (b.type === "prose") {
      ensureCard();
      currentCard.parts.push(renderProseLinesHtml(b.lines));
    } else if (b.type === "note") {
      ensureCard();
      currentCard.parts.push(
        `<div class="mental-model"><strong>${escapeHtml(b.title)}:</strong><pre style="margin-top:8px;"><code>${escapeHtml(b.body)}</code></pre></div>`
      );
    } else if (b.type === "code") {
      ensureCard();
      currentCard.parts.push(
        `<pre data-lang="${escapeHtml(b.lang)}"><code class="${langClass}">${escapeHtml(b.code)}</code></pre>`
      );
    }
  }

  const bannerHtml = bannerBlock
    ? `<div class="mental-model">${renderProseLinesHtml(bannerBlock.body.split(/\r?\n/))}</div>`
    : "";

  const cardsHtml = cards
    .map(
      (c) => `<section class="card">
      <h2>${formatInlineMarkdownHtml(c.heading)}</h2>
      ${c.parts.join("\n")}
    </section>`
    )
    .join("\n");

  return `${sharedEditorialHead({ title })}
<body>
  <main class="container">
    <header class="hero">
      <span class="hero-kicker">${escapeHtml(trackTitle)} &bull; ${escapeHtml(modTitle)}</span>
      <h1>${escapeHtml(title)}</h1>
      <p>${escapeHtml(langLabel)} lesson with explanations and runnable code examples.</p>
      <div class="meta-row">
        <span class="meta-chip">Runnable examples</span>
        <span class="meta-chip">Click Run on any example</span>
      </div>
    </header>
    ${bannerHtml}
    ${cardsHtml}
  </main>
</body>
</html>`;
}

export function renderNextJsLessonHtml({ trackTitle, modTitle, lesson }) {
  const title = `Lesson ${lesson.number}: ${normalizeLabelCopy(lesson.title)}`;
  const subtitle = normalizeLabelCopy(lesson.subtitle || "");
  const overview = normalizeLabelCopy(lesson.mentalModel || "");

  const sectionsHtml = (lesson.sections || [])
    .map((sec) => {
      const proseHtml = renderProseLinesHtml(String(sec.plainEnglish || "").split(/\r?\n/));
      const codeText = String(sec.code || "").trim();
      const lang = /(?:npx |npm |pnpm |curl |next\.config|src\/app\/\n)/i.test(codeText)
        ? "language-txt"
        : /<\w+[\s>]/.test(codeText)
          ? "language-tsx"
          : "language-ts";
      const codeHtml = codeText
        ? `<pre data-lang="${lang === "language-txt" ? "txt" : lang === "language-tsx" ? "tsx" : "ts"}"><code class="${lang}">${escapeHtml(cleanMojibake(codeText))}</code></pre>`
        : "";
      const gotchaHtml = sec.gotcha
        ? `<div class="gotcha"><strong>Important Note:</strong> ${formatInlineMarkdownHtml(sec.gotcha)}</div>`
        : "";
      return `<section class="card">
      <h2>${formatInlineMarkdownHtml(sec.heading || "")}</h2>
      ${proseHtml}
      ${codeHtml}
      ${gotchaHtml}
    </section>`;
    })
    .join("\n");

  const takeawaysHtml =
    Array.isArray(lesson.takeaways) && lesson.takeaways.length > 0
      ? `<section class="card">
      <h2>Key Takeaways</h2>
      <ul>${lesson.takeaways.map((t) => `<li>${formatInlineMarkdownHtml(t)}</li>`).join("")}</ul>
    </section>`
      : "";

  return `${sharedEditorialHead({ title })}
<body>
  <main class="container">
    <header class="hero">
      <span class="hero-kicker">${escapeHtml(trackTitle)} &bull; ${escapeHtml(modTitle)}</span>
      <h1>${escapeHtml(title)}</h1>
      ${subtitle ? `<p>${formatInlineMarkdownHtml(subtitle)}</p>` : ""}
      <div class="meta-row">
        <span class="meta-chip">Next.js Lesson ${escapeHtml(String(lesson.number))}</span>
        <span class="meta-chip">App Router &amp; Full-Stack React</span>
      </div>
    </header>
    ${overview ? `<div class="mental-model"><strong>Concept Overview:</strong> ${formatInlineMarkdownHtml(overview)}</div>` : ""}
    ${sectionsHtml}
    ${takeawaysHtml}
  </main>
</body>
</html>`;
}

/**
 * Compiles and statically renders React/Tailwind JSX lesson components into clean Collate HTML.
 */
export function renderJsxLessonHtml({
  trackTitle,
  modTitle,
  title,
  sourceCode,
  sucraseTransform,
  React,
  ReactJsxRuntime,
  ReactDOMServer,
}) {
  const transformed = sucraseTransform(cleanMojibake(sourceCode), {
    transforms: ["jsx", "typescript", "imports"],
    jsxRuntime: "automatic",
    production: true,
  });

  const noopComponent = () => null;
  const stubProxy = new Proxy(noopComponent, {
    get: () => stubProxy,
    apply: () => null,
  });

  const requireShim = (id) => {
    if (id === "react") return React;
    if (id === "react/jsx-runtime" || id === "react/jsx-dev-runtime") {
      return ReactJsxRuntime || requireLikeJsxRuntime(React);
    }
    if (id === "react-dom") {
      return {
        createPortal: (children) => children,
        useFormStatus: () => ({ pending: false, data: null, method: null, action: null }),
        flushSync: (fn) => (typeof fn === "function" ? fn() : undefined),
      };
    }
    return stubProxy;
  };

  const exports = {};
  const mod = { exports };
  const fn = new Function("require", "exports", "module", transformed.code);
  fn(requireShim, exports, mod);
  const Component = mod.exports.default || exports.default;

  if (typeof Component !== "function") {
    return null;
  }

  let renderedHtml = ReactDOMServer.renderToStaticMarkup(React.createElement(Component));

  // Normalize redundant inline wrapper styles on JSX notes and linkify reference URLs outside code blocks.
  renderedHtml = linkifyHtmlOutsidePre(
    renderedHtml
      .replace(/<header\b[^>]*>[\s\S]*?<h1\b[^>]*>([\s\S]*?)<\/h1>([\s\S]*?)<\/header>/i, (_, h1Inner, rest) => {
        return `<div class="lesson-intro-note">${rest.replace(/<span[^>]*>.*?<\/span>/i, "")}</div>`;
      })
      .replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/i, "")
  );

  // Add subtle Tailwind-equivalent styles for interactive demo cards inside Tailwind CSS lessons
  const tailwindCardCss = modTitle.toLowerCase().includes("tailwind")
    ? `
    .card-demo, .grid { display: grid; gap: 12px; }
    .flex { display: flex; }
    .items-center { align-items: center; }
    .justify-between { justify-content: space-between; }
    .justify-center { justify-content: center; }
    .gap-2 { gap: 8px; }
    .gap-3 { gap: 12px; }
    .gap-4 { gap: 16px; }
    .space-y-1 > * + * { margin-top: 4px; }
    .space-y-3 > * + * { margin-top: 12px; }
    .space-y-6 > * + * { margin-top: 24px; }
    .space-y-8 > * + * { margin-top: 28px; }
    .rounded-xl, .rounded-lg { border-radius: 10px; }
    .rounded-full { border-radius: 9999px; }
    .p-4 { padding: 16px; }
    .p-5 { padding: 20px; }
    .p-6 { padding: 24px; }
    .bg-slate-50 { background: #faf9f7; }
    .bg-white { background: #ffffff; }
    .border { border: 1px solid #e6e2da; }
    .bg-sky-500 { background: #1e3a5f; }
    .text-white { color: #ffffff; }
    .size-12 { width: 48px; height: 48px; }
    .shrink-0 { flex-shrink: 0; }
    .max-w-md { max-width: 28rem; }
    .mx-auto { margin-left: auto; margin-right: auto; }
    `
    : "";

  return `${sharedEditorialHead({ title, extraStyles: tailwindCardCss })}
<body>
  <main class="container">
    <header class="hero">
      <span class="hero-kicker">${escapeHtml(trackTitle)} &bull; ${escapeHtml(modTitle)}</span>
      <h1>${escapeHtml(title)}</h1>
      <p>Lesson notes with annotated code examples.</p>
      <div class="meta-row">
        <span class="meta-chip">${escapeHtml(modTitle)} Lesson</span>
        <span class="meta-chip">Annotated examples</span>
      </div>
    </header>
    <div class="jsx-lesson-body">
      ${renderedHtml}
    </div>
  </main>
</body>
</html>`;
}

function requireLikeJsxRuntime(React) {
  const jsxFn = (type, props, key) => {
    if (key !== undefined && props && typeof props === "object") {
      return React.createElement(type, { ...props, key });
    }
    return React.createElement(type, props);
  };
  return {
    Fragment: React.Fragment,
    jsx: jsxFn,
    jsxs: jsxFn,
    jsxDEV: jsxFn,
  };
}

/**
 * Wraps an interactive React JSX challenges file (e.g. ReactChallenges.jsx) in a live HTML module.
 */
export function buildReactArcadeHtml({ title, sourceCode, sucraseTransform }) {
  const compiled = sucraseTransform(cleanMojibake(sourceCode), {
    transforms: ["jsx", "typescript", "imports"],
    jsxRuntime: "automatic",
    production: true,
  });

  const serialized = JSON.stringify(compiled.code).replace(/</g, "\\u003c");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <style>
    body { margin: 0; font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #ffffff; color: #171614; line-height: 1.65; }
    .container { max-width: 860px; margin: 0 auto; padding: 24px; }
    button { font-family: inherit; }
  </style>
</head>
<body>
  <main class="container">
    <div id="arcade-root"><p style="color:#575249;">Loading interactive React challenges...</p></div>
  </main>
  <script type="module">
    import * as React from "https://cdn.jsdelivr.net/npm/react@19.2.4/+esm";
    import * as ReactJsxRuntime from "https://cdn.jsdelivr.net/npm/react@19.2.4/jsx-runtime/+esm";
    import * as ReactDomClient from "https://cdn.jsdelivr.net/npm/react-dom@19.2.4/client/+esm";
    import * as ReactDom from "https://cdn.jsdelivr.net/npm/react-dom@19.2.4/+esm";

    const root = document.getElementById("arcade-root");
    try {
      const mods = {
        react: React,
        "react/jsx-runtime": ReactJsxRuntime,
        "react/jsx-dev-runtime": ReactJsxRuntime,
        "react-dom": ReactDom,
        "react-dom/client": ReactDomClient,
      };
      const require = (id) => {
        if (Object.prototype.hasOwnProperty.call(mods, id)) return mods[id];
        throw new Error("Unsupported module in React challenges: " + id);
      };
      const exports = {};
      const module = { exports };
      const runner = new Function("require", "exports", "module", ${serialized});
      runner(require, exports, module);
      const ChallengeApp = module.exports.default || exports.default;
      if (typeof ChallengeApp !== "function") {
        throw new Error("ReactChallenges default component export not found.");
      }
      ReactDomClient.createRoot(root).render(React.createElement(ChallengeApp));
    } catch (err) {
      root.innerHTML = '<div role="alert" style="padding:16px;border:1px solid #fecaca;border-radius:8px;background:#fef2f2;color:#991b1b;">' +
        'Failed to start React Challenges: ' + (err && err.message ? err.message : String(err)) + '</div>';
    }
  </script>
</body>
</html>`;
}
