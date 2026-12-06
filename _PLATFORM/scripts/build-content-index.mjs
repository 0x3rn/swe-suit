#!/usr/bin/env node
/**
 * Builds the unified curriculum catalog, normalized Interview Q&A bank,
 * runnable lab manifest index, and static content mirror for Software Engineering Suite.
 *
 * Outputs (inside _PLATFORM/app):
 *   - src/generated/content-index.json
 *   - src/generated/labs-index.json
 *   - public/data/interview-bank.json
 *   - public/content/<trackSlug>/<moduleSlug>/... (HTML/CSS/JS lesson & arcade mirror)
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import {
  buildReactArcadeHtml,
  cleanMojibake,
  parseCommentInterviewQuestions,
  renderCodeLessonHtml,
  renderJsxLessonHtml,
  renderNextJsLessonHtml,
} from "./lib/source-lesson-parser.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLATFORM_DIR = path.resolve(__dirname, "..");
const SUITE_ROOT = path.resolve(PLATFORM_DIR, "..");
const APP_DIR = path.join(PLATFORM_DIR, "app");
const appRequire = createRequire(path.join(APP_DIR, "package.json"));
const { transform: sucraseTransform } = appRequire("sucrase");
const React = appRequire("react");
const ReactJsxRuntime = appRequire("react/jsx-runtime");
const ReactDOMServer = appRequire("react-dom/server");
const GENERATED_DIR = path.join(APP_DIR, "src", "generated");
const PUBLIC_DATA_DIR = path.join(APP_DIR, "public", "data");
const PUBLIC_CONTENT_DIR = path.join(APP_DIR, "public", "content");
const LABS_DIR = path.join(PLATFORM_DIR, "labs");

const SKIP_DIRS = new Set(["node_modules", ".next", ".git", ".wrangler", "dist", ".vinext", ".open-next"]);
const COPY_EXTS = new Set([".html", ".css", ".js", ".mjs", ".json", ".svg", ".png", ".jpg", ".jpeg", ".webp", ".md", ".txt"]);

const TRACK_COLORS = {
  "00": "#1E3A5F",
  "01": "#2563EB",
  "02": "#0F766E",
  "03": "#92400E",
  "04": "#4F46E5",
  "05": "#991B1B",
  "06": "#166534",
  "07": "#0369A1",
  "08": "#6D28D9",
  "09": "#3D3932",
  "10": "#1D4ED8",
  "11": "#0D9488",
  "12": "#B91C1C",
  "13": "#7C3AED",
  "14": "#334155",
};

function slugify(raw) {
  return raw
    .toLowerCase()
    .replace(/c#/g, "csharp")
    .replace(/c\+\+/g, "cpp")
    .replace(/\.net/g, "dotnet")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function cleanDisplayName(folderName) {
  return folderName.replace(/^\d+\s*[\u2014-]\s*/, "").trim();
}

function extractNumberPrefix(folderName) {
  const m = folderName.match(/^(\d+)/);
  return m ? m[1].padStart(2, "0") : "99";
}

function extractHtmlTitle(filePath, fallbackName) {
  try {
    const head = fs.readFileSync(filePath, "utf8").slice(0, 2048);
    const m = head.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (m && m[1].trim()) {
      return m[1]
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&#39;/g, "'")
        .replace(/&quot;/g, '"')
        .replace(/\s+/g, " ")
        .trim();
    }
  } catch {}
  return fallbackName.replace(/\.html$/i, "");
}

function evaluateTsOrJsModule(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  const transformed = sucraseTransform(raw, {
    transforms: ["typescript", "jsx", "imports"],
    jsxRuntime: "automatic",
    production: true,
  });
  const localRequire = (spec) => {
    if (spec.startsWith("./") || spec.startsWith("../")) {
      const base = path.resolve(path.dirname(filePath), spec);
      for (const candidate of [base, `${base}.ts`, `${base}.tsx`, `${base}.js`, `${base}.jsx`]) {
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
          return evaluateTsOrJsModule(candidate);
        }
      }
    }
    return {};
  };
  const sb = {
    module: { exports: {} },
    exports: {},
    require: Object.assign(localRequire, { main: null }),
    console: { log: () => {}, warn: () => {}, error: () => {}, info: () => {} },
    process: { argv: [] },
  };
  sb.exports = sb.module.exports;
  vm.runInNewContext(transformed.code, sb, { timeout: 2500 });
  return sb.module.exports && Object.keys(sb.module.exports).length > 0 ? sb.module.exports : sb.exports;
}

function loadInterviewFile(filePath) {
  const code = fs.readFileSync(filePath, "utf8");
  const makeSandbox = () => ({
    module: { exports: null },
    exports: {},
    require: Object.assign(() => ({}), { main: null }),
    console: { log: () => {}, warn: () => {}, error: () => {}, info: () => {} },
    process: { argv: [] },
  });
  const extractArr = (exported) => {
    if (Array.isArray(exported)) return exported;
    if (exported && typeof exported === "object") {
      for (const val of Object.values(exported)) {
        if (Array.isArray(val)) return val;
      }
    }
    return null;
  };
  try {
    const exported = evaluateTsOrJsModule(filePath);
    const found = extractArr(exported);
    if (found && found.length > 0) return found;
  } catch {}
  try {
    const sb = makeSandbox();
    vm.runInNewContext(code, sb, { timeout: 1500 });
    const found = extractArr(sb.module.exports);
    if (found && found.length > 0) return found;
  } catch {}
  try {
    const cleaned = code.replace(/export\s+default\s+/g, "module.exports = ").replace(/export\s+const\s+/g, "const ");
    const varMatch = cleaned.match(/(?:const|let|var)\s+([a-zA-Z0-9_]+)\s*=\s*\[/);
    const suffix = varMatch ? `\nmodule.exports = ${varMatch[1]};` : "";
    const sb2 = makeSandbox();
    vm.runInNewContext(cleaned + suffix, sb2, { timeout: 1500 });
    const found = extractArr(sb2.module.exports);
    if (found && found.length > 0) return found;
  } catch {}

  const commentItems = parseCommentInterviewQuestions(code);
  if (commentItems.length > 0) return commentItems;
  return [];
}

function copyDirectoryClean(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirectoryClean(srcPath, destPath);
    } else if (COPY_EXTS.has(path.extname(entry.name).toLowerCase())) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function sortNaturally(a, b) {
  const na = parseInt(a, 10);
  const nb = parseInt(b, 10);
  if (!Number.isNaN(na) && !Number.isNaN(nb) && na !== nb) return na - nb;
  return a.localeCompare(b);
}

function toPosix(p) {
  return p
    .split(path.sep)
    .map((seg) => encodeURIComponent(seg).replace(/%26/g, "&"))
    .join("/");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatInlineBackticksHtml(escapedText) {
  return escapedText.replace(/`([^`\n]{1,120})`/g, "<code>$1</code>");
}

function humanTitleFromFileName(fileName) {
  const stem = fileName.replace(/\.(html|js|ts|jsx|tsx)$/i, "");
  const m = stem.match(/^(\d+(?:\.\d+)?)\.\s*(.+)$/);
  const num = m ? m[1] : "";
  const raw = m ? m[2] : stem;
  const spaced = raw
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const title = spaced.charAt(0).toUpperCase() + spaced.slice(1);
  return num ? `Lesson ${num}: ${title}` : title;
}

function generateLessonHtmlFromSource({ trackTitle, modTitle, title, ext, sourceCode }) {
  const lowerExt = ext.toLowerCase();
  if (lowerExt === ".jsx" || lowerExt === ".tsx") {
    try {
      const jsxHtml = renderJsxLessonHtml({
        trackTitle,
        modTitle,
        title,
        sourceCode,
        sucraseTransform,
        React,
        ReactJsxRuntime,
        ReactDOMServer,
      });
      if (jsxHtml) return jsxHtml;
    } catch (err) {
      console.warn(`[build-content-index] Fallback for ${title}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
  return renderCodeLessonHtml({ trackTitle, modTitle, title, ext, sourceText: sourceCode });
}

function main() {
  fs.mkdirSync(GENERATED_DIR, { recursive: true });
  fs.mkdirSync(PUBLIC_DATA_DIR, { recursive: true });
  if (fs.existsSync(PUBLIC_CONTENT_DIR)) {
    fs.rmSync(PUBLIC_CONTENT_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(PUBLIC_CONTENT_DIR, { recursive: true });

  const trackDirs = fs
    .readdirSync(SUITE_ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^\d\d\s+[\u2014-]/.test(d.name))
    .map((d) => d.name)
    .sort(sortNaturally);

  const tracks = [];
  const interviewItems = [];
  let totalModules = 0;
  let populatedModules = 0;
  let totalLessons = 0;
  let totalArcades = 0;
  let globalQaSeq = 0;

  for (const trackFolder of trackDirs) {
    const trackPath = path.join(SUITE_ROOT, trackFolder);
    const trackNum = extractNumberPrefix(trackFolder);
    const trackTitle = cleanDisplayName(trackFolder);
    const trackSlug = `${trackNum}-${slugify(trackTitle)}`;

    const modDirs = fs
      .readdirSync(trackPath, { withFileTypes: true })
      .filter((d) => d.isDirectory() && !SKIP_DIRS.has(d.name))
      .map((d) => d.name)
      .sort(sortNaturally);

    const modules = [];
    let trackLessons = 0;
    let trackPopulated = 0;
    let trackQaCount = 0;

    for (const modFolder of modDirs) {
      totalModules++;
      const modPath = path.join(trackPath, modFolder);
      const modNum = extractNumberPrefix(modFolder);
      const modTitle = cleanDisplayName(modFolder);
      const modSlug = `${modNum}-${slugify(modTitle)}`;

      // Discover HTML lessons, arcades, hub index, and interview Q&A JS files
      const lessons = [];
      let arcade = null;
      let hubHtml = null;
      let hasRunnableProject = false;
      let moduleQaCount = 0;

      const entries = fs.readdirSync(modPath, { withFileTypes: true });
      const topHtml = entries.find((e) => e.isFile() && e.name.toLowerCase() === "index.html");
      if (topHtml) {
        hubHtml = `/content/${trackSlug}/${modSlug}/${encodeURIComponent(topHtml.name)}`;
      }

      // Inspect subfolders
      for (const entry of entries) {
        if (!entry.isDirectory() || SKIP_DIRS.has(entry.name)) continue;
        const subPath = path.join(modPath, entry.name);
        const lower = entry.name.toLowerCase();

        if (lower.includes("core lesson") || lower.startsWith("01")) {
          const htmls = fs
            .readdirSync(subPath)
            .filter((f) => f.toLowerCase().endsWith(".html"))
            .sort(sortNaturally);
          for (const h of htmls) {
            const full = path.join(subPath, h);
            lessons.push({
              slug: slugify(h.replace(/\.html$/i, "")),
              fileName: h,
              title: extractHtmlTitle(full, h),
              url: `/content/${trackSlug}/${modSlug}/${toPosix(path.join(entry.name, h))}`,
            });
          }
        } else if (lower.includes("practice") || lower.includes("challenge") || lower.startsWith("02")) {
          const htmls = fs
            .readdirSync(subPath)
            .filter((f) => f.toLowerCase().endsWith(".html"))
            .sort(sortNaturally);
          if (htmls.length > 0) {
            arcade = {
              title: extractHtmlTitle(path.join(subPath, htmls[0]), htmls[0]),
              url: `/content/${trackSlug}/${modSlug}/${toPosix(path.join(entry.name, htmls[0]))}`,
            };
          }
        } else if (lower.includes("interview") || lower.startsWith("03")) {
          const qaFiles = fs
            .readdirSync(subPath)
            .filter((f) => /\.(js|ts)$/i.test(f))
            .sort(sortNaturally);
          for (const jf of qaFiles) {
            const items = loadInterviewFile(path.join(subPath, jf));
            const level = /adv|senior/i.test(jf) ? "Advanced" : "Core";
            for (const q of items) {
              const question = q.question || q.q || q.prompt;
              const answer = q.answer || q.a || q.explanation;
              if (!question || !answer) continue;
              globalQaSeq++;
              moduleQaCount++;
              trackQaCount++;
              interviewItems.push({
                id: globalQaSeq,
                trackSlug,
                trackTitle,
                moduleSlug: modSlug,
                moduleTitle: modTitle,
                level,
                category: q.category || q.topic || modTitle,
                question: cleanMojibake(String(question)).trim(),
                answer: cleanMojibake(String(answer)).trim(),
              });
            }
          }
        } else if (lower.includes("capstone") || lower.includes("project") || lower.startsWith("04")) {
          hasRunnableProject = true;
        } else if (lower === "challenges") {
          const htmls = fs
            .readdirSync(subPath)
            .filter((f) => f.toLowerCase().endsWith(".html"))
            .sort(sortNaturally);
          if (htmls.length > 0 && !arcade) {
            arcade = {
              title: extractHtmlTitle(path.join(subPath, htmls[0]), htmls[0]),
              url: `/content/${trackSlug}/${modSlug}/${toPosix(path.join(entry.name, htmls[0]))}`,
            };
          }
        } else if (lower === "src") {
          for (const nestedName of ["interview", "content"]) {
            const nestedInterview = path.join(subPath, nestedName);
            if (fs.existsSync(nestedInterview) && fs.statSync(nestedInterview).isDirectory()) {
              const qaFiles = fs
                .readdirSync(nestedInterview)
                .filter((f) => /\.(js|ts)$/i.test(f) && (nestedName === "interview" || /interview/i.test(f)))
                .sort(sortNaturally);
              for (const jf of qaFiles) {
                const items = loadInterviewFile(path.join(nestedInterview, jf));
                const level = /adv|senior/i.test(jf) ? "Advanced" : "Core";
                for (const q of items) {
                  const question = q.question || q.q || q.prompt;
                  const answer = q.answer || q.a || q.explanation;
                  if (!question || !answer) continue;
                  globalQaSeq++;
                  moduleQaCount++;
                  trackQaCount++;
                  interviewItems.push({
                    id: globalQaSeq,
                    trackSlug,
                    trackTitle,
                    moduleSlug: modSlug,
                    moduleTitle: modTitle,
                    level,
                    category: q.category || q.topic || modTitle,
                    question: cleanMojibake(String(question)).trim(),
                    answer: cleanMojibake(String(answer)).trim(),
                  });
                }
              }
            }
          }
        }
      }

      // Fallback 1: modules in 01 Frontend place lessons directly in root as .html
      if (lessons.length === 0) {
        const rootHtmls = entries
          .filter((e) => e.isFile() && e.name.toLowerCase().endsWith(".html") && e.name.toLowerCase() !== "index.html")
          .map((e) => e.name)
          .sort(sortNaturally);
        for (const h of rootHtmls) {
          lessons.push({
            slug: slugify(h.replace(/\.html$/i, "")),
            fileName: h,
            title: extractHtmlTitle(path.join(modPath, h), h),
            url: `/content/${trackSlug}/${modSlug}/${encodeURIComponent(h).replace(/%26/g, "&")}`,
          });
        }
      }

      // Fallback 2: code-based lessons (.js / .ts / .jsx / .tsx) in 01 — Core Lessons, src/lessons, or src/content/lessons.ts
      const pendingGeneratedLessons = [];
      let pendingGeneratedArcade = null;
      if (lessons.length === 0) {
        const codeDirs = [];
        for (const entry of entries) {
          if (!entry.isDirectory() || SKIP_DIRS.has(entry.name)) continue;
          const low = entry.name.toLowerCase();
          if (low.includes("core lesson") || low.startsWith("01")) {
            codeDirs.push(path.join(modPath, entry.name));
          } else if (low === "src") {
            const srcLessons = path.join(modPath, entry.name, "lessons");
            if (fs.existsSync(srcLessons) && fs.statSync(srcLessons).isDirectory()) {
              codeDirs.push(srcLessons);
            }
          }
        }
        const sourceFiles = [];
        for (const cd of codeDirs) {
          for (const f of fs.readdirSync(cd)) {
            if (/\.(js|ts|jsx|tsx)$/i.test(f) && /^\d+/.test(f)) {
              sourceFiles.push({ dir: cd, name: f });
            }
          }
        }
        sourceFiles.sort((a, b) => sortNaturally(a.name, b.name));
        for (const sf of sourceFiles) {
          const full = path.join(sf.dir, sf.name);
          const ext = path.extname(sf.name);
          const title = humanTitleFromFileName(sf.name);
          const slug = slugify(sf.name.replace(/\.(js|ts|jsx|tsx)$/i, ""));
          const outName = `${slug}.html`;
          const html = generateLessonHtmlFromSource({
            trackTitle,
            modTitle,
            title,
            ext,
            sourceCode: fs.readFileSync(full, "utf8"),
          });
          pendingGeneratedLessons.push({ outName, html });
          lessons.push({
            slug,
            fileName: outName,
            title,
            url: `/content/${trackSlug}/${modSlug}/generated-lessons/${outName}`,
          });
        }

        // Structured TypeScript lessons array (e.g. Next.js src/content/lessons.ts)
        if (lessons.length === 0) {
          const contentLessonsFile = path.join(modPath, "src", "content", "lessons.ts");
          if (fs.existsSync(contentLessonsFile)) {
            try {
              const exported = evaluateTsOrJsModule(contentLessonsFile);
              const lessonArr = Array.isArray(exported?.allLessons)
                ? exported.allLessons
                : Array.isArray(exported?.default)
                  ? exported.default
                  : null;
              if (lessonArr && lessonArr.length > 0) {
                for (const item of lessonArr) {
                  const numStr = String(item.number ?? lessons.length + 1).padStart(2, "0");
                  const slug = slugify(`${numStr}-${item.slug || item.title}`);
                  const title = `Lesson ${item.number}: ${item.title}`;
                  const outName = `${slug}.html`;
                  const html = renderNextJsLessonHtml({ trackTitle, modTitle, lesson: item });
                  pendingGeneratedLessons.push({ outName, html });
                  lessons.push({
                    slug,
                    fileName: outName,
                    title,
                    url: `/content/${trackSlug}/${modSlug}/generated-lessons/${outName}`,
                  });
                }
              }
            } catch (err) {
              console.warn(`[build-content-index] Failed structured lessons in ${modSlug}: ${err instanceof Error ? err.message : String(err)}`);
            }
          }
        }
      }

      // Generate interactive React JSX challenge arcade when src/challenges/ReactChallenges.jsx exists and no static HTML arcade was found
      if (!arcade) {
        const reactChallengesPath = path.join(modPath, "src", "challenges", "ReactChallenges.jsx");
        if (fs.existsSync(reactChallengesPath)) {
          const outName = "react-challenges.html";
          const html = buildReactArcadeHtml({
            title: `${modTitle} Practice Challenges & Quiz`,
            sourceCode: fs.readFileSync(reactChallengesPath, "utf8"),
            sucraseTransform,
          });
          pendingGeneratedArcade = { outName, html };
          arcade = {
            title: `${modTitle} Practice Challenges & Quiz`,
            url: `/content/${trackSlug}/${modSlug}/generated-arcade/${outName}`,
          };
        }
      }

      const isPopulated = lessons.length > 0 || Boolean(hubHtml) || Boolean(arcade) || moduleQaCount > 0;
      if (isPopulated) {
        populatedModules++;
        trackPopulated++;
        totalLessons += lessons.length;
        trackLessons += lessons.length;
        if (arcade) totalArcades++;
        const destModDir = path.join(PUBLIC_CONTENT_DIR, trackSlug, modSlug);
        copyDirectoryClean(modPath, destModDir);
        if (pendingGeneratedLessons.length > 0) {
          const genDir = path.join(destModDir, "generated-lessons");
          fs.mkdirSync(genDir, { recursive: true });
          for (const gl of pendingGeneratedLessons) {
            fs.writeFileSync(path.join(genDir, gl.outName), gl.html, "utf8");
          }
        }
        if (pendingGeneratedArcade) {
          const arcDir = path.join(destModDir, "generated-arcade");
          fs.mkdirSync(arcDir, { recursive: true });
          fs.writeFileSync(path.join(arcDir, pendingGeneratedArcade.outName), pendingGeneratedArcade.html, "utf8");
        }
      }

      modules.push({
        number: modNum,
        slug: modSlug,
        folderName: modFolder,
        title: modTitle,
        status: isPopulated ? "ready" : "planned",
        lessonCount: lessons.length,
        qaCount: moduleQaCount,
        hasArcade: Boolean(arcade),
        hasRunnableProject,
        hubUrl: hubHtml,
        arcade,
        lessons,
      });
    }

    tracks.push({
      number: trackNum,
      slug: trackSlug,
      folderName: trackFolder,
      title: trackTitle,
      accent: TRACK_COLORS[trackNum] || "#1E3A5F",
      status: trackPopulated > 0 ? "ready" : "planned",
      moduleCount: modules.length,
      populatedModuleCount: trackPopulated,
      lessonCount: trackLessons,
      qaCount: trackQaCount,
      modules,
    });
  }

  // Collect clean runnable snapshots of existing Frontend & Backend projects for /playground
  const PROJECT_SPECS = [
    {
      id: "database-production-capstone",
      title: "Production Data Capstone (SQLite FTS5 + Double-Entry Ledger + Outbox)",
      trackSlug: "03-databases-and-data",
      moduleSlug: "16-production-data-capstone",
      runtime: "webcontainer",
      startCommand: "npm test",
      relDir: path.join(
        "03 \u2014 Databases & Data",
        "16 \u2014 Production Data Capstone",
        "04 \u2014 Runnable Capstone"
      ),
      description: "Zero-dependency Node.js + node:sqlite multi-tenant double-entry ledger, idempotency keys, FTS5 BM25 search, outbox relay, and SHA-256 audit hash-chain engine.",
    },
    {
      id: "backend-polyglot-capstone",
      title: "Polyglot Backend Capstone (Node.js Ledger API)",
      trackSlug: "02-backend",
      moduleSlug: "17-polyglot-backend-comparison-and-capstone-node-nestjs-python-php-java-csharp-go-and-rails",
      runtime: "webcontainer",
      startCommand: "node server.mjs",
      relDir: path.join(
        "02 \u2014 Backend",
        "17 \u2014 Polyglot Backend Comparison & Capstone (Node-NestJS, Python, PHP, Java, C#, Go & Rails)",
        "04 \u2014 Runnable Capstone",
        "node-service"
      ),
      description: "Zero-dependency Node.js RFC 9457 + W3C Trace + Idempotent Ledger HTTP server from Module 17.",
    },
    {
      id: "frontend-typescript-suite",
      title: "TypeScript Project & Test Suite",
      trackSlug: "01-frontend",
      moduleSlug: "04-typescript",
      runtime: "webcontainer",
      startCommand: "npm test",
      relDir: path.join("01 \u2014 Frontend", "04 \u2014 TypeScript"),
      description: "Your existing TypeScript module project (`package.json`, `tsconfig.json`, `src/__tests__/typescript.test.ts`).",
    },
    {
      id: "frontend-react-suite",
      title: "React + Vite Learning App",
      trackSlug: "01-frontend",
      moduleSlug: "05-react",
      runtime: "webcontainer",
      startCommand: "npm install && npm run dev",
      relDir: path.join("01 \u2014 Frontend", "05 \u2014 React"),
      description: "Your existing React Vite app (`src/App.jsx`, lessons, challenges, and tests) mounted directly into WebContainers.",
    },
    {
      id: "frontend-tailwind-suite",
      title: "Tailwind CSS + Vite App",
      trackSlug: "01-frontend",
      moduleSlug: "07-tailwind-css",
      runtime: "webcontainer",
      startCommand: "npm install && npm run dev",
      relDir: path.join("01 \u2014 Frontend", "07 \u2014 Tailwind CSS"),
      description: "Your existing Tailwind CSS Vite app (`src/App.jsx`, `src/challenges`, `src/lessons`) ready to edit and run.",
    },
    {
      id: "frontend-nextjs-suite",
      title: "Next.js App Router Project",
      trackSlug: "01-frontend",
      moduleSlug: "06-next-js",
      runtime: "webcontainer",
      startCommand: "npm install && npm test",
      relDir: path.join("01 \u2014 Frontend", "06 \u2014 Next.js"),
      description: "Your existing Next.js project (`src/app`, `src/components`, `src/lib`, Vitest tests) ready for inspection & terminal runs.",
    },
  ];

  const PROJ_EXTS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".json", ".css", ".html", ".md", ".py", ".sql"]);
  const PROJ_SKIP = new Set(["node_modules", ".next", "dist", ".git", "01 \u2014 Core Lessons", "02 \u2014 Practice & Challenges", "03 \u2014 Interview Prep", "package-lock.json", "tsconfig.tsbuildinfo"]);

  function collectProjectFiles(rootDir, currentDir = rootDir, out = {}, maxFiles = 35) {
    if (Object.keys(out).length >= maxFiles) return out;
    for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
      if (Object.keys(out).length >= maxFiles) break;
      if (PROJ_SKIP.has(entry.name)) continue;
      const full = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        collectProjectFiles(rootDir, full, out, maxFiles);
      } else if (PROJ_EXTS.has(path.extname(entry.name).toLowerCase())) {
        const stat = fs.statSync(full);
        if (stat.size <= 80 * 1024) {
          const rel = path.relative(rootDir, full).split(path.sep).join("/");
          out[rel] = fs.readFileSync(full, "utf8");
        }
      }
    }
    return out;
  }

  const importedProjects = [];
  for (const spec of PROJECT_SPECS) {
    const absDir = path.join(SUITE_ROOT, spec.relDir);
    if (!fs.existsSync(absDir)) continue;
    const files = collectProjectFiles(absDir);
    if (Object.keys(files).length === 0) continue;
    importedProjects.push({
      id: spec.id,
      title: spec.title,
      trackSlug: spec.trackSlug,
      moduleSlug: spec.moduleSlug,
      runtime: spec.runtime,
      startCommand: spec.startCommand,
      description: spec.description,
      fileCount: Object.keys(files).length,
      files,
    });
  }

  // Load runnable lab manifests from _PLATFORM/labs/*.json
  const labs = fs
    .readdirSync(LABS_DIR)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => JSON.parse(fs.readFileSync(path.join(LABS_DIR, f), "utf8")));

  const contentIndex = {
    generatedAt: new Date().toISOString(),
    stats: {
      totalTracks: tracks.length,
      populatedTracks: tracks.filter((t) => t.status === "ready").length,
      totalModules,
      populatedModules,
      plannedModules: totalModules - populatedModules,
      totalLessons,
      totalArcades,
      totalInterviewQuestions: interviewItems.length,
      totalRunnableLabs: labs.length,
      totalImportedProjects: importedProjects.length,
    },
    tracks,
  };

  fs.writeFileSync(path.join(GENERATED_DIR, "content-index.json"), JSON.stringify(contentIndex, null, 2));
  fs.writeFileSync(path.join(GENERATED_DIR, "labs-index.json"), JSON.stringify(labs, null, 2));
  fs.writeFileSync(path.join(PUBLIC_DATA_DIR, "interview-bank.json"), JSON.stringify(interviewItems));
  fs.writeFileSync(path.join(PUBLIC_DATA_DIR, "projects-index.json"), JSON.stringify(importedProjects));

  console.log(JSON.stringify(contentIndex.stats, null, 2));
}

main();
